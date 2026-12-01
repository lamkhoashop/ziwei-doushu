import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Tử Vi Đẩu Số · Phái Thiên Kỷ Nghê Hải Hà',
    short_name: 'Tử Vi AI',
    description:
      'An sao lá số Tử Vi Đẩu Số chính thống kết hợp AI luận giải chuyên sâu theo trường phái Thiên Kỷ Nghê Hải Hà.',
    start_url: '/chart',
    display: 'standalone',
    background_color: '#020810',
    theme_color: '#d4a843',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
