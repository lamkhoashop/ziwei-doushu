'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { useTheme } from '@/components/ThemeProvider';
import { copyToClipboard } from '@/lib/clipboard';
import type { ZiweiChart, Palace } from '@/lib/ziwei/types';
import type { TimeView } from './TimeNav';
import {
  toVietnamesePalace,
  toVietnameseStar,
  toVietnameseSiHua,
  STEMS_VI,
  BRANCHES_VI,
} from '@/lib/ziwei/vietnamese';
import { getYearStemIndex, getYearBranchIndex, getSiHuaByStem } from '@/lib/ziwei/sihua';
import { useSmoothStreamText } from '@/lib/useSmoothStreamText';
import DivinationLoadingCard, { CoPhongCornerOrnaments } from './DivinationLoadingCard';
// import SpeechPlayer from './SpeechPlayer'; // Tạm thời ẩn phần đọc, sẽ tối ưu và bật lại sau

interface Message {
  role: 'user' | 'assistant';
  content: string;
  hidden?: boolean;
}

interface SelectedSiHua {
  starName: string;
  siHua: string;
  view: TimeView;
}

interface InsightPanelProps {
  chart: ZiweiChart;
  selectedPalace?: Palace | null;
  selectedSiHua?: SelectedSiHua | null;
  timeView?: TimeView;
  liunianYear?: number;
}

const TOPICS = [
  { key: 'overview',     label: 'Mệnh Cách' },
  { key: 'love',        label: 'Tình Duyên' },
  { key: 'career',      label: 'Sự Nghiệp' },
  { key: 'wealth',      label: 'Tài Bạch' },
  { key: 'health',      label: 'Sức Khỏe' },
  { key: 'personality', label: 'Tính Cách' },
] as const;

const TOPIC_PROMPTS: Record<string, string> = {
  overview: `Xin phân tích tổng quan mệnh cách, trình bày theo cấu trúc chuẩn sau:

**【ĐỊNH TÍNH MỆNH CÁCH】**
Khái quát một câu về cốt cách, khí chất và bố cục lớn của lá số.

**【CHÍNH TINH MỆNH CUNG】**
Đặc tính cốt lõi của các chính tinh tại Mệnh Cung, góc nhìn theo trường phái Thiên Kỷ Nghê Hải Hà.

**【TAM PHƯƠNG TỨ CHÍNH】**
Phân tích liên hoàn Tài Bạch, Quan Lộc, Thiên Di hội chiếu Mệnh Cung.

**【ĐẠI HẠN HIỆN TẠI】**
Xu hướng vận khí 10 năm hiện tại và những điểm then chốt cần chú ý.

**【ƯU THẾ & ĐỊNH HƯỚNG HÀNH ĐỘNG】**
Sở trường thiên bẩm, cùng lời khuyên tu dưỡng và hành động thực tế.`,

  love: `Xin phân tích chuyên sâu vận tình cảm hôn nhân, trình bày theo cấu trúc sau:

**【CỤC DIỆN TÌNH CẢM】**
Khái quát một câu về cách cục tình cảm và hôn nhân.

**【PHÂN TÍCH CUNG PHU THÊ & PHÚC ĐỨC】**
Chính tinh, phụ tinh, tứ hóa và luận giải theo lý pháp Nghê Hải Hà ("Xem hôn nhân phải phối hợp cung Phúc Đức").

**【TAM PHƯƠNG HỘI CHIẾU】**
Ảnh hưởng của các cung xung chiếu và tam hợp đến đường tình duyên.

**【VẬN TÌNH DUYÊN ĐẠI HẠN HIỆN TẠI】**
Xu thế 10 năm hiện tại và thời điểm quan trọng.

**【LỜI KHUYÊN GIA ĐẠO】**
Giải pháp dung hòa thực tế để giữ gìn hòa khí và hạnh phúc.`,

  career: `Xin phân tích chuyên sâu con đường sự nghiệp và công danh:

**【ĐỊNH TÍNH SỰ NGHIỆP】**
Một câu định tính: hợp làm công chức, chuyên môn kỹ thuật, quản lý hay tự thân kinh doanh lập nghiệp.

**【PHÂN TÍCH CUNG QUAN LỘC】**
Chính tinh, tứ hóa tọa thủ và thế đứng công danh.

**【LIÊN HOÀN TÀI BẠCH & THIÊN DI】**
Nguồn tài trợ, cơ hội mở rộng và quan hệ xã hội hỗ trợ sự nghiệp.

**【ĐẠI HẠN HIỆN TẠI VỀ CÔNG DANH】**
Vận trình thăng trầm trong 10 năm này.

**【CHIẾN LƯỢC HÀNH ĐỘNG】**
Ngành nghề phù hợp, chiến lược phát triển và thời cơ bứt phá.`,

  wealth: `Xin phân tích chuyên sâu về tài lộc và tiền bạc:

**【MÔ HÌNH TÀI VẬN】**
Một câu định tính: Tài vận chủ động hay thụ động, tích lũy vững chắc hay đột phá kinh doanh.

**【CUNG TÀI BẠCH & ĐIỀN TRẠCH】**
Khả năng tụ tài, kho tiền Điền Trạch và phương thức sinh lời.

**【TỨ HÓA ĐẾN TÀI LỘC】**
Ảnh hưởng của Hóa Lộc, Hóa Quyền, Hóa Kỵ đối với tiền bạc.

**【VẬN TÀI CHÍNH ĐẠI HẠN HIỆN TẠI】**
Dòng tiền, cơ hội đầu tư và rủi ro hao tài trong 10 năm này.

**【LỜI KHUYÊN QUẢN LÝ TÀI CHÍNH】**
Chiến lược giữ tiền, đầu tư bền vững.`,

  health: `Xin phân tích về sức khỏe và tật ách:

**【TẬT ÁCH & BẢN NGUYÊN】**
Ý nghĩa các tinh diệu tại Tật Ách và thể trạng tiên thiên.

**【CƠ QUAN & NGUY CƠ CẦN LƯU Ý】**
Phân tích theo âm dương ngũ hành và kinh lạc (lý luận Tí Ngọ Lưu Chú).

**【ĐẠI HẠN VỀ THỂ CHẤT】**
Xu hướng sức khỏe trong giai đoạn hiện tại.

**【HƯỚNG DẪN DƯỠNG SINH】**
Lời khuyên ăn uống, thói quen và rèn luyện thể chất.`,

  personality: `Xin phân tích chuyên sâu về tâm lý và tính cách:

**【CỐT CÁCH NỘI TÂM】**
Bản tính sâu xa, khí chất và thế giới nội tâm.

**【TƯ DUY & PHONG THÁI XÃ HỘI】**
Cách đối nhân xử thế, phong cách giao tế và phản ứng khi gặp áp lực.

**【ĐIỂM MẠNH & GÓC KHUẤT TÂM LÝ】**
Thiên hướng tài năng và điểm mù tâm lý cần tỉnh thức vượt qua.

**【BÀI HỌC TU DƯỠNG】**
Định hướng phát triển bản thân để đạt tới sự cân bằng và thành tựu.`,
};

function buildTopicPrompt(
  topicKey: string,
  timeView: TimeView,
  liunianYear: number,
  chart: ZiweiChart,
): string {
  if (timeView === 'mingpan') {
    return TOPIC_PROMPTS[topicKey] || TOPIC_PROMPTS.overview;
  }

  const currentDx = chart.daXians[chart.currentDaXianIndex];

  if (timeView === 'daxian') {
    const dxLabel = currentDx
      ? `${currentDx.startAge}–${currentDx.endAge} tuổi tại ${toVietnamesePalace(currentDx.palaceName)} (${BRANCHES_VI[currentDx.palaceBranch]})`
      : '10 năm hiện tại';
    const dxPal = currentDx ? chart.palaces.find(p => p.branch === currentDx.palaceBranch) : undefined;
    const dxSiHua = dxPal ? getSiHuaByStem(dxPal.stem) : null;
    const dxSiHuaDesc = dxSiHua
      ? `${toVietnameseStar(dxSiHua['禄'])} Hóa Lộc, ${toVietnameseStar(dxSiHua['权'])} Hóa Quyền, ${toVietnameseStar(dxSiHua['科'])} Hóa Khoa, ${toVietnameseStar(dxSiHua['忌'])} Hóa Kỵ`
      : '';

    const topicMap: Record<string, string> = {
      overview: `Xin phân tích chuyên sâu 【TỔNG QUAN VẬN THẾ ĐẠI HẠN ${dxLabel.toUpperCase()}】 theo trường phái Nghê Hải Hà:

**【CỤC DIỆN ĐẠI HẠN ${currentDx ? `${currentDx.startAge}–${currentDx.endAge} TUỔI` : ''}】**
Khái quát thời thế 10 năm này: đây là giai đoạn tấn công mở mang hay ẩn nhẫn tích lũy.

**【CUNG MỆNH ĐẠI HẠN & TINH DIỆU】**
Phân tích chính tinh, phụ tinh tại cung Mệnh Đại Hạn và Tam Phương Tứ Chính Đại Hạn.

**【TỨ HÓA ĐẠI HẠN】**
Tác động của bộ Tứ Hóa Đại Hạn (${dxSiHuaDesc}) lên các phương diện công danh, tài lộc, tình cảm.

**【CHIẾN LƯỢC 10 NĂM】**
Hướng đi thực tế và bài học lớn nhất cần nắm bắt trong đại vận này.`,

      love: `Xin phân tích chuyên sâu 【TÌNH DUYÊN & HÔN NHÂN TRONG ĐẠI HẠN ${dxLabel.toUpperCase()}】:

**【XU HƯỚNG TÌNH CẢM 10 NĂM】**
Biến chuyển tình cảm, hỷ sự hay thử thách hôn nhân trong chặng đại hạn này.

**【CUNG ĐẠI HẠN PHU THÊ & PHÚC ĐỨC】**
Sự giao hội giữa cung Phu Thê Đại Hạn, Tứ Hóa Đại Hạn (${dxSiHuaDesc}) và Phu Thê bản mệnh.

**【LỜI KHUYÊN GIA ĐẠO ĐẠI HẠN】**
Cách ứng xử, giữ gìn hòa khí hoặc chọn thời điểm thuận lợi cho lương duyên.`,

      career: `Xin phân tích chuyên sâu 【SỰ NGHIỆP & CÔNG DANH TRONG ĐẠI HẠN ${dxLabel.toUpperCase()}】:

**【THỜI VẬN CÔNG DANH 10 NĂM】**
Đánh giá vận trình thăng tiến, cơ hội chuyển hướng nghề nghiệp hay khởi nghiệp trong đại vận này.

**【CUNG ĐẠI HẠN QUAN LỘC & TAM PHƯƠNG】**
Phân tích cung Quan Lộc Đại Hạn, Thiên Di Đại Hạn và Tứ Hóa Đại Hạn (${dxSiHuaDesc}).

**【CHIẾN LƯỢC SỰ NGHIỆP 10 NĂM】**
Mũi nhọn cần đầu tư, lĩnh vực nên mở rộng và cạm bẫy cần tránh.`,

      wealth: `Xin phân tích chuyên sâu 【TÀI BẠCH & TIỀN BẠC TRONG ĐẠI HẠN ${dxLabel.toUpperCase()}】:

**【VẬN TÀI CHÍNH 10 NĂM】**
Dòng tiền đại vận này vượng hay tụ tán thất thường, khả năng tích lũy tài sản.

**【CUNG ĐẠI HẠN TÀI BẠCH & ĐIỀN TRẠCH】**
Tác động của bộ Tứ Hóa Đại Hạn (${dxSiHuaDesc}) đến cơ hội đầu tư, thu nhập và hao tài.

**【KỶ LUẬT TÀI CHÍNH ĐẠI HẠN】**
Chiến lược quản trị rủi ro và giữ tiền trong 10 năm.`,

      health: `Xin phân tích chuyên sâu 【SỨC KHỎE & THỂ CHẤT TRONG ĐẠI HẠN ${dxLabel.toUpperCase()}】:

**【THỂ TRẠNG TRONG ĐẠI HẠN】**
Phân tích cung Tật Ách Đại Hạn phối hợp Tật Ách gốc và Tứ Hóa Đại Hạn (${dxSiHuaDesc}).

**【TẠNG PHỦ & BỆNH LÝ CẦN LƯU TÂM】**
Các nguy cơ sức khỏe, lao lực hoặc tai ách tiềm ẩn trong 10 năm này.

**【PHÉP DƯỠNG SINH ĐẠI HẠN】**
Chế độ sinh hoạt, phòng ngừa thiết thực.`,

      personality: `Xin phân tích chuyên sâu 【TÂM THẾ & CHUYỂN BIẾN TÂM LÝ ĐẠI HẠN ${dxLabel.toUpperCase()}】:

**【BIẾN CHUYỂN NỘI TÂM 10 NĂM】**
Những thay đổi về tư duy, hoài bão và cách nhìn nhận cuộc đời trong đại vận này.

**【ÁP LỰC & ĐIỂM TỰA TINH THẦN】**
Ảnh hưởng của Đại Hạn Phúc Đức và Tứ Hóa Đại Hạn (${dxSiHuaDesc}) lên tâm lý.

**【TÂM THẾ TU DƯỠNG】**
Cách điều hòa cảm xúc để vững vàng đi qua 10 năm.`,
    };
    return topicMap[topicKey] || topicMap.overview;
  }

  // timeView === 'liunian'
  const stemIdx = getYearStemIndex(liunianYear);
  const branchIdx = getYearBranchIndex(liunianYear);
  const canChi = `${STEMS_VI[stemIdx]} ${BRANCHES_VI[branchIdx]}`;
  const age = liunianYear - chart.birthInfo.year + 1;
  const lnSiHua = getSiHuaByStem(stemIdx);
  const lnSiHuaDesc = `${toVietnameseStar(lnSiHua['禄'])} Hóa Lộc, ${toVietnameseStar(lnSiHua['权'])} Hóa Quyền, ${toVietnameseStar(lnSiHua['科'])} Hóa Khoa, ${toVietnameseStar(lnSiHua['忌'])} Hóa Kỵ`;
  const branchName = BRANCHES_VI[branchIdx];

  const topicMap: Record<string, string> = {
    overview: `Xin phân tích chuyên sâu 【VẬN TRÌNH TỔNG QUAN LƯU NIÊN ${liunianYear} (${canChi} · ${age} tuổi âm lịch)】, tập trung hoàn toàn vào năm ${liunianYear}:

**【TỔNG QUAN VẬN KHÍ NĂM ${liunianYear}】**
Đánh giá hung cát tổng thể của năm ${canChi}: năm thuận lợi bứt phá hay năm cần giữ thế ổn định.

**【LƯU THÁI TUẾ CUNG ${branchName.toUpperCase()} & TAM PHƯƠNG】**
Phân tích cung vị Lưu Thái Tuế năm ${liunianYear} đóng tại ${branchName} cùng các cung tam hợp, xung chiếu và Thần Sát năm ${liunianYear}.

**【TÁC ĐỘNG LƯU TỨ HÓA NĂM ${liunianYear}】**
Giải mã ảnh hưởng của ${lnSiHuaDesc} phối hợp cùng Đại Hạn hiện tại.

**【ĐỊNH HƯỚNG HÀNH ĐỘNG NĂM ${liunianYear}】**
Lời khuyên cốt lõi về công việc, tiền bạc, gia đạo và những thời điểm then chốt trong năm ${liunianYear}.`,

    love: `Xin phân tích chuyên sâu 【TÌNH DUYÊN & GIA ĐẠO NĂM ${liunianYear} (${canChi} · ${age} tuổi âm lịch)】, tập trung 100% vào năm ${liunianYear}:

**【CỤC DIỆN TÌNH CẢM NĂM ${liunianYear}】**
Xu hướng đào hoa, cơ hội kết hôn/hỷ sự hay nguy cơ mâu thuẫn tình cảm trong năm ${canChi}.

**【CUNG LƯU PHU THÊ & LƯU PHÚC ĐỨC ${liunianYear}】**
Phân tích cung Lưu Niên Phu Thê năm ${liunianYear} phối hợp Lưu Thái Tuế tại ${branchName} và Phu Thê gốc.

**【TÁC ĐỘNG LƯU TỨ HÓA ĐẾN TÌNH CẢM ${liunianYear}】**
Phân tích chi tiết ${lnSiHuaDesc} tác động lên duyên nợ và cảm xúc lứa đôi trong năm ${liunianYear}.

**【LỜI KHUYÊN GIỮ GÌN HÒA KHÍ】**
Cách hóa giải xung khắc và nắm bắt thời cơ tình cảm trong năm ${liunianYear}.`,

    career: `Xin phân tích chuyên sâu 【SỰ NGHIỆP & CÔNG DANH NĂM ${liunianYear} (${canChi} · ${age} tuổi âm lịch)】, tập trung 100% vào năm ${liunianYear}:

**【XU THẾ CÔNG DANH NĂM ${liunianYear}】**
Đánh giá vận trình công việc, khả năng thăng chức, chuyển việc hay mở rộng làm ăn trong năm ${canChi}.

**【LƯU QUAN LỘC & LƯU THÁI TUẾ ${liunianYear}】**
Phân tích cung Lưu Quan Lộc năm ${liunianYear}, Lưu Thái Tuế tại ${branchName} và Tam Phương Tứ Chính hội chiếu.

**【TÁC ĐỘNG LƯU TỨ HÓA NĂM ${liunianYear}】**
Ảnh hưởng trực tiếp của ${lnSiHuaDesc} đến uy tín, quý nhân, hợp đồng và đối tác trong năm ${liunianYear}.

**【CHIẾN LƯỢC CÔNG VIỆC NĂM ${liunianYear}】**
Việc nên làm, việc cần tránh và lời khuyên hành động thực tế cho năm ${liunianYear}.`,

    wealth: `Xin phân tích chuyên sâu 【TÀI BẠCH & TIỀN BẠC NĂM ${liunianYear} (${canChi} · ${age} tuổi âm lịch)】, tập trung 100% vào năm ${liunianYear}:

**【TỔNG QUAN TÀI VẬN NĂM ${liunianYear}】**
Năm ${canChi} tài lộc dồi dào sinh lời hay cần đề phòng hao tán, chi tiêu lớn.

**【CUNG LƯU TÀI BẠCH & LƯU ĐIỀN TRẠCH ${liunianYear}】**
Phân tích cung Lưu Tài Bạch năm ${liunianYear} và sự tương tác với cung Tài Bạch bản mệnh / Đại Hạn.

**【LƯU TỨ HÓA TÀI LỘC NĂM ${liunianYear}】**
Tác động của ${lnSiHuaDesc} (đặc biệt Lưu Hóa Lộc & Lưu Hóa Kỵ) đến dòng tiền, đầu tư, vay mượn trong năm ${liunianYear}.

**【KẾ HOẠCH TÀI CHÍNH NĂM ${liunianYear}】**
Chiến lược thu - chi, đầu tư an toàn và giữ tài lộc trong năm ${liunianYear}.`,

    health: `Xin phân tích chuyên sâu 【SỨC KHỎE & BÌNH AN NĂM ${liunianYear} (${canChi} · ${age} tuổi âm lịch)】, tập trung 100% vào năm ${liunianYear}:

**【XU HƯỚNG THỂ TRẠNG NĂM ${liunianYear}】**
Đánh giá tổng quan sức khỏe, áp lực tinh thần và các hạn tai ách trong năm ${canChi}.

**【CUNG LƯU TẬT ÁCH & THẦN SÁT NĂM ${liunianYear}】**
Phân tích cung Lưu Tật Ách năm ${liunianYear}, các sát tinh và vòng Tuế Tiền/Tướng Tiền (Tang Môn, Bạch Hổ, Bệnh Phù...) năm ${liunianYear}.

**【TÁC ĐỘNG LƯU TỨ HÓA & NGŨ HÀNH】**
Cảnh báo cơ quan tạng phủ cần chăm sóc hoặc phòng ngừa đi lại trong năm ${liunianYear}.

**【HƯỚNG DẪN DƯỠNG SINH ${liunianYear}】**
Biện pháp phòng bệnh, giữ gìn thân tâm an lạc trong năm ${liunianYear}.`,

    personality: `Xin phân tích chuyên sâu 【TÂM TRẠNG & ĐỐI NHÂN XỬ THẾ NĂM ${liunianYear} (${canChi} · ${age} tuổi âm lịch)】, tập trung 100% vào năm ${liunianYear}:

**【TÂM THẾ & CẢM XÚC NĂM ${liunianYear}】**
Trạng thái tinh thần, áp lực nội tâm và khao khát bứt phá của đương số trong năm ${canChi}.

**【CUNG LƯU PHÚC ĐỨC & LƯU THIÊN DI ${liunianYear}】**
Phân tích đời sống tinh thần và các mối quan hệ giao tế xã hội trong năm ${liunianYear}.

**【TÁC ĐỘNG LƯU TỨ HÓA ĐẾN TÂM LÝ】**
Cách ${lnSiHuaDesc} tác động lên suy nghĩ, quyết định và ứng xử năm ${liunianYear}.

**【PHƯƠNG CHÂM SỐNG NĂM ${liunianYear}】**
Tâm thế nên giữ để đón cát tránh hung trong năm ${liunianYear}.`,
  };
  return topicMap[topicKey] || topicMap.overview;
}

const PALACE_ROLES: Record<string, string> = {
  '命宫':   'Bản mệnh, cốt cách, ý chí và tính cách tiên thiên',
  '兄弟宫': 'Anh em, bạn bè tri kỷ, đối tác hợp tác',
  '夫妻宫': 'Tình duyên, hôn nhân, tính cách bạn đời',
  '子女宫': 'Con cái, hậu duệ, cấp dưới và người kế cận',
  '财帛宫': 'Tài lộc, cách thức kiếm tiền, dòng tiền',
  '疾厄宫': 'Sức khỏe, thể trạng, cơ địa bệnh tật',
  '迁移宫': 'Xuất ngoại, giao tế xã hội, cơ hội bên ngoài',
  '交友宫': 'Bạn bè, đồng liêu, quý nhân và trợ lực xã hội',
  '仆役宫': 'Bạn bè, đồng liêu, quý nhân và trợ lực xã hội',
  '官禄宫': 'Công danh, chức vụ, sự nghiệp và vị thế xã hội',
  '田宅宫': 'Điền sản, nhà đất, tài khố và nền tảng gia đình',
  '福德宫': 'Nội tâm, phúc phận tinh thần, thọ khảo',
  '父母宫': 'Cha mẹ, trưởng bối, di truyền và phúc ấm',
};

function renderInlineMarkdown(text: string, isDark: boolean = true) {
  // Loại bỏ hoàn toàn bất kỳ thẻ br hoặc HTML thô còn sót lại trong dòng
  const cleanText = text.replace(/<br\s*\/?>/gi, ' ');
  const boldParts = cleanText.split(/\*\*(.+?)\*\*/);
  return boldParts.map((bPart, bIdx) => {
    if (bIdx % 2 === 1) {
      return (
        <strong
          key={bIdx}
          className={clsx(
            "font-bold",
            isDark ? "text-amber-200 drop-shadow-[0_0_4px_rgba(251,191,36,0.3)]" : "text-[#1C1917]"
          )}
        >
          {bPart}
        </strong>
      );
    }
    const italicParts = bPart.split(/\*(.+?)\*/);
    return italicParts.map((iPart, iIdx) => {
      if (iIdx % 2 === 1) {
        return (
          <em
            key={iIdx}
            className={clsx(
              "italic font-serif",
              isDark ? "text-amber-100/90" : "text-[#78350F] font-medium"
            )}
          >
            {iPart}
          </em>
        );
      }
      return iPart;
    });
  });
}


// ─── Nút Sao Chép Văn Bản (Tối ưu đặc biệt cho Điện thoại & Web) ───
function CopyButton({
  text,
  label = 'Sao chép',
  copiedLabel = 'Đã chép ✓',
  className,
  isDark = true,
  variant = 'compact',
}: {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  isDark?: boolean;
  variant?: 'compact' | 'pill' | 'mini' | 'icon';
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Icon-only variant for section headers (chỉ chiếm 28px, KHÔNG lấn chiếm hay che mất tiêu đề)
  if (variant === 'icon') {
    return (
      <button
        type="button"
        onClick={handleCopy}
        title={copied ? 'Đã sao chép phân đoạn này' : 'Sao chép riêng phân đoạn này'}
        aria-label={copied ? 'Đã sao chép' : 'Sao chép đoạn này'}
        className={clsx(
          "shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-md transition-all select-none cursor-pointer active:scale-90",
          copied
            ? "border border-emerald-500/80 bg-emerald-500/25 text-emerald-300 shadow-[0_0_8px_rgba(16,185,129,0.35)]"
            : (isDark
                ? "border border-amber-500/35 bg-amber-500/15 text-amber-200 hover:bg-amber-500/30 text-xs"
                : "border border-amber-500/40 bg-white/90 text-[#78350F] hover:bg-amber-100 text-xs shadow-sm"),
          className
        )}
      >
        <span className="text-xs leading-none">{copied ? '✓' : '📋'}</span>
      </button>
    );
  }

  if (variant === 'mini') {
    return (
      <button
        type="button"
        onClick={handleCopy}
        title={copied ? 'Đã sao chép vào bộ nhớ tạm' : 'Sao chép đoạn này'}
        className={clsx(
          "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mystic font-semibold tracking-wider transition-all select-none cursor-pointer active:scale-95",
          copied
            ? "border border-emerald-500/70 bg-emerald-500/25 text-emerald-300 shadow-[0_0_8px_rgba(16,185,129,0.3)]"
            : (isDark
                ? "border border-amber-500/35 bg-amber-500/15 text-amber-200 hover:bg-amber-500/30"
                : "border border-amber-500/40 bg-white/90 text-[#78350F] hover:bg-amber-100 shadow-sm"),
          className
        )}
      >
        <span>{copied ? '✓' : '📋'}</span>
        <span>{copied ? copiedLabel : label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={copied ? 'Đã sao chép vào bộ nhớ tạm' : 'Sao chép toàn bộ lời giải'}
      className={clsx(
        "inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[10.5px] sm:text-[11px] font-mystic font-semibold tracking-wider transition-all select-none cursor-pointer active:scale-95",
        copied
          ? "border border-emerald-500/80 bg-emerald-500/25 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.35)]"
          : (isDark
              ? "border border-amber-500/40 bg-gradient-to-r from-amber-500/20 to-amber-500/10 text-amber-200 hover:from-amber-500/30 hover:to-amber-500/20 shadow-[0_2px_8px_rgba(212,168,67,0.15)]"
              : "border border-amber-500/50 bg-gradient-to-r from-amber-100 to-amber-50 text-[#78350F] hover:from-amber-200 hover:to-amber-100 shadow-sm"),
        className
      )}
    >
      <span>{copied ? '✓' : '📋'}</span>
      <span>
        {copied ? (
          <span>{copiedLabel}</span>
        ) : (
          <>
            <span>Sao chép</span>
            <span className="hidden sm:inline"> toàn bộ</span>
          </>
        )}
      </span>
    </button>
  );
}

function AiContent({
  text,
  streaming,
  onTypingProgress,
}: {
  text: string;
  streaming?: boolean;
  onTypingProgress?: () => void;
}) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const { displayedText, isTyping } = useSmoothStreamText(text, Boolean(streaming), {
    onProgress: onTypingProgress,
  });

  // Chuẩn hóa và làm sạch toàn bộ thẻ HTML thô thành dấu xuống dòng chuẩn (\n)
  const normalizedText = (displayedText || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<p>/gi, '')
    .replace(/\\n/g, '\n');

  const lines = normalizedText.split('\n');
  let hasRenderedDropCap = false;

  // Xác định dòng cuối cùng có nội dung để gắn con trỏ đánh máy inline trực tiếp cuối chữ
  let lastContentLineIdx = -1;
  for (let idx = lines.length - 1; idx >= 0; idx--) {
    const t = lines[idx].trim();
    if (t && !t.match(/^---+$/)) {
      lastContentLineIdx = idx;
      break;
    }
  }

  const typingCaret = isTyping ? (
    <span
      aria-hidden="true"
      className="inline-block w-[2px] h-[13px] ml-0.5 align-middle rounded-full animate-ziwei-caret"
      style={{
        background: isDark ? '#FDE047' : '#9A6A10',
        boxShadow: isDark ? '0 0 8px rgba(253, 224, 71, 0.85)' : '0 0 4px rgba(154, 106, 16, 0.35)',
      }}
    />
  ) : null;

  // Tính toán trước nội dung từng phân đoạn (để nút 'Chép đoạn' sao chép đúng đoạn đó)
  const sectionTexts: Record<number, string> = {};
  let currentSectionIdx: number | null = null;
  let currentSectionLines: string[] = [];

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    const isSection = trimmed.match(/^(?:\*\*)?【(.+?)】(?:\*\*)?$/) || trimmed.match(/^###\s*(.+)$/);
    if (isSection) {
      if (currentSectionIdx !== null) {
        sectionTexts[currentSectionIdx] = currentSectionLines.join('\n').trim();
      }
      currentSectionIdx = idx;
      currentSectionLines = [line];
    } else if (currentSectionIdx !== null) {
      currentSectionLines.push(line);
    }
  });
  if (currentSectionIdx !== null) {
    sectionTexts[currentSectionIdx] = currentSectionLines.join('\n').trim();
  }

  return (
    <div
      className="space-y-2 font-mystic text-[12px] leading-relaxed select-text"
      style={{ WebkitUserSelect: 'text', userSelect: 'text' }}
    >
      {lines.map((line, i) => {
        const trimmed = line.trim();
        const showCaretHere = Boolean(typingCaret && i === lastContentLineIdx);

        // 1. Phân cách Thiên Cơ (---)
        if (trimmed.match(/^---+$/)) {
          return (
            <div key={i} className="flex items-center justify-center gap-2.5 my-3 opacity-70 select-none">
              <span className={clsx("w-16 h-[1px] bg-gradient-to-r from-transparent", isDark ? "to-amber-500/60" : "to-amber-700/40")} />
              <span className={clsx("text-[10px] font-mystic tracking-widest", isDark ? "text-amber-300" : "text-amber-800")}>✦ ☯ ✦</span>
              <span className={clsx("w-16 h-[1px] bg-gradient-to-l from-transparent", isDark ? "to-amber-500/60" : "to-amber-700/40")} />
            </div>
          );
        }

        // 2. Tiêu đề mục phong cách Hoàng Gia Cổ Phong (【...】 hoặc **【...】** hoặc ### ...)
        const sectionMatch = trimmed.match(/^(?:\*\*)?【(.+?)】(?:\*\*)?$/) || trimmed.match(/^###\s*(.+)$/);
        if (sectionMatch) {
          const rawTitle = sectionMatch[1].replace(/【|】/g, '');
          const cleanTitle = rawTitle.replace(/\*\*/g, '').replace(/^[#\s]+/, '').trim();
          const thisSectionText = sectionTexts[i] || line;

          return (
            <div key={i} className="pt-3 pb-1 first:pt-0">
              <div
                className={clsx(
                  "flex items-start justify-between gap-2 px-3 py-1.5 rounded-lg border",
                  isDark
                    ? "border-amber-500/40 bg-gradient-to-r from-amber-950/60 via-amber-900/30 to-black/80 shadow-[0_2px_12px_rgba(212,168,67,0.18)]"
                    : "border-amber-400/60 bg-gradient-to-r from-amber-100/90 via-amber-50 to-orange-50 shadow-[0_2px_8px_rgba(180,83,9,0.1)]"
                )}
              >
                <div className="flex items-start gap-1.5 min-w-0 flex-1">
                  <span className={clsx("text-xs shrink-0 select-text mt-0.5", isDark ? "text-amber-400" : "text-amber-700")}>✦</span>
                  <span
                    className={clsx(
                      "text-[12px] sm:text-[12.5px] font-mystic font-bold tracking-wider uppercase select-text break-words leading-snug",
                      isDark ? "text-amber-200 drop-shadow-[0_0_8px_rgba(212,168,67,0.4)]" : "text-[#78350F]"
                    )}
                  >
                    【{cleanTitle}】{showCaretHere && typingCaret}
                  </span>
                </div>

                {/* Nút sao chép phân đoạn dạng Icon gọn gàng 28x28px, KHÔNG lấn chiếm hay che mất tiêu đề */}
                {!isTyping && thisSectionText && (
                  <CopyButton
                    text={thisSectionText}
                    variant="icon"
                    isDark={isDark}
                    className="mt-0.5"
                  />
                )}
              </div>
            </div>
          );
        }

        // 3. Tiêu đề phụ (#### ...)
        const subHeaderMatch = trimmed.match(/^####\s*(.+)$/);
        if (subHeaderMatch) {
          return (
            <div
              key={i}
              className={clsx(
                "pt-2 pb-0.5 text-[11px] font-mystic font-bold flex items-center gap-1.5 select-text",
                isDark ? "text-amber-300/90" : "text-[#78350F]"
              )}
            >
              <span className={clsx("text-[9px]", isDark ? "text-amber-400" : "text-amber-700")}>❖</span>
              <span>{subHeaderMatch[1]}{showCaretHere && typingCaret}</span>
            </div>
          );
        }

        // 4. Blockquote trích dẫn (>)
        if (trimmed.startsWith('>')) {
          const quoteContent = trimmed.replace(/^>\s*/, '');
          return (
            <div
              key={i}
              className={clsx(
                "pl-3.5 pr-2.5 py-1.5 my-1.5 rounded-r text-[12px] leading-relaxed border-l-2 font-mystic select-text",
                isDark
                  ? "border-amber-500 bg-amber-950/25 text-amber-100/95"
                  : "border-amber-600 bg-[#FAF6EE] text-[#1C1917] shadow-sm"
              )}
            >
              {renderInlineMarkdown(quoteContent, isDark)}
              {showCaretHere && typingCaret}
            </div>
          );
        }

        // 5. Dòng trống
        if (trimmed === '') return <div key={i} className="h-1.5" />;

        // 6. Mục danh sách đánh số (1. 2. 3...)
        const numberedMatch = trimmed.match(/^([0-9]+)\.\s*(.+)$/);
        if (numberedMatch) {
          const num = numberedMatch[1];
          const content = numberedMatch[2];

          return (
            <div key={i} className="flex items-start gap-2 text-[12px] leading-relaxed my-1 font-mystic select-text" style={{ color: isDark ? 'var(--t-text2)' : '#292524' }}>
              <span
                className={clsx(
                  "inline-flex items-center justify-center w-4 h-4 rounded-full border text-[9px] font-mystic font-bold flex-shrink-0 mt-0.5 select-text",
                  isDark
                    ? "border-amber-500/50 bg-amber-500/20 text-amber-300 shadow-[0_0_6px_rgba(245,158,11,0.3)]"
                    : "border-amber-500/50 bg-amber-100 text-[#78350F] shadow-sm"
                )}
              >
                {num}
              </span>
              <div className="flex-1 select-text">
                {renderInlineMarkdown(content, isDark)}
                {showCaretHere && typingCaret}
              </div>
            </div>
          );
        }

        // 7. Mục danh sách gạch đầu dòng (•, -, * theo sau bởi khoảng trắng để tránh ăn nhầm **in đậm**)
        const bulletMatch = trimmed.match(/^(?:[•\-]\s*|\*\s+)(.+)$/);
        if (bulletMatch) {
          const content = bulletMatch[1];

          return (
            <div key={i} className="flex items-start gap-2 text-[12px] leading-relaxed my-1 pl-1 font-mystic select-text" style={{ color: isDark ? 'var(--t-text2)' : '#292524' }}>
              <span
                className={clsx(
                  "text-[10px] flex-shrink-0 mt-0.5 select-text",
                  isDark ? "text-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.6)]" : "text-amber-700"
                )}
              >
                ◆
              </span>
              <div className="flex-1 select-text">
                {renderInlineMarkdown(content, isDark)}
                {showCaretHere && typingCaret}
              </div>
            </div>
          );
        }

        // 8. Đoạn văn thường (kèm Drop-Cap chữ hoa khởi đầu cho đoạn đầu tiên)
        const shouldApplyDropCap = !hasRenderedDropCap && trimmed.length > 30 && !isTyping;
        if (shouldApplyDropCap) {
          hasRenderedDropCap = true;
          const firstChar = trimmed.charAt(0);
          const restText = trimmed.slice(1);

          return (
            <div key={i} className="text-[12px] leading-relaxed text-justify font-mystic select-text" style={{ color: isDark ? 'var(--t-text2)' : '#292524' }}>
              <span
                className={clsx(
                  "float-left text-3xl font-mystic font-black leading-none pr-2 pt-0.5 select-text",
                  isDark ? "text-amber-300 drop-shadow-[0_0_10px_rgba(212,168,67,0.6)]" : "text-[#78350F]"
                )}
              >
                {firstChar}
              </span>
              {renderInlineMarkdown(restText, isDark)}
              {showCaretHere && typingCaret}
            </div>
          );
        }

        return (
          <div key={i} className="text-[12px] leading-relaxed font-mystic select-text" style={{ color: isDark ? 'var(--t-text2)' : '#292524' }}>
            {renderInlineMarkdown(line, isDark)}
            {showCaretHere && typingCaret}
          </div>
        );
      })}
      {isTyping && lastContentLineIdx === -1 && typingCaret}
    </div>
  );
}

function isErrorAssistantMessage(content: string): boolean {
  return /^(?:⚠️|Chưa kết nối backend|Không nhận được phản hồi từ hệ thống AI|network error|Failed to fetch)/i.test(
    content.trim()
  );
}

export default function InsightPanel({
  chart,
  selectedPalace,
  selectedSiHua,
  timeView = 'mingpan',
  liunianYear = new Date().getFullYear(),
}: InsightPanelProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTopic, setActiveTopic] = useState<string>('overview');
  const [showScrollBottom, setShowScrollBottom] = useState(false);
  const [queueStatus, setQueueStatus] = useState<{
    position: number;
    total: number;
    message?: string;
  } | null>(null);
  const [isVip, setIsVip] = useState<string | false>(false);
  const messagesRef = useRef<Message[]>([]);
  const loadingRef = useRef(false);
  const autoLoaded = useRef(false);
  const lastPalaceKey = useRef<string | undefined>(undefined);
  const lastSiHuaKey = useRef<string | undefined>(undefined);
  const prevChartKeyRef = useRef<string>('');
  const prevDimensionRef = useRef<string>(`${timeView}-${liunianYear}`);
  const abortControllerRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isAtBottomRef = useRef(true);

  useEffect(() => { messagesRef.current = messages; }, [messages]);
  useEffect(() => { loadingRef.current = loading; }, [loading]);

  // Kiểm tra và lưu trữ Lệnh Bài VIP (Hỗ trợ vip1h: 1 giờ, ltk: 1 tháng làm mới liên tục)
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlVip = params.get('vip') || (params.has('vip1h') ? 'vip1h' : null);

      if (urlVip) {
        const clean = urlVip.trim().toLowerCase();
        let maxAge = 3600; // 1 giờ mặc định
        let label = 'vip1h';

        if (clean === 'ltk') {
          maxAge = 30 * 24 * 3600; // 30 ngày (1 tháng)
          label = 'ltk';
        } else if (clean === 'vip1h' || clean === '1h') {
          maxAge = 3600; // 1 giờ
          label = 'vip1h';
        } else {
          maxAge = 365 * 24 * 3600; // Master key: 1 năm
          label = clean;
        }

        const expireTime = Date.now() + maxAge * 1000;
        localStorage.setItem('ziwei_vip', label);
        localStorage.setItem('ziwei_vip_exp', String(expireTime));
        document.cookie = `ziwei_vip=${label}; path=/; max-age=${maxAge}; SameSite=Lax`;
        document.cookie = `ziwei_vip_exp=${expireTime}; path=/; max-age=${maxAge}; SameSite=Lax`;
        setIsVip(label);
      } else {
        const savedVip = localStorage.getItem('ziwei_vip');
        const savedExp = localStorage.getItem('ziwei_vip_exp');
        if (savedVip && savedExp) {
          const expTime = Number(savedExp);
          if (Date.now() < expTime) {
            setIsVip(savedVip);
          } else {
            // Hết hạn cookie -> thu hồi đặc quyền
            localStorage.removeItem('ziwei_vip');
            localStorage.removeItem('ziwei_vip_exp');
            document.cookie = 'ziwei_vip=; path=/; max-age=0;';
            document.cookie = 'ziwei_vip_exp=; path=/; max-age=0;';
            setIsVip(false);
          }
        }
      }
    } catch {
      /* ignore */
    }
  }, []);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    // Nếu cách đáy dưới 70px thì coi như người dùng đang ở đáy
    const atBottom = scrollHeight - scrollTop - clientHeight <= 70;
    isAtBottomRef.current = atBottom;
    setShowScrollBottom(!atBottom);
  };

  const scrollToBottom = () => {
    if (!scrollRef.current) return;
    isAtBottomRef.current = true;
    setShowScrollBottom(false);
    scrollRef.current.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  };

  // Chỉ tự động cuộn xuống nếu người dùng đang ở đáy (không bị giật khi người dùng kéo lên đọc)
  useEffect(() => {
    if (scrollRef.current && isAtBottomRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const chartKey = `ziwei_chat_${chart.birthInfo.name || ''}_${chart.birthInfo.gender}_${chart.birthInfo.year}_${chart.birthInfo.month}_${chart.birthInfo.day}_${chart.birthInfo.hour}`;

  // Khôi phục lịch sử luận giải từ sessionStorage hoặc tự động luận giải lại khi đổi sang lá số khác
  useEffect(() => {
    const isSwitchingChart = Boolean(prevChartKeyRef.current && prevChartKeyRef.current !== chartKey);
    prevChartKeyRef.current = chartKey;

    if (isSwitchingChart) {
      abortControllerRef.current?.abort();
      loadingRef.current = false;
      setLoading(false);
      setQueueStatus(null);
      setActiveTopic('overview');
      lastPalaceKey.current = undefined;
      lastSiHuaKey.current = undefined;
      prevDimensionRef.current = `${timeView}-${liunianYear}`;
    }

    try {
      const saved = sessionStorage.getItem(chartKey);
      if (saved) {
        const parsed: Message[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const cleaned = parsed.filter(m => m.content && m.content.trim().length > 0);
          const hasValidAssistantReply = cleaned.some(
            m => m.role === 'assistant' && !isErrorAssistantMessage(m.content)
          );
          if (cleaned.length > 0 && hasValidAssistantReply) {
            messagesRef.current = cleaned;
            setMessages(cleaned);
            autoLoaded.current = true;
            return;
          }
        }
        // Xóa dữ liệu cache dở dang (hoặc chỉ chứa thông báo lỗi cũ)
        sessionStorage.removeItem(chartKey);
      }
    } catch { /* ignore */ }

    // Nếu chưa có lịch sử hợp lệ (hoặc vừa chuyển sang lá số chưa từng luận), tự động luận Mệnh cách
    if (!autoLoaded.current || isSwitchingChart) {
      autoLoaded.current = true;
      messagesRef.current = [];
      setMessages([]);
      sendMessage(buildTopicPrompt('overview', timeView, liunianYear, chart), true, true);
    }

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        abortControllerRef.current = null;
      }
      loadingRef.current = false;
      autoLoaded.current = false;
    };
  }, [chartKey]); // eslint-disable-line react-hooks/exhaustive-deps

  // Lưu tin nhắn vào sessionStorage chỉ khi đã có ít nhất 1 phản hồi AI thực sự (không lưu lỗi)
  useEffect(() => {
    const persistable = messages.filter(m => m.content && m.content.trim().length > 0);
    if (persistable.some(m => m.role === 'assistant' && !isErrorAssistantMessage(m.content))) {
      try {
        sessionStorage.setItem(chartKey, JSON.stringify(persistable));
      } catch { /* ignore */ }
    }
  }, [messages, chartKey]);

  // Tự động luận giải lại chủ đề đang chọn khi người dùng chuyển Bản Mệnh / Đại Hạn / Lưu Niên (hoặc đổi năm)
  useEffect(() => {
    const currentDim = `${timeView}-${liunianYear}`;
    if (prevDimensionRef.current === currentDim) return;
    prevDimensionRef.current = currentDim;

    const timer = setTimeout(() => {
      const prompt = buildTopicPrompt(activeTopic, timeView, liunianYear, chart);
      sendMessage(prompt, true, true);
    }, 450);

    return () => clearTimeout(timer);
  }, [timeView, liunianYear]); // eslint-disable-line react-hooks/exhaustive-deps

  // Phân tích cung vị khi người dùng nhấn chọn một cung trên bàn cờ
  useEffect(() => {
    const palaceKey = selectedPalace ? `${selectedPalace.branch}-${timeView}-${liunianYear}` : undefined;
    if (!selectedPalace || palaceKey === lastPalaceKey.current) return;
    lastPalaceKey.current = palaceKey;

    const majorStars = selectedPalace.stars.filter(s => s.type === 'major');
    const starDesc = majorStars.length > 0
      ? majorStars.map(s => `${toVietnameseStar(s.name)}${s.siHua ? ' Hóa ' + toVietnameseSiHua(s.siHua) : ''}`).join('、')
      : 'Vô Chính Diệu (mượn chính tinh đối cung)';
    const palaceNameVi = toVietnamesePalace(selectedPalace.name);
    const role = PALACE_ROLES[selectedPalace.name] ?? PALACE_ROLES[selectedPalace.name + '宫'] ?? 'Cung vị then chốt';
    const currentDx = chart.daXians[chart.currentDaXianIndex];
    const dimContext =
      timeView === 'liunian'
        ? ` trong bối cảnh Lưu Niên năm ${liunianYear} (${STEMS_VI[getYearStemIndex(liunianYear)]} ${BRANCHES_VI[getYearBranchIndex(liunianYear)]})`
        : timeView === 'daxian' && currentDx
        ? ` trong bối cảnh Đại Hạn ${currentDx.startAge}–${currentDx.endAge} tuổi`
        : '';

    const prompt = `Xin phân tích chuyên sâu cung vị 【${palaceNameVi}】${dimContext} (Chủ quản: ${role}), có chính tinh tọa thủ: ${starDesc}, trình bày theo cấu trúc sau:

**【ĐỊNH TÍNH CUNG VỊ】**
Ý nghĩa của ${palaceNameVi} trong mệnh bàn${dimContext} và đánh giá bố cục tinh diệu này.

**【CHÍNH TINH TỌA THỦ】**
Luận giải theo trường phái Thiên Kỷ Nghê Hải Hà về các sao tại cung vị này.

**【TAM PHƯƠNG TỨ CHÍNH HỘI CHIẾU】**
Tác động qua lại của đối cung và hai cung tam hợp đến ${palaceNameVi}.

**【LỜI KHUYÊN THỰC TẾ】**
Định hướng giải pháp và hành động cụ thể cho phương diện này.`;

    sendMessage(prompt, true, true);
  }, [selectedPalace]); // eslint-disable-line react-hooks/exhaustive-deps

  // Phân tích khi bấm vào Tứ Hóa
  useEffect(() => {
    if (!selectedSiHua) return;
    const key = `${selectedSiHua.starName}-${selectedSiHua.siHua}-${selectedSiHua.view}-${liunianYear}`;
    if (key === lastSiHuaKey.current) return;
    lastSiHuaKey.current = key;

    const palaceOfStar = chart.palaces.find(p =>
      p.stars.some(s => s.name === selectedSiHua.starName)
    );
    const palaceName = palaceOfStar ? toVietnamesePalace(palaceOfStar.name) : 'Cung vị tọa thủ';
    const viewLabel =
      selectedSiHua.view === 'daxian'
        ? 'Đại Hạn'
        : `Lưu Niên ${liunianYear} (${STEMS_VI[getYearStemIndex(liunianYear)]} ${BRANCHES_VI[getYearBranchIndex(liunianYear)]})`;
    const starNameVi = toVietnameseStar(selectedSiHua.starName);
    const siHuaVi = toVietnameseSiHua(selectedSiHua.siHua);

    const prompt = `Xin phân tích tác động phi hóa 【${viewLabel}: ${starNameVi} Hóa ${siHuaVi}】, trình bày theo cấu trúc:

**【Ý NGHĨA HÓA ${siHuaVi.toUpperCase()}】**
Ý nghĩa cốt lõi của Hóa ${siHuaVi} trong hệ thống Tử Vi Nghê Hải Hà, đặc biệt là khi ${starNameVi} Hóa ${siHuaVi}.

**【TÁC ĐỘNG TẠI ${palaceName.toUpperCase()}】**
${starNameVi} Hóa ${siHuaVi} đóng tại 【${palaceName}】 mang lại cát hung gì cho phương diện này.

**【ẢNH HƯỞNG TAM PHƯƠNG TỨ CHÍNH】**
Tia ảnh hưởng đến cung đối chiếu và tam hợp.

**【VẬN THẾ HIỆN TẠI & LỜI KHUYÊN】**
Ảnh hưởng trong chu kỳ ${viewLabel} và gợi ý hành động thiết thực.`;

    sendMessage(prompt, true, true);
  }, [selectedSiHua]); // eslint-disable-line react-hooks/exhaustive-deps

  const streamResponse = async (apiMessages: { role: 'user' | 'assistant'; content: string }[]) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const storedVip = typeof window !== 'undefined' ? localStorage.getItem('ziwei_vip') || undefined : undefined;
      const storedExp = typeof window !== 'undefined' ? Number(localStorage.getItem('ziwei_vip_exp')) || undefined : undefined;

      // Kiểm tra tính hợp lệ về hạn dùng của VIP
      const validVip = storedVip && (!storedExp || Date.now() < storedExp) ? storedVip : undefined;

      const res = await fetch('/api/interpret', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(validVip ? { 'x-vip-key': validVip, 'x-vip-exp': String(storedExp) } : {}),
        },
        body: JSON.stringify({
          chart,
          messages: apiMessages,
          timeView,
          liunianYear,
          vipKey: validVip,
          vipExp: storedExp,
        }),
        signal: controller.signal,
      });
      if (res.status === 404) throw new Error('api-missing');
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'Yêu cầu không thành công');
      }
      if (!res.body) throw new Error('Không có luồng phản hồi');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let assistantText = '';
      let pendingLine = '';

      const processSseLine = (rawLine: string) => {
        const line = rawLine.endsWith('\r') ? rawLine.slice(0, -1) : rawLine;
        if (!line.startsWith('data: ')) return false;
        const data = line.slice(6);
        if (data === '[DONE]') return true;
        try {
          const parsed = JSON.parse(data);

          // Xử lý các sự kiện quản lý hàng đợi Đạo gia
          if (parsed.type === 'vip') {
            setIsVip(prev => prev || 'vip');
            return false;
          }
          if (parsed.type === 'queue') {
            setQueueStatus({
              position: parsed.position,
              total: parsed.total,
              message: parsed.message,
            });
            return false;
          }
          if (parsed.type === 'start') {
            setQueueStatus(null);
            return false;
          }

          const delta = parsed.delta?.text ?? parsed.choices?.[0]?.delta?.content ?? '';
          if (delta) {
            assistantText += delta;
            setMessages(prev => {
              const updated = [...prev];
              updated[updated.length - 1] = { role: 'assistant', content: assistantText };
              return updated;
            });
          }
        } catch { /* skip malformed frame */ }
        return false;
      };

      let streamDone = false;
      while (!streamDone) {
        const { done, value } = await reader.read();
        if (done) {
          pendingLine += decoder.decode();
          break;
        }
        pendingLine += decoder.decode(value, { stream: true });
        const lines = pendingLine.split('\n');
        pendingLine = lines.pop() ?? '';
        for (const rawLine of lines) {
          if (processSseLine(rawLine)) {
            streamDone = true;
            break;
          }
        }
      }
      if (!streamDone && pendingLine) {
        processSseLine(pendingLine);
      }
      if (!controller.signal.aborted && !assistantText.trim()) {
        throw new Error('Không nhận được phản hồi từ hệ thống AI. Đạo hữu vui lòng bấm "Tẩy Bàn Tái Luận" để thử lại.');
      }
    } catch (e: any) {
      if (e?.name === 'AbortError' || controller.signal.aborted) {
        return;
      }
      const missing = e instanceof Error && e.message === 'api-missing';
      const rawMsg = String(e?.message || '');
      const isNetworkDrop = /network error|failed to fetch|load failed|body stream|aborted/i.test(rawMsg);
      const errorMsg = missing
        ? 'Chưa kết nối backend /api/interpret. Vui lòng cấu hình AI_API_KEY trong file .env.local.'
        : isNetworkDrop
          ? '⚠️ Kết nối mạng tạm thời bị gián đoạn trong lúc nhận luồng luận giải. Đạo hữu vui lòng bấm "Tẩy Bàn Tái Luận" để thử lại.'
          : (rawMsg || 'Không thể tải luận giải, vui lòng thử lại sau.');
      setMessages(prev => {
        const updated = [...prev];
        const lastIdx = updated.length - 1;
        if (lastIdx >= 0 && updated[lastIdx].role === 'assistant' && !updated[lastIdx].content) {
          updated[lastIdx] = { role: 'assistant', content: errorMsg };
          return updated;
        }
        return [...prev, { role: 'assistant', content: errorMsg }];
      });
    } finally {
      if (abortControllerRef.current === controller) {
        setLoading(false);
        loadingRef.current = false;
        setQueueStatus(null);
      }
    }
  };

  const sendMessage = (text: string, hidden = false, forceInterrupt = false) => {
    if (!text.trim()) return;
    if (loadingRef.current) {
      if (!forceInterrupt) return;
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      loadingRef.current = false;
    }

    loadingRef.current = true;
    setLoading(true);
    isAtBottomRef.current = true;
    setShowScrollBottom(false);

    const userMsg: Message = { role: 'user', content: text, hidden };
    // Lọc bỏ các placeholder rỗng (nếu có từ request trước bị hủy)
    const cleanHistory = messagesRef.current.filter(m => m.content && m.content.trim().length > 0);
    const apiMessages = [...cleanHistory, userMsg].map(m => ({
      role: m.role,
      content: m.content,
    }));

    // Thêm ngay placeholder assistant rỗng để hiển thị trạng thái chờ tức thì (không bị trắng màn hình)
    setMessages([...cleanHistory, userMsg, { role: 'assistant', content: '' }]);
    setInput('');
    streamResponse(apiMessages);
  };

  const handleTopicClick = (topicKey: string) => {
    if (loadingRef.current) return;
    setActiveTopic(topicKey);
    sendMessage(buildTopicPrompt(topicKey, timeView, liunianYear, chart), true);
  };

  /**
   * Tẩy Bàn Tái Luận:
   * Thuật ngữ Đạo gia / Tử Vi kinh điển (Tẩy bàn = lau sạch bàn cờ/bàn toán, xóa bỏ tạp niệm hay lịch sử cũ,
   * để thôi diễn lại thiên cơ từ đầu với tâm thái thanh tịnh nhất).
   */
  const handleResetChat = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      loadingRef.current = false;
    }

    // 1. Xóa sạch bộ nhớ đệm sessionStorage của lá số này
    try {
      sessionStorage.removeItem(chartKey);
    } catch { /* ignore */ }

    // 2. Reset các con trỏ trạng thái tracking
    lastPalaceKey.current = undefined;
    lastSiHuaKey.current = undefined;
    autoLoaded.current = true;

    // 3. Chuẩn bị thông điệp mới theo chủ đề + chiều thời gian đang chọn
    const activePrompt = buildTopicPrompt(activeTopic, timeView, liunianYear, chart);
    const userMsg: Message = { role: 'user', content: activePrompt, hidden: true };

    // 4. Khởi tạo lại chuỗi tin nhắn hoàn toàn mới
    messagesRef.current = [userMsg];
    setMessages([userMsg, { role: 'assistant', content: '' }]);
    loadingRef.current = true;
    setLoading(true);
    setInput('');

    // 5. Thôi diễn lại với duy nhất dữ liệu lá số sạch
    streamResponse([userMsg]);
  };

  const handleSend = () => {
    sendMessage(input);
  };

  const currentTopicLabel = TOPICS.find(t => t.key === activeTopic)?.label || 'Mệnh Cách';
  const currentDx = chart.daXians[chart.currentDaXianIndex];
  const currentDimensionLabel =
    timeView === 'liunian'
      ? `Lưu Niên ${liunianYear} (${STEMS_VI[getYearStemIndex(liunianYear)]} ${BRANCHES_VI[getYearBranchIndex(liunianYear)]})`
      : timeView === 'daxian' && currentDx
        ? `Đại Hạn (${currentDx.startAge}–${currentDx.endAge}t)`
        : 'Bản Mệnh';

  return (
    <div className="flex flex-col h-full rounded-xl overflow-hidden card-glass">

      {/* ── Topic buttons ── */}
      <div className="flex-shrink-0 px-2 pt-2 pb-2 relative z-30 flex flex-col gap-1.5" style={{ borderBottom: '1px solid var(--t-border)' }}>
        {isVip && (
          <div className="flex items-center justify-between px-2 py-1 rounded border border-amber-500/40 bg-gradient-to-r from-amber-500/15 to-transparent text-[9px] text-amber-300 font-serif">
            <span className="flex items-center gap-1.5">
              <span className="text-amber-400">✨</span>
              <span className="font-bold tracking-wider uppercase">
                {isVip === 'ltk'
                  ? 'Lệnh Bài Tri Kỷ (Hạn 1 Tháng)'
                  : isVip === 'vip1h'
                  ? 'Lệnh Bài Tạm Thời (Hạn 1 Giờ)'
                  : 'Lệnh Bài Thượng Khách'}
              </span>
              <span className="opacity-70 text-[8px] font-sans hidden sm:inline">— Luận giải ưu tiên không qua hàng đợi</span>
            </span>
            <span className="text-[8px] px-1.5 py-0.5 rounded border border-amber-500/50 bg-amber-500/20 text-amber-200 font-sans font-semibold">
              {isVip === 'ltk' ? '1 THÁNG' : isVip === 'vip1h' ? '1 GIỜ' : 'VIP'}
            </span>
          </div>
        )}
        <div className="flex sm:grid sm:grid-cols-6 gap-1.5 overflow-x-auto pb-1 no-scrollbar select-none">
          {TOPICS.map((t) => {
            const isActive = activeTopic === t.key;

            return (
              <button
                key={t.key}
                type="button"
                onClick={() => handleTopicClick(t.key)}
                disabled={loading}
                title={loading ? 'Đang luận giải, vui lòng đợi hoàn tất...' : undefined}
                className={`w-full py-1.5 px-2 sm:px-1 text-[11px] font-mystic font-semibold tracking-wider rounded-lg transition-all duration-150 whitespace-nowrap select-none ${
                  loading ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer hover:scale-105 active:scale-95'
                }`}
                style={{
                  background: isActive
                    ? (isDark
                        ? 'linear-gradient(145deg, rgba(50, 42, 22, 0.95) 0%, rgba(32, 24, 12, 0.98) 60%, rgba(18, 14, 8, 1) 100%)'
                        : 'linear-gradient(145deg, #FFFBEB 0%, #FEF3C7 60%, #FDE68A 100%)')
                    : (isDark
                        ? 'linear-gradient(145deg, rgba(28, 35, 50, 0.8) 0%, rgba(14, 18, 28, 0.9) 100%)'
                        : 'linear-gradient(145deg, #FFFFFF 0%, #FAF6EE 100%)'),
                  border: `1px solid ${
                    isActive
                      ? (isDark ? 'rgba(254, 240, 138, 0.55)' : 'rgba(184, 146, 42, 0.75)')
                      : (isDark ? 'rgba(212, 168, 67, 0.2)' : 'rgba(184, 146, 42, 0.35)')
                  }`,
                  color: isActive
                    ? (isDark ? '#FEF08A' : '#78350F')
                    : (isDark ? 'var(--t-faint)' : '#57534E'),
                  textShadow: isActive
                    ? (isDark ? '0 1px 2px rgba(0,0,0,0.9), 0 0 6px rgba(212,168,67,0.45)' : '0 1px 0 rgba(255,255,255,0.9)')
                    : undefined,
                  boxShadow: isActive
                    ? (isDark
                        ? 'inset 0 1px 1.5px rgba(255,255,255,0.25), inset 0 -2px 3px rgba(0,0,0,0.8), 0 4px 12px rgba(0,0,0,0.45), 0 0 10px rgba(212,168,67,0.25)'
                        : 'inset 0 1px 1.5px rgba(255,255,255,0.95), inset 0 -2px 3px rgba(140,100,20,0.2), 0 3px 8px rgba(120,53,15,0.12)')
                    : (isDark
                        ? 'inset 0 1px 1px rgba(255,255,255,0.08), inset 0 -1.5px 2px rgba(0,0,0,0.5), 0 2px 4px rgba(0,0,0,0.25)'
                        : 'inset 0 1px 1px rgba(255,255,255,0.8), inset 0 -1px 2px rgba(140,100,20,0.08), 0 1px 3px rgba(120,53,15,0.05)'),
                }}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Thanh công cụ phụ: Hiện chủ đề + chiều thời gian đang chọn & Nút Tẩy Bàn Tái Luận */}
        <div className="flex items-center justify-between gap-2 px-1 pt-1 text-[10px] select-none flex-wrap">
          <div className="flex items-center gap-1.5 font-mystic flex-wrap" style={{ color: isDark ? 'rgba(254, 240, 138, 0.75)' : '#78350F' }}>
            <span className="text-amber-400">✦</span>
            <span>
              CHỦ ĐỀ:{' '}
              <strong className={clsx('font-bold', isDark ? 'text-amber-300' : 'text-amber-900')}>
                {TOPICS.find(t => t.key === activeTopic)?.label || 'Mệnh Cách'}
              </strong>
            </span>
            {(() => {
              const dx = chart.daXians[chart.currentDaXianIndex];
              if (timeView === 'liunian') {
                const sName = STEMS_VI[getYearStemIndex(liunianYear)];
                const bName = BRANCHES_VI[getYearBranchIndex(liunianYear)];
                return (
                  <span
                    className={clsx(
                      'px-1.5 py-0.5 rounded font-sans text-[9.5px] font-semibold border',
                      isDark
                        ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                        : 'bg-emerald-50 border-emerald-400 text-emerald-800'
                    )}
                  >
                    ⚡ Lưu Niên {liunianYear} ({sName} {bName})
                  </span>
                );
              }
              if (timeView === 'daxian' && dx) {
                return (
                  <span
                    className={clsx(
                      'px-1.5 py-0.5 rounded font-sans text-[9.5px] font-semibold border',
                      isDark
                        ? 'bg-purple-500/15 border-purple-400/40 text-purple-300'
                        : 'bg-purple-50 border-purple-400 text-purple-800'
                    )}
                  >
                    ⏳ Đại Hạn ({dx.startAge}–{dx.endAge}t)
                  </span>
                );
              }
              return (
                <span
                  className={clsx(
                    'px-1.5 py-0.5 rounded font-sans text-[9.5px] font-semibold border',
                    isDark
                      ? 'bg-amber-500/10 border-amber-400/30 text-amber-200/90'
                      : 'bg-amber-50 border-amber-400/60 text-amber-900'
                  )}
                >
                  🌟 Bản Mệnh
                </span>
              );
            })()}
          </div>

          <button
            type="button"
            onClick={handleResetChat}
            disabled={loading}
            title="Tẩy sạch bàn toán, xóa bỏ hội thoại cũ để thôi diễn lại từ đầu"
            className="flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[10px] font-mystic font-semibold tracking-wider transition-all disabled:opacity-40 cursor-pointer hover:scale-105 active:scale-95"
            style={{
              background: isDark
                ? 'linear-gradient(145deg, rgba(45, 32, 14, 0.85) 0%, rgba(24, 18, 8, 0.95) 100%)'
                : 'linear-gradient(145deg, #FFFBEB 0%, #FEF3C7 100%)',
              border: isDark ? '1px solid rgba(212, 168, 67, 0.4)' : '1px solid rgba(184, 146, 42, 0.5)',
              color: isDark ? '#FEF08A' : '#78350F',
              boxShadow: isDark
                ? '0 1px 4px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,0.1)'
                : '0 1px 3px rgba(120,53,15,0.08), inset 0 1px 1px rgba(255,255,255,0.8)',
            }}
          >
            <span className={loading ? 'animate-spin' : ''}>↺</span>
            <span>Tẩy Bàn Tái Luận</span>
          </button>
        </div>
      </div>

      {/* ── Messages ── */}
      <div className="relative flex-1 min-h-0 flex flex-col">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto p-4 space-y-4"
        >

          {/* Loading state before first message */}
          {messages.length === 0 && (
            <div className="my-auto py-2">
              <DivinationLoadingCard
                isDark={isDark}
                isVip={isVip}
                topicLabel={currentTopicLabel}
                dimensionLabel={currentDimensionLabel}
                timeView={timeView}
                compact
              />
            </div>
          )}

          <AnimatePresence initial={false}>
            {messages.map((msg, i) => {
              if (msg.role === 'user' && msg.hidden) return null;

              if (msg.role === 'user') {
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-end"
                  >
                    <div
                      className="max-w-[85%] rounded-xl px-3.5 py-2 text-[11px] font-mystic"
                      style={{
                        background: isDark ? 'rgba(212,168,67,0.08)' : '#FEF3C7',
                        border: isDark ? '1px solid rgba(212,168,67,0.2)' : '1px solid rgba(217,119,6,0.3)',
                        color: isDark ? 'var(--t-gold)' : '#78350F',
                        boxShadow: isDark ? 'none' : '0 1px 4px rgba(120,53,15,0.06)',
                      }}
                    >
                      {msg.content}
                    </div>
                  </motion.div>
                );
              }

              // Assistant message
              const isLastMsg = i === messages.length - 1;
              const isWaitingFirstToken = loading && isLastMsg && (!msg.content || msg.content.trim() === '');

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div
                    className="text-[9px] tracking-widest mb-2 flex items-center justify-between gap-2 select-none"
                    style={{ color: 'var(--t-faint)' }}
                  >
                    <div className="flex items-center gap-1.5">
                      <span style={{ color: 'var(--t-gold)', opacity: 0.4 }}>✦</span>
                      <span>LUẬN GIẢI MỆNH LÝ</span>
                    </div>

                    {!isWaitingFirstToken && msg.content && (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={handleResetChat}
                          disabled={loading}
                          title="Tẩy sạch bàn toán, xóa bỏ hội thoại cũ để thôi diễn lại từ đầu"
                          className="px-2.5 py-1 text-[9.5px] font-mystic font-semibold rounded-full border transition-all cursor-pointer flex items-center gap-1 hover:scale-105 active:scale-95 disabled:opacity-40 select-none"
                          style={{
                            background: isDark
                              ? 'linear-gradient(145deg, rgba(45, 32, 14, 0.85) 0%, rgba(24, 18, 8, 0.95) 100%)'
                              : 'linear-gradient(145deg, #FFFBEB 0%, #FEF3C7 100%)',
                            border: isDark ? '1px solid rgba(212, 168, 67, 0.4)' : '1px solid rgba(184, 146, 42, 0.5)',
                            color: isDark ? '#FEF08A' : '#78350F',
                            boxShadow: isDark
                              ? '0 1px 4px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,0.1)'
                              : '0 1px 3px rgba(120,53,15,0.08), inset 0 1px 1px rgba(255,255,255,0.8)',
                          }}
                        >
                          <span className={loading ? 'animate-spin' : ''}>↺</span>
                          <span>Tẩy Bàn Tái Luận</span>
                        </button>
                        <CopyButton
                          text={msg.content}
                          label="Sao chép toàn bộ"
                          copiedLabel="Đã chép toàn bộ ✓"
                          variant="pill"
                          isDark={isDark}
                        />
                      </div>
                    )}
                  </div>

                  {isWaitingFirstToken ? (
                    queueStatus ? (
                      /* Thẻ Hàng Đợi Phong Cách Đạo Giáo Tu Tiên */
                      <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="py-5 px-4 flex flex-col items-center justify-center text-center space-y-3.5 rounded-xl my-2 border relative overflow-hidden"
                        style={{
                          background: isDark
                            ? 'linear-gradient(180deg, rgba(28, 20, 10, 0.95) 0%, rgba(14, 11, 7, 0.98) 100%)'
                            : 'linear-gradient(180deg, #FFFDF8 0%, #FEF3C7 100%)',
                          borderColor: isDark ? 'rgba(212, 168, 67, 0.45)' : 'rgba(217, 119, 6, 0.45)',
                          boxShadow: isDark
                            ? '0 8px 30px rgba(0, 0, 0, 0.7), inset 0 0 25px rgba(212, 168, 67, 0.08)'
                            : '0 8px 30px rgba(180, 83, 9, 0.12), inset 0 0 20px rgba(217, 119, 6, 0.06)',
                        }}
                      >
                        {/* Họa tiết cổ phong 4 góc */}
                        <CoPhongCornerOrnaments isDark={isDark} />

                        {/* Chung trà bốc khói & Bát Quái xoay */}
                        <div className="relative flex items-center justify-center mt-1">
                          <div
                            className="w-13 h-13 rounded-full border flex items-center justify-center shadow-sm"
                            style={{
                              borderColor: isDark ? 'rgba(245, 158, 11, 0.4)' : 'rgba(217, 119, 6, 0.4)',
                              background: isDark ? 'rgba(245, 158, 11, 0.1)' : 'rgba(254, 243, 199, 0.8)',
                            }}
                          >
                            <span className="text-2xl animate-bounce" style={{ animationDuration: '2.5s' }}>🍵</span>
                          </div>
                          <div className="absolute -inset-1 rounded-full border border-dashed border-amber-500/40 animate-spin" style={{ animationDuration: '20s' }} />
                        </div>

                        {/* Tiêu đề Đạo gia */}
                        <div className="space-y-1">
                          <h4
                            className={clsx(
                              "text-[12px] font-bold tracking-wider uppercase flex items-center justify-center gap-1.5 font-serif",
                              isDark ? "text-amber-300" : "text-[#78350F]"
                            )}
                          >
                            <span>✦</span> BẦN ĐẠO ĐANG NHẬP ĐỊNH THÔI DIỄN THIÊN CƠ <span>✦</span>
                          </h4>
                          <div
                            className={clsx(
                              "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[9px] font-medium border",
                              isDark ? "border-amber-500/30 bg-amber-500/15 text-amber-200" : "border-amber-500/40 bg-amber-100 text-[#78350F]"
                            )}
                          >
                            <span className={clsx("w-1.5 h-1.5 rounded-full animate-ping", isDark ? "bg-amber-400" : "bg-amber-600")} />
                            <span>Tĩnh thất đang tiếp 10 đạo hữu đàm đạo</span>
                          </div>
                        </div>

                        {/* Thẻ vị trí hàng đợi */}
                        <div
                          className="px-4 py-2 rounded-lg border text-center w-full max-w-[280px]"
                          style={{
                            background: isDark ? 'rgba(0, 0, 0, 0.5)' : '#FFFFFF',
                            borderColor: isDark ? 'rgba(245, 158, 11, 0.3)' : 'rgba(217, 119, 6, 0.35)',
                            boxShadow: isDark ? 'none' : '0 2px 6px rgba(120,53,15,0.06)',
                          }}
                        >
                          <div className="text-[9px] tracking-widest uppercase font-sans" style={{ color: isDark ? 'rgba(251, 191, 36, 0.8)' : '#92400e' }}>Thứ tự tiếp duyên của bạn</div>
                          <div
                            className="text-2xl font-black font-serif my-0.5 tracking-wider"
                            style={{ color: isDark ? '#fde68a' : '#78350F' }}
                          >
                            VỊ TRÍ SỐ {queueStatus.position}
                          </div>
                          <div className="text-[9px] font-sans" style={{ color: isDark ? '#a1a1aa' : '#57534E' }}>
                            Ước chừng khoảng {queueStatus.position * 15}–{queueStatus.position * 25} giây
                          </div>
                        </div>

                        {/* Lời răn dạy của Đạo gia */}
                        <p
                          className="text-[11px] leading-relaxed max-w-[340px] italic font-serif px-2"
                          style={{ color: isDark ? 'rgba(254, 243, 199, 0.9)' : '#44403C' }}
                        >
                          &ldquo;Thiên cơ huyền ảo, dục tốc bất đạt, không thể phân tâm. Kính mời đạo hữu tĩnh tọa ngưng thần, thưởng một chung trà thanh tâm... Đạo duyên sẽ tự khắc khai mở khi đến lượt!&rdquo;
                        </p>

                        {/* Thanh chỉ báo linh lực */}
                        <div
                          className="w-full max-w-[220px] h-1 rounded-full overflow-hidden border"
                          style={{
                            background: isDark ? 'rgba(69, 26, 3, 0.7)' : '#FEF3C7',
                            borderColor: isDark ? 'rgba(217, 119, 6, 0.3)' : 'rgba(217, 119, 6, 0.4)',
                          }}
                        >
                          <div className="h-full bg-gradient-to-r from-amber-600 via-yellow-400 to-amber-600 animate-pulse w-full" />
                        </div>
                      </motion.div>
                    ) : (
                      <DivinationLoadingCard
                        isDark={isDark}
                        isVip={isVip}
                        topicLabel={currentTopicLabel}
                        dimensionLabel={currentDimensionLabel}
                        timeView={timeView}
                      />
                    )
                  ) : (
                    <>
                      <AiContent
                        text={msg.content}
                        streaming={loading && isLastMsg}
                        onTypingProgress={() => {
                          if (scrollRef.current && isAtBottomRef.current) {
                            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
                          }
                        }}
                      />
                      {!isWaitingFirstToken && !loading && msg.content && (
                        <div
                          className="mt-3.5 pt-2.5 border-t flex flex-wrap items-center justify-between gap-2 select-none"
                          style={{ borderColor: isDark ? 'rgba(212,168,67,0.18)' : 'rgba(184,146,42,0.25)' }}
                        >
                          <div className="text-[10.5px] font-sans flex items-center gap-1.5" style={{ color: isDark ? 'rgba(254,240,138,0.7)' : '#78350F' }}>
                            <span>💡</span>
                            <span>Chạm nút để sao chép trọn vẹn bài luận giải</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={handleResetChat}
                              disabled={loading}
                              title="Tẩy sạch bàn toán, xóa bỏ hội thoại cũ để thôi diễn lại từ đầu"
                              className="px-3 py-1.5 text-[10.5px] font-mystic font-semibold rounded-full border transition-all cursor-pointer flex items-center gap-1.5 hover:scale-105 active:scale-95 disabled:opacity-40 select-none"
                              style={{
                                background: isDark
                                  ? 'linear-gradient(145deg, rgba(45, 32, 14, 0.85) 0%, rgba(24, 18, 8, 0.95) 100%)'
                                  : 'linear-gradient(145deg, #FFFBEB 0%, #FEF3C7 100%)',
                                border: isDark ? '1px solid rgba(212, 168, 67, 0.4)' : '1px solid rgba(184, 146, 42, 0.5)',
                                color: isDark ? '#FEF08A' : '#78350F',
                                boxShadow: isDark
                                  ? '0 1px 4px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,0.1)'
                                  : '0 1px 3px rgba(120,53,15,0.08), inset 0 1px 1px rgba(255,255,255,0.8)',
                              }}
                            >
                              <span className={loading ? 'animate-spin' : ''}>↺</span>
                              <span>Tẩy Bàn Tái Luận</span>
                            </button>
                            <CopyButton
                              text={msg.content}
                              label="Sao Chép Toàn Bộ"
                              copiedLabel="Đã Sao Chép Thành Công ✓"
                              variant="pill"
                              isDark={isDark}
                            />
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Nút nổi 'Xuống dưới cùng' khi người dùng chủ động kéo lên trên đọc */}
        {showScrollBottom && (
          <button
            onClick={scrollToBottom}
            type="button"
            className="absolute bottom-3 right-4 px-3 py-1.5 rounded-full text-[10.5px] font-mystic font-bold shadow-2xl backdrop-blur-md flex items-center gap-1.5 transition-all z-20 hover:scale-105 active:scale-95 cursor-pointer select-none"
            style={{
              background: isDark
                ? 'linear-gradient(145deg, rgba(30, 38, 56, 0.96) 0%, rgba(12, 16, 26, 0.98) 100%)'
                : 'linear-gradient(145deg, #FFFFFF 0%, #FAF5EA 100%)',
              border: isDark ? '1px solid rgba(254, 240, 138, 0.4)' : '1px solid rgba(184, 146, 42, 0.55)',
              color: isDark ? '#FEF08A' : '#78350F',
              textShadow: isDark ? '0 1px 2px rgba(0,0,0,0.8)' : '0 1px 0 rgba(255,255,255,0.8)',
              boxShadow: isDark
                ? 'inset 0 1px 1.5px rgba(255,255,255,0.25), inset 0 -2px 3px rgba(0,0,0,0.7), 0 6px 20px rgba(0,0,0,0.6), 0 0 10px rgba(212,168,67,0.2)'
                : 'inset 0 1px 1.5px rgba(255,255,255,0.95), inset 0 -2px 3px rgba(140,100,20,0.15), 0 6px 16px rgba(120,53,15,0.15)',
            }}
          >
            <span>Xuống cuối</span>
            <span className="text-xs">↓</span>
          </button>
        )}
      </div>

      {/* ── Input ── */}
      <div className="flex-shrink-0 px-3 pb-3 pt-2" style={{ borderTop: '1px solid var(--t-border)' }}>
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
            placeholder={
              loading
                ? 'Đang luận giải, vui lòng đợi hoàn tất để hỏi tiếp...'
                : timeView === 'liunian'
                ? `Đặt câu hỏi thêm về Lưu Niên ${liunianYear}...`
                : timeView === 'daxian'
                ? 'Đặt câu hỏi thêm về Đại Hạn 10 năm...'
                : 'Đặt câu hỏi thêm: Năm nay công danh thế nào?...'
            }
            disabled={loading}
            className={`flex-1 rounded-lg px-3 py-2 text-[12px] font-mystic focus:outline-none transition-colors ${
              loading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            style={{
              background: 'var(--t-card)',
              border: isDark ? '1px solid var(--t-border)' : '1px solid rgba(184, 146, 42, 0.4)',
              color: 'var(--t-text)',
            }}
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="px-4 py-2 rounded-lg text-[12px] font-mystic font-bold tracking-wider transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer hover:scale-105 active:scale-95 select-none"
            style={{
              background: isDark
                ? 'linear-gradient(145deg, #FDE68A 0%, #D4A843 45%, #92400E 100%)'
                : 'linear-gradient(145deg, #F59E0B 0%, #D97706 50%, #B45309 100%)',
              border: isDark ? '1px solid rgba(254, 240, 138, 0.6)' : '1px solid rgba(146, 64, 14, 0.6)',
              color: isDark ? '#1C1917' : '#FFFFFF',
              textShadow: isDark ? '0 1px 0 rgba(255,255,255,0.6)' : '0 1px 1px rgba(0,0,0,0.4)',
              boxShadow: isDark
                ? 'inset 0 1px 2px rgba(255,255,255,0.85), inset 0 -2px 4px rgba(0,0,0,0.6), 0 4px 14px rgba(212,168,67,0.4), 0 2px 4px rgba(0,0,0,0.5)'
                : 'inset 0 1px 2px rgba(255,255,255,0.6), inset 0 -2px 3px rgba(120,53,15,0.5), 0 4px 12px rgba(180,83,9,0.3)',
            }}
          >
            {loading ? '…' : 'Hỏi'}
          </button>
        </div>
      </div>

    </div>
  );
}
