'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

export interface CoPhongCornerOrnamentsProps {
  isDark: boolean;
}

/**
 * Họa tiết Hồi Văn Cổ Phong cho 4 góc khung thẻ.
 */
export function CoPhongCornerOrnaments({ isDark }: CoPhongCornerOrnamentsProps) {
  const strokeColor = isDark ? 'rgba(229, 193, 88, 0.72)' : 'rgba(154, 106, 16, 0.68)';
  const accentColor = isDark ? 'rgba(254, 240, 138, 0.85)' : 'rgba(120, 53, 15, 0.75)';

  const corners = [
    { pos: 'top-2 left-2', transform: undefined },
    { pos: 'top-2 right-2', transform: 'scaleX(-1)' },
    { pos: 'bottom-2 left-2', transform: 'scaleY(-1)' },
    { pos: 'bottom-2 right-2', transform: 'scale(-1, -1)' },
  ];

  return (
    <>
      {corners.map((c, idx) => (
        <svg
          key={idx}
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
          aria-hidden="true"
          className={clsx('absolute pointer-events-none select-none z-10', c.pos)}
          style={c.transform ? { transform: c.transform } : undefined}
        >
          {/* Khung góc Hồi Văn ngoài */}
          <path
            d="M2 20V4C2 2.89543 2.89543 2 4 2H20"
            stroke={strokeColor}
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          {/* Đường gân trong tạo họa tiết lồng góc */}
          <path
            d="M5.5 15V6.5C5.5 5.94772 5.94772 5.5 6.5 5.5H15"
            stroke={strokeColor}
            strokeWidth="0.9"
            strokeOpacity="0.7"
            strokeLinecap="round"
          />
          {/* Chốt góc Hồi Văn vuông */}
          <path
            d="M5.5 10.5H10.5V5.5"
            stroke={strokeColor}
            strokeWidth="0.85"
            strokeOpacity="0.6"
          />
          {/* Hạt kim cương điểm xuyết góc */}
          <rect
            x="2.2"
            y="2.2"
            width="2.4"
            height="2.4"
            transform="rotate(45 3.4 3.4)"
            fill={accentColor}
          />
        </svg>
      ))}
    </>
  );
}

export interface DivinationLoadingCardProps {
  isDark: boolean;
  isVip?: boolean | string;
  topicLabel?: string;
  dimensionLabel?: string;
  timeView?: 'mingpan' | 'natal' | 'daxian' | 'liunian';
  compact?: boolean;
}

const TRIGRAMS = [
  { symbol: '☰', deg: 0 },
  { symbol: '☱', deg: 45 },
  { symbol: '☲', deg: 90 },
  { symbol: '☳', deg: 135 },
  { symbol: '☴', deg: 180 },
  { symbol: '☵', deg: 225 },
  { symbol: '☶', deg: 270 },
  { symbol: '☷', deg: 315 },
] as const;

const DIACHI_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330] as const;

export default function DivinationLoadingCard({
  isDark,
  isVip = false,
  topicLabel = 'Mệnh Cách',
  dimensionLabel = 'Bản Mệnh',
  timeView = 'natal',
  compact = false,
}: DivinationLoadingCardProps) {
  const vipActive = Boolean(isVip);
  const [stepIndex, setStepIndex] = useState(0);

  const ritualSteps = [
    'An định 12 cung vị & tinh hệ Chính Tinh…',
    'Hội chiếu Tam Phương Tứ Chính & giáp cung…',
    timeView === 'liunian'
      ? 'Khởi vận Lưu Niên & đối chiếu cung hạn…'
      : timeView === 'daxian'
        ? 'Luận chuyển Đại Hạn & cát hung thập niên…'
        : 'Suy diễn Tứ Hóa (Lộc · Quyền · Khoa · Kỵ)…',
    'Kết tinh khẩu quyết Thiên Kỷ & lời luận…',
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setStepIndex(prev => (prev + 1) % 4);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  // Màu sắc tương thích Dark (huyền mặc + kim sa) & Light (giấy tuyên + chu sa/đồng cổ)
  const goldLine = isDark ? 'rgba(212, 168, 67, 0.55)' : 'rgba(154, 106, 16, 0.55)';
  const goldSoft = isDark ? 'rgba(212, 168, 67, 0.25)' : 'rgba(161, 114, 34, 0.28)';
  const trigramColor = isDark ? '#F6D878' : '#78350F';
  const yangColor = isDark ? '#E5C158' : '#9A6A10';
  const yinColor = isDark ? '#0B1120' : '#FFFDF7';

  const cardinalColors = isDark
    ? ['#4ADE80', '#60A5FA', '#FACC15', '#F87171'] // Lộc, Quyền, Khoa, Kỵ
    : ['#15803D', '#1D4ED8', '#A16207', '#B91C1C'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 6, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={clsx(
        'relative rounded-2xl overflow-hidden text-center flex flex-col items-center justify-center border select-none max-w-full',
        compact ? 'py-5 px-4 my-1.5 space-y-2.5' : 'py-6 px-4 sm:py-7 sm:px-6 my-2 space-y-3.5'
      )}
      style={{
        background: isDark
          ? 'linear-gradient(165deg, rgba(14, 18, 32, 0.96) 0%, rgba(22, 17, 10, 0.97) 52%, rgba(9, 13, 24, 0.98) 100%)'
          : 'linear-gradient(165deg, #FFFDF7 0%, #FAF0DA 55%, #F4E6C6 100%)',
        borderColor: isDark ? 'rgba(212, 168, 67, 0.45)' : 'rgba(161, 114, 34, 0.5)',
        boxShadow: isDark
          ? '0 12px 36px rgba(0, 0, 0, 0.65), inset 0 0 36px rgba(212, 168, 67, 0.08)'
          : '0 10px 28px rgba(120, 53, 15, 0.12), inset 0 0 28px rgba(184, 146, 42, 0.10)',
      }}
    >
      {/* Viền lồng kép Cổ Phong bên trong */}
      <div
        aria-hidden="true"
        className="absolute inset-[6px] rounded-[11px] pointer-events-none"
        style={{
          border: `1px solid ${isDark ? 'rgba(212, 168, 67, 0.22)' : 'rgba(161, 114, 34, 0.25)'}`,
        }}
      />

      {/* Chốt kim cương đỉnh & đáy trên đường viền trong */}
      <div
        aria-hidden="true"
        className="absolute top-[3.5px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rotate-45 pointer-events-none"
        style={{
          background: isDark ? '#E5C158' : '#9A6A10',
          boxShadow: isDark ? '0 0 6px rgba(229, 193, 88, 0.7)' : 'none',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[3.5px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rotate-45 pointer-events-none"
        style={{
          background: isDark ? '#E5C158' : '#9A6A10',
          boxShadow: isDark ? '0 0 6px rgba(229, 193, 88, 0.7)' : 'none',
        }}
      />

      {/* Họa tiết góc Hồi Văn */}
      <CoPhongCornerOrnaments isDark={isDark} />

      {/* Nền vòng tròn Thiên Bàn mờ ảo phía sau */}
      <svg
        viewBox="0 0 240 240"
        aria-hidden="true"
        className={clsx(
          'absolute inset-0 m-auto w-60 h-60 pointer-events-none',
          isDark ? 'opacity-[0.07]' : 'opacity-[0.09]'
        )}
      >
        <circle cx="120" cy="120" r="110" fill="none" stroke={trigramColor} strokeWidth="0.8" strokeDasharray="3 5" />
        <circle cx="120" cy="120" r="88" fill="none" stroke={trigramColor} strokeWidth="0.6" />
        <circle cx="120" cy="120" r="64" fill="none" stroke={trigramColor} strokeWidth="0.6" strokeDasharray="2 4" />
        <line x1="10" y1="120" x2="230" y2="120" stroke={trigramColor} strokeWidth="0.5" />
        <line x1="120" y1="10" x2="120" y2="230" stroke={trigramColor} strokeWidth="0.5" />
      </svg>

      {/* Hào quang vàng kim tỏa nhẹ ở tâm */}
      <div
        aria-hidden="true"
        className="absolute w-40 h-40 rounded-full pointer-events-none animate-ziwei-aura blur-2xl"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(212, 168, 67, 0.22) 0%, rgba(212, 168, 67, 0) 70%)'
            : 'radial-gradient(circle, rgba(217, 119, 6, 0.18) 0%, rgba(217, 119, 6, 0) 70%)',
        }}
      />

      {/* Thanh ngữ cảnh & Ấn triện Chu Sa */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-2 pt-0.5">
        <span
          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mystic font-medium tracking-wide border"
          style={{
            background: isDark ? 'rgba(212, 168, 67, 0.08)' : 'rgba(255, 253, 247, 0.85)',
            borderColor: isDark ? 'rgba(212, 168, 67, 0.3)' : 'rgba(161, 114, 34, 0.35)',
            color: isDark ? '#FDE68A' : '#78350F',
          }}
        >
          <span style={{ color: isDark ? '#FBBF24' : '#B45309' }}>✦</span>
          <span>
            {topicLabel} · {dimensionLabel}
          </span>
        </span>

        {/* Dấu Ấn Triện Chu Sa (朱砂) */}
        <span
          className="inline-flex items-center px-1.5 py-0.5 rounded-[3px] text-[9px] font-serif font-bold tracking-[0.14em] uppercase"
          style={{
            border: `1px solid ${isDark ? 'rgba(220, 38, 38, 0.65)' : '#9E2A2B'}`,
            background: isDark ? 'rgba(158, 42, 43, 0.2)' : 'rgba(158, 42, 43, 0.1)',
            color: isDark ? '#FCA5A5' : '#9E2A2B',
            boxShadow: isDark
              ? 'inset 0 0 6px rgba(220, 38, 38, 0.2)'
              : 'inset 0 0 4px rgba(158, 42, 43, 0.12)',
          }}
        >
          {vipActive ? 'TRI KỶ' : 'THIÊN CƠ'}
        </span>
      </div>

      {/* Tâm điểm: La Bàn Bát Quái · Tinh Bàn xoay đa tầng */}
      <div
        className={clsx(
          'relative z-10 flex items-center justify-center my-0.5',
          compact ? 'w-[88px] h-[88px]' : 'w-[104px] h-[104px]'
        )}
        aria-hidden="true"
      >
        {/* Tầng 1 (Ngoài): Vòng 12 Địa Chi & 8 Quẻ Bát Quái xoay thuận */}
        <svg
          viewBox="0 0 120 120"
          className="absolute inset-0 w-full h-full animate-ziwei-spin-slow"
        >
          <circle cx="60" cy="60" r="57" fill="none" stroke={goldLine} strokeWidth="0.9" />
          <circle cx="60" cy="60" r="53.5" fill="none" stroke={goldSoft} strokeWidth="0.7" />

          {/* 12 vạch Địa Chi */}
          {DIACHI_ANGLES.map(deg => (
            <line
              key={deg}
              x1="60"
              y1="3.5"
              x2="60"
              y2="6.8"
              stroke={goldLine}
              strokeWidth="0.9"
              transform={`rotate(${deg} 60 60)`}
            />
          ))}

          {/* 8 Quẻ Bát Quái ôm theo vòng tròn */}
          {TRIGRAMS.map(({ symbol, deg }) => {
            const rad = (deg * Math.PI) / 180;
            const radius = 45.5;
            const x = +(60 + radius * Math.sin(rad)).toFixed(2);
            const y = +(60 - radius * Math.cos(rad)).toFixed(2);
            return (
              <text
                key={symbol}
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="8.5"
                fill={trigramColor}
                fillOpacity={isDark ? 0.9 : 0.85}
                transform={`rotate(${deg} ${x} ${y})`}
              >
                {symbol}
              </text>
            );
          })}
        </svg>

        {/* Tầng 2 (Giữa): Quỹ đạo Tinh Tú & 4 điểm Tứ Hóa xoay ngược */}
        <svg
          viewBox="0 0 120 120"
          className="absolute inset-0 w-full h-full animate-ziwei-spin-reverse"
        >
          <circle
            cx="60"
            cy="60"
            r="33.5"
            fill="none"
            stroke={goldLine}
            strokeWidth="0.85"
            strokeDasharray="2.5 3.5"
          />
          <circle cx="60" cy="60" r="27" fill="none" stroke={goldSoft} strokeWidth="0.6" />

          {/* 4 Tinh Điểm Tứ Chính */}
          {[
            { cx: 60, cy: 26.5, color: cardinalColors[0] },
            { cx: 93.5, cy: 60, color: cardinalColors[1] },
            { cx: 60, cy: 93.5, color: cardinalColors[2] },
            { cx: 26.5, cy: 60, color: cardinalColors[3] },
          ].map((node, idx) => (
            <g key={idx}>
              <circle cx={node.cx} cy={node.cy} r="3.6" fill={node.color} fillOpacity="0.22" />
              <circle cx={node.cx} cy={node.cy} r="1.7" fill={node.color} />
            </g>
          ))}
        </svg>

        {/* Tầng 3 (Tâm): Ấn Thái Cực SVG sắc nét */}
        <svg viewBox="0 0 120 120" className="relative w-full h-full">
          <circle
            cx="60"
            cy="60"
            r="20.5"
            fill="none"
            stroke={goldLine}
            strokeWidth="1"
          />
          <circle
            cx="60"
            cy="60"
            r="17"
            fill={yinColor}
            stroke={yangColor}
            strokeWidth="1.15"
          />
          {/* Nửa Dương (Kim/Đồng) */}
          <path
            d="M 60 43 A 17 17 0 0 1 60 77 A 8.5 8.5 0 0 1 60 60 A 8.5 8.5 0 0 0 60 43 Z"
            fill={yangColor}
          />
          {/* Nhãn Âm trong Dương & Nhãn Dương trong Âm */}
          <circle cx="60" cy="51.5" r="2.3" fill={yangColor} />
          <circle cx="60" cy="68.5" r="2.3" fill={yinColor} />
        </svg>
      </div>

      {/* Tiêu đề & Đường phân cách Cổ Phong */}
      <div className="relative z-10 w-full max-w-[360px] space-y-2 px-1">
        <div className="flex items-center justify-center gap-2">
          <span className="text-[10px]" style={{ color: isDark ? '#F59E0B' : '#B45309' }}>❖</span>
          <h4
            className={clsx(
              'font-mystic font-bold uppercase tracking-[0.13em] text-[12px] sm:text-[13.5px] grad-text',
              isDark ? 'grad-text-dark' : 'grad-text-light'
            )}
          >
            {vipActive
              ? 'LỆNH BÀI TRI KỶ · KHAI MỞ THIÊN BÀN'
              : 'BẦN ĐẠO ĐANG KHAI MỞ THIÊN BÀN'}
          </h4>
          <span className="text-[10px]" style={{ color: isDark ? '#F59E0B' : '#B45309' }}>❖</span>
        </div>

        {/* Đường chỉ mảnh vàng kim hai bên ✦ */}
        <div className="flex items-center justify-center gap-2.5 max-w-[240px] mx-auto">
          <div
            className="h-[1px] flex-1"
            style={{
              background: isDark
                ? 'linear-gradient(90deg, transparent 0%, rgba(212, 168, 67, 0.65) 100%)'
                : 'linear-gradient(90deg, transparent 0%, rgba(161, 114, 34, 0.55) 100%)',
            }}
          />
          <span className="text-[9px]" style={{ color: isDark ? '#FBBF24' : '#9A6A10' }}>✦</span>
          <div
            className="h-[1px] flex-1"
            style={{
              background: isDark
                ? 'linear-gradient(90deg, rgba(212, 168, 67, 0.65) 0%, transparent 100%)'
                : 'linear-gradient(90deg, rgba(161, 114, 34, 0.55) 0%, transparent 100%)',
            }}
          />
        </div>
      </div>

      {/* Nhịp nghi thức luân chuyển 4 bước */}
      <div className="relative z-10 w-full max-w-[340px] space-y-2">
        <div className="min-h-[20px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={stepIndex}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="text-[11px] sm:text-[11.5px] font-mystic font-semibold tracking-wide"
              style={{ color: isDark ? '#FDE68A' : '#78350F' }}
            >
              {ritualSteps[stepIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* 4 hạt chỉ báo tiến trình hình thoi */}
        <div className="flex items-center justify-center gap-2" aria-hidden="true">
          {[0, 1, 2, 3].map(idx => {
            const isCurrent = idx === stepIndex;
            const isDone = idx < stepIndex;
            return (
              <span
                key={idx}
                className={clsx(
                  'w-1.5 h-1.5 rotate-45 transition-all duration-300',
                  isCurrent ? 'scale-125' : 'scale-100'
                )}
                style={{
                  background: isCurrent
                    ? (isDark ? '#FBBF24' : '#B45309')
                    : isDone
                      ? (isDark ? 'rgba(251, 191, 36, 0.55)' : 'rgba(180, 83, 9, 0.5)')
                      : (isDark ? 'rgba(212, 168, 67, 0.18)' : 'rgba(161, 114, 34, 0.2)'),
                  boxShadow: isCurrent && isDark ? '0 0 6px rgba(251, 191, 36, 0.8)' : 'none',
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Lời nhắn Đạo gia & Thanh linh khí chảy sáng */}
      <div className="relative z-10 w-full max-w-[340px] space-y-2.5 px-1">
        <p
          className="text-[10.5px] sm:text-[11px] leading-relaxed italic font-serif"
          style={{ color: isDark ? 'rgba(232, 238, 246, 0.78)' : '#5C2D0C' }}
        >
          {vipActive
            ? '“Thượng khách quang lâm, bần đạo lập tức vận khởi linh cơ soi tỏ vận số, không để đạo hữu chờ đợi…”'
            : '“Đạo hữu hoan hỉ tĩnh tâm chờ trong giây lát (~10–15s) để bần đạo điểm chỉ tinh diệu và soi tỏ khí số…”'}
        </p>

        {/* Thanh linh khí mảnh 2px với vệt sáng trôi mượt */}
        <div
          aria-hidden="true"
          className="relative w-full max-w-[200px] h-[2px] mx-auto rounded-full overflow-hidden"
          style={{
            background: isDark ? 'rgba(212, 168, 67, 0.16)' : 'rgba(161, 114, 34, 0.18)',
          }}
        >
          <div
            className="absolute inset-y-0 w-1/3 rounded-full animate-ziwei-shimmer"
            style={{
              background: isDark
                ? 'linear-gradient(90deg, transparent 0%, #FDE047 50%, transparent 100%)'
                : 'linear-gradient(90deg, transparent 0%, #B45309 50%, transparent 100%)',
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}
