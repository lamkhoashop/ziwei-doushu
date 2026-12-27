/**
 * Kiểm tra phạm vi năm sinh: biểu mẫu chọn được 1900–2050 và lập lá số đầy đủ.
 *
 * Bối cảnh: Trước đây BirthForm khóa cứng trần năm sinh là 2026, từ 2027-01-01 sẽ không chọn được năm sinh hiện tại.
 */
import assert from 'node:assert/strict';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import BirthForm, { type BirthFormState } from '../../components/BirthForm';
import { generateChart } from '../../lib/ziwei/algorithm';
import { BIRTH_YEAR_MAX, BIRTH_YEAR_MIN, birthYearOptions, isBirthYearInRange } from '../../lib/ziwei/birth-year';
import { LUNAR_YEAR_MAX, LUNAR_YEAR_MIN } from '../../lib/ziwei/lunar-solar';
import { formToBirthInfo } from '../../lib/ziwei/share';

// Tương thích JSX transform khi chạy độc lập bằng tsx.
Object.assign(globalThis, { React });

const form = (overrides: Partial<BirthFormState>): BirthFormState => ({
  name: '',
  year: '2027',
  month: '3',
  day: '1',
  clockHour: '10',
  clockMinute: '30',
  unknownTime: false,
  province: 'Việt Nam',
  city: 'TP. Hồ Chí Minh',
  longitude: 106.66,
  gender: 'male',
  ...overrides,
});

// ── 1) Đồng bộ duy nhất với khoảng năm Âm lịch được hỗ trợ ──────
assert.equal(BIRTH_YEAR_MIN, LUNAR_YEAR_MIN);
assert.equal(BIRTH_YEAR_MAX, LUNAR_YEAR_MAX);
assert.ok([1900, 2026, 2027, 2050].every(isBirthYearInRange));
assert.ok(![1899, 2051, 2027.5, NaN].some(isBirthYearInRange));

// ── 2) Giao diện chọn được 2027 và hiển thị tóm tắt không báo lỗi ─
const html = renderToStaticMarkup(
  React.createElement(BirthForm, { initialData: form({ year: '2027' }), onSubmit: () => {} }),
);
const inSelect = [...html.matchAll(/<option value="(\d{4})"/g)].map((m) => Number(m[1]));
assert.deepEqual(inSelect, birthYearOptions(), 'Danh sách năm phải khớp birthYearOptions()');
assert.ok(inSelect.includes(2027), 'Danh sách năm phải có năm 2027');
assert.match(html, /Dương lịch:\s*1\/3\/2027/, 'Chọn năm 2027 phải hiển thị tóm tắt hợp lệ');

// ── 3) Lập lá số thử nghiệm từ 2027–2050 (4 ngày/năm = 96 lá số) ─
let charts = 0;
for (let y = 2027; y <= BIRTH_YEAR_MAX; y++) {
  for (const [m, d] of [[1, 1], [3, 10], [6, 15], [12, 31]]) {
    const chart = generateChart(formToBirthInfo(form({ year: String(y), month: String(m), day: String(d) })));
    const majors = chart.palaces.reduce((n, p) => n + p.stars.filter((s) => s.type === 'major').length, 0);
    assert.equal(chart.palaces.length, 12, `${y}-${m}-${d} phải có 12 cung`);
    assert.equal(majors, 14, `${y}-${m}-${d} phải có 14 chính tinh`);
    assert.equal(chart.daXians.length, 12, `${y}-${m}-${d} phải có 12 bước đại hạn`);
    charts++;
  }
}

console.log(`[birth-year-range] ${BIRTH_YEAR_MIN}–${BIRTH_YEAR_MAX} OK, ${charts} lá số sau 2026 hợp lệ`);
