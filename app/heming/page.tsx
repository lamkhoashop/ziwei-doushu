'use client';
import { useState, useCallback, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import BirthForm, { type BirthFormState } from '@/components/BirthForm';
import StarField from '@/components/StarField';
import ProfileBookModal from '@/components/ProfileBookModal';
import { formToBirthInfo } from '@/lib/ziwei/share';
import { generateChart as buildChart } from '@/lib/ziwei/algorithm';
import { getSavedProfiles } from '@/lib/ziwei/profiles';
import type { BirthInfo, ZiweiChart } from '@/lib/ziwei/types';
import { useTheme } from '@/components/ThemeProvider';
import { copyToClipboard } from '@/lib/clipboard';
import { useSmoothStreamText } from '@/lib/useSmoothStreamText';

function birthInfoToFormState(info: BirthInfo): Partial<BirthFormState> {
  return {
    name: info.name ?? '',
    year: String(info.year),
    month: String(info.month),
    day: String(info.day),
    clockHour: String((info.hour ?? 0) * 2),
    clockMinute: '0',
    unknownTime: false,
    province: info.province ?? 'Việt Nam',
    city: info.city ?? 'TP. Hồ Chí Minh',
    longitude: info.longitude ?? 106.66,
    gender: info.gender,
  };
}

// ─── AiContent Renderer ────────────────────────────────────
function AiContent({ text, streaming }: { text: string; streaming?: boolean }) {
  const { displayedText, isTyping } = useSmoothStreamText(text, Boolean(streaming));
  const lines = displayedText.split('\n');
  let lastContentLineIdx = -1;
  for (let idx = lines.length - 1; idx >= 0; idx--) {
    if (lines[idx].trim() !== '') {
      lastContentLineIdx = idx;
      break;
    }
  }
  const typingCaret = isTyping ? (
    <span
      aria-hidden="true"
      className="inline-block w-[2px] h-[14px] ml-0.5 align-middle rounded-full animate-ziwei-caret"
      style={{ background: 'var(--ac)' }}
    />
  ) : null;

  return (
    <div className="select-text" style={{ display: 'flex', flexDirection: 'column', gap: '4px', WebkitUserSelect: 'text', userSelect: 'text' }}>
      {lines.map((line, i) => {
        const showCaretHere = Boolean(typingCaret && i === lastContentLineIdx);
        const sectionMatch = line.match(/^\*\*【(.+?)】\*\*$/);
        if (sectionMatch) {
          return (
            <div key={i} style={{ paddingTop: i === 0 ? 0 : '14px', paddingBottom: '4px' }}>
              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--ac)', letterSpacing: '0.04em' }}>
                【{sectionMatch[1]}】{showCaretHere && typingCaret}
              </span>
            </div>
          );
        }
        if (line.trim() === '') return <div key={i} style={{ height: '4px' }} />;
        const parts = line.split(/\*\*(.+?)\*\*/);
        return (
          <div key={i} style={{ fontSize: '13px', lineHeight: 1.75, color: 'var(--tx-2)' }}>
            {parts.map((part, j) =>
              j % 2 === 0
                ? part
                : <strong key={j} style={{ fontWeight: 500, color: 'var(--tx-0)' }}>{part}</strong>
            )}
            {showCaretHere && typingCaret}
          </div>
        );
      })}
      {isTyping && lastContentLineIdx === -1 && typingCaret}
    </div>
  );
}

export default function HemingPage() {
  const router = useRouter();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  // ─── Trạng thái hai lá số ────────────────────────────────
  const [chartA, setChartA] = useState<ZiweiChart | null>(null);
  const [chartB, setChartB] = useState<ZiweiChart | null>(null);
  const [formA, setFormA] = useState<BirthFormState | null>(null);
  const [formB, setFormB] = useState<BirthFormState | null>(null);

  // ─── AI Hợp bàn trạng thái ───────────────────────────────
  const [analysis, setAnalysis] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [question, setQuestion] = useState('');
  const [analysisError, setAnalysisError] = useState(false);
  const [apiMissing, setApiMissing] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [copiedHeming, setCopiedHeming] = useState(false);
  const [profileSlot, setProfileSlot] = useState<'A' | 'B' | null>(null);
  const [initialFormA, setInitialFormA] = useState<Partial<BirthFormState> | undefined>(undefined);
  const [initialFormB, setInitialFormB] = useState<Partial<BirthFormState> | undefined>(undefined);
  const [formAKey, setFormAKey] = useState(0);
  const [formBKey, setFormBKey] = useState(0);
  const [savedCount, setSavedCount] = useState(0);
  const analysisRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSavedCount(getSavedProfiles().length);
  }, [profileSlot]);

  // ─── An sao nội bộ ───────────────────────────────────────
  const generateChart = useCallback(async (info: BirthInfo): Promise<ZiweiChart | null> => {
    try {
      return buildChart(info);
    } catch {
      return null;
    }
  }, []);

  // 表单是否填齐
  const isFormReady = (f: BirthFormState | null): boolean =>
    !!(f && f.year && f.month && f.day && f.gender && (f.unknownTime || (f.clockHour !== '' && f.clockMinute !== '')));

  // ─── Luận giải Song bàn đối chiếu ─────────────────────────
  const runAnalysis = useCallback(async (q?: string) => {
    setFormError(null);
    if (!isFormReady(formA) || !isFormReady(formB)) {
      setFormError('Vui lòng điền đầy đủ thông tin sinh thần của cả 2 bên (A và B)');
      return;
    }
    setAnalyzing(true);
    setAnalysis('');
    setAnalysisError(false);
    setApiMissing(false);

    try {
      // 每次按当前表单起盘，避免编辑出生信息后复用旧盘。
      const [cA, cB] = await Promise.all([
        generateChart(formToBirthInfo(formA!)),
        generateChart(formToBirthInfo(formB!)),
      ]);
      if (!cA || !cB) {
        setAnalysisError(true);
        setAnalyzing(false);
        return;
      }
      setChartA(cA);
      setChartB(cB);

      const storedVip = typeof localStorage !== 'undefined' ? localStorage.getItem('ziwei_vip') || undefined : undefined;
      const storedExp = typeof localStorage !== 'undefined' ? Number(localStorage.getItem('ziwei_vip_exp')) || undefined : undefined;
      const validVip = storedVip && (!storedExp || Date.now() < storedExp) ? storedVip : undefined;

      const res = await fetch('/api/heming', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(validVip ? { 'x-vip-key': validVip, 'x-vip-exp': String(storedExp) } : {}),
        },
        body: JSON.stringify({
          chartA: cA,
          chartB: cB,
          question: q ?? undefined,
          vipKey: validVip,
          vipExp: storedExp,
        }),
      });
      if (res.status === 404) { setApiMissing(true); throw new Error('api-missing'); }
      if (!res.ok || !res.body) throw new Error();

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let text = '';
      let pendingLine = '';

      const handleLine = (rawLine: string) => {
        const line = rawLine.endsWith('\r') ? rawLine.slice(0, -1) : rawLine;
        if (!line.startsWith('data: ')) return false;
        const data = line.slice(6);
        if (data === '[DONE]') return true;
        try {
          const parsed = JSON.parse(data);
          if (parsed.type === 'vip') return false;
          if (parsed.type === 'queue') {
            setAnalysis(
              `🍵 **Đang xếp hàng chờ luận giải (${parsed.position ?? 1}):**\n\n*${
                parsed.message || 'Hệ thống đang xử lý lượt trước, kính mời bạn đợi trong giây lát...'
              }*`
            );
            return false;
          }
          if (parsed.type === 'start') {
            text = '';
            setAnalysis('');
            return false;
          }
          const delta = parsed.delta?.text ?? parsed.text ?? parsed.choices?.[0]?.delta?.content ?? '';
          if (delta) {
            text += delta;
            setAnalysis(text);
          }
        } catch { /* skip */ }
        return false;
      };

      let streamDone = false;
      while (!streamDone) {
        const { done, value } = await reader.read();
        if (done) {
          pendingLine += decoder.decode();
          break;
        }
        pendingLine += decoder.decode(value, { stream: true });
        const lines = pendingLine.split('\n');
        pendingLine = lines.pop() ?? '';
        for (const rawLine of lines) {
          if (handleLine(rawLine)) {
            streamDone = true;
            break;
          }
        }
      }
      if (!streamDone && pendingLine) {
        handleLine(pendingLine);
      }
      // scroll to analysis
      setTimeout(() => analysisRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    } catch {
      setAnalysisError(true);
    } finally {
      setAnalyzing(false);
    }
  }, [formA, formB, generateChart]);

  const cardStyle = {
    background: isDark ? 'rgba(12,18,32,0.82)' : 'rgba(255,253,247,0.92)',
    border: `1px solid ${isDark ? 'rgba(212,168,67,0.28)' : 'rgba(184,146,42,0.3)'}`,
    borderRadius: '18px',
    padding: '20px',
    boxShadow: isDark ? '0 10px 35px rgba(0,0,0,0.45)' : '0 8px 28px rgba(120,53,15,0.08)',
    backdropFilter: 'blur(12px)',
  };

  const labelStyle = {
    fontSize: '11px', letterSpacing: '0.18em', color: isDark ? '#FEF08A' : '#92400E',
    display: 'inline-block', fontWeight: 700,
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden" style={{ background: 'var(--bg-0)', color: 'var(--t-text)' }}>
      <StarField />

      {/* ── Top Bar đồng bộ Cổ Phong ── */}
      <header
        className="relative z-20 flex items-center justify-between px-3 sm:px-8 py-2.5 sm:py-3.5 border-b"
        style={{ borderColor: 'var(--t-border)', background: isDark ? 'rgba(2,8,16,0.85)' : 'rgba(245,239,224,0.88)', backdropFilter: 'blur(12px)' }}
      >
        <Link href="/" className="flex items-center gap-2 text-decoration-none group shrink-0 whitespace-nowrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/icon.svg"
            alt="Bát Quái"
            className="w-5 h-5 sm:w-6 sm:h-6 rounded-full shadow-[0_0_10px_rgba(212,168,67,0.45)] group-hover:rotate-180 transition-transform duration-700 select-none"
          />
          <span className="text-xs sm:text-sm font-bold tracking-[0.16em] sm:tracking-[0.28em] font-mystic" style={{ color: 'var(--t-gold)' }}>
            TỬ VI ĐẨU SỐ
          </span>
        </Link>

        <div className="hidden md:block text-xs font-mystic tracking-[0.22em] font-semibold" style={{ color: isDark ? '#FEF08A' : '#78350F' }}>
          ☯ HỢP SỐ · SONG BÀN ĐỐI CHIẾU
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <Link
            href="/knowledge"
            className="text-xs px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border transition-all whitespace-nowrap"
            style={{ borderColor: 'var(--t-border)', color: isDark ? 'var(--t-faint)' : '#57534E', textDecoration: 'none' }}
          >
            Kiến Thức
          </Link>
          <Link
            href="/chart"
            className="text-xs px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full border font-mystic font-semibold transition-all whitespace-nowrap"
            style={{
              borderColor: isDark ? 'rgba(254,240,138,0.4)' : 'rgba(184,146,42,0.5)',
              color: isDark ? '#FEF08A' : '#78350F',
              background: isDark ? 'rgba(212,168,67,0.12)' : 'rgba(254,243,199,0.5)',
              textDecoration: 'none',
            }}
          >
            Lập Lá Số →
          </Link>
        </div>
      </header>

      <div className="relative z-10" style={{ maxWidth: '1120px', margin: '0 auto', padding: '32px 16px 80px' }}>
        {/* Banner Tiêu đề */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div className="text-[10px] tracking-[0.35em] uppercase mb-2 font-mystic" style={{ color: 'var(--t-gold)', opacity: 0.85 }}>
            ✦ Song Bàn Hợp Hôn &amp; Cộng Tác ✦
          </div>
          <h1 className="font-mystic font-bold mb-2" style={{ fontSize: 'clamp(22px, 3vw, 30px)', letterSpacing: '0.08em', color: isDark ? '#FEF08A' : '#78350F' }}>
            HỢP SỐ TỬ VI · SONG BÀN ĐỐI CHIẾU
          </h1>
          <p className="text-xs sm:text-sm max-w-[660px] mx-auto leading-relaxed" style={{ color: isDark ? 'var(--t-faint)' : '#57534E' }}>
            Đối chiếu lá số 2 người theo lý pháp Thiên Kỷ Nghê Hải Hà: Phân tích cộng hưởng tính cách,
            hợp hôn tình duyên, tương trợ tài lộc và khả năng hợp tác sự nghiệp.
          </p>
        </div>

        {/* Biểu mẫu 2 cột */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}
          className="heming-grid">
          {/* Bên A */}
          <div style={cardStyle}>
            <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b" style={{ borderColor: isDark ? 'rgba(212,168,67,0.18)' : 'rgba(184,146,42,0.22)' }}>
              <span className="font-mystic" style={labelStyle}>☯ BÊN THỨ NHẤT — LÁ SỐ A</span>
              <button
                type="button"
                onClick={() => setProfileSlot('A')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-mystic font-semibold cursor-pointer transition-all hover:scale-105"
                style={{
                  borderColor: isDark ? 'rgba(254,240,138,0.35)' : 'rgba(184,146,42,0.45)',
                  background: isDark ? 'rgba(212,168,67,0.12)' : 'rgba(254,243,199,0.65)',
                  color: isDark ? '#FEF08A' : '#78350F',
                }}
              >
                <span>📜</span>
                <span>Chọn từ Sổ Tay{savedCount > 0 ? ` (${savedCount})` : ''}</span>
              </button>
            </div>
            <BirthForm
              key={`formA-${formAKey}`}
              hideSubmit
              initialData={initialFormA}
              onSubmit={() => {}}
              onFormSave={setFormA}
            />
          </div>

          {/* Bên B */}
          <div style={cardStyle}>
            <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b" style={{ borderColor: isDark ? 'rgba(212,168,67,0.18)' : 'rgba(184,146,42,0.22)' }}>
              <span className="font-mystic" style={labelStyle}>☯ BÊN THỨ HAI — LÁ SỐ B</span>
              <button
                type="button"
                onClick={() => setProfileSlot('B')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-mystic font-semibold cursor-pointer transition-all hover:scale-105"
                style={{
                  borderColor: isDark ? 'rgba(254,240,138,0.35)' : 'rgba(184,146,42,0.45)',
                  background: isDark ? 'rgba(212,168,67,0.12)' : 'rgba(254,243,199,0.65)',
                  color: isDark ? '#FEF08A' : '#78350F',
                }}
              >
                <span>📜</span>
                <span>Chọn từ Sổ Tay{savedCount > 0 ? ` (${savedCount})` : ''}</span>
              </button>
            </div>
            <BirthForm
              key={`formB-${formBKey}`}
              hideSubmit
              initialData={initialFormB}
              onSubmit={() => {}}
              onFormSave={setFormB}
            />
          </div>
        </div>

        {/* ═══ Khung kết quả Hợp bàn ════════════════ */}
        <div ref={analysisRef} style={{
          ...cardStyle,
          minHeight: '300px',
          padding: '28px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: (!analysis && !analyzing) ? 'center' : 'flex-start',
        }}>
          {/* Tiêu đề mục */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: (analysis || analyzing) ? '20px' : '24px' }}>
            <span style={{ color: 'var(--t-gold)' }}>✦</span>
            <span className="font-mystic" style={{ fontSize: '12px', letterSpacing: '0.22em', color: isDark ? '#FEF08A' : '#78350F', fontWeight: 700 }}>
              KẾT QUẢ HỢP SỐ · ĐỐI CHIẾU SONG BÀN
            </span>
          </div>

          {/* Chưa chạy */}
          {!analysis && !analyzing && (
            <div style={{ textAlign: 'center', padding: '24px 0' }}>
              <div style={{ fontSize: '13px', color: isDark ? 'var(--t-faint)' : '#57534E', marginBottom: '24px', lineHeight: 1.8 }}>
                Điền đầy đủ thông tin sinh thần của cả 2 bên (hoặc chọn nhanh từ <strong>Sổ Tay Bản Mệnh</strong>), sau đó nhấn nút bên dưới.<br />
                Hệ thống AI Agent Mệnh Lý sẽ tự động an sao và phân tích chi tiết độ hòa hợp.
              </div>
              <button
                type="button"
                onClick={() => runAnalysis()}
                className="font-mystic hover:scale-[1.02] active:scale-[0.98] transition-all"
                style={{
                  padding: '14px 40px',
                  borderRadius: '999px',
                  border: isDark ? '1px solid rgba(254,240,138,0.75)' : '1px solid #92400E',
                  background: isDark
                    ? 'linear-gradient(145deg, #FDE68A 0%, #D4A843 50%, #92400E 100%)'
                    : 'linear-gradient(145deg, #FFFBEB 0%, #FBBF24 50%, #D97706 100%)',
                  color: isDark ? '#1C1917' : '#451A03',
                  fontSize: '13.5px',
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  cursor: 'pointer',
                  boxShadow: isDark
                    ? '0 4px 18px rgba(212,168,67,0.4)'
                    : '0 4px 14px rgba(180,83,9,0.28)',
                }}
              >
                ☯ BẮT ĐẦU PHÂN TÍCH HỢP SỐ
              </button>
              {formError && (
                <div style={{ marginTop: '18px', fontSize: '13px', color: '#f87171', fontWeight: 500 }}>
                  ⚠️ {formError}
                </div>
              )}
            </div>
          )}

          {analyzing && !analysis && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '40px 0', color: 'var(--tx-3)', fontSize: '13px' }}>
              <div style={{
                width: '16px', height: '16px',
                border: '2px solid var(--bdr-med)', borderTopColor: 'var(--ac)',
                borderRadius: '50%', animation: 'spin 0.8s linear infinite',
              }} />
              Đang đối chiếu song bàn và suy diễn tương tác âm dương ngũ hành…
            </div>
          )}

          {analysis && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
                <button
                  type="button"
                  onClick={async () => {
                    const success = await copyToClipboard(analysis);
                    if (success) {
                      setCopiedHeming(true);
                      setTimeout(() => setCopiedHeming(false), 2000);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mystic font-semibold tracking-wider cursor-pointer border select-none transition-all"
                  style={{
                    borderColor: copiedHeming ? 'rgba(16,185,129,0.6)' : 'var(--ac-bdr)',
                    background: copiedHeming ? 'rgba(16,185,129,0.15)' : 'var(--ac-bg)',
                    color: copiedHeming ? '#10B981' : 'var(--ac)',
                  }}
                >
                  <span>{copiedHeming ? '✓' : '📋'}</span>
                  <span>{copiedHeming ? 'Đã sao chép' : 'Sao chép luận giải'}</span>
                </button>
              </div>
              <AiContent text={analysis} streaming={analyzing} />
            </div>
          )}

          {analysisError && !apiMissing && (
            <div style={{ padding: '14px 18px', borderRadius: '10px', border: '1px solid #f87171', background: 'rgba(248,113,113,0.08)', fontSize: '13px', color: '#f87171', marginTop: '12px' }}>
              Phân tích tạm thời chưa khả dụng, vui lòng kiểm tra API Key và thử lại.
            </div>
          )}
          {apiMissing && (
            <div style={{ padding: '14px 18px', borderRadius: '10px', border: '1px solid #f87171', background: 'rgba(248,113,113,0.08)', fontSize: '13px', color: '#f87171', marginTop: '12px' }}>
              Tính năng Luận giải Hợp hôn đang được bảo trì hoặc chưa cấu hình API.
            </div>
          )}
        </div>

        {/* ═══ Chat hỏi thêm về hợp số ═══════════ */}
        {analysis && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
            <div style={{ fontSize: '11px', letterSpacing: '0.1em', color: 'var(--tx-3)', marginBottom: '4px', fontWeight: 600 }}>
              HỎI THÊM VỀ MỐI QUAN HỆ NÀY
            </div>

            {/* Câu hỏi nhanh */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {[
                'Độ hòa hợp tình cảm ra sao?',
                'Có phù hợp để hợp tác làm ăn?',
                'Kết hôn với nhau cần lưu ý gì?',
                'Mặt nào dễ xảy ra mâu thuẫn nhất?',
                'Tài vận hai bên có bổ trợ cho nhau?',
              ].map(q => (
                <button
                  key={q}
                  onClick={() => { setQuestion(q); runAnalysis(q); }}
                  disabled={analyzing}
                  style={{
                    fontSize: '12px', padding: '6px 14px',
                    borderRadius: 'var(--r-pill)',
                    border: '1px solid var(--bdr-med)',
                    background: 'transparent', color: 'var(--tx-2)',
                    cursor: analyzing ? 'not-allowed' : 'pointer',
                    opacity: analyzing ? 0.5 : 1,
                    transition: 'border-color 0.15s',
                  }}
                  onMouseEnter={e => { if (!analyzing) (e.currentTarget as HTMLElement).style.borderColor = 'var(--ac-bdr)'; }}
                  onMouseLeave={e => { if (!analyzing) (e.currentTarget as HTMLElement).style.borderColor = 'var(--bdr-med)'; }}
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Hộp nhập câu hỏi */}
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="text"
                value={question}
                onChange={e => setQuestion(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !analyzing) runAnalysis(question || undefined); }}
                placeholder="Nhập câu hỏi thêm, ví dụ: Những năm nào dễ xảy ra bất đồng?..."
                disabled={analyzing}
                className="input-base"
                style={{ fontSize: '13px', flex: 1 }}
              />
              <button
                onClick={() => runAnalysis(question || undefined)}
                disabled={analyzing}
                style={{
                  padding: '10px 24px', borderRadius: 'var(--r-sm)', border: 'none',
                  background: analyzing ? 'var(--bg-2)' : 'var(--ac)',
                  color: analyzing ? 'var(--tx-3)' : '#1a1000',
                  fontSize: '13px', fontWeight: 600,
                  cursor: analyzing ? 'not-allowed' : 'pointer',
                  transition: 'all 0.15s', whiteSpace: 'nowrap',
                }}
              >
                {analyzing ? 'Đang hỏi…' : 'Gửi câu hỏi'}
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 820px) {
          .heming-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* Modal chọn hồ sơ nhanh từ Sổ Tay Bản Mệnh */}
      <ProfileBookModal
        open={profileSlot !== null}
        onClose={() => setProfileSlot(null)}
        onSelectProfile={(info) => {
          const mapped = birthInfoToFormState(info);
          if (profileSlot === 'A') {
            setInitialFormA(mapped);
            setFormAKey(k => k + 1);
          } else if (profileSlot === 'B') {
            setInitialFormB(mapped);
            setFormBKey(k => k + 1);
          }
          setProfileSlot(null);
        }}
      />
    </div>
  );
}
