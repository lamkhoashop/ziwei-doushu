'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error boundary:', error);
  }, [error]);

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 py-12"
      style={{
        background: 'var(--bg-0)',
        color: 'var(--t-text)',
        fontFamily: 'var(--font-sans)',
      }}
    >
      <div
        className="max-w-lg w-full p-7 sm:p-9 rounded-2xl border text-center"
        style={{
          background: 'var(--t-card)',
          borderColor: 'var(--t-border)',
        }}
      >
        <div
          className="w-12 h-12 rounded-full border mx-auto mb-4 flex items-center justify-center text-2xl"
          style={{ borderColor: 'var(--t-gold)', color: 'var(--t-gold)', background: 'var(--ac-bg)' }}
        >
          ⚠
        </div>
        <p className="text-[11px] uppercase tracking-[0.26em] mb-2" style={{ color: 'var(--t-gold)' }}>
          Sự Cố Tạm Thời
        </p>
        <h1
          className="text-2xl font-bold mb-3"
          style={{ color: 'var(--t-text)', fontFamily: 'var(--font-serif)' }}
        >
          Đã Xảy Ra Lỗi Hiển Thị
        </h1>
        <p className="text-sm leading-relaxed mb-7" style={{ color: 'var(--t-faint)' }}>
          Hệ thống vừa gặp trục trặc nhỏ khi tải trang này. Vui lòng thử tải lại hoặc quay về trang chủ.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="px-5 py-2.5 rounded-full text-sm font-medium border cursor-pointer"
            style={{
              borderColor: 'var(--t-gold)',
              background: 'var(--t-gold)',
              color: '#0D0D0B',
            }}
          >
            Thử Tải Lại
          </button>
          <Link
            href="/"
            className="px-5 py-2.5 rounded-full text-sm border"
            style={{
              borderColor: 'var(--t-border)',
              background: 'var(--t-surface)',
              color: 'var(--t-text)',
            }}
          >
            Về Trang Chủ
          </Link>
        </div>
      </div>
    </div>
  );
}
