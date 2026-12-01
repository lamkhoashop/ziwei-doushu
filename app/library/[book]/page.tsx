/**
 * /library/[book] — Mục lục từng bộ cổ thư Tử Vi
 */

import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ALL_BOOKS, getBookBySlug } from '@/lib/classics';
import { SITE_URL } from '@/lib/site';

export async function generateStaticParams() {
  return ALL_BOOKS.map((b) => ({ book: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ book: string }>;
}): Promise<Metadata> {
  const { book: slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) return {};
  const title = `《${book.title}》 · ${book.dynasty} · Tàng Thư Cổ Điển Tử Vi`;
  return {
    title,
    description: book.intro,
    alternates: {
      canonical: `${SITE_URL}/library/${slug}`,
    },
    openGraph: {
      title,
      description: book.intro,
      url: `${SITE_URL}/library/${slug}`,
      type: 'book',
    },
  };
}

export default async function BookPage({ params }: { params: Promise<{ book: string }> }) {
  const { book: slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) notFound();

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
          <Link
            href="/library"
            className="text-xs sm:text-sm font-medium hover:underline"
            style={{ color: 'var(--t-gold)' }}
          >
            ← Tàng Thư Cổ Điển
          </Link>
          <span className="text-xs sm:text-sm truncate" style={{ color: 'var(--t-text2)' }}>
            《{book.title}》
          </span>
          <Link
            href="/chart"
            className="text-xs sm:text-sm font-medium hover:underline"
            style={{ color: 'var(--t-gold)' }}
          >
            Lập Lá Số →
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="text-center mb-10">
          <div className="text-xs uppercase tracking-[0.22em] mb-2" style={{ color: 'var(--t-gold)' }}>
            {book.dynasty} · {book.author}
          </div>
          <h1
            className="text-2xl sm:text-4xl font-bold mb-3"
            style={{ color: 'var(--t-text)', fontFamily: 'var(--font-serif)' }}
          >
            《{book.title}》
          </h1>
          <p className="text-sm leading-relaxed max-w-xl mx-auto" style={{ color: 'var(--t-faint)' }}>
            {book.intro}
          </p>
        </div>

        {/* Mục lục chương */}
        <div
          className="rounded-2xl border overflow-hidden"
          style={{
            background: 'var(--t-card)',
            borderColor: 'var(--t-border)',
          }}
        >
          <div
            className="px-5 py-3.5 border-b text-[11px] uppercase tracking-[0.24em]"
            style={{
              borderColor: 'var(--t-border)',
              background: 'var(--t-surface)',
              color: 'var(--t-gold)',
            }}
          >
            Mục Lục Các Thiên / Quyển ({book.chapters.length} phần)
          </div>

          {book.chapters.map((chapter, i) => (
            <Link
              key={i}
              href={`/library/${book.slug}/${i}`}
              className="flex items-baseline gap-3.5 px-5 py-4 transition-colors hover:bg-amber-500/5"
              style={{
                borderBottom: i === book.chapters.length - 1 ? 'none' : '1px dashed var(--t-border)',
              }}
            >
              <div className="text-xs font-bold min-w-[36px]" style={{ color: 'var(--t-gold)' }}>
                {String(i + 1).padStart(2, '0')}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm sm:text-base font-semibold mb-0.5" style={{ color: 'var(--t-text)' }}>
                  {chapter.title}
                </div>
                {chapter.subtitle && (
                  <div className="text-xs" style={{ color: 'var(--t-faint)' }}>
                    {chapter.subtitle}
                  </div>
                )}
              </div>
              <div className="text-[11px] shrink-0" style={{ color: 'var(--t-faint)' }}>
                {chapter.paragraphs.length} đoạn
              </div>
              <div className="text-xs" style={{ color: 'var(--t-gold)' }}>→</div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
