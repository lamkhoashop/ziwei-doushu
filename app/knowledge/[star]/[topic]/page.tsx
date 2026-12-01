/**
 * /knowledge/[star]/[topic] — Trang SEO chuyên đề Tử Vi (14 Chính Tinh × 13 Chủ Đề = 182 trang)
 *
 * - 100% Tiếng Việt theo hệ thống Thiên Kỷ Nghê Hải Hà
 * - Tương thích Tối / Sáng bằng CSS custom properties (--bg-0, --t-*, --ac-*)
 * - JSON-LD Article + BreadcrumbList, canonical URL, nội liên kết 12 cung & 13 sao khác
 */

import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { TopicKey } from '@/lib/ziwei/db-analysis';
import {
  ALL_STARS,
  ALL_TOPICS,
  getKnowledge,
  getAllKnowledgeRoutes,
  STAR_BRIEF_SEO_VI,
  STAR_TO_SLUG,
  SLUG_TO_STAR,
} from '@/lib/seo/knowledge';
import { STAR_VI_PROFILES, TOPIC_LABEL_VI, TOPIC_PALACE_NAME_VI } from '@/lib/seo/knowledge-vi';
import { SITE_URL } from '@/lib/site';

export const dynamicParams = false;

export async function generateStaticParams() {
  const routes = getAllKnowledgeRoutes();
  return routes.map((r) => ({ star: r.slug, topic: r.topic }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ star: string; topic: string }>;
}): Promise<Metadata> {
  const { star: slug, topic } = await params;
  const starCn = SLUG_TO_STAR[slug];
  if (!starCn) return {};
  const data = getKnowledge(starCn, topic as TopicKey);
  if (!data.exists) return {};

  const title = `Sao ${data.starVi} thủ ${data.palaceName} · ${data.topicLabel} · Phái Nghê Hải Hà`;
  const description =
    data.parsed.dingdiao ||
    `Luận giải sao ${data.starVi} nhập cung ${data.palaceName} (${data.topicLabel}) theo hệ thống Thiên Kỷ Nghê Hải Hà và Tử Vi Đẩu Số Toàn Thư.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      url: `${SITE_URL}/knowledge/${slug}/${topic}`,
    },
    alternates: {
      canonical: `${SITE_URL}/knowledge/${slug}/${topic}`,
    },
  };
}

export default async function KnowledgePage({
  params,
}: {
  params: Promise<{ star: string; topic: string }>;
}) {
  const { star: slug, topic: topicParam } = await params;
  const starCn = SLUG_TO_STAR[slug];
  if (!starCn) notFound();

  const topic = topicParam as TopicKey;
  if (!ALL_TOPICS.includes(topic)) notFound();

  const data = getKnowledge(starCn, topic);
  if (!data.exists) notFound();

  const pageUrl = `${SITE_URL}/knowledge/${slug}/${topic}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: `Sao ${data.starVi} nhập cung ${data.palaceName} — ${data.topicLabel}`,
        description: data.parsed.dingdiao || `Luận giải sao ${data.starVi} cung ${data.palaceName}`,
        author: { '@type': 'Organization', name: 'Tử Vi Đẩu Số · Phái Thiên Kỷ Nghê Hải Hà' },
        mainEntityOfPage: pageUrl,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Trang Chủ', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Bách Khoa 14 Chính Tinh', item: `${SITE_URL}/knowledge` },
          {
            '@type': 'ListItem',
            position: 3,
            name: `Sao ${data.starVi} · ${data.palaceName}`,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  const otherTopics = ALL_TOPICS.filter((t) => t !== topic);
  const otherStars = ALL_STARS.filter((s) => s !== starCn);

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

      {/* Top Navigation */}
      <header
        className="border-b sticky top-0 z-20 backdrop-blur-md"
        style={{
          borderColor: 'var(--t-border)',
          background: 'var(--t-surface)',
        }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs sm:text-sm tracking-[0.14em] uppercase font-medium"
            style={{ color: 'var(--t-gold)', fontFamily: 'var(--font-serif)' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon.svg" alt="Bát Quái" className="w-5 h-5 rounded-full" />
            <span>Tử Vi Đẩu Số</span>
          </Link>
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <Link
              href="/knowledge"
              className="px-3 py-1.5 rounded-full border transition-opacity hover:opacity-85"
              style={{
                borderColor: 'var(--t-border)',
                color: 'var(--t-text2)',
                background: 'var(--t-card)',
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

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-9 sm:py-11">
        {/* Breadcrumb */}
        <nav className="text-xs mb-4 flex items-center gap-1.5 flex-wrap" style={{ color: 'var(--t-faint)' }}>
          <Link href="/" className="hover:underline">Trang Chủ</Link>
          <span>/</span>
          <Link href="/knowledge" className="hover:underline">Bách Khoa Chính Tinh</Link>
          <span>/</span>
          <Link href={`/knowledge/${slug}/overview`} className="hover:underline">
            Sao {data.starVi}
          </Link>
          <span>/</span>
          <span style={{ color: 'var(--t-gold)' }}>{data.palaceName} · {data.topicLabel}</span>
        </nav>

        {/* H1 & Metadata Badges */}
        <h1
          className="text-2xl sm:text-4xl font-bold mb-3 leading-tight"
          style={{ color: 'var(--t-text)', fontFamily: 'var(--font-serif)' }}
        >
          Sao {data.starVi} nhập cung {data.palaceName}
        </h1>
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <span
            className="text-xs px-2.5 py-1 rounded-full border font-medium"
            style={{
              borderColor: 'var(--ac-bdr)',
              background: 'var(--ac-bg)',
              color: 'var(--t-gold)',
            }}
          >
            {data.topicLabel}
          </span>
          <span
            className="text-xs px-2.5 py-1 rounded-full border"
            style={{
              borderColor: 'var(--t-border)',
              background: 'var(--t-card)',
              color: 'var(--t-text2)',
            }}
          >
            {data.elementVi} · {data.huaQi}
          </span>
          <span className="text-xs" style={{ color: 'var(--t-faint)' }}>
            Hệ thống Thiên Kỷ · Đại sư Nghê Hải Hà
          </span>
        </div>

        {/* 4 Khối Nội Dung Chính */}
        <article className="space-y-5 leading-relaxed">
          {data.parsed.dingdiao && (
            <section
              className="p-5 sm:p-6 rounded-2xl border-l-4 border"
              style={{
                borderColor: 'var(--t-border)',
                borderLeftColor: 'var(--t-gold)',
                background: 'var(--ac-bg)',
              }}
            >
              <div
                className="text-[11px] font-bold uppercase tracking-[0.2em] mb-1.5"
                style={{ color: 'var(--t-gold)' }}
              >
                01 · Định Tính Cốt Lõi
              </div>
              <p className="text-base sm:text-lg font-semibold leading-relaxed" style={{ color: 'var(--t-text)' }}>
                {data.parsed.dingdiao}
              </p>
            </section>
          )}

          {data.parsed.lundian && (
            <section
              className="p-5 sm:p-6 rounded-2xl border"
              style={{
                background: 'var(--t-card)',
                borderColor: 'var(--t-border)',
              }}
            >
              <div
                className="text-[11px] font-bold uppercase tracking-[0.2em] mb-2"
                style={{ color: 'var(--t-gold)' }}
              >
                02 · Luận Đoán Chuyên Sâu
              </div>
              <p className="text-sm sm:text-[15px] whitespace-pre-line leading-relaxed" style={{ color: 'var(--t-text2)' }}>
                {data.parsed.lundian}
              </p>
            </section>
          )}

          {data.parsed.yiju && (
            <section
              className="p-5 sm:p-6 rounded-2xl border"
              style={{
                background: 'var(--t-card)',
                borderColor: 'var(--t-border)',
              }}
            >
              <div
                className="text-[11px] font-bold uppercase tracking-[0.2em] mb-2"
                style={{ color: 'var(--t-gold)' }}
              >
                03 · Cơ Sở Mệnh Bàn & Biến Hóa Tứ Hóa
              </div>
              <p className="text-sm sm:text-[15px] whitespace-pre-line leading-relaxed" style={{ color: 'var(--t-text2)' }}>
                {data.parsed.yiju}
              </p>
            </section>
          )}

          {data.parsed.chuchu && (
            <section
              className="p-5 sm:p-6 rounded-2xl border"
              style={{
                background: 'var(--t-surface)',
                borderColor: 'var(--t-border)',
              }}
            >
              <div
                className="text-[11px] font-bold uppercase tracking-[0.2em] mb-2"
                style={{ color: 'var(--t-gold)' }}
              >
                04 · Kinh Điển Cổ Thư & Tâm Pháp Thực Tiễn
              </div>
              <p className="text-sm leading-relaxed whitespace-pre-line italic" style={{ color: 'var(--t-faint)' }}>
                {data.parsed.chuchu}
              </p>
            </section>
          )}

          {STAR_BRIEF_SEO_VI[starCn] && (
            <section
              className="p-4 sm:p-5 rounded-2xl border"
              style={{
                background: 'var(--t-card)',
                borderColor: 'var(--t-border)',
              }}
            >
              <div className="text-xs font-semibold mb-1" style={{ color: 'var(--t-gold)' }}>
                Tổng quan bản chất sao {data.starVi} ({data.starTitle})
              </div>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--t-faint)' }}>
                {STAR_BRIEF_SEO_VI[starCn]}
              </p>
            </section>
          )}
        </article>

        {/* Conversion CTA Box */}
        <div
          className="mt-10 p-6 sm:p-7 rounded-2xl border text-center"
          style={{
            borderColor: 'var(--ac-bdr)',
            background: 'var(--ac-bg)',
          }}
        >
          <p className="text-[11px] uppercase tracking-[0.22em] mb-2" style={{ color: 'var(--t-gold)' }}>
            Luận Giải Lá Số Cá Nhân
          </p>
          <p
            className="text-lg sm:text-xl font-bold mb-2"
            style={{ color: 'var(--t-text)', fontFamily: 'var(--font-serif)' }}
          >
            Trong lá số của bạn, sao {data.starVi} đang ở cung nào?
          </p>
          <p className="text-xs sm:text-sm mb-5 max-w-lg mx-auto" style={{ color: 'var(--t-faint)' }}>
            Một chính tinh chỉ phát huy hết cát hung khi xét cùng độ sáng Miếu/Hãm, Tứ Hóa và tam phương tứ chính.
            Lập lá số miễn phí trong 30 giây để xem đầy đủ 12 cung và luận giải AI.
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
              Lập Lá Số Tử Vi Ngay →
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

        {/* Nội liên kết 1: Cùng sao, 12 cung khác */}
        <section className="mt-10">
          <h2
            className="text-base sm:text-lg font-bold mb-3"
            style={{ color: 'var(--t-text)', fontFamily: 'var(--font-serif)' }}
          >
            Sao {data.starVi} tại 12 cung vị khác
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {otherTopics.map((t) => (
              <Link
                key={t}
                href={`/knowledge/${slug}/${t}`}
                className="px-3 py-2.5 rounded-xl border text-xs transition-all hover:border-amber-500/60"
                style={{
                  borderColor: 'var(--t-border)',
                  background: 'var(--t-card)',
                  color: 'var(--t-text2)',
                }}
              >
                <span className="font-semibold" style={{ color: 'var(--t-gold)' }}>
                  {TOPIC_PALACE_NAME_VI[t]}
                </span>
                {' · '}
                {TOPIC_LABEL_VI[t]}
              </Link>
            ))}
          </div>
        </section>

        {/* Nội liên kết 2: Cùng cung, 13 chính tinh khác */}
        <section className="mt-8">
          <h2
            className="text-base sm:text-lg font-bold mb-3"
            style={{ color: 'var(--t-text)', fontFamily: 'var(--font-serif)' }}
          >
            13 Chính Tinh khác khi nhập cung {data.palaceName}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2">
            {otherStars.map((sCn) => {
              const sVi = STAR_VI_PROFILES[sCn]?.nameVi ?? sCn;
              return (
                <Link
                  key={sCn}
                  href={`/knowledge/${STAR_TO_SLUG[sCn]}/${topic}`}
                  className="px-3 py-2 rounded-xl border text-xs text-center transition-all hover:border-amber-500/60"
                  style={{
                    borderColor: 'var(--t-border)',
                    background: 'var(--t-card)',
                    color: 'var(--t-text2)',
                  }}
                >
                  Sao <span className="font-semibold" style={{ color: 'var(--t-gold)' }}>{sVi}</span>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
