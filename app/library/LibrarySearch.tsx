'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';

export default function LibrarySearch({ initialQuery = '' }: { initialQuery?: string }) {
  const [q, setQ] = useState(initialQuery);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const submit = () => {
    const query = q.trim();
    if (!query) return;
    startTransition(() => {
      router.push(`/library/search?q=${encodeURIComponent(query)}`);
    });
  };

  return (
    <div
      className="flex items-center gap-2 p-1.5 rounded-xl border shadow-sm"
      style={{
        background: 'var(--t-card)',
        borderColor: 'var(--t-border)',
      }}
    >
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && submit()}
        placeholder="Tra cứu khẩu quyết cổ thư (vd: Thất Sát Triều Đẩu, Song Lộc, Hóa Kỵ)..."
        aria-label="Từ khóa tìm kiếm cổ thư"
        className="flex-1 px-3.5 py-2.5 bg-transparent border-none outline-none text-sm"
        style={{
          color: 'var(--t-text)',
        }}
      />
      <button
        type="button"
        onClick={submit}
        disabled={isPending || !q.trim()}
        className="px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border transition-opacity shrink-0"
        style={{
          borderColor: 'var(--t-gold)',
          background: 'var(--t-gold)',
          color: '#0D0D0B',
          cursor: q.trim() ? 'pointer' : 'not-allowed',
          opacity: q.trim() ? 1 : 0.45,
        }}
      >
        {isPending ? 'Đang tìm...' : 'Tìm Kiếm'}
      </button>
    </div>
  );
}
