/**
 * /knowledge — Bách Khoa 14 Chính Tinh Tử Vi Đẩu Số (182 chuyên đề SEO)
 *
 * Hỗ trợ đầy đủ cả giao diện Tối & Sáng qua CSS variables (--t-*, --bg-*, --ac-*).
 */

import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ALL_STARS,
  ALL_TOPICS,
  STAR_TO_SLUG,
  getKnowledge,
} from '@/lib/seo/knowledge';
import { STAR_VI_PROFILES, TOPIC_LABEL_VI, TOPIC_PALACE_NAME_VI } from '@/lib/seo/knowledge-vi';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Bách Khoa 14 Chính Tinh Tử Vi Đẩu Số · Phái Thiên Kỷ Nghê Hải Hà',
  description:
    'Tra cứu 182 chuyên đề luận giải chi tiết 14 Chính Tinh (Tử Vi, Thiên Cơ, Thái Dương, Vũ Khúc...) nhập 12 Cung Mệnh bàn theo hệ thống Thiên Kỷ của đại sư Nghê Hải Hà.',
  alternates: {
    canonical: `${SITE_URL}/knowledge`,
  },
  openGraph: {
    title: 'Bách Khoa 14 Chính Tinh Tử Vi Đẩu Số · Phái Thiên Kỷ Nghê Hải Hà',
    description:
      'Tra cứu 182 chuyên đề luận giải chi tiết 14 Chính Tinh nhập 12 Cung theo trường phái Nghê Hải Hà.',
    url: `${SITE_URL}/knowledge`,
    type: 'website',
  },
};

export default function KnowledgeIndexPage() {
  return (
    <div
      className="min-h-screen"
      style={{
        background: 'var(--bg-0)',
        color: 'var(--t-text)',
        fontFamily: 'var(--font-sans)',
      }}
    >
      {/* Top Bar */}
      <header
        className="border-b sticky top-0 z-20 backdrop-blur-md"
        style={{
          borderColor: 'var(--t-border)',
          background: 'var(--t-surface)',
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="flex items-center gap-2 text-xs sm:text-sm tracking-[0.14em] uppercase font-medium shrink-0"
              style={{ color: 'var(--t-gold)', fontFamily: 'var(--font-serif)' }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icon.svg" alt="Bát Quái" className="w-5 h-5 rounded-full" />
              <span>Tử Vi Đẩu Số</span>
            </Link>
            <span style={{ color: 'var(--t-faint)' }}>/</span>
            <span className="text-xs sm:text-sm truncate" style={{ color: 'var(--t-text2)' }}>
              Bách Khoa 14 Chính Tinh
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/library"
              className="px-3 py-1.5 rounded-full text-xs border transition-opacity hover:opacity-85 hidden sm:inline-flex"
              style={{
                borderColor: 'var(--t-border)',
                color: 'var(--t-text2)',
                background: 'var(--t-card)',
              }}
            >
              Tàng Thư Cổ Điển
            </Link>
            <Link
              href="/heming"
              className="px-3 py-1.5 rounded-full text-xs border transition-opacity hover:opacity-85 hidden sm:inline-flex"
              style={{
                borderColor: 'var(--t-border)',
                color: 'var(--t-text2)',
                background: 'var(--t-card)',
              }}
            >
              Hợp Số Duyên Phận
            </Link>
            <Link
              href="/chart"
              className="px-3.5 py-1.5 rounded-full text-xs font-medium border transition-opacity hover:opacity-90"
              style={{
                borderColor: 'var(--t-gold)',
                background: 'var(--ac-bg)',
                color: 'var(--t-gold)',
              }}
            >
              Lập Lá Số Ngay →
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        {/* Hero Header */}
        <div className="mb-10 text-center sm:text-left">
          <p
            className="text-[11px] uppercase tracking-[0.26em] mb-2"
            style={{ color: 'var(--t-gold)' }}
          >
            Tàng Thư Các · Hệ Thống Thiên Kỷ Nghê Hải Hà
          </p>
          <h1
            className="text-2xl sm:text-4xl font-bold mb-3"
            style={{ color: 'var(--t-text)', fontFamily: 'var(--font-serif)' }}
          >
            Bách Khoa 14 Chính Tinh & 12 Cung Vị
          </h1>
          <p className="text-sm sm:text-base max-w-3xl leading-relaxed" style={{ color: 'var(--t-faint)' }}>
            Tổng hợp <strong>182 chuyên đề</strong> luận giải từng Chính Tinh khi tọa thủ tại Mệnh Cung và 12 Cung chức năng
            — kết hợp khẩu quyết cổ thư <em>Tử Vi Đẩu Số Toàn Thư</em> với tâm pháp thực chiến <em>Thiên Kỷ</em> của thầy Nghê Hải Hà.
          </p>
        </div>

        {/* Neo nhanh tới 14 Chính Tinh */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2 mb-10">
          {ALL_STARS.map((starCn) => {
            const p = STAR_VI_PROFILES[starCn];
            const slug = STAR_TO_SLUG[starCn];
            return (
              <a
                key={slug}
                href={`#${slug}`}
                className="px-3 py-2.5 rounded-xl border text-center transition-all hover:scale-[1.02]"
                style={{
                  borderColor: 'var(--t-border)',
                  background: 'var(--t-card)',
                }}
              >
                <div
                  className="text-sm font-semibold"
                  style={{ color: 'var(--t-gold)', fontFamily: 'var(--font-serif)' }}
                >
                  {p.nameVi}
                </div>
                <div className="text-[11px] mt-0.5 truncate" style={{ color: 'var(--t-faint)' }}>
                  {p.elementVi}
                </div>
              </a>
            );
          })}
        </div>

        {/* 14 thẻ Chính Tinh × 13 chủ đề */}
        <div className="space-y-6">
          {ALL_STARS.map((starCn) => {
            const profile = STAR_VI_PROFILES[starCn];
            const slug = profile.slug;
            return (
              <section
                key={slug}
                id={slug}
                className="p-5 sm:p-6 rounded-2xl border scroll-mt-20"
                style={{
                  background: 'var(--t-card)',
                  borderColor: 'var(--t-border)',
                }}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h2
                        className="text-xl sm:text-2xl font-bold"
                        style={{ color: 'var(--t-gold)', fontFamily: 'var(--font-serif)' }}
                      >
                        Sao {profile.nameVi}
                      </h2>
                      <span
                        className="text-[11px] px-2 py-0.5 rounded-full border"
                        style={{
                          borderColor: 'var(--t-border)',
                          color: 'var(--t-text2)',
                          background: 'var(--t-surface)',
                        }}
                      >
                        {profile.elementVi}
                      </span>
                      <span
                        className="text-[11px] px-2 py-0.5 rounded-full border"
                        style={{
                          borderColor: 'var(--ac-bdr)',
                          color: 'var(--t-gold)',
                          background: 'var(--ac-bg)',
                        }}
                      >
                        {profile.huaQi}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-medium" style={{ color: 'var(--t-text2)' }}>
                      {profile.title}
                    </p>
                  </div>

                  <Link
                    href={`/knowledge/${slug}/overview`}
                    className="text-xs px-3 py-1.5 rounded-full border self-start shrink-0 transition-opacity hover:opacity-85"
                    style={{
                      borderColor: 'var(--t-border)',
                      color: 'var(--t-gold)',
                      background: 'var(--ac-bg)',
                    }}
                  >
                    Xem Tổng Quan →
                  </Link>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed mb-4" style={{ color: 'var(--t-faint)' }}>
                  {profile.brief}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                  {ALL_TOPICS.map((topic) => (
                    <Link
                      key={topic}
                      href={`/knowledge/${slug}/${topic}`}
                      className="px-3 py-2 rounded-xl border text-xs transition-all hover:border-amber-500/60 flex items-center justify-between gap-2"
                      style={{
                        borderColor: 'var(--t-border)',
                        background: 'var(--t-surface)',
                        color: 'var(--t-text)',
                      }}
                    >
                      <span className="truncate font-medium">
                        {TOPIC_PALACE_NAME_VI[topic]} · {TOPIC_LABEL_VI[topic]}
                      </span>
                      <span style={{ color: 'var(--t-gold)' }}>→</span>
                    </Link>
                  ))}
                </div>
                <span className="sr-only">{getKnowledge(starCn, 'overview').starTitle}</span>
              </section>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div
          className="mt-12 p-6 sm:p-8 rounded-2xl border text-center"
          style={{
            borderColor: 'var(--ac-bdr)',
            background: 'var(--ac-bg)',
          }}
        >
          <p className="text-xs uppercase tracking-[0.22em] mb-2" style={{ color: 'var(--t-gold)' }}>
            Ứng Dụng Vào Lá Số Của Bạn
          </p>
          <p className="text-lg sm:text-xl font-bold mb-2" style={{ color: 'var(--t-text)', fontFamily: 'var(--font-serif)' }}>
            Chính Tinh Đang Tọa Tại Cung Nào Trong Mệnh Bàn Của Bạn?
          </p>
          <p className="text-xs sm:text-sm mb-5 max-w-xl mx-auto" style={{ color: 'var(--t-faint)' }}>
            Nhập ngày giờ sinh (hỗ trợ cả Dương lịch & Âm lịch + Giờ mặt trời thực) để an sao chuẩn xác
            và nhận luận giải AI theo tam phương tứ chính & Tứ Hóa.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/chart"
              className="inline-block px-6 py-2.5 rounded-full text-sm font-medium border transition-transform hover:scale-[1.02]"
              style={{
                borderColor: 'var(--t-gold)',
                background: 'var(--t-gold)',
                color: '#0D0D0B',
              }}
            >
              Lập Lá Số Tử Vi Miễn Phí →
            </Link>
            <Link
              href="/heming"
              className="inline-block px-5 py-2.5 rounded-full text-sm border transition-opacity hover:opacity-85"
              style={{
                borderColor: 'var(--t-border)',
                background: 'var(--t-card)',
                color: 'var(--t-text)',
              }}
            >
              Xem Hợp Số 2 Người
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
