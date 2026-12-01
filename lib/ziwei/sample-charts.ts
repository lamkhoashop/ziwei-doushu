import type { BirthInfo } from './types';

export interface SampleChartPreset {
  id: string;
  name: string;
  badge: string;
  highlight: string;
  birthInfo: BirthInfo;
}

/**
 * Bộ lá số mẫu / danh nhân kinh điển (Việt hóa chuẩn chỉ số địa chi giờ 0–11)
 * Dùng cho trải nghiệm xem thử 1 chạm trên trang /chart khi người dùng chưa nhớ giờ sinh.
 */
export const SAMPLE_CHARTS: SampleChartPreset[] = [
  {
    id: 'li-jiacheng',
    name: 'Lý Gia Thành',
    badge: 'Tài Khố Tụ Lộc',
    highlight: 'Tỷ phú Hồng Kông · Tài Bạch Lộc Tồn giữ kho, tích lũy bền vững',
    birthInfo: {
      name: 'Lý Gia Thành (Mẫu)',
      year: 1928,
      month: 7,
      day: 29,
      hour: 3, // Giờ Mão
      gender: 'male',
      province: 'Mẫu Kinh Điển',
      city: 'Triều Châu',
      longitude: 116.62,
    },
  },
  {
    id: 'jack-ma',
    name: 'Jack Ma (Mã Vân)',
    badge: 'Phá Cách Khai Sáng',
    highlight: 'Nhà sáng lập Alibaba · Quan Lộc ứng với đế chế thương mại mạng',
    birthInfo: {
      name: 'Jack Ma (Mẫu)',
      year: 1964,
      month: 9,
      day: 10,
      hour: 5, // Giờ Tỵ
      gender: 'male',
      province: 'Mẫu Kinh Điển',
      city: 'Hàng Châu',
      longitude: 120.15,
    },
  },
  {
    id: 'ren-zhengfei',
    name: 'Nhậm Chính Phi',
    badge: 'Thất Sát Nghịch Phong',
    highlight: 'Nhà sáng lập Huawei · Thất Sát thủ Mệnh càng gặp áp lực càng mạnh',
    birthInfo: {
      name: 'Nhậm Chính Phi (Mẫu)',
      year: 1944,
      month: 10,
      day: 25,
      hour: 3, // Giờ Mão
      gender: 'male',
      province: 'Mẫu Kinh Điển',
      city: 'Quý Châu',
      longitude: 106.63,
    },
  },
  {
    id: 'jay-chou',
    name: 'Châu Kiệt Luân',
    badge: 'Tài Nghệ Đào Hoa',
    highlight: 'Thiên vương âm nhạc · Văn Khúc Tham Lang thiên bẩm sáng tạo nghệ thuật',
    birthInfo: {
      name: 'Châu Kiệt Luân (Mẫu)',
      year: 1979,
      month: 1,
      day: 18,
      hour: 1, // Giờ Sửu
      gender: 'male',
      province: 'Mẫu Kinh Điển',
      city: 'Đài Bắc',
      longitude: 121.56,
    },
  },
  {
    id: 'zhang-ailing',
    name: 'Trương Ái Linh',
    badge: 'Văn Tài Tuyệt Đỉnh',
    highlight: 'Nữ văn hào cận đại · Tổ hợp Cô tinh & Văn tinh tạo dấu ấn văn chương',
    birthInfo: {
      name: 'Trương Ái Linh (Mẫu)',
      year: 1920,
      month: 9,
      day: 30,
      hour: 1, // Giờ Sửu
      gender: 'female',
      province: 'Mẫu Kinh Điển',
      city: 'Thượng Hải',
      longitude: 121.47,
    },
  },
];
