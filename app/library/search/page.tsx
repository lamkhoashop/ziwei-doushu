/**
 * /library/search?q=xxx — Kết quả tìm kiếm Tàng Thư Cổ Điển (Việt hóa)
 */

import Link from 'next/link';
import type { Metadata } from 'next';
import { searchClassics, getParagraphById } from '@/lib/classics';
import LibrarySearch from '../LibrarySearch';

export const metadata: Metadata = {
  title: 'Tìm Kiếm Tàng Thư Cổ Điển · Tử Vi Đẩu Số',
  robots: { index: false, follow: true },
};

const SUGGESTIONS = [
  'Thất Sát Triều Đẩu',
  'Song Lộc Triều Viên',
  'Hóa Kỵ',
  'Tử Vi',
  'Cơ Nguyệt Đồng Lương',
  'Sát Phá Lang',
];

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const sp = await searchParams;
  const q = sp.q?.trim() || '';
  const hits = q ? searchClassics(q, 50) : [];

  return (
    <div
      className="min-h-screen"
      style={{
        background: 'var(--bg-0)',
        color: 'var(--t-text)',
        fontFamily: 'var(--font-sans)',
      }}
    >
      <header
        className="border-b sticky top-0 z-20 backdrop-blur-md"
        style={{
          borderColor: 'var(--t-border)',
          background: 'var(--t-surface)',
        }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <Link href="/library" className="text-xs sm:text-sm font-medium hover:underline" style={{ color: 'var(--t-gold)' }}>
            ← Tàng Thư Cổ Điển
          </Link>
          <span className="text-xs sm:text-sm" style={{ color: 'var(--t-text2)' }}>
            Tra Cứu Cổ Thư
          </span>
          <Link href="/chart" className="text-xs sm:text-sm font-medium hover:underline" style={{ color: 'var(--t-gold)' }}>
            Lập Lá Số →
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="mb-8">
          <LibrarySearch initialQuery={q} />
        </div>

        <div className="text-center mb-8">
          <div className="text-xs uppercase tracking-[0.2em] mb-1" style={{ color: 'var(--t-gold)' }}>
            Từ khóa tìm kiếm
          </div>
          <h1
            className="text-2xl sm:text-3xl font-bold"
            style={{ color: 'var(--t-text)', fontFamily: 'var(--font-serif)' }}
          >
            {q ? `“${q}”` : 'Nhập từ khóa để tra cứu'}
          </h1>
          <div className="text-xs mt-2" style={{ color: 'var(--t-faint)' }}>
            Tìm thấy <strong style={{ color: 'var(--t-gold)' }}>{hits.length}</strong> đoạn khẩu quyết phù hợp
          </div>
        </div>

        {hits.length === 0 ? (
          <div
            className="p-8 rounded-2xl border text-center"
            style={{
              background: 'var(--t-card)',
              borderColor: 'var(--t-border)',
            }}
          >
            <div className="text-4xl mb-3 opacity-50">📜</div>
            {q ? (
              <>
                <div className="text-sm font-medium mb-2" style={{ color: 'var(--t-text)' }}>
                  Chưa tìm thấy từ khóa này trong 3 bộ cổ thư hiện tại
                </div>
                <p className="text-xs mb-4" style={{ color: 'var(--t-faint)' }}>
                  Bạn có thể thử một số từ khóa kinh điển gợi ý bên dưới:
                </p>
              </>
            ) : (
              <div className="text-sm mb-4" style={{ color: 'var(--t-faint)' }}>
                Hãy nhập tên chính tinh, cách cục hoặc thuật ngữ Tử Vi (có dấu hoặc không dấu đều được).
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-2">
              {SUGGESTIONS.map((s) => (
                <Link
                  key={s}
                  href={`/library/search?q=${encodeURIComponent(s)}`}
                  className="px-3 py-1 rounded-full border text-xs hover:border-amber-500/60"
                  style={{
                    borderColor: 'var(--t-border)',
                    background: 'var(--t-surface)',
                    color: 'var(--t-gold)',
                  }}
                >
                  {s}
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {hits.map((hit, i) => {
              const ctx = getParagraphById(hit.paragraphId);
              const chapterIdx = ctx?.chapterIdx ?? 0;
              return (
                <Link
                  key={`${hit.paragraphId}-${i}`}
                  href={`/library/${hit.bookSlug}/${chapterIdx}#${hit.paragraphId}`}
                  className="block p-5 rounded-xl border transition-colors hover:border-amber-500/60"
                  style={{
                    background: 'var(--t-card)',
                    borderColor: 'var(--t-border)',
                  }}
                >
                  <div className="flex items-center gap-2 text-xs mb-2" style={{ color: 'var(--t-faint)' }}>
                    <span className="font-semibold" style={{ color: 'var(--t-gold)' }}>
                      《{hit.bookTitle}》
                    </span>
                    <span style={{ opacity: 0.4 }}>·</span>
                    <span>{hit.chapterTitle}</span>
                  </div>
                  <div
                    className="text-sm leading-relaxed library-search-snippet"
                    style={{ color: 'var(--t-text)' }}
                    dangerouslySetInnerHTML={{ __html: hit.snippet }}
                  />
                </Link>
              );
            })}
          </div>
        )}
      </main>

      <style>{`
        .library-search-snippet mark {
          background: rgba(212, 168, 67, 0.28);
          color: var(--t-gold);
          padding: 0 3px;
          border-radius: 3px;
          font-weight: 700;
        }
      `}</style>
    </div>
  );
}
