/**
 * /library — Tàng Thư Cổ Điển Tử Vi Đẩu Số (Việt hóa & hỗ trợ Tối/Sáng)
 */

import Link from 'next/link';
import type { Metadata } from 'next';
import { ALL_BOOKS, TOTAL_PARAGRAPHS } from '@/lib/classics';
import LibrarySearch from './LibrarySearch';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Tàng Thư Cổ Điển Tử Vi · Cốt Tủy Phú, Toàn Tập & Toàn Thư',
  description:
    'Tra cứu toàn văn 3 bộ cổ thư kinh điển của Tử Vi Đẩu Số: Cốt Tủy Phú, Tử Vi Đẩu Số Toàn Tập và Tử Vi Đẩu Số Toàn Thư — Việt hóa chuẩn Hán-Việt theo hệ thống Nghê Hải Hà.',
  alternates: {
    canonical: `${SITE_URL}/library`,
  },
  openGraph: {
    title: 'Tàng Thư Cổ Điển Tử Vi · Cốt Tủy Phú, Toàn Tập & Toàn Thư',
    description:
      'Kho tàng khẩu quyết & nguyên tác Tử Vi Đẩu Số Việt hóa (kèm nguyên văn Hán tự đối chiếu).',
    url: `${SITE_URL}/library`,
    type: 'website',
  },
};

export default function LibraryHomePage() {
  return (
    <div
      className="min-h-screen"
      style={{
        background: 'var(--bg-0)',
        color: 'var(--t-text)',
        fontFamily: 'var(--font-sans)',
      }}
    >
      {/* Header */}
      <header
        className="border-b sticky top-0 z-20 backdrop-blur-md"
        style={{
          borderColor: 'var(--t-border)',
          background: 'var(--t-surface)',
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs sm:text-sm tracking-[0.14em] uppercase font-medium shrink-0"
            style={{ color: 'var(--t-gold)', fontFamily: 'var(--font-serif)' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon.svg" alt="Bát Quái" className="w-5 h-5 rounded-full" />
            <span>Tử Vi Đẩu Số</span>
          </Link>

          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <Link
              href="/knowledge"
              className="px-3 py-1.5 rounded-full border transition-opacity hover:opacity-85 hidden sm:inline-flex"
              style={{
                borderColor: 'var(--t-border)',
                background: 'var(--t-card)',
                color: 'var(--t-text2)',
              }}
            >
              14 Chính Tinh
            </Link>
            <Link
              href="/chart"
              className="px-3.5 py-1.5 rounded-full border font-medium transition-opacity hover:opacity-90"
              style={{
                borderColor: 'var(--t-gold)',
                background: 'var(--ac-bg)',
                color: 'var(--t-gold)',
              }}
            >
              Lập Lá Số →
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {/* Hero */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="h-px w-12" style={{ background: 'linear-gradient(to right, transparent, var(--t-gold))' }} />
            <span className="text-[11px] uppercase tracking-[0.26em]" style={{ color: 'var(--t-gold)' }}>
              Tàng Thư Các · Cổ Thư Kinh Điển
            </span>
            <div className="h-px w-12" style={{ background: 'linear-gradient(to left, transparent, var(--t-gold))' }} />
          </div>
          <h1
            className="text-2xl sm:text-4xl font-bold mb-3"
            style={{ color: 'var(--t-text)', fontFamily: 'var(--font-serif)' }}
          >
            Tàng Thư Cổ Điển Tử Vi Đẩu Số
          </h1>
          <p className="text-sm sm:text-base max-w-2xl mx-auto leading-relaxed" style={{ color: 'var(--t-faint)' }}>
            Tổng hợp <strong style={{ color: 'var(--t-gold)' }}>{ALL_BOOKS.length}</strong> bộ kinh điển trụ cột gồm{' '}
            <strong style={{ color: 'var(--t-gold)' }}>{TOTAL_PARAGRAPHS}</strong> đoạn khẩu quyết trọng yếu đã Việt hóa chuẩn Hán-Việt,
            đối chiếu cùng nguyên văn cổ thư và tâm pháp Thiên Kỷ Nghê Hải Hà.
          </p>
        </div>

        {/* Tìm kiếm */}
        <div className="max-w-2xl mx-auto mb-12">
          <LibrarySearch />
          <div className="flex flex-wrap items-center justify-center gap-2 mt-3 text-[11px]" style={{ color: 'var(--t-faint)' }}>
            <span>Gợi ý tra nhanh:</span>
            {['Thất Sát Triều Đẩu', 'Song Lộc Triều Viên', 'Hóa Kỵ', 'Cơ Nguyệt Đồng Lương', 'Sát Phá Lang'].map((kw) => (
              <Link
                key={kw}
                href={`/library/search?q=${encodeURIComponent(kw)}`}
                className="px-2.5 py-0.5 rounded-full border hover:border-amber-500/60"
                style={{
                  borderColor: 'var(--t-border)',
                  background: 'var(--t-card)',
                  color: 'var(--t-gold)',
                }}
              >
                {kw}
              </Link>
            ))}
          </div>
        </div>

        {/* 3 Bộ Cổ Thư */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {ALL_BOOKS.map((book) => (
            <Link
              key={book.slug}
              href={`/library/${book.slug}`}
              className="block p-6 rounded-2xl border transition-all hover:scale-[1.01] hover:border-amber-500/60"
              style={{
                background: 'var(--t-card)',
                borderColor: 'var(--t-border)',
              }}
            >
              <div className="text-[11px] uppercase tracking-[0.18em] mb-1.5" style={{ color: 'var(--t-gold)' }}>
                {book.dynasty} · {book.author}
              </div>
              <h2
                className="text-xl font-bold mb-2.5"
                style={{ color: 'var(--t-text)', fontFamily: 'var(--font-serif)' }}
              >
                《{book.title}》
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed mb-4" style={{ color: 'var(--t-faint)' }}>
                {book.intro}
              </p>
              <div className="flex items-center gap-3 text-xs mb-4" style={{ color: 'var(--t-text2)' }}>
                <span>{book.chapters.length} thiên / quyển</span>
                <span style={{ opacity: 0.4 }}>·</span>
                <span>{book.chapters.reduce((s, c) => s + c.paragraphs.length, 0)} đoạn khẩu quyết</span>
              </div>
              <div className="text-xs font-semibold" style={{ color: 'var(--t-gold)' }}>
                Đọc nguyên tác & dịch nghĩa →
              </div>
            </Link>
          ))}
        </div>

        {/* Ghi chú nguồn & CTA */}
        <div
          className="mt-12 p-6 rounded-2xl border text-center"
          style={{
            borderColor: 'var(--ac-bdr)',
            background: 'var(--ac-bg)',
          }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-2" style={{ color: 'var(--t-gold)' }}>
            Về Kho Tàng Thư
          </p>
          <p className="text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto mb-5" style={{ color: 'var(--t-faint)' }}>
            Toàn bộ cổ thư được trích dẫn đều thuộc phạm vi di sản công cộng cổ truyền (ấn bản đời Minh).
            Bạn có thể kết hợp đối chiếu trực tiếp với lá số cá nhân hoặc tra cứu 182 chuyên đề 14 Chính Tinh.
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
              Lập Lá Số Đối Chiếu →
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
              Xem Bách Khoa 14 Chính Tinh
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
