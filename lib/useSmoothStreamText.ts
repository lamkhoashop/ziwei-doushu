'use client';

import { useEffect, useRef, useState } from 'react';

export interface UseSmoothStreamTextOptions {
  onProgress?: () => void;
}

/**
 * Làm mượt luồng chữ AI theo kiểu đánh máy (typewriter) với tốc độ thích ứng:
 * - Các tin nhắn lịch sử / khôi phục từ cache (`streaming = false` ngay lúc mount) hiển thị đầy đủ tức thì, không chạy lại hiệu ứng.
 * - Khi đang stream (`streaming = true`), tự động điều chỉnh nhịp đánh chữ (~58–360 ký tự/giây tùy lượng chữ chờ) để luôn trôi chảy từng chữ mà không bị trễ xa.
 * - Sau khi stream kết thúc (`streaming = false`), tiếp tục gõ nốt phần chữ còn lại mượt mà thay vì nhảy đột ngột.
 */
export function useSmoothStreamText(
  fullText: string,
  streaming: boolean,
  options?: UseSmoothStreamTextOptions,
): { displayedText: string; isTyping: boolean } {
  const safeText = fullText || '';
  const [displayedLen, setDisplayedLen] = useState<number>(() =>
    streaming ? 0 : safeText.length,
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const displayedLenRef = useRef<number>(displayedLen);
  const fullTextRef = useRef<string>(safeText);
  const streamingRef = useRef<boolean>(streaming);
  const carryRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number | null>(null);
  const hasStreamedRef = useRef<boolean>(streaming);
  const onProgressRef = useRef<(() => void) | undefined>(options?.onProgress);

  onProgressRef.current = options?.onProgress;
  fullTextRef.current = safeText;
  streamingRef.current = streaming;
  if (streaming) {
    hasStreamedRef.current = true;
  }

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Reset ngay khi văn bản bị xóa / đổi sang câu trả lời mới ngắn hơn
  useEffect(() => {
    if (safeText.length < displayedLenRef.current) {
      const next = streaming ? 0 : safeText.length;
      displayedLenRef.current = next;
      carryRef.current = 0;
      setDisplayedLen(next);
      return;
    }

    // Tin nhắn tĩnh / khôi phục cache chưa từng stream -> hiển thị ngay 100%
    if (!streaming && !hasStreamedRef.current && displayedLenRef.current !== safeText.length) {
      displayedLenRef.current = safeText.length;
      carryRef.current = 0;
      setDisplayedLen(safeText.length);
    }
  }, [safeText.length, streaming]);

  useEffect(() => {
    if (prefersReducedMotion) {
      displayedLenRef.current = safeText.length;
      setDisplayedLen(safeText.length);
      return;
    }

    // Nếu là lịch sử tĩnh và đã bắt kịp -> không cần chạy vòng RAF
    if (!streaming && !hasStreamedRef.current) {
      return;
    }

    if (displayedLenRef.current >= safeText.length) {
      return;
    }

    lastTsRef.current = null;

    const tick = (ts: number) => {
      const prevTs = lastTsRef.current ?? ts;
      lastTsRef.current = ts;
      const dt = Math.min(Math.max(ts - prevTs, 0), 64) / 1000;

      const targetText = fullTextRef.current;
      const curLen = displayedLenRef.current;
      const backlog = targetText.length - curLen;

      if (backlog <= 0) {
        rafRef.current = null;
        return;
      }

      const charsPerSec = streamingRef.current
        ? Math.min(360, Math.max(58, 52 + backlog * 1.1))
        : Math.min(480, Math.max(140, 90 + backlog * 2.4));

      carryRef.current += charsPerSec * dt;
      const step = Math.floor(carryRef.current);

      if (step > 0) {
        carryRef.current -= step;
        let nextLen = Math.min(targetText.length, curLen + step);

        // Tránh cắt đôi UTF-16 surrogate pair
        if (nextLen > 0 && nextLen < targetText.length) {
          const code = targetText.charCodeAt(nextLen - 1);
          if (code >= 0xd800 && code <= 0xdbff) {
            nextLen = Math.min(targetText.length, nextLen + 1);
          }
        }

        // Tránh nháy dấu `*` đơn lẻ ngay trước `**` markdown
        if (
          nextLen > 0 &&
          nextLen < targetText.length &&
          targetText[nextLen - 1] === '*' &&
          targetText[nextLen] === '*'
        ) {
          nextLen = Math.min(targetText.length, nextLen + 1);
        }

        displayedLenRef.current = nextLen;
        setDisplayedLen(nextLen);
        onProgressRef.current?.();
      }

      if (displayedLenRef.current < targetText.length) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [safeText, streaming, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return { displayedText: safeText, isTyping: streaming };
  }

  const effectiveLen = Math.min(displayedLen, safeText.length);
  return {
    displayedText: safeText.slice(0, effectiveLen),
    isTyping: streaming || effectiveLen < safeText.length,
  };
}
