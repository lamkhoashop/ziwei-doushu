/**
 * Tàng Thư Cổ Điển Tử Vi — Điểm truy cập dữ liệu & tìm kiếm tĩnh
 */

import type { Book, SearchHit } from './types';
import { guSuiFu } from './data/gusuifu';
import { ziWeiQuanJi } from './data/quanji';
import { ziWeiQuanShu } from './data/quanshu';

/** Tất cả bộ cổ thư đã Việt hóa */
export const ALL_BOOKS: Book[] = [
  guSuiFu,
  ziWeiQuanJi,
  ziWeiQuanShu,
];

/** Tổng số đoạn trích trong thư viện */
export const TOTAL_PARAGRAPHS = ALL_BOOKS.reduce(
  (sum, b) => sum + b.chapters.reduce((s, c) => s + c.paragraphs.length, 0),
  0,
);

/** Lấy sách theo slug */
export function getBookBySlug(slug: string): Book | null {
  return ALL_BOOKS.find((b) => b.slug === slug) ?? null;
}

/** Lấy chương theo slug sách & chỉ mục */
export function getChapter(bookSlug: string, chapterIdx: number) {
  const book = getBookBySlug(bookSlug);
  if (!book) return null;
  const chapter = book.chapters[chapterIdx];
  if (!chapter) return null;
  return { book, chapter, chapterIdx };
}

/** Lấy đoạn theo id (kèm ngữ cảnh sách & chương) */
export function getParagraphById(id: string) {
  for (const book of ALL_BOOKS) {
    for (let i = 0; i < book.chapters.length; i++) {
      const ch = book.chapters[i];
      const p = ch.paragraphs.find((item) => item.id === id);
      if (p) {
        return { book, chapter: ch, chapterIdx: i, paragraph: p };
      }
    }
  }
  return null;
}

function normalizeChar(ch: string): string {
  return ch
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function findNormalizedMatch(haystack: string, needle: string): { start: number; end: number } | null {
  const normNeedle = Array.from(needle).map(normalizeChar).join('');
  if (!normNeedle) return null;

  let normHaystack = '';
  const origIndices: number[] = [];

  for (let i = 0; i < haystack.length; ) {
    const code = haystack.codePointAt(i) ?? haystack.charCodeAt(i);
    const charLen = code > 0xffff ? 2 : 1;
    const rawChar = haystack.slice(i, i + charLen);
    const normPiece = normalizeChar(rawChar);
    for (let j = 0; j < normPiece.length; j++) {
      normHaystack += normPiece[j];
      origIndices.push(i);
    }
    i += charLen;
  }

  const pos = normHaystack.indexOf(normNeedle);
  if (pos < 0) return null;

  const start = origIndices[pos] ?? 0;
  const lastNormIdx = pos + normNeedle.length - 1;
  const lastOrigStart = origIndices[lastNormIdx] ?? start;
  const lastCode = haystack.codePointAt(lastOrigStart) ?? haystack.charCodeAt(lastOrigStart);
  let end = lastOrigStart + (lastCode > 0xffff ? 2 : 1);

  // Nuốt nốt các dấu tổ hợp đi sau ký tự cuối nếu chuỗi gốc ở dạng NFD
  while (end < haystack.length && /[\u0300-\u036f]/.test(haystack[end])) {
    end++;
  }
  return { start, end };
}

/**
 * Tìm kiếm toàn văn không phân biệt hoa/thường và dấu tiếng Việt
 * Hỗ trợ tìm cả bản dịch tiếng Việt lẫn nguyên văn Hán tự
 */
export function searchClassics(query: string, limit = 30): SearchHit[] {
  const q = query.trim();
  if (q.length < 1) return [];

  const hits: SearchHit[] = [];
  for (const book of ALL_BOOKS) {
    for (const chapter of book.chapters) {
      for (const p of chapter.paragraphs) {
        const candidates = [p.text, p.translation, p.niNote, p.original].filter(
          (v): v is string => Boolean(v)
        );
        let sourceText: string | null = null;
        let matchedSpan: { start: number; end: number } | null = null;

        for (const candidate of candidates) {
          const span = findNormalizedMatch(candidate, q);
          if (span) {
            sourceText = candidate;
            matchedSpan = span;
            break;
          }
        }

        if (!sourceText || !matchedSpan) continue;

        const ctxStart = Math.max(0, matchedSpan.start - 55);
        const ctxEnd = Math.min(sourceText.length, matchedSpan.end + 55);
        const before = sourceText.slice(ctxStart, matchedSpan.start);
        const matched = sourceText.slice(matchedSpan.start, matchedSpan.end);
        const after = sourceText.slice(matchedSpan.end, ctxEnd);

        const snippet =
          (ctxStart > 0 ? '…' : '') +
          escapeHtml(before) +
          `<mark>${escapeHtml(matched)}</mark>` +
          escapeHtml(after) +
          (ctxEnd < sourceText.length ? '…' : '');

        hits.push({
          bookSlug: book.slug,
          bookTitle: book.title,
          chapterTitle: chapter.title,
          paragraphId: p.id,
          snippet,
          text: p.text,
        });

        if (hits.length >= limit) return hits;
      }
    }
  }
  return hits;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export type { Book, Chapter, Paragraph, SearchHit } from './types';
