'use client';
import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { BirthInfo } from '@/lib/ziwei/types';
import { SHICHEN_VI, BRANCHES_VI } from '@/lib/ziwei/vietnamese';
import { useTheme } from '@/components/ThemeProvider';
import { PROVINCES } from '@/lib/ziwei/cities';
import { formToBirthInfo, formToTrueSolarTime, calcTrueSolarBranch } from '@/lib/ziwei/share';
import { lunarToSolar, leapMonthOfLunarYear, lunarMonthDayCount } from '@/lib/ziwei/lunar-solar';
import { BIRTH_YEAR_MAX, BIRTH_YEAR_MIN, birthYearOptions, isBirthYearInRange } from '@/lib/ziwei/birth-year';
import { Solar } from 'lunar-javascript';

export interface BirthFormState {
  name: string;
  year: string;
  month: string;
  day: string;
  clockHour: string;
  clockMinute: string;
  unknownTime: boolean;
  province: string;
  city: string;
  longitude: number;
  gender: 'male' | 'female';
}

interface BirthFormProps {
  onSubmit: (info: BirthInfo) => void;
  loading?: boolean;
  initialData?: Partial<BirthFormState>;
  onFormSave?: (data: BirthFormState) => void;
  /** Ẩn nút submit nội bộ khi dùng ở trang hợp số */
  hideSubmit?: boolean;
}

/** Kiểm tra tính hợp lệ của ngày tháng */
function isValidDate(y: number, m: number, d: number): boolean {
  if (!y || !m || !d) return false;
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}

export default function BirthForm({ onSubmit, loading, initialData, onFormSave, hideSubmit }: BirthFormProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [form, setForm] = useState<BirthFormState>({
    name: initialData?.name ?? '',
    year: initialData?.year ?? '',
    month: initialData?.month ?? '',
    day: initialData?.day ?? '',
    clockHour: initialData?.clockHour ?? '8',
    clockMinute: initialData?.clockMinute ?? '0',
    unknownTime: initialData?.unknownTime ?? false,
    province: initialData?.province ?? 'Việt Nam',
    city: initialData?.city ?? 'TP. Hồ Chí Minh',
    longitude: initialData?.longitude ?? 106.66,
    gender: initialData?.gender ?? 'male',
  });

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  // Chế độ nhập Dương lịch / Âm lịch
  const [calendarType, setCalendarType] = useState<'solar' | 'lunar'>('solar');
  const [lunarYear, setLunarYear] = useState<string>(initialData?.year ?? '');
  const [lunarMonth, setLunarMonth] = useState<string>(initialData?.month ?? '');
  const [lunarDay, setLunarDay] = useState<string>(initialData?.day ?? '');
  const [isLeapMonth, setIsLeapMonth] = useState<boolean>(false);
  const [lunarError, setLunarError] = useState<string>('');

  const syncLunarToSolar = (lyStr: string, lmStr: string, ldStr: string, leap: boolean) => {
    const ly = parseInt(lyStr, 10);
    const lm = parseInt(lmStr, 10);
    const ld = parseInt(ldStr, 10);
    const actualLeap = ly && lm && leapMonthOfLunarYear(ly) === lm ? leap : false;
    if (actualLeap !== leap) setIsLeapMonth(actualLeap);

    if (!ly || !lm || !ld) {
      setLunarError('');
      return;
    }

    const sol = lunarToSolar(ly, lm, ld, actualLeap);
    if (sol) {
      setLunarError('');
      setForm(prev => ({
        ...prev,
        year: String(sol.year),
        month: String(sol.month),
        day: String(sol.day),
      }));
    } else {
      setLunarError(`Ngày ${ld}/${lm}${actualLeap ? ' nhuận' : ''}/${ly} Âm lịch không tồn tại`);
    }
  };

  const handleCalendarSwitch = (target: 'solar' | 'lunar') => {
    if (target === calendarType) return;
    setCalendarType(target);
    setLunarError('');
    if (target === 'lunar') {
      const sy = parseInt(form.year, 10);
      const sm = parseInt(form.month, 10);
      const sd = parseInt(form.day, 10);
      if (sy && sm && sd && isValidDate(sy, sm, sd)) {
        try {
          const lu = Solar.fromYmd(sy, sm, sd).getLunar();
          const mVal = lu.getMonth();
          setLunarYear(String(lu.getYear()));
          setLunarMonth(String(Math.abs(mVal)));
          setIsLeapMonth(mVal < 0);
          setLunarDay(String(lu.getDay()));
          return;
        } catch {
          /* ignore */
        }
      }
      setLunarYear(form.year);
      setLunarMonth(form.month);
      setLunarDay(form.day);
      setIsLeapMonth(false);
    }
  };

  useEffect(() => {
    onFormSave?.({ ...form });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form]);

  const cityList = useMemo(() => {
    const prov = PROVINCES.find(p => p.name === form.province);
    return prov ? prov.cities : [];
  }, [form.province]);

  const solarPreview = useMemo(
    () => formToTrueSolarTime(form),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [form.year, form.month, form.day, form.clockHour, form.clockMinute, form.province, form.longitude],
  );

  const branch = useMemo(() => {
    if (form.unknownTime) return 0;
    if (solarPreview.dateValid) return solarPreview.branch;
    return calcTrueSolarBranch(
      parseInt(form.clockHour) || 0,
      parseInt(form.clockMinute) || 0,
      form.longitude,
    );
  }, [form.clockHour, form.clockMinute, form.longitude, form.unknownTime, solarPreview]);

  const baseMeridian = form.province === 'Việt Nam' || form.longitude < 112 ? 105 : 120;
  const offsetMin = Math.round(
    solarPreview.dateValid && form.province
      ? solarPreview.totalCorrectionMinutes
      : (form.longitude - baseMeridian) * 4,
  );
  const shichenInfo = SHICHEN_VI[branch];

  // ─── Kiểm tra lỗi biểu mẫu ──────────────────────────────
  const y = parseInt(form.year) || 0;
  const m = parseInt(form.month) || 0;
  const d = parseInt(form.day) || 0;

  const errors = {
    year: !form.year ? 'Vui lòng chọn năm sinh'
      : !isBirthYearInRange(y) ? `Năm sinh trong khoảng ${BIRTH_YEAR_MIN}–${BIRTH_YEAR_MAX}`
      : '',
    month: !form.month ? 'Vui lòng chọn tháng sinh' : '',
    day: !form.day ? 'Vui lòng chọn ngày sinh'
      : form.year && form.month && !isValidDate(y, m, d) ? `Tháng ${m} không có ngày ${d}`
      : '',
  };
  const hasError = Object.values(errors).some(Boolean) || (calendarType === 'lunar' && Boolean(lunarError));

  const steps = [
    !!form.year && !!form.month && !!form.day && !hasError,
    !!form.province && !!form.city,
    form.unknownTime || (!!form.clockHour && !!form.clockMinute),
    true,
  ];

  const showSummary = steps[0] && steps[2] && !hasError;
  const summaryText = showSummary
    ? [
        calendarType === 'lunar' && lunarDay && lunarMonth && lunarYear
          ? `Âm lịch: ${lunarDay}/${lunarMonth}${isLeapMonth ? ' nhuận' : ''}/${lunarYear} (Dương: ${d}/${m}/${y})`
          : `Dương lịch: ${d}/${m}/${y}`,
        form.city || form.province,
        form.unknownTime ? 'Giờ Tý (ước định)' : `${shichenInfo.name}`,
        form.gender === 'male' ? 'Nam mạng' : 'Nữ mạng',
      ].filter(Boolean).join(' · ')
    : '';

  const handleProvince = (prov: string) => {
    const provData = PROVINCES.find(p => p.name === prov);
    const firstCity = provData?.cities[0];
    setForm({
      ...form,
      province: prov,
      city: firstCity?.name || '',
      longitude: firstCity?.longitude ?? (prov === 'Việt Nam' ? 106.66 : 120),
    });
  };

  const handleCity = (cityName: string) => {
    const prov = PROVINCES.find(p => p.name === form.province);
    const cityData = prov?.cities.find(c => c.name === cityName);
    setForm({ ...form, city: cityName, longitude: cityData?.longitude ?? 106.66 });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    setTouched({ year: true, month: true, day: true });
    if (hasError) return;
    onFormSave?.({ ...form });
    onSubmit(formToBirthInfo(form));
  };

  // ─── Style Variables ─────────────────────────────────────
  const bg = isDark ? 'rgba(8,16,40,0.85)' : 'rgba(255,255,255,0.92)';
  const border = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(200,160,60,0.2)';
  const labelClr = isDark ? 'rgba(180,200,225,0.9)' : 'rgba(120,80,10,0.7)';
  const inputBg = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,252,240,0.8)';
  const inputBorder = isDark ? 'rgba(255,255,255,0.18)' : 'rgba(200,160,60,0.25)';
  const inputClr = isDark ? '#e8eef8' : '#2a1a00';
  const focusBorder = isDark ? 'rgba(212,168,67,0.5)' : 'rgba(180,120,20,0.5)';
  const errorClr = isDark ? '#f87171' : '#dc2626';
  const panelBg = isDark ? 'rgba(255,255,255,0.03)' : 'rgba(255,250,235,0.7)';
  const panelBorder = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(200,160,60,0.2)';
  const goldText = isDark ? '#d4a843' : '#7a5008';
  const summaryBg = isDark ? 'rgba(37,99,235,0.12)' : 'rgba(37,99,235,0.07)';
  const summaryBorder = isDark ? 'rgba(37,99,235,0.35)' : 'rgba(37,99,235,0.25)';
  const summaryClr = isDark ? 'rgba(147,197,253,0.9)' : 'rgba(37,99,235,0.85)';

  const inputStyle = {
    background: inputBg,
    border: `1px solid ${inputBorder}`,
    color: inputClr,
    borderRadius: '14px',
    padding: '10px 14px',
    fontSize: '13px',
    width: '100%',
    outline: 'none',
    transition: 'border-color 0.2s',
  } as React.CSSProperties;

  const errorInputStyle = { ...inputStyle, borderColor: errorClr };

  function FieldError({ msg }: { msg: string }) {
    return (
      <AnimatePresence>
        {msg && (
          <motion.p
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            transition={{ duration: 0.18 }}
            style={{ color: errorClr, fontSize: '11px', marginTop: '4px' }}
          >
            ✕ {msg}
          </motion.p>
        )}
      </AnimatePresence>
    );
  }

  const showErr = (field: string) => touched[field] || submitAttempted;

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ background: bg, border: `1px solid ${border}`, borderRadius: '24px', padding: '28px', backdropFilter: 'blur(20px)' }}
    >
      {/* Tiêu đề biểu mẫu */}
      <h3 style={{ color: goldText, fontSize: '13px', letterSpacing: '0.25em', textAlign: 'center', marginBottom: '20px', fontWeight: 600 }}>
        ── THÔNG TIN BÁT TỰ SINH THẦN ──
      </h3>

      {/* Thanh tiến trình */}
      <div style={{ display: 'flex', gap: '4px', marginBottom: '20px' }}>
        {steps.map((done, i) => (
          <motion.div
            key={i}
            animate={{ background: done ? (isDark ? '#d4a843' : '#b07820') : (isDark ? 'rgba(255,255,255,0.08)' : 'rgba(200,160,60,0.15)') }}
            transition={{ duration: 0.3 }}
            style={{ flex: 1, height: '2px', borderRadius: '2px' }}
          />
        ))}
      </div>

      {/* Họ tên */}
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', fontSize: '11px', color: labelClr, marginBottom: '6px', letterSpacing: '0.05em' }}>
          Họ và Tên (Tùy chọn)
        </label>
        <input
          type="text"
          placeholder="Ví dụ: Nguyễn Văn An"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          style={inputStyle}
          onFocus={e => { e.target.style.borderColor = focusBorder; }}
          onBlur={e => { e.target.style.borderColor = inputBorder; }}
        />
      </div>

      {/* Ngày tháng năm sinh (Hỗ trợ cả Dương Lịch & Âm Lịch) */}
      <div style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '8px', flexWrap: 'wrap' }}>
          <label style={{ fontSize: '11px', color: labelClr, letterSpacing: '0.05em', margin: 0 }}>
            Ngày sinh ({calendarType === 'solar' ? 'Dương lịch chuẩn' : 'Âm lịch truyền thống'})
          </label>
          <div
            style={{
              display: 'inline-flex',
              padding: '2px',
              borderRadius: '999px',
              background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(184,146,42,0.1)',
              border: `1px solid ${inputBorder}`,
            }}
          >
            {(['solar', 'lunar'] as const).map(mode => {
              const active = calendarType === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => handleCalendarSwitch(mode)}
                  style={{
                    padding: '3px 10px',
                    borderRadius: '999px',
                    fontSize: '11px',
                    fontWeight: active ? 600 : 400,
                    border: 'none',
                    cursor: 'pointer',
                    background: active ? (isDark ? 'rgba(212,168,67,0.28)' : '#b8922a') : 'transparent',
                    color: active ? (isDark ? '#FEF08A' : '#FFFFFF') : labelClr,
                    transition: 'all 0.15s',
                  }}
                >
                  {mode === 'solar' ? '☀️ Dương Lịch' : '🌙 Âm Lịch'}
                </button>
              );
            })}
          </div>
        </div>

        {calendarType === 'solar' ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
            <div>
              <select
                value={form.year}
                onChange={e => { setForm({ ...form, year: e.target.value }); setTouched(t => ({ ...t, year: true })); }}
                style={showErr('year') && errors.year ? errorInputStyle : inputStyle}
                required
              >
                <option value="">Năm</option>
                {birthYearOptions().map(yr => (
                  <option key={yr} value={String(yr)}>Năm {yr}</option>
                ))}
              </select>
              <FieldError msg={showErr('year') ? errors.year : ''} />
            </div>
            <div>
              <select
                value={form.month}
                onChange={e => { setForm({ ...form, month: e.target.value }); setTouched(t => ({ ...t, month: true })); }}
                style={showErr('month') && errors.month ? errorInputStyle : inputStyle}
                required
              >
                <option value="">Tháng</option>
                {Array.from({ length: 12 }, (_, i) => i + 1).map(mo => (
                  <option key={mo} value={String(mo)}>Tháng {mo}</option>
                ))}
              </select>
              <FieldError msg={showErr('month') ? errors.month : ''} />
            </div>
            <div>
              <select
                value={form.day}
                onChange={e => { setForm({ ...form, day: e.target.value }); setTouched(t => ({ ...t, day: true })); }}
                style={showErr('day') && errors.day ? errorInputStyle : inputStyle}
                required
              >
                <option value="">Ngày</option>
                {Array.from({ length: 31 }, (_, i) => i + 1).map(dy => (
                  <option key={dy} value={String(dy)}>Ngày {dy}</option>
                ))}
              </select>
              <FieldError msg={showErr('day') ? errors.day : ''} />
            </div>
          </div>
        ) : (() => {
          const lyNum = parseInt(lunarYear, 10) || 0;
          const lmNum = parseInt(lunarMonth, 10) || 0;
          const leapMo = lyNum > 0 ? leapMonthOfLunarYear(lyNum) : 0;
          const showLeapToggle = lmNum > 0 && leapMo === lmNum;
          const maxDays = lyNum > 0 && lmNum > 0 ? (lunarMonthDayCount(lyNum, lmNum, showLeapToggle && isLeapMonth) || 30) : 30;
          return (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                <div>
                  <select
                    value={lunarYear}
                    onChange={e => {
                      const val = e.target.value;
                      setLunarYear(val);
                      setTouched(t => ({ ...t, year: true }));
                      syncLunarToSolar(val, lunarMonth, lunarDay, isLeapMonth);
                    }}
                    style={showErr('year') && !lunarYear ? errorInputStyle : inputStyle}
                    required
                  >
                    <option value="">Năm ÂL</option>
                    {birthYearOptions().map(yr => (
                      <option key={yr} value={String(yr)}>Năm {yr}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <select
                    value={lunarMonth}
                    onChange={e => {
                      const val = e.target.value;
                      setLunarMonth(val);
                      setTouched(t => ({ ...t, month: true }));
                      syncLunarToSolar(lunarYear, val, lunarDay, isLeapMonth);
                    }}
                    style={showErr('month') && !lunarMonth ? errorInputStyle : inputStyle}
                    required
                  >
                    <option value="">Tháng ÂL</option>
                    {Array.from({ length: 12 }, (_, i) => i + 1).map(mo => (
                      <option key={mo} value={String(mo)}>Tháng {mo}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <select
                    value={lunarDay}
                    onChange={e => {
                      const val = e.target.value;
                      setLunarDay(val);
                      setTouched(t => ({ ...t, day: true }));
                      syncLunarToSolar(lunarYear, lunarMonth, val, isLeapMonth);
                    }}
                    style={showErr('day') && !lunarDay ? errorInputStyle : inputStyle}
                    required
                  >
                    <option value="">Ngày ÂL</option>
                    {Array.from({ length: maxDays }, (_, i) => i + 1).map(dy => (
                      <option key={dy} value={String(dy)}>Ngày {dy}</option>
                    ))}
                  </select>
                </div>
              </div>
              {showLeapToggle && (
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginTop: '8px', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={isLeapMonth}
                    onChange={e => {
                      const checked = e.target.checked;
                      setIsLeapMonth(checked);
                      syncLunarToSolar(lunarYear, lunarMonth, lunarDay, checked);
                    }}
                    style={{ width: '14px', height: '14px', cursor: 'pointer' }}
                  />
                  <span style={{ fontSize: '11px', color: goldText, fontWeight: 500 }}>
                    Sinh vào tháng {lmNum} nhuận Âm lịch
                  </span>
                </label>
              )}
              <FieldError msg={lunarError || (submitAttempted && (!lunarYear || !lunarMonth || !lunarDay) ? 'Vui lòng chọn đầy đủ ngày tháng năm Âm lịch' : '')} />
              {!lunarError && lunarYear && lunarMonth && lunarDay && form.year && form.month && form.day && (
                <p style={{ fontSize: '11px', color: isDark ? '#34d399' : '#047857', marginTop: '6px' }}>
                  📅 Quy đổi sang Dương lịch: <strong>{form.day}/{form.month}/{form.year}</strong>
                </p>
              )}
            </div>
          );
        })()}
      </div>

      {/* Nơi sinh (Hiệu chỉnh True Solar Time) */}
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', fontSize: '11px', color: labelClr, marginBottom: '6px', letterSpacing: '0.05em' }}>
          Nơi sinh (Hiệu chỉnh Giờ mặt trời thực - True Solar Time)
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <select
            value={form.province}
            onChange={e => handleProvince(e.target.value)}
            style={inputStyle}
            onFocus={e => { e.target.style.borderColor = focusBorder; }}
            onBlur={e => { e.target.style.borderColor = inputBorder; }}
          >
            <option value="">Quốc gia / Khu vực</option>
            {PROVINCES.map(p => (
              <option key={p.name} value={p.name}>{p.name}</option>
            ))}
          </select>
          <select
            value={form.city}
            onChange={e => handleCity(e.target.value)}
            disabled={!form.province}
            style={{ ...inputStyle, opacity: form.province ? 1 : 0.45 }}
            onFocus={e => { e.target.style.borderColor = focusBorder; }}
            onBlur={e => { e.target.style.borderColor = inputBorder; }}
          >
            <option value="">{form.province ? 'Tỉnh / Thành phố' : 'Chọn khu vực trước'}</option>
            {cityList.map(c => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
        <AnimatePresence mode="wait">
          {form.province ? (
            <motion.p
              key="location-info"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ fontSize: '10px', color: isDark ? 'rgba(180,210,235,0.85)' : 'rgba(100,70,10,0.6)', marginTop: '5px' }}
            >
              {form.city || '（Vui lòng chọn địa phương）'} · Kinh độ {form.longitude.toFixed(2)}°Đ · Hiệu chỉnh giờ: {offsetMin > 0 ? '+' : ''}{offsetMin} phút
            </motion.p>
          ) : (
            <motion.p
              key="location-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ fontSize: '10px', color: isDark ? 'rgba(165,185,210,0.7)' : 'rgba(140,100,20,0.5)', marginTop: '5px' }}
            >
              * Thuật an sao trường phái Thiên Kỷ Nghê Hải Hà dùng giờ mặt trời thực để định chuẩn cung Mệnh.
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Giờ sinh */}
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', fontSize: '11px', color: labelClr, marginBottom: '6px', letterSpacing: '0.05em' }}>
          Thời khắc sinh (Giờ đồng hồ địa phương)
        </label>
        <div style={{ borderRadius: '14px', padding: '12px', background: panelBg, border: `1px solid ${panelBorder}`, opacity: form.unknownTime ? 0.45 : 1, pointerEvents: form.unknownTime ? 'none' : 'auto', transition: 'opacity 0.2s' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '8px' }}>
            <select
              value={form.clockHour}
              onChange={e => setForm({ ...form, clockHour: e.target.value })}
              style={inputStyle}
            >
              {Array.from({ length: 24 }, (_, i) => i).map(h => (
                <option key={h} value={String(h)}>{h.toString().padStart(2, '0')} giờ</option>
              ))}
            </select>
            <select
              value={form.clockMinute}
              onChange={e => setForm({ ...form, clockMinute: e.target.value })}
              style={inputStyle}
            >
              {Array.from({ length: 60 }, (_, i) => i).map(min => (
                <option key={min} value={String(min)}>{min.toString().padStart(2, '0')} phút</option>
              ))}
            </select>
          </div>
          {/* Kết quả Giờ mặt trời thực */}
          <div style={{ textAlign: 'center', padding: '4px 0' }}>
            <span style={{ fontSize: '10px', color: isDark ? 'rgba(170,195,220,0.75)' : 'rgba(140,100,20,0.6)' }}>
              Giờ mặt trời thực →{' '}
            </span>
            <span style={{ fontSize: '14px', color: goldText, fontWeight: 600, letterSpacing: '0.05em' }}>
              {shichenInfo.name}
            </span>
            {shichenInfo && (
              <span style={{ fontSize: '10px', color: isDark ? 'rgba(170,195,220,0.75)' : 'rgba(140,100,20,0.6)', marginLeft: '6px' }}>
                ({shichenInfo.range})
              </span>
            )}
          </div>
        </div>
        <label style={{ display: 'flex', alignItems: 'center', gap: '7px', marginTop: '8px', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={form.unknownTime}
            onChange={e => setForm({ ...form, unknownTime: e.target.checked })}
            style={{ width: '14px', height: '14px', borderRadius: '4px', cursor: 'pointer' }}
          />
          <span style={{ fontSize: '10px', color: isDark ? 'rgba(165,185,210,0.8)' : 'rgba(140,100,20,0.6)' }}>
            Không rõ giờ sinh, an theo giờ Tý (23:00 – 01:00)
          </span>
        </label>
      </div>

      {/* Giới tính */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', fontSize: '11px', color: labelClr, marginBottom: '6px', letterSpacing: '0.05em' }}>
          Giới tính
        </label>
        <div style={{ display: 'flex', gap: '10px' }}>
          {(['male', 'female'] as const).map(g => {
            const active = form.gender === g;
            const isMale = g === 'male';
            const accent = isMale ? '37,99,235' : '225,29,72';
            return (
              <motion.button
                key={g}
                type="button"
                onClick={() => setForm({ ...form, gender: g })}
                whileTap={{ scale: 0.97 }}
                style={{
                  flex: 1,
                  padding: '11px',
                  borderRadius: '14px',
                  fontSize: '13px',
                  fontWeight: 500,
                  border: `1px solid ${active ? `rgba(${accent},0.6)` : inputBorder}`,
                  background: active ? `rgba(${accent},0.08)` : inputBg,
                  color: active ? `rgba(${accent},0.9)` : (isDark ? 'rgba(190,205,225,0.7)' : 'rgba(100,80,40,0.5)'),
                  transition: 'all 0.2s',
                  cursor: 'pointer',
                }}
              >
                {isMale ? '♂ Nam Mạng' : '♀ Nữ Mạng'}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Summary chip */}
      <AnimatePresence>
        {showSummary && (
          <motion.div
            initial={{ opacity: 0, y: -8, height: 0, marginBottom: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto', marginBottom: 12 }}
            exit={{ opacity: 0, y: -8, height: 0, marginBottom: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <div style={{
              background: summaryBg,
              border: `1px solid ${summaryBorder}`,
              borderRadius: '12px',
              padding: '9px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}>
              <span style={{ fontSize: '12px', color: summaryClr }}>✓</span>
              <span style={{ fontSize: '11px', color: summaryClr, letterSpacing: '0.02em', flex: 1 }}>
                {summaryText}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nút Khởi Tạo Lá Số */}
      {!hideSubmit && (
        <motion.button
          type="submit"
          disabled={loading}
          whileHover={loading ? {} : { scale: 1.01 }}
          whileTap={loading ? {} : { scale: 0.98 }}
          style={{
            width: '100%',
            padding: '14px',
            borderRadius: '16px',
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '0.12em',
            border: 'none',
            cursor: loading ? 'not-allowed' : 'pointer',
            background: loading
              ? (isDark ? 'rgba(212,168,67,0.15)' : 'rgba(180,120,20,0.15)')
              : (isDark
                ? 'linear-gradient(135deg, rgba(180,130,40,0.9), rgba(240,200,80,0.9))'
                : 'linear-gradient(135deg, #9a6210, #c88020)'),
            color: loading ? (isDark ? 'rgba(212,168,67,0.4)' : 'rgba(120,80,10,0.4)') : (isDark ? '#08080a' : '#fff8e8'),
            boxShadow: loading ? 'none' : (isDark ? '0 4px 20px rgba(212,168,67,0.2)' : '0 4px 16px rgba(140,100,20,0.25)'),
            transition: 'all 0.2s',
          }}
        >
          {loading ? (
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                style={{ display: 'inline-block', width: '12px', height: '12px', border: '2px solid currentColor', borderTopColor: 'transparent', borderRadius: '50%' }}
              />
              Đang an sao lập lá số…
            </span>
          ) : 'LẬP LÁ SỐ TỬ VI · KHÁM PHÁ MỆNH CÁCH'}
        </motion.button>
      )}

      {/* Cam kết bảo mật & Quyền riêng tư */}
      <div className="flex items-center justify-center gap-1.5 text-[11px] pt-3 opacity-80" style={{ color: isDark ? 'rgba(212,168,67,0.75)' : 'rgba(120,80,10,0.75)' }}>
        <span className="text-emerald-400">🔒</span>
        <span>
          Bảo mật tuyệt đối: Mọi thông tin ngày giờ sinh chỉ lưu trên máy bạn, không gửi lên máy chủ.
        </span>
      </div>
    </motion.form>
  );
}
