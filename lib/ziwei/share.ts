import type { BirthFormState } from '@/components/BirthForm';
import type { BirthInfo } from './types';
import {
  branchFromSolarMinutes,
  calculateTrueSolarTime,
  resolveZiweiDayOffset,
  shiftGregorianDate,
} from './true-solar-time';

function isValidLongitude(longitude: number): boolean {
  return Number.isFinite(longitude) && longitude >= -180 && longitude <= 180;
}

/** Chuyển đổi giờ đồng hồ + kinh độ + Quân thời sai (Equation of Time NOAA) sang Giờ Mặt Trời Thực */
export function formToTrueSolarTime(
  form: Pick<BirthFormState, 'year' | 'month' | 'day' | 'clockHour' | 'clockMinute' | 'province' | 'longitude'>,
) {
  return calculateTrueSolarTime({
    year: parseInt(form.year) || 0,
    month: parseInt(form.month) || 0,
    day: parseInt(form.day) || 0,
    clockHour: parseInt(form.clockHour) || 0,
    clockMinute: parseInt(form.clockMinute) || 0,
    longitude: form.province ? form.longitude : undefined,
    utcOffsetMinutes: form.province === 'Việt Nam' ? 420 : 480,
  });
}

/** Tính nhanh địa chi giờ sinh (0-11) khi chỉ có giờ/phút và kinh độ */
export function calcTrueSolarBranch(clockHour: number, clockMinute: number, longitude: number): number {
  const clockMins = clockHour * 60 + clockMinute;
  const baseMeridian = longitude < 112 && longitude >= 102 ? 105 : 120;
  const offset = (longitude - baseMeridian) * 4;
  const solar = ((clockMins + offset) % 1440 + 1440) % 1440;
  return branchFromSolarMinutes(solar);
}

/** BirthFormState → BirthInfo
 *
 * Quy tắc giờ Tý (hệ phái Nghê Hải Hà / Tam Hợp, tính theo Giờ Mặt Trời Thực chuẩn NOAA):
 * · 23:00–23:59 = Vãn Tý (giờ Tý muộn), tính sang **ngày hôm sau** (ngày +1)
 * · 00:00–00:59 = Tảo Tý (giờ Tý sớm), giữ nguyên ngày hiện tại
 */
export function formToBirthInfo(form: BirthFormState): BirthInfo {
  let y = parseInt(form.year) || 0;
  let m = parseInt(form.month) || 0;
  let d = parseInt(form.day) || 0;
  let hour = 0;

  if (!form.unknownTime) {
    const solar = formToTrueSolarTime(form);
    hour = solar.branch;
    const dayOffset = resolveZiweiDayOffset(solar);
    if (dayOffset !== 0 && solar.dateValid) {
      ({ year: y, month: m, day: d } = shiftGregorianDate({ year: y, month: m, day: d }, dayOffset));
    }
  }

  return {
    year: y, month: m, day: d,
    hour,
    gender: form.gender,
    name: form.name || undefined,
    province: form.province || undefined,
    city: form.city || undefined,
    longitude: form.province ? form.longitude : undefined,
  };
}

/** BirthFormState → URLSearchParams (dùng cho liên kết chia sẻ) */
export function formToSearchParams(form: BirthFormState): URLSearchParams {
  const p = new URLSearchParams();
  if (form.name) p.set('n', form.name);
  p.set('y', form.year);
  p.set('m', form.month);
  p.set('d', form.day);
  if (form.unknownTime) {
    p.set('u', '1');
  } else {
    p.set('h', form.clockHour);
    p.set('mi', form.clockMinute);
  }
  if (form.province) p.set('p', form.province);
  if (form.city) p.set('c', form.city);
  if (form.longitude !== 120 && isValidLongitude(form.longitude)) p.set('lo', String(form.longitude));
  p.set('g', form.gender === 'male' ? 'm' : 'f');
  return p;
}

/** URLSearchParams → Partial<BirthFormState> */
export function searchParamsToForm(params: URLSearchParams): Partial<BirthFormState> | null {
  const year = params.get('y');
  const month = params.get('m');
  const day = params.get('d');
  if (!year || !month || !day) return null;
  const rawLongitude = params.get('lo')?.trim();
  const longitude = rawLongitude ? Number(rawLongitude) : 120;
  return {
    name: params.get('n') || '',
    year,
    month,
    day,
    unknownTime: params.get('u') === '1',
    clockHour: params.get('h') || '8',
    clockMinute: params.get('mi') || '0',
    province: params.get('p') || '',
    city: params.get('c') || '',
    longitude: isValidLongitude(longitude) ? longitude : 120,
    gender: params.get('g') === 'f' ? 'female' : 'male',
  };
}
