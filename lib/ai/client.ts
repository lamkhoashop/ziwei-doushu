/**
 * Client kết nối AI Model theo chuẩn OpenAI Compatible API
 * Hỗ trợ linh hoạt OpenAI, DeepSeek, Claude, Gemini hoặc OpenRouter
 * Cung cấp luồng SSE trực tiếp tương thích với Frontend.
 * - Hỗ trợ nhiều API Key (xoay vòng Round-Robin & Failover tự động chuyển key khi gặp lỗi 429 Rate Limit).
 * - Mặc định max_tokens = 16384 (tự hạ 8192 nếu upstream từ chối).
 * - Tự động viết tiếp liền mạch trên server (tối đa 2 nhịp) khi phản hồi bị ngắt do finish_reason === 'length'.
 */

export interface AiMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface AiConfig {
  apiKey?: string;
  baseURL?: string;
  model?: string;
}

export interface AiProvider {
  name: 'primary' | 'backup';
  baseURL: string;
  model: string;
  keys: string[];
}

const DEFAULT_MAX_TOKENS = Math.max(
  1024,
  parseInt(process.env.AI_MAX_TOKENS || '16384', 10) || 16384,
);
const MAX_AUTO_CONTINUES = 2;
const KEEPALIVE_INTERVAL_MS = 8_000;
const INACTIVITY_TIMEOUT_MS = 35_000;
const FIRST_CONTENT_CEILING_MS = 60_000;
const SSE_HEADERS = {
  'Content-Type': 'text/event-stream; charset=utf-8',
  'Cache-Control': 'no-cache, no-transform',
  'Connection': 'keep-alive',
  'X-Accel-Buffering': 'no',
} as const;

let globalKeyIndex = 0;

function parseKeyList(raw?: string): string[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map(k => k.trim())
    .filter(k => k && !k.includes('your-'));
}

function normalizeModelName(rawModel: string, baseURL: string): string {
  const normalized = rawModel.trim().toLowerCase();
  if (
    normalized === 'deepseek v4.1 flash uncensored' ||
    normalized === 'deepseek-v4.1-flash-uncensored'
  ) {
    if (baseURL.includes('wusrouter')) {
      return 'uncensored/deepseek-v4.1-flash:free';
    }
  } else if (
    normalized === 'deepseek v4.1 flash' ||
    normalized === 'deepseek-v4.1-flash'
  ) {
    return 'deepseek-v4.1-flash';
  } else if (
    normalized === 'deepseek v4 pro' ||
    normalized === 'deepseek-v4-pro'
  ) {
    return 'deepseek-v4-pro';
  }
  return rawModel.trim();
}

export function getApiKeys(): string[] {
  return parseKeyList(
    process.env.AI_API_KEY ||
    process.env.OPENAI_API_KEY ||
    process.env.DEEPSEEK_API_KEY ||
    process.env.GEMINI_API_KEY ||
    process.env.MIMO_API_KEY
  );
}

export function getAiConfig(): AiConfig {
  const keys = getApiKeys();
  const apiKey = keys.length > 0 ? keys[0] : '';

  const baseURL = (
    process.env.AI_BASE_URL ||
    process.env.OPENAI_BASE_URL ||
    process.env.MIMO_BASE_URL ||
    'https://api.openai.com/v1'
  ).replace(/\/+$/, '');

  const rawModel =
    process.env.AI_MODEL ||
    process.env.OPENAI_MODEL ||
    process.env.DEEPSEEK_MODEL ||
    process.env.MIMO_MODEL ||
    'gpt-4o-mini';

  return { apiKey, baseURL, model: normalizeModelName(rawModel, baseURL) };
}

/**
 * Trả về danh sách nhà cung cấp AI theo đúng thứ tự ưu tiên:
 * [0] Primary (AI_API_KEY / AI_BASE_URL / AI_MODEL) luôn được thử trước.
 * [1] Backup (AI_BACKUP_API_KEY / AI_BACKUP_BASE_URL / AI_BACKUP_MODEL) chỉ dùng khi Primary lỗi hoàn toàn.
 */
export function getAiProviders(): AiProvider[] {
  const providers: AiProvider[] = [];
  const primaryKeys = getApiKeys();
  const { baseURL, model } = getAiConfig();

  if (primaryKeys.length > 0 && baseURL && model) {
    providers.push({
      name: 'primary',
      baseURL,
      model,
      keys: primaryKeys,
    });
  }

  const backupKeys = parseKeyList(process.env.AI_BACKUP_API_KEY);
  if (backupKeys.length > 0) {
    const backupBaseURL = (
      process.env.AI_BACKUP_BASE_URL ||
      baseURL ||
      'https://api.openai.com/v1'
    ).replace(/\/+$/, '');
    const rawBackupModel = process.env.AI_BACKUP_MODEL || model || 'gpt-4o-mini';
    providers.push({
      name: 'backup',
      baseURL: backupBaseURL,
      model: normalizeModelName(rawBackupModel, backupBaseURL),
      keys: backupKeys,
    });
  }

  return providers;
}

function stripProxyNoise(text: string): string {
  return text
    .replace(/epileptichurts/gi, '')
    .replace(/WsThanhDieu/gi, '')
    .replace(/^(?:I am ready,?\s*WusRouter\.Com\.?\s*)+/i, '');
}

function looksLikeProxyOrScratchpadPreamble(s: string): boolean {
  const trimmed = s.trimStart();
  if (!trimmed) return true;
  return /^(?:i am ready|wusrouter|epileptichurts|wsthanhdieu|thinking|okay,|let me|wait,|first,|here is|sure,)/i.test(trimmed);
}

/**
 * Làm sạch phần mở đầu của nhịp viết tiếp và khử đoạn chữ lặp lại với phần đuôi đã phát.
 */
function cleanContinuationHead(accumulated: string, rawHead: string): string {
  let clean = stripProxyNoise(rawHead);
  const sep = clean.match(/^\s*---\s*\n+/);
  if (sep) {
    clean = clean.slice(sep[0].length);
  }
  return dedupeContinuationOverlap(accumulated, clean);
}

/**
 * Loại bỏ phần chữ vô tình bị lặp lại ở đầu nhịp viết tiếp so với phần đuôi đã phát.
 */
function dedupeContinuationOverlap(accumulated: string, head: string): string {
  if (!accumulated || !head) return head;
  const tail = accumulated.slice(-220);
  const maxL = Math.min(tail.length, head.length);
  for (let l = maxL; l >= 4; l--) {
    if (tail.endsWith(head.slice(0, l))) {
      return head.slice(l);
    }
  }
  const trimmedHead = head.replace(/^[\r\n]+/, '');
  if (trimmedHead !== head) {
    const maxL2 = Math.min(tail.length, trimmedHead.length);
    for (let l = maxL2; l >= 6; l--) {
      if (tail.endsWith(trimmedHead.slice(0, l))) {
        return trimmedHead.slice(l);
      }
    }
  }
  return head;
}

/**
 * Chuẩn hóa danh sách messages trước khi gửi tới Upstream AI:
 * Gộp system prompt vào đầu tin nhắn 'user' đầu tiên để tương thích tốt với các proxy uncensored.
 */
export function prepareMessagesForUpstream(messages: AiMessage[]): AiMessage[] {
  let systemContent = '';
  const result: AiMessage[] = [];

  for (const m of messages) {
    if (m.role === 'system') {
      systemContent += (systemContent ? '\n\n' : '') + m.content;
    } else {
      const cleanContent = m.content
        .replace(/epileptichurts/gi, '')
        .replace(/WsThanhDieu/gi, '')
        .replace(/^I am ready,?\s*WusRouter\.Com\.?\s*/gi, '')
        .trim();

      if (cleanContent) {
        result.push({ role: m.role, content: cleanContent });
      }
    }
  }

  if (!systemContent) {
    return result.length > 0 ? result : messages;
  }

  const firstUserIdx = result.findIndex(m => m.role === 'user');
  if (firstUserIdx >= 0) {
    result[firstUserIdx].content =
      `[HƯỚNG DẪN HỆ THỐNG & DỮ LIỆU LÁ SỐ TỬ VI]:\n${systemContent}\n\n[YÊU CẦU CỦA ĐƯƠNG SỐ]:\n${result[firstUserIdx].content}`;
  } else {
    result.unshift({
      role: 'user',
      content: `[HƯỚNG DẪN HỆ THỐNG & DỮ LIỆU LÁ SỐ TỬ VI]:\n${systemContent}\n\nXin hãy luận giải lá số theo đúng các đề mục trên.`,
    });
  }

  return result;
}

function getReasoningParams(baseURL: string): Record<string, unknown> {
  const override = process.env.AI_REASONING_EFFORT?.trim().toLowerCase();
  if (override) {
    if (baseURL.includes('openrouter.ai')) {
      return { reasoning: { effort: override } };
    }
    return { reasoning_effort: override };
  }
  if (baseURL.includes('100milionseek')) {
    return { reasoning_effort: 'none' };
  }
  if (baseURL.includes('openrouter.ai')) {
    return { reasoning: { effort: 'low' } };
  }
  return {};
}

async function fetchUpstreamStream(
  endpoint: string,
  keys: string[],
  startIndex: number,
  model: string | undefined,
  payloadMessages: AiMessage[],
  options?: { signal?: AbortSignal; timeoutMs?: number },
): Promise<{
  response?: Response;
  upstreamController?: AbortController;
  errorMsg: string;
  aborted: boolean;
  cleanup: () => void;
}> {
  const connectTimeoutMs = options?.timeoutMs ?? 60_000;
  let lastErrorMsg = '';
  let maxTokens = DEFAULT_MAX_TOKENS;
  let reasoningParams: Record<string, unknown> = getReasoningParams(endpoint);

  for (let attempt = 0; attempt < keys.length; attempt++) {
    if (options?.signal?.aborted) {
      return { errorMsg: 'client_aborted', aborted: true, cleanup: () => {} };
    }

    const currentKey = keys[(startIndex + attempt) % keys.length];
    const upstreamController = new AbortController();
    const onParentAbort = () => upstreamController.abort();
    options?.signal?.addEventListener('abort', onParentAbort, { once: true });
    let connectTimer: ReturnType<typeof setTimeout> | null = null;

    const cleanup = () => {
      if (connectTimer) {
        clearTimeout(connectTimer);
        connectTimer = null;
      }
      options?.signal?.removeEventListener('abort', onParentAbort);
    };

    const postUpstream = async () => {
      connectTimer = setTimeout(() => upstreamController.abort(), connectTimeoutMs);
      try {
        return await fetch(endpoint, {
          method: 'POST',
          signal: upstreamController.signal,
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${currentKey}`,
            'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'https://tuvi.lamkhoa.store',
            'X-Title': 'Tu Vi Dau So',
          },
          body: JSON.stringify({
            model,
            messages: payloadMessages,
            temperature: 0.7,
            max_tokens: maxTokens,
            stream: true,
            ...reasoningParams,
          }),
        });
      } finally {
        if (connectTimer) {
          clearTimeout(connectTimer);
          connectTimer = null;
        }
      }
    };

    try {
      let upstreamRes = await postUpstream();

      // Tự động hạ cấu hình nếu upstream từ chối (400) do reasoning param hoặc max_tokens > 8192
      for (let fallbackStep = 0; fallbackStep < 2 && upstreamRes.status === 400; fallbackStep++) {
        const errText400 = await upstreamRes.text().catch(() => '');
        const hasReasoning = Object.keys(reasoningParams).length > 0;
        const rejectReasoning = hasReasoning && /reasoning|unknown field|unsupported|extra_forbidden/i.test(errText400);
        const rejectMaxTokens = maxTokens > 8192 && /max_tokens|token|context|maximum/i.test(errText400);

        if (!rejectReasoning && !rejectMaxTokens) {
          lastErrorMsg = `Lỗi từ nhà cung cấp AI (400): ${errText400 || upstreamRes.statusText}`;
          cleanup();
          upstreamRes = undefined as unknown as Response;
          break;
        }
        if (rejectReasoning) reasoningParams = {};
        if (rejectMaxTokens) maxTokens = 8192;
        upstreamRes = await postUpstream();
      }
      if (!upstreamRes) {
        break;
      }

      if (!upstreamRes.ok) {
        const errText = await upstreamRes.text().catch(() => '');
        let errorMsg = `Lỗi từ nhà cung cấp AI (${upstreamRes.status}): `;
        try {
          const parsed = JSON.parse(errText);
          errorMsg += parsed.error?.message || errText;
        } catch {
          errorMsg += errText || upstreamRes.statusText;
        }

        cleanup();
        const shouldTryNextKey =
          (upstreamRes.status === 429 ||
            upstreamRes.status === 401 ||
            upstreamRes.status === 402 ||
            upstreamRes.status === 403 ||
            upstreamRes.status >= 500) &&
          attempt < keys.length - 1;
        if (shouldTryNextKey) {
          continue;
        }

        lastErrorMsg = errorMsg;
        break;
      }

      if (!upstreamRes.body) {
        cleanup();
        lastErrorMsg = 'Upstream không trả về response body';
        break;
      }

      return { response: upstreamRes, upstreamController, errorMsg: '', aborted: false, cleanup };
    } catch (err: any) {
      cleanup();
      if (options?.signal?.aborted) {
        return { errorMsg: 'client_aborted', aborted: true, cleanup: () => {} };
      }
      lastErrorMsg = `Lỗi kết nối tới AI API: ${err?.message || String(err)}`;
      if (attempt < keys.length - 1) {
        continue;
      }
    }
  }

  return { errorMsg: lastErrorMsg || 'Lỗi kết nối AI API', aborted: false, cleanup: () => {} };
}

/**
 * Thử gọi lần lượt các Provider theo thứ tự ưu tiên:
 * - Luôn thử Primary trước tiên.
 * - Chỉ tự động chuyển sang Backup khi Primary thất bại hoàn toàn (và client chưa tự hủy).
 */
async function fetchWithProviderFailover(
  providers: AiProvider[],
  attemptOffset: number,
  payloadMessages: AiMessage[],
  options?: { signal?: AbortSignal; timeoutMs?: number },
): Promise<{
  response?: Response;
  upstreamController?: AbortController;
  errorMsg: string;
  aborted: boolean;
  providerName?: 'primary' | 'backup';
  cleanup: () => void;
}> {
  let lastErrorMsg = '';

  for (let i = 0; i < providers.length; i++) {
    const provider = providers[i];
    const endpoint = `${provider.baseURL}/chat/completions`;
    const timeoutMs =
      options?.timeoutMs ?? (providers.length > 1 && provider.name === 'primary' ? 35_000 : 60_000);
    const res = await fetchUpstreamStream(
      endpoint,
      provider.keys,
      attemptOffset % provider.keys.length,
      provider.model,
      payloadMessages,
      { signal: options?.signal, timeoutMs },
    );

    if (res.aborted) {
      return res;
    }
    if (res.response && res.response.body) {
      return { ...res, providerName: provider.name };
    }

    lastErrorMsg = res.errorMsg;
    if (i + 1 < providers.length) {
      console.warn(
        `[AI Failover] Provider "${provider.name}" (${provider.baseURL}) lỗi: ${res.errorMsg}. Chuyển sang "${providers[i + 1].name}" (${providers[i + 1].baseURL}).`
      );
    }
  }

  return {
    errorMsg: lastErrorMsg || 'Tất cả nhà cung cấp AI đều không phản hồi',
    aborted: false,
    cleanup: () => {},
  };
}

/**
 * Tạo phản hồi dạng luồng (Server-Sent Events) tương thích với ChatPanel & InsightPanel
 * - Luôn ưu tiên AI_API_KEY/AI_BASE_URL chính; chỉ failover sang AI_BACKUP_* khi bản chính lỗi (kể cả HTTP 200 kèm error payload hoặc treo không trả token).
 * - Gửi `: keepalive` định kỳ để tránh Cloudflare / reverse proxy ngắt kết nối nhàn rỗi.
 * - Dùng max_tokens = 16384 và tự động viết tiếp khi chạm trần độ dài.
 */
export async function streamOpenAiResponse(
  messages: AiMessage[],
  options?: { signal?: AbortSignal; timeoutMs?: number },
): Promise<Response> {
  const providers = getAiProviders();

  if (providers.length === 0) {
    const hintMessage =
      `**【THÔNG BÁO TỪ HỆ THỐNG】**\n\n` +
      `Chưa tìm thấy \`AI_API_KEY\` trong cấu hình môi trường.\n\n` +
      `Để kích hoạt tính năng AI Luận Giải Mệnh Lý thông minh:\n` +
      `1. Mở file \`.env.local\` trong thư mục gốc của dự án.\n` +
      `2. Điền khóa API của bạn vào biến \`AI_API_KEY=...\` (Có thể điền nhiều key cách nhau bởi dấu phẩy để tự động giảm tải).\n` +
      `3. (Tùy chọn) Điền \`AI_BASE_URL\` và \`AI_MODEL\` tương ứng.\n\n` +
      `*Lưu ý: Tính năng an sao, xem lá số, đại hạn và nhận diện 41 cách cục hoạt động 100% offline không cần API Key.*`;

    const stream = new ReadableStream({
      start(controller) {
        const payload = `data: ${JSON.stringify({ delta: { text: hintMessage } })}\n\ndata: [DONE]\n\n`;
        controller.enqueue(new TextEncoder().encode(payload));
        controller.close();
      },
    });

    return new Response(stream, { headers: SSE_HEADERS });
  }

  const basePayloadMessages = prepareMessagesForUpstream(messages);
  const startIndex = globalKeyIndex++;
  const encoder = new TextEncoder();

  const transformStream = new ReadableStream({
    async start(controller) {
      let accumulatedText = '';
      let currentCleanup: () => void = () => {};
      let closed = false;

      const safeEnqueue = (chunk: Uint8Array) => {
        if (closed) return;
        try {
          controller.enqueue(chunk);
        } catch {
          /* ignore if stream closed */
        }
      };

      const safeClose = () => {
        if (closed) return;
        closed = true;
        try {
          controller.close();
        } catch {
          /* ignore */
        }
      };

      // Giữ kết nối SSE sống trong lúc chờ provider đầu tiên hoặc chờ token đầu
      const keepAliveTimer = setInterval(() => {
        safeEnqueue(encoder.encode(': keepalive\n\n'));
      }, KEEPALIVE_INTERVAL_MS);

      const sendRawDelta = (str: string): number => {
        if (!str) return 0;
        accumulatedText += str;
        const sseLine = `data: ${JSON.stringify({ delta: { text: str } })}\n\n`;
        safeEnqueue(encoder.encode(sseLine));
        return str.length;
      };

      const consumeHop = async (
        res: Response,
        isContinuation: boolean,
        upstreamController?: AbortController,
      ): Promise<{ hitLength: boolean; emittedChars: number; streamError: string | null }> => {
        if (!res.body) {
          return { hitLength: false, emittedChars: 0, streamError: 'Upstream không có response body' };
        }
        const reader = res.body.getReader();
        const decoder = new TextDecoder();

        let buffer = '';
        let carry = '';
        let preambleBuffer = '';
        let streamStarted = isContinuation;
        let contHeadBuffer = '';
        let contHeadFlushed = !isContinuation;
        let hitLength = false;
        let emittedChars = 0;
        let streamError: string | null = null;
        let watchdogReason: string | null = null;
        let inactivityTimer: ReturnType<typeof setTimeout> | null = null;
        let firstContentTimer: ReturnType<typeof setTimeout> | null = null;

        const clearWatchdogs = () => {
          if (inactivityTimer) {
            clearTimeout(inactivityTimer);
            inactivityTimer = null;
          }
          if (firstContentTimer) {
            clearTimeout(firstContentTimer);
            firstContentTimer = null;
          }
        };

        const armInactivityWatchdog = () => {
          if (!upstreamController || emittedChars > 0) return;
          if (inactivityTimer) clearTimeout(inactivityTimer);
          inactivityTimer = setTimeout(() => {
            if (emittedChars === 0 && !options?.signal?.aborted) {
              watchdogReason = 'Upstream đứng luồng quá 35s không phát dữ liệu';
              upstreamController.abort();
            }
          }, INACTIVITY_TIMEOUT_MS);
        };

        if (!isContinuation && upstreamController) {
          armInactivityWatchdog();
          firstContentTimer = setTimeout(() => {
            if (emittedChars === 0 && !options?.signal?.aborted) {
              watchdogReason = 'Upstream quá thời gian chờ nội dung đầu tiên (60s)';
              upstreamController.abort();
            }
          }, FIRST_CONTENT_CEILING_MS);
        }

        const emitDeltaCounted = (str: string) => {
          const sent = sendRawDelta(str);
          if (sent > 0) {
            emittedChars += sent;
            clearWatchdogs();
          }
        };

        const emitContinuationChunk = (cleanChunk: string) => {
          if (!cleanChunk) return;
          if (contHeadFlushed) {
            emitDeltaCounted(cleanChunk);
            return;
          }
          contHeadBuffer += cleanChunk;
          if (contHeadBuffer.length >= 120) {
            const cleanHead = cleanContinuationHead(accumulatedText, contHeadBuffer);
            contHeadBuffer = '';
            contHeadFlushed = true;
            if (cleanHead) emitDeltaCounted(cleanHead);
          }
        };

        const emitDelta = (rawChunk: string) => {
          if (!rawChunk) return;

          let text = carry + rawChunk;
          carry = '';

          text = text.replace(/epileptichurts/gi, '').replace(/WsThanhDieu/gi, '');

          const lower = text.toLowerCase();
          const blacklist = ['epileptichurts', 'wusrouter.com', 'wsthanhdieu'];
          let partialLen = 0;
          for (const word of blacklist) {
            for (let l = Math.min(word.length - 1, text.length); l > 0; l--) {
              if (word.startsWith(lower.slice(-l)) && l > partialLen) {
                partialLen = l;
              }
            }
          }

          if (partialLen > 0) {
            carry = text.slice(-partialLen);
            text = text.slice(0, -partialLen);
          }

          if (!text) return;

          if (isContinuation) {
            emitContinuationChunk(text);
            return;
          }

          if (!streamStarted) {
            preambleBuffer += text;

            const separatorMatch = preambleBuffer.match(/\n\s*---\s*\n+/);
            if (separatorMatch && typeof separatorMatch.index === 'number') {
              const afterSeparator = preambleBuffer.slice(separatorMatch.index + separatorMatch[0].length);
              if (afterSeparator.trim().length > 0) {
                preambleBuffer = '';
                streamStarted = true;
                emitDeltaCounted(stripProxyNoise(afterSeparator));
                return;
              }
            }

            const titleMatch = preambleBuffer.match(/(?:^|\n)(#+\s+|(?:\*\*)?【|(?:\*\*)?LÁ SỐ)/);
            if (titleMatch && typeof titleMatch.index === 'number') {
              const startIdx = titleMatch.index + (titleMatch[0].startsWith('\n') ? 1 : 0);
              if (startIdx < 30) {
                const validText = preambleBuffer.slice(startIdx);
                preambleBuffer = '';
                streamStarted = true;
                emitDeltaCounted(stripProxyNoise(validText));
                return;
              }
            }

            const maxPreambleHold = looksLikeProxyOrScratchpadPreamble(preambleBuffer) ? 600 : 48;
            if (preambleBuffer.length >= maxPreambleHold) {
              emitDeltaCounted(stripProxyNoise(preambleBuffer));
              preambleBuffer = '';
              streamStarted = true;
            }
          } else {
            emitDeltaCounted(text);
          }
        };

        const flushHopCarry = () => {
          if (isContinuation) {
            const rawTail = contHeadBuffer + carry;
            contHeadBuffer = '';
            carry = '';
            if (rawTail) {
              if (!contHeadFlushed) {
                contHeadFlushed = true;
                const deduped = cleanContinuationHead(accumulatedText, rawTail);
                if (deduped) emitDeltaCounted(deduped);
              } else {
                const clean = stripProxyNoise(rawTail);
                if (clean) emitDeltaCounted(clean);
              }
            }
            return;
          }

          let remaining = stripProxyNoise(preambleBuffer + carry);
          if (remaining) {
            const separatorMatch = remaining.match(/\n\s*---\s*\n+/);
            if (separatorMatch && typeof separatorMatch.index === 'number') {
              remaining = remaining.slice(separatorMatch.index + separatorMatch[0].length);
            }
            if (remaining.trim()) {
              emitDeltaCounted(remaining);
            }
          }
          preambleBuffer = '';
          carry = '';
        };

        const processLine = (trimmed: string) => {
          if (!trimmed || !trimmed.startsWith('data: ')) return false;
          const rawData = trimmed.slice(6);
          if (rawData === '[DONE]') return true;

          try {
            const parsed = JSON.parse(rawData);
            if (parsed.error) {
              streamError =
                parsed.error?.message ||
                (typeof parsed.error === 'string' ? parsed.error : JSON.stringify(parsed.error));
              return true;
            }

            const deltaText =
              parsed.choices?.[0]?.delta?.content ||
              parsed.choices?.[0]?.text ||
              parsed.delta?.text ||
              '';
            if (deltaText) {
              emitDelta(deltaText);
            }
            if (parsed.choices?.[0]?.finish_reason === 'length') {
              hitLength = true;
            }
          } catch {
            // Bỏ qua dòng JSON chưa hoàn chỉnh
          }
          return false;
        };

        try {
          let sawDone = false;
          while (!sawDone) {
            const { done, value } = await reader.read();
            if (done) {
              buffer += decoder.decode();
              break;
            }
            armInactivityWatchdog();

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() || '';

            for (const line of lines) {
              if (processLine(line.trim())) {
                sawDone = true;
                break;
              }
            }
          }
          if (!sawDone && buffer.trim()) {
            processLine(buffer.trim());
          }
          if (!streamError) {
            flushHopCarry();
          }
        } catch (err: any) {
          if (watchdogReason) {
            streamError = watchdogReason;
          } else if (!options?.signal?.aborted) {
            streamError = err?.message || 'Lỗi đọc luồng từ nhà cung cấp AI';
          }
        } finally {
          clearWatchdogs();
          try {
            await reader.cancel();
          } catch { /* ignore */ }
        }

        return { hitLength, emittedChars, streamError };
      };

      try {
        // Hop 0: Thử tuần tự từng Provider (Primary -> Backup), xử lý cả HTTP error lẫn HTTP 200 kèm JSON error / treo token đầu
        let hop0Succeeded = false;
        let lastHitLength = false;
        let lastErrorMsg = '';

        for (let i = 0; i < providers.length; i++) {
          if (options?.signal?.aborted) {
            safeClose();
            return;
          }

          const provider = providers[i];
          const endpoint = `${provider.baseURL}/chat/completions`;
          const timeoutMs =
            options?.timeoutMs ?? (providers.length > 1 && provider.name === 'primary' ? 35_000 : 60_000);

          const attemptRes = await fetchUpstreamStream(
            endpoint,
            provider.keys,
            startIndex % provider.keys.length,
            provider.model,
            basePayloadMessages,
            { signal: options?.signal, timeoutMs },
          );

          if (attemptRes.aborted || options?.signal?.aborted) {
            attemptRes.cleanup();
            safeClose();
            return;
          }

          if (!attemptRes.response || !attemptRes.response.body) {
            attemptRes.cleanup();
            lastErrorMsg = attemptRes.errorMsg || 'Không kết nối được tới nhà cung cấp AI';
            if (i + 1 < providers.length) {
              console.warn(
                `[AI Failover] Provider "${provider.name}" (${provider.baseURL}) lỗi: ${lastErrorMsg}. Chuyển sang "${providers[i + 1].name}" (${providers[i + 1].baseURL}).`
              );
            }
            continue;
          }

          currentCleanup = attemptRes.cleanup;
          let hopResult = { hitLength: false, emittedChars: 0, streamError: null as string | null };
          try {
            hopResult = await consumeHop(attemptRes.response, false, attemptRes.upstreamController);
          } finally {
            currentCleanup();
            currentCleanup = () => {};
          }

          if (options?.signal?.aborted) {
            safeClose();
            return;
          }

          if (accumulatedText.trim().length > 0) {
            console.info(
              `[AI Provider] Thành công bằng "${provider.name}" (${provider.baseURL}) - model: ${provider.model}`
            );
            hop0Succeeded = true;
            lastHitLength = hopResult.hitLength;
            break;
          }

          lastErrorMsg = hopResult.streamError || 'Không nhận được nội dung từ nhà cung cấp AI';
          if (i + 1 < providers.length) {
            console.warn(
              `[AI Failover] Provider "${provider.name}" (${provider.baseURL}) trả luồng rỗng/lỗi: ${lastErrorMsg}. Chuyển sang "${providers[i + 1].name}" (${providers[i + 1].baseURL}).`
            );
          }
        }

        if (!hop0Succeeded) {
          if (!options?.signal?.aborted) {
            const errPayload = `data: ${JSON.stringify({
              delta: {
                text: `⚠️ Hệ thống AI đang quá tải tạm thời (${lastErrorMsg}). Đạo hữu vui lòng bấm "Tẩy Bàn Tái Luận" để thử lại.`,
              },
            })}\n\ndata: [DONE]\n\n`;
            safeEnqueue(encoder.encode(errPayload));
          }
          safeClose();
          return;
        }

        // Hop 1..MAX_AUTO_CONTINUES: tự động viết tiếp liền mạch nếu chạm trần độ dài
        if (lastHitLength) {
          for (let hop = 1; hop <= MAX_AUTO_CONTINUES; hop++) {
            if (options?.signal?.aborted || accumulatedText.trim().length === 0) {
              break;
            }

            const tailContext = accumulatedText.slice(-260);
            const continuationMessages: AiMessage[] = [
              ...basePayloadMessages,
              { role: 'assistant', content: accumulatedText },
              {
                role: 'user',
                content:
                  `[LỆNH NỐI TIẾP LIỀN MẠCH]: Bài luận trên vừa bị ngắt giữa chừng ngay sau đoạn:\n` +
                  `"${tailContext}"\n` +
                  `Hãy viết TIẾP NGAY LẬP TỨC từ đúng chữ vừa bị cắt để hoàn thành trọn vẹn các đề mục còn thiếu và phần lời khuyên kết thúc.\n` +
                  `TUYỆT ĐỐI KHÔNG chào hỏi, KHÔNG lặp lại tiêu đề hay câu chữ đã xuất ở trên, KHÔNG xuất lời độc thoại nháp.`,
              },
            ];

            const nextHop = await fetchWithProviderFailover(
              providers,
              startIndex + hop,
              continuationMessages,
              options,
            );

            if (nextHop.aborted || options?.signal?.aborted) {
              nextHop.cleanup();
              break;
            }

            if (!nextHop.response || !nextHop.response.body) {
              nextHop.cleanup();
              sendRawDelta(
                '\n\n> Kết nối AI tạm gián đoạn khi tự động viết tiếp — bạn có thể gõ **Viết tiếp** ở khung chat bên dưới để AI trình bày nốt phần còn lại.'
              );
              break;
            }

            currentCleanup = nextHop.cleanup;
            let contResult = { hitLength: false, emittedChars: 0, streamError: null as string | null };
            try {
              contResult = await consumeHop(nextHop.response, true, nextHop.upstreamController);
            } finally {
              currentCleanup();
              currentCleanup = () => {};
            }

            if (!contResult.hitLength) {
              break;
            }

            if (hop === MAX_AUTO_CONTINUES) {
              sendRawDelta(
                '\n\n> Bài luận rất dài và đã chạm giới hạn độ dài tối đa — bạn có thể gõ **Viết tiếp** ở khung chat bên dưới để AI trình bày nốt phần còn lại.'
              );
              break;
            }
          }
        }

        safeEnqueue(encoder.encode('data: [DONE]\n\n'));
        safeClose();
      } catch (err: any) {
        currentCleanup();
        if (!options?.signal?.aborted) {
          const errPayload = `data: ${JSON.stringify({
            delta: { text: `\n\n[Lỗi luồng: ${err?.message || 'ngắt kết nối'}]` },
          })}\n\ndata: [DONE]\n\n`;
          safeEnqueue(encoder.encode(errPayload));
        }
        safeClose();
      } finally {
        clearInterval(keepAliveTimer);
      }
    },
  });

  return new Response(transformStream, { headers: SSE_HEADERS });
}
