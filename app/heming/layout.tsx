import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Hợp Số Tử Vi 2 Người · Xem Duyên Phận, Hôn Nhân & Hợp Tác',
  description:
    'Đối chiếu song bàn Tử Vi giữa hai người (vợ chồng, người yêu, đối tác làm ăn) qua cung Mệnh, Phu Thê, Phúc Đức, Quan Lộc theo tâm pháp Nghê Hải Hà.',
  alternates: {
    canonical: `${SITE_URL}/heming`,
  },
  openGraph: {
    title: 'Hợp Số Tử Vi 2 Người · Xem Duyên Phận, Hôn Nhân & Hợp Tác',
    description:
      'Phân tích mức độ hòa hợp tình cảm, tài lộc và cộng hưởng sự nghiệp giữa hai lá số Tử Vi Đẩu Số.',
    url: `${SITE_URL}/heming`,
    type: 'website',
  },
};

export default function HemingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
