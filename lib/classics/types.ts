/**
 * Tàng Thư Cổ Điển Tử Vi — Định nghĩa kiểu dữ liệu
 *
 * Tất cả cổ thư được đóng gói tĩnh (JSON/TS), tải tức thì không phụ thuộc DB.
 */

export interface Paragraph {
  /** ID duy nhất dùng làm neo liên kết (#id) */
  id: string;
  /** Số thứ tự đoạn trong chương */
  idx: number;
  /** Nội dung diễn giải tiếng Việt chuẩn Hán-Việt */
  text: string;
  /** Nguyên văn chữ Hán từ bản khắc cổ thư */
  original?: string;
  /** Chú giải bổ sung dễ hiểu (tùy chọn) */
  translation?: string;
  /** Tâm pháp luận giải của thầy Nghê Hải Hà (tùy chọn) */
  niNote?: string;
}

export interface Chapter {
  /** Tên chương (ví dụ: "Quyển 1 · Tổng Luận") */
  title: string;
  /** Phụ đề / tóm tắt chương (tùy chọn) */
  subtitle?: string;
  paragraphs: Paragraph[];
}

export interface Book {
  /** Tên sách */
  title: string;
  /** Slug URL (ví dụ: 'gusuifu') */
  slug: string;
  /** Triều đại / Niên đại */
  dynasty: string;
  /** Tác giả / Người biên soạn */
  author: string;
  /** Giới thiệu tổng quan */
  intro: string;
  /** Dung lượng chữ ước lượng của nguyên tác */
  wordCount: number;
  chapters: Chapter[];
}

export interface SearchHit {
  bookSlug: string;
  bookTitle: string;
  chapterTitle: string;
  paragraphId: string;
  /** Đoạn trích có thẻ <mark> làm nổi bật từ khóa (đã escape HTML) */
  snippet: string;
  /** Nội dung đoạn văn khớp từ khóa */
  text: string;
}
