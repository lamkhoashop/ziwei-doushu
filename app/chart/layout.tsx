import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Lập Lá Số Tử Vi Đẩu Số Miễn Phí · Phái Nghê Hải Hà',
  description:
    'An sao lá số Tử Vi Đẩu Số miễn phí hỗ trợ Dương Lịch, Âm Lịch, Giờ Mặt Trời Thực theo kinh độ địa lý và luận giải AI chuyên sâu theo học thuyết Thiên Kỷ Nghê Hải Hà.',
  alternates: {
    canonical: `${SITE_URL}/chart`,
  },
  openGraph: {
    title: 'Lập Lá Số Tử Vi Đẩu Số Miễn Phí · Phái Nghê Hải Hà',
    description:
      'An sao lá số Tử Vi chuẩn xác (Dương/Âm lịch, Giờ Mặt Trời Thực), nhận diện cách cục và luận giải AI trọn đời, Đại Hạn, Lưu Niên.',
    url: `${SITE_URL}/chart`,
    type: 'website',
  },
};

export default function ChartLayout({ children }: { children: React.ReactNode }) {
  return children;
}
