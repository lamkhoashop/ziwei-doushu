import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Không Tìm Thấy Trang (404) · Tử Vi Đẩu Số',
  robots: { index: false, follow: true },
};

export default function NotFoundPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 py-12"
      style={{
        background: 'var(--bg-0)',
        color: 'var(--t-text)',
        fontFamily: 'var(--font-sans)',
      }}
    >
      <div
        className="max-w-lg w-full p-7 sm:p-9 rounded-2xl border text-center"
        style={{
          background: 'var(--t-card)',
          borderColor: 'var(--t-border)',
        }}
      >
        <div
          className="w-12 h-12 rounded-full border mx-auto mb-4 flex items-center justify-center text-2xl"
          style={{ borderColor: 'var(--t-gold)', color: 'var(--t-gold)', background: 'var(--ac-bg)' }}
        >
          ☯
        </div>
        <p className="text-[11px] uppercase tracking-[0.26em] mb-2" style={{ color: 'var(--t-gold)' }}>
          Lỗi 404 · Lạc Cung
        </p>
        <h1
          className="text-2xl sm:text-3xl font-bold mb-3"
          style={{ color: 'var(--t-text)', fontFamily: 'var(--font-serif)' }}
        >
          Không Tìm Thấy Trang Này
        </h1>
        <p className="text-sm leading-relaxed mb-7" style={{ color: 'var(--t-faint)' }}>
          Đường dẫn bạn truy cập không tồn tại hoặc đã được chuyển sang địa chỉ mới.
          Bạn có thể quay về lập lá số, tra cứu Bách Khoa 14 Chính Tinh hoặc đọc Tàng Thư Cổ Điển.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/chart"
            className="px-5 py-2.5 rounded-full text-sm font-medium border transition-transform hover:scale-[1.02]"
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
            className="px-4 py-2.5 rounded-full text-xs sm:text-sm border transition-opacity hover:opacity-85"
            style={{
              borderColor: 'var(--t-border)',
              background: 'var(--t-surface)',
              color: 'var(--t-text)',
            }}
          >
            Bách Khoa 14 Sao
          </Link>
          <Link
            href="/library"
            className="px-4 py-2.5 rounded-full text-xs sm:text-sm border transition-opacity hover:opacity-85"
            style={{
              borderColor: 'var(--t-border)',
              background: 'var(--t-surface)',
              color: 'var(--t-text)',
            }}
          >
            Tàng Thư Cổ Điển
          </Link>
          <Link
            href="/"
            className="px-4 py-2.5 rounded-full text-xs sm:text-sm border transition-opacity hover:opacity-85"
            style={{
              borderColor: 'var(--t-border)',
              color: 'var(--t-faint)',
            }}
          >
            Về Trang Chủ
          </Link>
        </div>
      </div>
    </div>
  );
}
