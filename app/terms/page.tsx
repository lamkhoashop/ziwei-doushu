import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Điều Khoản Sử Dụng · Tử Vi Đẩu Số',
  description: 'Điều khoản sử dụng và miễn trừ trách nhiệm của nền tảng Tử Vi Đẩu Số theo trường phái Thiên Kỷ Nghê Hải Hà.',
};

export default function TermsPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-0)', color: 'var(--t-text)' }}>
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          background: 'var(--bg-0)',
          borderBottom: '1px solid var(--t-border)',
          padding: '14px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--t-faint)', textDecoration: 'none' }}>
            <span style={{ fontSize: '16px' }}>‹</span>
            <span>Trang chủ</span>
          </Link>
          <div style={{ width: '1px', height: '18px', background: 'var(--t-border)' }} />
          <span className="font-mystic font-bold tracking-[0.2em]" style={{ fontSize: '12px', color: 'var(--t-gold)' }}>
            TỬ VI ĐẨU SỐ
          </span>
        </div>
        <Link
          href="/chart"
          className="text-xs px-3 py-1.5 rounded-full border font-mystic"
          style={{ borderColor: 'var(--t-border)', color: 'var(--t-gold)', textDecoration: 'none' }}
        >
          Lập Lá Số →
        </Link>
      </header>

      <main style={{ maxWidth: 820, margin: '0 auto', padding: '48px 24px 80px', lineHeight: 1.85 }}>
        <h1 className="font-mystic" style={{ fontSize: 28, fontWeight: 700, marginBottom: 8, color: 'var(--t-gold)' }}>
          Điều Khoản Sử Dụng
        </h1>
        <p style={{ fontSize: 12, color: 'var(--t-faint)', marginBottom: 32 }}>
          Cập nhật gần nhất: Tháng 12/2026 · Nền tảng Tử Vi Đẩu Số (tuvi.lamkhoa.store)
        </p>

        <h2 className="font-mystic" style={{ fontSize: 18, marginTop: 28, marginBottom: 10, color: 'var(--t-gold)' }}>
          1. Mục đích &amp; Tinh thần học thuật
        </h2>
        <p style={{ fontSize: 14 }}>
          Nền tảng <strong>Tử Vi Đẩu Số</strong> cung cấp công cụ an sao chuẩn theo hệ thống <em>Thiên Kỷ</em> của thầy Nghê Hải Hà,
          hiệu chỉnh giờ Chân Thái Dương theo tọa độ địa phương và hỗ trợ AI phân tích tham khảo. Website hoạt động với tinh thần{' '}
          <strong>&ldquo;Tri mệnh để tạo vận&rdquo;</strong> — phục vụ tìm hiểu văn hóa truyền thống phương Đông, chiêm nghiệm bản thân và định hướng tu dưỡng, tuyệt đối không cổ súy mê tín dị đoan.
        </p>

        <h2 className="font-mystic" style={{ fontSize: 18, marginTop: 28, marginBottom: 10, color: 'var(--t-gold)' }}>
          2. Miễn trừ trách nhiệm chuyên môn
        </h2>
        <p style={{ fontSize: 14 }}>
          Toàn bộ nội dung luận giải từ hệ thống và AI Agent chỉ mang tính chất <strong>tham khảo học thuật và định hướng cá nhân</strong>.
          Các phân tích về Sức khỏe (Tật Ách), Tài chính (Tài Bạch) hay Công danh (Quan Lộc){' '}
          <strong>không thay thế</strong> lời khuyên chẩn đoán y khoa từ bác sĩ, tư vấn pháp lý của luật sư hoặc tư vấn đầu tư tài chính chuyên nghiệp.
          Người dùng tự chịu trách nhiệm với mọi quyết định thực tế trong cuộc sống.
        </p>

        <h2 className="font-mystic" style={{ fontSize: 18, marginTop: 28, marginBottom: 10, color: 'var(--t-gold)' }}>
          3. Quy định sử dụng hợp lệ
        </h2>
        <ul style={{ paddingLeft: 24, fontSize: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <li>Sử dụng nền tảng vào mục đích tra cứu cá nhân, học tập và nghiên cứu văn hóa hợp pháp.</li>
          <li>Không dùng công cụ tự động (bot, crawler) gửi yêu cầu hàng loạt gây quá tải hệ thống AI hoặc API máy chủ.</li>
          <li>Độ chính xác của lá số phụ thuộc trực tiếp vào ngày, tháng, năm, giờ sinh và nơi sinh mà bạn cung cấp.</li>
        </ul>

        <h2 className="font-mystic" style={{ fontSize: 18, marginTop: 28, marginBottom: 10, color: 'var(--t-gold)' }}>
          4. Thay đổi điều khoản &amp; Hỗ trợ
        </h2>
        <p style={{ fontSize: 14 }}>
          Chúng tôi có thể cập nhật các tính năng và điều khoản để phù hợp với quá trình phát triển dịch vụ. Nếu gặp sự cố kỹ thuật hoặc có góp ý, bạn có thể liên hệ trực tiếp thông qua nút <strong>Báo lỗi / Góp ý</strong> ở góc dưới bên phải màn hình.
        </p>

        <div style={{ marginTop: 44, paddingTop: 20, borderTop: '1px solid var(--t-border)', fontSize: 13, display: 'flex', gap: 16 }}>
          <Link href="/privacy" style={{ color: 'var(--t-gold)', textDecoration: 'none' }}>Chính sách bảo mật</Link>
          <span style={{ opacity: 0.4 }}>·</span>
          <Link href="/" style={{ color: 'var(--t-gold)', textDecoration: 'none' }}>Quay lại Trang chủ</Link>
        </div>
      </main>
    </div>
  );
}
