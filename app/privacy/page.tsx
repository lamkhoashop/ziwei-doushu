import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Chính Sách Bảo Mật · Tử Vi Đẩu Số',
  description: 'Chính sách bảo mật và quyền riêng tư của hệ thống Tử Vi Đẩu Số theo trường phái Thiên Kỷ Nghê Hải Hà.',
};

export default function PrivacyPage() {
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
          Chính Sách Bảo Mật &amp; Quyền Riêng Tư
        </h1>
        <p style={{ fontSize: 12, color: 'var(--t-faint)', marginBottom: 32 }}>
          Cập nhật gần nhất: Tháng 12/2026 · Áp dụng cho website tuvi.lamkhoa.store
        </p>

        <h2 className="font-mystic" style={{ fontSize: 18, marginTop: 28, marginBottom: 10, color: 'var(--t-gold)' }}>
          1. Nguyên tắc lưu trữ cục bộ (Local-First)
        </h2>
        <p style={{ fontSize: 14 }}>
          Chúng tôi tôn trọng tuyệt đối quyền riêng tư của bạn. Toàn bộ dữ liệu ngày giờ sinh cá nhân, tên người xem và danh bạ{' '}
          <strong>Sổ Tay Bản Mệnh</strong> (gia đình, người thân) được lưu trữ trực tiếp trên trình duyệt của thiết bị bạn dùng
          (thông qua <code>localStorage</code> và <code>sessionStorage</code>), <strong>không lưu trữ cơ sở dữ liệu hồ sơ người dùng trên máy chủ</strong>.
        </p>

        <h2 className="font-mystic" style={{ fontSize: 18, marginTop: 28, marginBottom: 10, color: 'var(--t-gold)' }}>
          2. Dữ liệu xử lý khi bạn sử dụng tính năng AI Luận Giải
        </h2>
        <ul style={{ paddingLeft: 24, fontSize: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <li>
            <strong>Lập lá số &amp; An sao:</strong> Thuật toán an sao, hiệu chỉnh giờ Chân Thái Dương, Tứ Hóa và cách cục chạy trực tiếp trên trình duyệt / phiên xử lý tạm thời.
          </li>
          <li>
            <strong>Trò chuyện cùng AI:</strong> Khi bạn yêu cầu AI luận giải hoặc Hợp Số, cấu trúc 12 cung sao và câu hỏi của bạn được gửi qua kết nối mã hóa HTTPS tới hệ thống xử lý ngôn ngữ để trả về bài luận giải trực tiếp, không dùng để định danh cá nhân ngoài phiên trò chuyện.
          </li>
          <li>
            <strong>Kênh Báo lỗi / Góp ý:</strong> Chỉ ghi nhận nội dung phản hồi bạn chủ động nhập, đường dẫn trang và thông tin kích thước màn hình/trình duyệt để kỹ thuật viên hỗ trợ xử lý sự cố.
          </li>
        </ul>

        <h2 className="font-mystic" style={{ fontSize: 18, marginTop: 28, marginBottom: 10, color: 'var(--t-gold)' }}>
          3. Cookie &amp; Thống kê truy cập
        </h2>
        <p style={{ fontSize: 14 }}>
          Trang web sử dụng bộ nhớ trình duyệt để ghi nhớ chế độ giao diện (Sáng / Tối), trạng thái đã xem Hướng dẫn và công cụ phân tích lưu lượng truy cập tổng hợp (Google Analytics / Vercel Analytics) nhằm cải thiện tốc độ tải trang và trải nghiệm người dùng.
        </p>

        <h2 className="font-mystic" style={{ fontSize: 18, marginTop: 28, marginBottom: 10, color: 'var(--t-gold)' }}>
          4. Quyền kiểm soát dữ liệu của bạn
        </h2>
        <ul style={{ paddingLeft: 24, fontSize: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <li><strong>Xuất / Sao lưu:</strong> Bạn có thể tải xuống toàn bộ Sổ Tay Bản Mệnh dưới dạng tệp JSON bất kỳ lúc nào.</li>
          <li><strong>Xóa vĩnh viễn:</strong> Bạn có thể xóa từng hồ sơ trong Sổ Tay, nhấn <em>Tẩy Bàn Tái Luận</em> để xóa lịch sử hội thoại, hoặc xóa dữ liệu trình duyệt để xóa sạch mọi thông tin trên thiết bị.</li>
        </ul>

        <div style={{ marginTop: 44, paddingTop: 20, borderTop: '1px solid var(--t-border)', fontSize: 13, display: 'flex', gap: 16 }}>
          <Link href="/terms" style={{ color: 'var(--t-gold)', textDecoration: 'none' }}>Điều khoản sử dụng</Link>
          <span style={{ opacity: 0.4 }}>·</span>
          <Link href="/" style={{ color: 'var(--t-gold)', textDecoration: 'none' }}>Quay lại Trang chủ</Link>
        </div>
      </main>
    </div>
  );
}
