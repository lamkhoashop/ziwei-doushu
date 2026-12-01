/**
 * /library/[book]/[chapter] — Trang đọc từng thiên / chương cổ thư (Việt hóa + Tối/Sáng)
 */

import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ALL_BOOKS, getChapter } from '@/lib/classics';
import { SITE_URL } from '@/lib/site';

export async function generateStaticParams() {
  return ALL_BOOKS.flatMap((b) =>
    b.chapters.map((_, i) => ({ book: b.slug, chapter: String(i) }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ book: string; chapter: string }>;
}): Promise<Metadata> {
  const { book: bookSlug, chapter: chIdx } = await params;
  const result = getChapter(bookSlug, parseInt(chIdx, 10));
  if (!result) return {};
  const title = `${result.chapter.title} · 《${result.book.title}》 · Tàng Thư Tử Vi`;
  const description =
    result.chapter.subtitle ||
    `Đọc bản dịch và nguyên văn ${result.chapter.title} trong bộ cổ thư 《${result.book.title}》.`;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/library/${bookSlug}/${chIdx}`,
    },
    openGraph: {
      title,
      description,
      type: 'article',
      url: `${SITE_URL}/library/${bookSlug}/${chIdx}`,
    },
  };
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ book: string; chapter: string }>;
}) {
  const { book: bookSlug, chapter: chIdx } = await params;
  const result = getChapter(bookSlug, parseInt(chIdx, 10));
  if (!result) notFound();

  const { book, chapter, chapterIdx } = result;
  const prevIdx = chapterIdx - 1;
  const nextIdx = chapterIdx + 1;
  const pageUrl = `${SITE_URL}/library/${book.slug}/${chapterIdx}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: `${chapter.title} — 《${book.title}》`,
        description: chapter.subtitle || book.intro,
        author: { '@type': 'Organization', name: 'Tử Vi Đẩu Số · Phái Thiên Kỷ Nghê Hải Hà' },
        mainEntityOfPage: pageUrl,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Trang Chủ', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Tàng Thư Cổ Điển', item: `${SITE_URL}/library` },
          { '@type': 'ListItem', position: 3, name: book.title, item: `${SITE_URL}/library/${book.slug}` },
          { '@type': 'ListItem', position: 4, name: chapter.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <div
      className="min-h-screen"
      style={{
        background: 'var(--bg-0)',
        color: 'var(--t-text)',
        fontFamily: 'var(--font-sans)',
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header
        className="border-b sticky top-0 z-20 backdrop-blur-md"
        style={{
          borderColor: 'var(--t-border)',
          background: 'var(--t-surface)',
        }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <Link
            href={`/library/${book.slug}`}
            className="text-xs sm:text-sm font-medium hover:underline truncate"
            style={{ color: 'var(--t-gold)' }}
          >
            ← 《{book.title}》
          </Link>
          <span className="text-xs truncate hidden sm:inline" style={{ color: 'var(--t-text2)' }}>
            {chapter.title}
          </span>
          <Link
            href="/chart"
            className="text-xs sm:text-sm font-medium shrink-0 hover:underline"
            style={{ color: 'var(--t-gold)' }}
          >
            Lập Lá Số →
          </Link>
        </div>
      </header>

      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        {/* Tiêu đề chương */}
        <div className="text-center mb-9">
          <div className="text-xs uppercase tracking-[0.22em] mb-2" style={{ color: 'var(--t-gold)' }}>
            《{book.title}》 · {book.dynasty}
          </div>
          <h1
            className="text-2xl sm:text-4xl font-bold mb-2"
            style={{ color: 'var(--t-text)', fontFamily: 'var(--font-serif)' }}
          >
            {chapter.title}
          </h1>
          {chapter.subtitle && (
            <p className="text-sm" style={{ color: 'var(--t-faint)' }}>
              {chapter.subtitle}
            </p>
          )}
        </div>

        {/* Các đoạn khẩu quyết */}
        <div
          className="rounded-2xl border p-5 sm:p-8"
          style={{
            background: 'var(--t-card)',
            borderColor: 'var(--t-border)',
          }}
        >
          {chapter.paragraphs.map((p, i) => (
            <div
              key={p.id}
              id={p.id}
              style={{
                marginBottom: i === chapter.paragraphs.length - 1 ? 0 : '22px',
                paddingBottom: i === chapter.paragraphs.length - 1 ? 0 : '22px',
                borderBottom: i === chapter.paragraphs.length - 1 ? 'none' : '1px dashed var(--t-border)',
                scrollMarginTop: '80px',
              }}
            >
              <div className="flex items-baseline gap-3">
                <span className="text-xs font-bold min-w-[26px]" style={{ color: 'var(--t-gold)' }}>
                  {String(p.idx).padStart(2, '0')}
                </span>
                <p
                  className="flex-1 text-sm sm:text-base leading-relaxed"
                  style={{
                    color: 'var(--t-text)',
                    fontFamily: 'var(--font-serif)',
                  }}
                >
                  {p.text}
                </p>
              </div>

              {p.original && (
                <div
                  className="mt-2.5 ml-9 px-3 py-2 rounded-lg text-xs leading-relaxed"
                  style={{
                    background: 'var(--t-surface)',
                    color: 'var(--t-faint)',
                  }}
                >
                  <span className="font-semibold mr-1.5" style={{ color: 'var(--t-gold)' }}>
                    Nguyên văn:
                  </span>
                  {p.original}
                </div>
              )}

              {p.translation && (
                <div
                  className="mt-2 ml-9 px-3 py-2 rounded-lg text-xs sm:text-sm leading-relaxed"
                  style={{
                    background: 'var(--ac-bg)',
                    color: 'var(--t-text2)',
                  }}
                >
                  <span className="text-[11px] font-semibold mr-1.5" style={{ color: 'var(--t-gold)' }}>
                    Diễn giải:
                  </span>
                  {p.translation}
                </div>
              )}

              {p.niNote && (
                <div
                  className="mt-2 ml-9 px-3 py-2 rounded-lg text-xs sm:text-sm leading-relaxed border"
                  style={{
                    borderColor: 'var(--ac-bdr)',
                    background: 'var(--ac-bg)',
                    color: 'var(--t-text2)',
                  }}
                >
                  <span className="text-[11px] font-semibold mr-1.5" style={{ color: 'var(--t-gold)' }}>
                    Nghê Sư chú:
                  </span>
                  {p.niNote}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Điều hướng chương trước / tiếp theo */}
        <div className="mt-6 flex justify-between gap-3">
          {prevIdx >= 0 ? (
            <Link
              href={`/library/${book.slug}/${prevIdx}`}
              className="flex-1 p-4 rounded-xl border transition-colors hover:border-amber-500/60"
              style={{
                background: 'var(--t-card)',
                borderColor: 'var(--t-border)',
                color: 'var(--t-text)',
              }}
            >
              <div className="text-[11px] mb-1" style={{ color: 'var(--t-gold)' }}>← Phần trước</div>
              <div className="text-xs sm:text-sm font-medium">{book.chapters[prevIdx].title}</div>
            </Link>
          ) : (
            <div className="flex-1" />
          )}

          {nextIdx < book.chapters.length ? (
            <Link
              href={`/library/${book.slug}/${nextIdx}`}
              className="flex-1 p-4 rounded-xl border text-right transition-colors hover:border-amber-500/60"
              style={{
                background: 'var(--t-card)',
                borderColor: 'var(--t-border)',
                color: 'var(--t-text)',
              }}
            >
              <div className="text-[11px] mb-1" style={{ color: 'var(--t-gold)' }}>Phần tiếp →</div>
              <div className="text-xs sm:text-sm font-medium">{book.chapters[nextIdx].title}</div>
            </Link>
          ) : (
            <div className="flex-1" />
          )}
        </div>

        {/* CTA đối chiếu lá số */}
        <div
          className="mt-10 p-6 rounded-2xl border text-center"
          style={{
            borderColor: 'var(--ac-bdr)',
            background: 'var(--ac-bg)',
          }}
        >
          <p className="text-base font-bold mb-2" style={{ color: 'var(--t-text)', fontFamily: 'var(--font-serif)' }}>
            Ứng Dụng Khẩu Quyết Cổ Thư Vào Lá Số Của Bạn
          </p>
          <p className="text-xs sm:text-sm mb-4" style={{ color: 'var(--t-faint)' }}>
            Lập lá số miễn phí để kiểm tra xem mệnh bàn của bạn có mang các cách cục kinh điển vừa đọc hay không.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/chart"
              className="px-5 py-2.5 rounded-full text-sm font-medium border"
              style={{
                borderColor: 'var(--t-gold)',
                background: 'var(--t-gold)',
                color: '#0D0D0B',
              }}
            >
              Lập Lá Số Ngay →
            </Link>
            <Link
              href="/knowledge"
              className="px-5 py-2.5 rounded-full text-sm border"
              style={{
                borderColor: 'var(--t-border)',
                background: 'var(--t-card)',
                color: 'var(--t-text)',
              }}
            >
              Bách Khoa 14 Chính Tinh
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
