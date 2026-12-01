/**
 * SEO Knowledge Helper (/knowledge/[star]/[topic])
 *
 * 14 Chính Tinh × 13 Chủ Đề = 182 trang kiến thức Tử Vi tiếng Việt chuẩn SEO
 * Kết hợp dữ liệu Việt hóa theo trường phái Thiên Kỷ Nghê Hải Hà (`knowledge-vi.ts`).
 */

import type { TopicKey } from '@/lib/ziwei/db-analysis';
import {
  TOPIC_LABEL_VI,
  TOPIC_PALACE_NAME_VI,
  STAR_VI_PROFILES,
  getVietnameseKnowledge,
} from './knowledge-vi';

export const ALL_STARS = [
  '紫微', '天机', '太阳', '武曲', '天同', '廉贞', '天府',
  '太阴', '贪狼', '巨门', '天相', '天梁', '七杀', '破军',
];

export const STAR_TO_SLUG: Record<string, string> = {
  '紫微': 'ziwei',
  '天机': 'tianji',
  '太阳': 'taiyang',
  '武曲': 'wuqu',
  '天同': 'tiantong',
  '廉贞': 'lianzhen',
  '天府': 'tianfu',
  '太阴': 'taiyin',
  '贪狼': 'tanlang',
  '巨门': 'jumen',
  '天相': 'tianxiang',
  '天梁': 'tianliang',
  '七杀': 'qisha',
  '破军': 'pojun',
};

export const SLUG_TO_STAR: Record<string, string> = Object.fromEntries(
  Object.entries(STAR_TO_SLUG).map(([k, v]) => [v, k])
);

export const ALL_TOPICS: TopicKey[] = [
  'overview', 'personality', 'love', 'career', 'wealth', 'health',
  'family', 'children', 'move', 'friends', 'home', 'spirit', 'parents',
];

export interface ParsedContent {
  dingdiao: string;
  lundian: string;
  yiju: string;
  chuchu: string;
  raw: string;
  hasMarkers: boolean;
}

export interface KnowledgeData {
  star: string;
  starVi: string;
  slug: string;
  topic: TopicKey;
  topicLabel: string;
  palaceName: string;
  elementVi: string;
  starTitle: string;
  huaQi: string;
  briefVi: string;
  parsed: ParsedContent;
  exists: boolean;
}

export function getKnowledge(star: string, topic: TopicKey): KnowledgeData {
  const profile = STAR_VI_PROFILES[star];
  const validTopic = ALL_TOPICS.includes(topic) ? topic : 'overview';
  if (!profile) {
    return {
      star,
      starVi: star,
      slug: STAR_TO_SLUG[star] ?? '',
      topic: validTopic,
      topicLabel: TOPIC_LABEL_VI[validTopic],
      palaceName: TOPIC_PALACE_NAME_VI[validTopic],
      elementVi: '',
      starTitle: '',
      huaQi: '',
      briefVi: '',
      parsed: { dingdiao: '', lundian: '', yiju: '', chuchu: '', raw: '', hasMarkers: false },
      exists: false,
    };
  }

  const viContent = getVietnameseKnowledge(star, validTopic);
  const raw = [viContent.dingdiao, viContent.lundian, viContent.yiju, viContent.chuchu].join('\n\n');

  return {
    star,
    starVi: profile.nameVi,
    slug: profile.slug,
    topic: validTopic,
    topicLabel: TOPIC_LABEL_VI[validTopic],
    palaceName: TOPIC_PALACE_NAME_VI[validTopic],
    elementVi: profile.elementVi,
    starTitle: profile.title,
    huaQi: profile.huaQi,
    briefVi: profile.brief,
    parsed: {
      dingdiao: viContent.dingdiao,
      lundian: viContent.lundian,
      yiju: viContent.yiju,
      chuchu: viContent.chuchu,
      raw,
      hasMarkers: true,
    },
    exists: true,
  };
}

/** Sinh toàn bộ 14 × 13 = 182 route cho generateStaticParams và sitemap */
export function getAllKnowledgeRoutes() {
  const routes: { star: string; starVi: string; slug: string; topic: TopicKey }[] = [];
  for (const star of ALL_STARS) {
    const profile = STAR_VI_PROFILES[star];
    if (!profile) continue;
    for (const topic of ALL_TOPICS) {
      routes.push({ star, starVi: profile.nameVi, slug: profile.slug, topic });
    }
  }
  return routes;
}

/** Tóm tắt thuộc tính từng Chính Tinh (tiếng Việt) */
export const STAR_BRIEF_SEO: Record<string, string> = Object.fromEntries(
  ALL_STARS.map((star) => [star, STAR_VI_PROFILES[star]?.brief ?? ''])
);

export const STAR_BRIEF_SEO_VI: Record<string, string> = STAR_BRIEF_SEO;
