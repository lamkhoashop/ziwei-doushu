import type { TopicKey } from '@/lib/ziwei/db-analysis';

export const TOPIC_LABEL_VI: Record<TopicKey, string> = {
  overview:    'Tổng Quan Mệnh Cách',
  personality: 'Tính Cách & Cốt Cách',
  love:        'Tình Duyên & Hôn Nhân',
  career:      'Sự Nghiệp & Công Danh',
  wealth:      'Tài Bạch & Tiền Bạc',
  health:      'Sức Khỏe & Tật Ách',
  family:      'Huynh Đệ & Cộng Tác',
  children:    'Tử Tức & Hậu Duệ',
  move:        'Thiên Di & Xuất Ngoại',
  friends:     'Nô Bộc & Quý Nhân',
  home:        'Điền Trạch & Nhà Đất',
  spirit:      'Phúc Đức & Nội Tâm',
  parents:     'Phụ Mẫu & Phúc Ấm',
};

export const TOPIC_PALACE_NAME_VI: Record<TopicKey, string> = {
  overview:    'Mệnh Cung',
  personality: 'Mệnh Cung',
  love:        'Phu Thê',
  career:      'Quan Lộc',
  wealth:      'Tài Bạch',
  health:      'Tật Ách',
  family:      'Huynh Đệ',
  children:    'Tử Tức',
  move:        'Thiên Di',
  friends:     'Nô Bộc',
  home:        'Điền Trạch',
  spirit:      'Phúc Đức',
  parents:     'Phụ Mẫu',
};

export interface StarViProfile {
  cn: string;
  nameVi: string;
  slug: string;
  elementVi: string;
  title: string;
  huaQi: string;
  brief: string;
  classicQuote: string;
  niHaiShaInsight: string;
  sihuaNotes: string;
  topicNotes: Record<TopicKey, { headline: string; analysis: string; advice: string }>;
}

export const STAR_VI_PROFILES: Record<string, StarViProfile> = {
  '紫微': {
    cn: '紫微',
    nameVi: 'Tử Vi',
    slug: 'ziwei',
    elementVi: 'Âm Thổ',
    title: 'Đế Vương Tinh · Bắc Đẩu Chi Chủ',
    huaQi: 'Hóa khí vi Tôn (Chủ tôn quý, lãnh đạo, giải ách)',
    brief: 'Tử Vi là Đế tinh tối tôn trong Tử Vi Đẩu Số, chủ về khí chất uy nghi, năng lực thống lãnh và hóa giải hung tai khi hội đủ tả hữu phụ bật.',
    classicQuote: '«Cốt Tủy Phú»: "Tử Vi cư Ngọ vô sát thấu, vị chí công khanh" — Sao Tử Vi nhập miếu gặp cát tinh phò tá tất thành bậc trụ cột, đại nghiệp hưng thịnh.',
    niHaiShaInsight: 'Thầy Nghê Hải Hà nhấn mạnh: Tử Vi là vua nhưng "Quân bất khả vô thần". Tử Vi bắt buộc phải gặp Tả Phù, Hữu Bật, Thiên Khôi, Thiên Việt hoặc Văn Xương, Văn Khúc mới thi triển được đại quyền; nếu đứng đơn độc ("Cô Quân") thì dễ tự cao, cô độc và vất vả tự gánh vác.',
    sihuaNotes: 'Tử Vi gặp Hóa Quyền càng tăng uy thế chỉ huy; gặp Hóa Khoa chủ danh vọng học thức thanh cao; hội Lộc Tồn chủ phú quý song toàn nhưng kỵ nhất Không Kiếp vây hãm khiến vua mất ngôi.',
    topicNotes: {
      overview: {
        headline: 'Đế tinh tọa Mệnh — Khí chất quân vương, trọng danh dự và khát vọng dẫn dắt.',
        analysis: 'Người có Tử Vi thủ Mệnh thường chững chạc, có chủ kiến rõ rệt và thiên hướng nhìn đại cục. Khi hội đủ Lục Cát tinh (đặc biệt Tả Hữu, Xương Khúc, Khôi Việt), đương số dễ trở thành người đứng đầu tổ chức hoặc làm chủ cơ nghiệp riêng.',
        advice: 'Biết lắng nghe hiền tài và chia sẻ quyền lợi cho cộng sự để tránh thế "Cô Quân", lấy đức phục người sẽ giữ được địa vị bền lâu.',
      },
      personality: {
        headline: 'Tự trọng cao, điềm đạm bên ngoài nhưng nội tâm nhiều trách nhiệm và lòng kiêu hãnh.',
        analysis: 'Tử Vi tạo nên phong thái khoan thai, ghét sự luồn cúi và rất quan tâm tới thể diện. Mặt trái khi thiếu cát tinh là dễ cố chấp, thích làm theo ý mình và ngại nhờ vả người khác.',
        advice: 'Rèn luyện sự nhu hòa, cởi mở tiếp nhận phản biện để biến tự tôn thành uy tín thực chất.',
      },
      love: {
        headline: 'Bạn đời có khí chất nổi trội, tự trọng cao và thường giữ tiếng nói trọng lượng trong gia đạo.',
        analysis: 'Theo Nghê Hải Hà, Tử Vi tại Phu Thê cho thấy xu hướng chọn bạn đời chững chạc, có năng lực hoặc gia thế tốt. Tuy nhiên nếu cả hai cùng mạnh cái tôi thì dễ tranh quyền quyết định trong nhà.',
        advice: 'Nhường nhịn cái tôi trong sinh hoạt thường ngày, tôn trọng không gian độc lập của bạn đời để hôn nhân êm ấm.',
      },
      career: {
        headline: 'Hợp vai trò lãnh đạo, quản trị điều hành, cố vấn cấp cao hoặc làm chủ doanh nghiệp.',
        analysis: 'Tử Vi tại Quan Lộc mang tượng cầm ấn điều binh. Đương số có duyên làm việc trong môi trường quy mô lớn, cơ quan nhà nước, tập đoàn lớn hoặc tự dựng hệ thống quản lý riêng.',
        advice: 'Xây dựng đội ngũ cộng sự trung thành (Tả Phù Hữu Bật nhân sự) thay vì ôm đồm mọi đầu việc.',
      },
      wealth: {
        headline: 'Tài vận gắn liền với uy tín, chức vụ và sự tích lũy tài sản bền vững.',
        analysis: 'Tử Vi thuộc Thổ nên khả năng tụ tài tốt, thường kiếm tiền thông qua vị thế, thương hiệu cá nhân hoặc đầu tư dài hạn hơn là lướt sóng ngắn hạn.',
        advice: 'Ưu tiên kênh tích sản an toàn, giữ chữ tín tài chính làm đòn bẩy mở rộng dòng tiền.',
      },
      health: {
        headline: 'Thể trạng tương đối vững, chú ý hệ tiêu hóa (Tỳ Vị - Thổ) và huyết áp.',
        analysis: 'Vì thuộc Âm Thổ và hay gánh áp lực trách nhiệm cao, người có Tử Vi tại Tật Ách dễ gặp tình trạng đầy trướng dạ dày, rối loạn chuyển hóa hoặc căng thẳng thần kinh khi lao lực.',
        advice: 'Ăn uống điều độ đúng giờ, giải tỏa áp lực bằng thiền hoặc vận động nhẹ đều đặn.',
      },
      family: {
        headline: 'Anh em hoặc đối tác thường có người thành đạt, cá tính mạnh và độc lập.',
        analysis: 'Tử Vi tại Huynh Đệ cho thấy anh chị em có xu hướng tự lập sớm, có vị thế xã hội riêng; khi hợp tác làm ăn cần phân định rõ vai trò chủ - khách.',
        advice: 'Minh bạch quyền hạn và lợi ích ngay từ đầu khi hùn vốn với anh em hoặc đối tác thân.',
      },
      children: {
        headline: 'Con cái thông minh, tự trọng cao, sớm có ý thức độc lập và chí tiến thủ.',
        analysis: 'Tử Vi tại Tử Tức chủ hậu duệ có khí chất lãnh đạo hoặc học hành sáng sủa, nhưng cha mẹ không nên áp đặt quá mức mà hãy định hướng tư duy.',
        advice: 'Làm bạn và trao quyền tự quyết hợp lý để con phát huy bản lĩnh tự thân.',
      },
      move: {
        headline: 'Ra ngoài dễ gặp quý nhân nâng đỡ, trọng phong thái đĩnh đạc và ngoại giao đường dài.',
        analysis: 'Tử Vi tại Thiên Di báo hiệu càng bước ra môi trường lớn càng phát huy được uy tín; người đi xa lập nghiệp thường tạo dựng được danh tiếng tốt.',
        advice: 'Chủ động tham gia cộng đồng chuyên môn, giữ hình ảnh chỉn chu khi giao tiếp xã hội.',
      },
      friends: {
        headline: 'Kết giao với người có thực lực hoặc vị thế, nhưng dễ gặp bạn bè có cái tôi lớn.',
        analysis: 'Tử Vi tại Nô Bộc cần lưu ý thế "Nô khi chủ" nếu bản cung Mệnh yếu hơn Nô Bộc; ngược lại nếu Mệnh vững thì có nhiều cộng sự tài giỏi phò tá.',
        advice: 'Chọn bạn giao du dựa trên nhân cách và chữ tín, tránh cả nể dẫn tới bị động.',
      },
      home: {
        headline: 'Có duyên với nhà cửa khang trang, vị trí cao ráo, vượng khí điền sản.',
        analysis: 'Tử Vi thuộc Thổ cư Điền Trạch rất hợp với tích lũy bất động sản lâu dài, thích không gian sống yên tĩnh, có tính thẩm mỹ và trật tự.',
        advice: 'Giữ gìn không gian gia đạo thoáng sáng, tích lũy bất động sản theo chu kỳ đại vận cát lành.',
      },
      spirit: {
        headline: 'Đời sống tinh thần sâu sắc, trọng lễ nghĩa và hướng tới giá trị bền vững.',
        analysis: 'Tử Vi tại Phúc Đức chủ tổ ấm có nề nếp, đương số thích tìm hiểu triết lý, quản trị hoặc lịch sử, luôn đặt ra tiêu chuẩn sống cao cho bản thân.',
        advice: 'Cân bằng giữa trách nhiệm xã hội và sự an lạc tự tại trong tâm hồn.',
      },
      parents: {
        headline: 'Cha mẹ nghiêm cẩn, trọng giáo dục nền nếp và truyền lại khí chất tự lập.',
        analysis: 'Tử Vi tại Phụ Mẫu cho thấy gia phong có kỷ cương, trưởng bối thường là chỗ dựa tinh thần hoặc mẫu hình phấn đấu cho đương số.',
        advice: 'Lấy hiếu đạo và sự chia sẻ chân thành làm cầu nối thấu hiểu giữa hai thế hệ.',
      },
    },
  },

  '天机': {
    cn: '天机',
    nameVi: 'Thiên Cơ',
    slug: 'tianji',
    elementVi: 'Âm Mộc',
    title: 'Trí Tuệ Tinh · Thiện Tinh',
    huaQi: 'Hóa khí vi Thiện (Chủ mưu trí, biến hóa, nhân từ)',
    brief: 'Thiên Cơ chủ về trí tuệ nhạy bén, khả năng phân tích chiến lược, óc sáng tạo kỹ thuật và tâm tính thiện lương nhưng hay suy tư.',
    classicQuote: '«Toàn Thư»: "Thiên Cơ vi huynh đệ chủ, hóa khí viết Thiện, thủ Mệnh tất đa tài nghệ, thiện quyền biến".',
    niHaiShaInsight: 'Thầy Nghê Hải Hà ví Thiên Cơ như "cỗ máy phân tích tối tân" hoặc quân sư mưu lược. Thiên Cơ kỵ nhất Hóa Kỵ khiến đầu óc nghĩ ngợi quẩn quanh thành tự làm khổ mình, nhưng khi đi cùng Thái Âm, Thiên Đồng, Thiên Lương thành cách Cơ Nguyệt Đồng Lương thì cực giỏi hoạch định và làm chuyên môn cao.',
    sihuaNotes: 'Thiên Cơ Hóa Lộc chủ mưu sinh bằng trí tuệ đắc lợi; Hóa Quyền tăng quyết đoán và tài điều hành; Hóa Khoa cực vượng về nghiên cứu, bằng cấp, sáng kiến; Hóa Kỵ dễ lo âu mất ngủ hoặc tính toán quá đà.',
    topicNotes: {
      overview: {
        headline: 'Mưu sĩ bẩm sinh — Tư duy sắc sảo, linh hoạt ứng biến và giàu lòng nhân hậu.',
        analysis: 'Thiên Cơ tọa Mệnh mang lại trí nhớ tốt, học nhanh hiểu rộng, thích hợp công việc cần chất xám, công nghệ, chiến lược hoặc tư vấn. Nhược điểm lớn nhất là dễ phân tâm, nghĩ nhiều làm chậm.',
        advice: 'Biến ý tưởng thành kế hoạch hành động cụ thể từng bước, tránh suy nghĩ đa đoan làm tiêu hao năng lượng.',
      },
      personality: {
        headline: 'Nhanh nhạy, hiền hòa, giàu trắc ẩn nhưng nội tâm hay trăn trở.',
        analysis: 'Âm Mộc của Thiên Cơ mềm dẻo như cành liễu, giỏi thích nghi hoàn cảnh. Tuy nhiên khi gặp áp lực hoặc sát tinh, đương số dễ rơi vào trạng thái lo xa và thay đổi mục tiêu giữa chừng.',
        advice: 'Tập trung hoàn thành dứt điểm từng mục tiêu trước khi mở sang hướng mới.',
      },
      love: {
        headline: 'Duyên tình dựa trên sự đồng điệu trí tuệ và thấu cảm tinh tế.',
        analysis: 'Thiên Cơ tại Phu Thê thường báo hiệu bạn đời thông minh, trẻ trung hoặc có khoảng cách tuổi tác/văn hóa; tình cảm có nhiều biến động tâm lý nếu thiếu chia sẻ thẳng thắn.',
        advice: 'Giao tiếp cởi mở bằng sự chân thành thay vì suy đoán ý nghĩ của đối phương.',
      },
      career: {
        headline: 'Tỏa sáng trong ngành công nghệ, tư vấn, phân tích dữ liệu, kiến trúc, giáo dục và hoạch định.',
        analysis: 'Thiên Cơ tại Quan Lộc thích hợp làm bộ não chiến lược, chuyên gia kỹ thuật, cố vấn hoặc kinh doanh chất xám. Công việc có tính biến đổi và cập nhật liên tục.',
        advice: 'Chọn môi trường tôn trọng sáng kiến và tránh ôm đồm những công việc lặp đi lặp lại nhàm chán.',
      },
      wealth: {
        headline: 'Kiếm tiền bằng trí óc, kỹ năng chuyên môn và sự nhanh nhạy nắm bắt xu hướng.',
        analysis: 'Thiên Cơ tại Tài Bạch chủ dòng tiền lưu chuyển nhanh (hợp thương mại, dịch vụ trí tuệ, công nghệ) nhưng cũng dễ xuất chi cho việc học hỏi hoặc xoay vòng vốn.',
        advice: 'Lập quỹ dự phòng riêng, tránh đầu tư cảm tính theo tin đồn nhất thời.',
      },
      health: {
        headline: 'Chú ý hệ thần kinh, giấc ngủ, gan mật (Mộc) và vận động xương khớp.',
        analysis: 'Đặc tính suy tư nhiều của Thiên Cơ dễ gây căng thẳng thần kinh, đau đầu, mất ngủ hoặc mỏi vai gáy khi làm việc trí óc cường độ cao.',
        advice: 'Ngủ sớm trước 23h, hạn chế dùng thiết bị điện tử khuya và tăng cường đi bộ thư giãn.',
      },
      family: {
        headline: 'Anh em có tư chất thông minh, nhưng thường mỗi người một phương hoặc khác chí hướng.',
        analysis: 'Thiên Cơ tại Huynh Đệ mang tính động nên anh chị em ít ở gần nhau khi trưởng thành, giao lưu chủ yếu qua công việc hoặc trao đổi tri thức.',
        advice: 'Giữ liên lạc thường xuyên và hỗ trợ nhau bằng lời khuyên chuyên môn.',
      },
      children: {
        headline: 'Con cái lanh lợi, ham học hỏi, có thiên hướng kỹ thuật hoặc ngôn ngữ.',
        analysis: 'Thiên Cơ tại Tử Tức cho thấy con cái nhanh trí, hiếu động và thích khám phá cái mới từ nhỏ.',
        advice: 'Khuyến khích con phát triển tư duy logic, sáng tạo thay vì ép học thuộc lòng.',
      },
      move: {
        headline: 'Càng dịch chuyển, đi xa hoặc đổi mới môi trường càng phát huy tài trí.',
        analysis: 'Thiên Cơ vốn là động tinh, đóng tại Thiên Di báo hiệu cuộc đời có nhiều chuyến đi, cơ hội giao lưu liên vùng hoặc hợp tác quốc tế.',
        advice: 'Mạnh dạn bước ra khỏi vùng an toàn để nắm bắt cơ hội mới.',
      },
      friends: {
        headline: 'Bạn bè đa phần là người tri thức, chuyên môn giỏi nhưng giao tế hay thay đổi theo giai đoạn.',
        analysis: 'Thiên Cơ tại Nô Bộc giúp đương số kết nối với nhiều người thông minh, sáng tạo; tuy nhiên cần chắt lọc mối quan hệ lâu bền.',
        advice: 'Duy trì nhóm bạn tâm giao cùng chí hướng, lấy sự chân thành làm gốc.',
      },
      home: {
        headline: 'Có xu hướng thay đổi chỗ ở hoặc cải tạo không gian sống để tìm sự thông thoáng.',
        analysis: 'Thiên Cơ tại Điền Trạch không hẳn cố định một nơi suốt đời; đương số thích nhà gần cây xanh, thư viện hoặc nơi thuận tiện giao thông.',
        advice: 'Đảm bảo nhà cửa gọn gàng, nhiều ánh sáng tự nhiên giúp tâm trí minh mẫn.',
      },
      spirit: {
        headline: 'Tâm trí hoạt động không ngừng, giàu trực giác nhưng cần học cách tĩnh lặng.',
        analysis: 'Thiên Cơ tại Phúc Đức khiến đầu óc luôn tìm tòi chân lý, dễ có duyên với triết học, dịch lý hoặc khoa học.',
        advice: 'Thực hành hít thở sâu hoặc viết nhật ký để giải phóng những dòng suy nghĩ dư thừa.',
      },
      parents: {
        headline: 'Cha mẹ là người hiểu biết, mềm mỏng và hay lo nghĩ cho tương lai con cái.',
        analysis: 'Thiên Cơ tại Phụ Mẫu thể hiện trưởng bối có đầu óc linh hoạt, chú trọng nuôi dưỡng tri thức và đạo đức cho gia đình.',
        advice: 'Quan tâm tới giấc ngủ và sức khỏe tinh thần của cha mẹ.',
      },
    },
  },

  '太阳': {
    cn: '太阳',
    nameVi: 'Thái Dương',
    slug: 'taiyang',
    elementVi: 'Dương Hỏa',
    title: 'Quan Lộc Chủ Tinh · Quang Minh Tinh',
    huaQi: 'Hóa khí vi Quý (Chủ danh vọng, cống hiến, hào sảng)',
    brief: 'Thái Dương tượng trưng cho vầng mặt trời tỏa sáng, chủ về công danh, uy tín xã hội, tinh thần chính trực và tấm lòng bao dung vị tha.',
    classicQuote: '«Toàn Thư»: "Thái Dương vi Quan Lộc chủ, miếu vượng phùng cát tất chủ đại quý; hãm địa lao tâm phí lực".',
    niHaiShaInsight: 'Thầy Nghê Hải Hà dạy: Đọc sao Thái Dương bắt buộc phải xem "thời gian" (cung Dần-Ngọ là ban ngày Thái Dương miếu vượng rực rỡ; cung Thân-Tý là ban đêm Thái Dương lạc hãm). Vượng thì danh vang thiên hạ; hãm thì "Hữu danh vô thực", vất vả cống hiến cho người khác hưởng.',
    sihuaNotes: 'Thái Dương Hóa Lộc chủ có danh có lợi; Hóa Quyền chủ nắm thực quyền uy tín cao; Hóa Khoa cực vượng danh tiếng học thuật; Hóa Kỵ chủ hao tổn mắt, đau đầu và dễ chịu oan ức hoặc xung khắc người thân nam.',
    topicNotes: {
      overview: {
        headline: 'Ánh dương quang minh — Chính trực, nhiệt huyết, trọng danh dự và thích che chở người khác.',
        analysis: 'Thái Dương thủ Mệnh ở cung sáng sủa (Dần, Mão, Thìn, Tỵ, Ngọ) thường sớm tạo dựng được tiếng tăm, sống rộng rãi, có sức ảnh hưởng tích cực tới cộng đồng.',
        advice: 'Biết lượng sức khi giúp đỡ người khác, học cách cân bằng giữa "danh" và "thực chất lợi ích".',
      },
      personality: {
        headline: 'Cởi mở, thẳng thắn, giàu năng lượng nhưng đôi lúc nóng nảy và cả tin.',
        analysis: 'Dương Hỏa khiến tính tình bộc trực, ghét sự mập mờ khuất tất. Người mang sao Thái Dương thường hết lòng vì tập thể nhưng dễ chịu thiệt thòi về phần mình.',
        advice: 'Kiềm chế nóng giận nhất thời và rèn luyện tính cẩn trọng trong chi tiết.',
      },
      love: {
        headline: 'Yêu bằng sự ấm áp, che chở; bạn đời thường là người ngay thẳng, năng động.',
        analysis: 'Thái Dương tại Phu Thê nếu sáng sủa thì hôn nhân minh bạch, bạn đời có sự nghiệp; nếu lạc hãm cần tránh việc quá bận rộn công danh mà thiếu thời gian cho gia đình.',
        advice: 'Chia sẻ áp lực công việc với bạn đời và duy trì sự dịu dàng trong đời sống riêng.',
      },
      career: {
        headline: 'Hợp truyền thông, giáo dục, pháp luật, ngoại giao, quản lý cộng đồng và lãnh đạo.',
        analysis: 'Vì là Quan Lộc chủ tinh, Thái Dương tại Quan Lộc có ưu thế lớn về danh tiếng, chức vụ, công tác đối ngoại hoặc các ngành cần sức lan tỏa trước công chúng.',
        advice: 'Lấy chữ tín và sự minh bạch làm thương hiệu cá nhân dài hạn.',
      },
      wealth: {
        headline: 'Tán tài để tụ danh, kiếm tiền bằng uy tín và thương hiệu bản thân.',
        analysis: 'Thái Dương có xu hướng chi tiêu rộng rãi vì bạn bè và gia đình, tiền bạc thường đến sau khi đã xác lập được vị thế hoặc chuyên môn.',
        advice: 'Thiết lập nguyên tắc tiết kiệm tự động để tránh hao hụt vì quá hào phóng.',
      },
      health: {
        headline: 'Đặc biệt chú ý thị lực (mắt), tim mạch, huyết áp và chứng đau đầu.',
        analysis: 'Thái Dương đại diện cho đôi mắt và dương khí đầu não; khi tọa Tật Ách (nhất là lạc hãm hoặc gặp Hóa Kỵ) dễ mỏi mắt, cao huyết áp hoặc mất cân bằng nhiệt.',
        advice: 'Khám mắt định kỳ, hạn chế thức khuya và tránh làm việc quá sức dưới áp lực cao.',
      },
      family: {
        headline: 'Sẵn sàng gánh vác giúp anh em; tình cảm rõ ràng nhưng dễ khác biệt quan điểm.',
        analysis: 'Thái Dương tại Huynh Đệ cho thấy đương số hay là người đứng ra lo toan hoặc nâng đỡ anh chị em trong nhà.',
        advice: 'Giúp đỡ đúng lúc và khuyến khích anh em tự lập để tránh tạo gánh nặng kéo dài.',
      },
      children: {
        headline: 'Con cái hoạt bát, quang minh chính đại, giàu năng lượng và tự tin.',
        analysis: 'Thái Dương sáng sủa ở Tử Tức chủ con cái hiếu thuận, có chí hướng công danh rạng rỡ.',
        advice: 'Định hướng cho con phát huy tính trung thực và tinh thần trách nhiệm.',
      },
      move: {
        headline: 'Đi xa hoặc giao lưu rộng rãi càng tỏa sáng, dễ gặp quý nhân nâng đỡ.',
        analysis: 'Thái Dương tại Thiên Di rất lợi cho xuất ngoại, mở rộng thị trường, làm ngoại giao hoặc xây dựng tầm ảnh hưởng bên ngoài quê hương.',
        advice: 'Bước ra thế giới rộng lớn, tích cực giao lưu học hỏi sẽ mở ra vận hội lớn.',
      },
      friends: {
        headline: 'Quan hệ bạn bè rộng mở, nhiệt tình giao tế nhưng cần chọn lọc bạn tâm giao.',
        analysis: 'Thái Dương tại Nô Bộc thường hay cho đi nhiều hơn nhận lại trong các mối quan hệ xã giao.',
        advice: 'Dành năng lượng cho những người bạn biết trân trọng chữ tín và có chiều sâu.',
      },
      home: {
        headline: 'Ưa nhà cửa ngập tràn ánh sáng tự nhiên, hướng dương khí vượng.',
        analysis: 'Thái Dương tại Điền Trạch thích hợp nơi ở cao ráo, thoáng gió và ấm áp; có thể gánh vác trách nhiệm phụng dưỡng gia đình lớn.',
        advice: 'Giữ phòng khách và cửa chính luôn sáng sủa, sạch sẽ để tụ vượng khí.',
      },
      spirit: {
        headline: 'Tâm hồn lạc quan, hướng thiện, thích cống hiến tạo giá trị cho xã hội.',
        analysis: 'Thái Dương tại Phúc Đức giúp đương số có tinh thần tích cực, dễ vượt qua nỗi buồn bằng hoạt động công ích hoặc chia sẻ tri thức.',
        advice: 'Dành thời gian nghỉ ngơi tĩnh tâm để tái tạo nguồn năng lượng dương dồi dào.',
      },
      parents: {
        headline: 'Cha hoặc trưởng bối có ảnh hưởng lớn tới nhân sinh quan và danh dự gia đình.',
        analysis: 'Thái Dương tượng trưng cho người cha; ở Phụ Mẫu sáng sủa thì cha mẹ thọ khang, gia đình nề nếp và hỗ trợ con cái.',
        advice: 'Bày tỏ lòng biết ơn và quan tâm thiết thực tới sức khỏe tim mạch của cha.',
      },
    },
  },

  '武曲': {
    cn: '武曲',
    nameVi: 'Vũ Khúc',
    slug: 'wuqu',
    elementVi: 'Âm Kim',
    title: 'Tài Bạch Chủ Tinh · Cương Nghị Tinh',
    huaQi: 'Hóa khí vi Tài (Chủ tài chính, quyết đoán, thực tế)',
    brief: 'Vũ Khúc là chính tài tinh đứng đầu trong Đẩu Số, chủ về hành động quả quyết, bản lĩnh thương trường và năng lực thực thi mạnh mẽ.',
    classicQuote: '«Toàn Thư»: "Vũ Khúc vi Tài Bạch chủ, tính cương quả quyết, hỉ dữ Tham Lang đồng độ phát ư trung vãn niên".',
    niHaiShaInsight: 'Thầy Nghê Hải Hà nhấn mạnh: Vũ Khúc là "Cô tinh" về tình cảm nhưng lại là "Vua thực thi" về tiền bạc. Đường đời của Vũ Khúc thành công bằng hành động dứt khoát và kỷ luật thép, kỵ nhất thiếu kiên nhẫn ở trung vận hoặc đem tính cứng nhắc áp vào gia đạo.',
    sihuaNotes: 'Vũ Khúc Hóa Lộc là tài khí cực vượng; Hóa Quyền chủ nắm giữ quyền lực tài chính; Hóa Khoa chủ uy tín chuyên môn tài chính/kỹ thuật; Hóa Kỵ cảnh báo đứt gãy dòng tiền hoặc va chạm kim khí.',
    topicNotes: {
      overview: {
        headline: 'Tinh tú tài khố — Ý chí gang thép, nói đi đôi với làm và duyên thương trường.',
        analysis: 'Vũ Khúc thủ Mệnh không thích lý thuyết suông mà đề cao kết quả thực tế. Khi hội Lộc Tồn, Thiên Phủ hoặc Tham Lang (ở thế Tứ Mộ), sự nghiệp tài chính càng về hậu vận càng rực rỡ.',
        advice: 'Bồi dưỡng sự mềm dẻo trong giao tiếp để vừa vững tài chính vừa ấm áp nhân duyên.',
      },
      personality: {
        headline: 'Thẳng thắn, chịu thương chịu khó, trọng chữ tín nhưng dễ cứng nhắc.',
        analysis: 'Tính Âm Kim mang lại sự sắc bén, kiên trì và khả năng chịu áp lực cao. Tuy nhiên vì quá đề cao hiệu suất, đôi lúc đương số thiếu kiên nhẫn với người chậm chạp.',
        advice: 'Học cách lắng nghe cảm xúc người đối diện trước khi đưa ra phán quyết nhanh.',
      },
      love: {
        headline: 'Hôn nhân cần thêm sự lãng mạn và mềm mỏng để hóa giải tính "Cô Quả".',
        analysis: 'Vũ Khúc tại Phu Thê thường báo hiệu cả hai đều thực tế, mạnh mẽ hoặc kết hôn muộn mới bền vững. Tính cương trực nếu không tiết chế dễ tạo không khí khô khan.',
        advice: 'Tránh mang áp lực công việc và sự sòng phẳng quá mức vào chuyện tình cảm.',
      },
      career: {
        headline: 'Đắc địa trong tài chính, ngân hàng, bất động sản, kỹ thuật công nghiệp và kinh doanh.',
        analysis: 'Vũ Khúc tại Quan Lộc tỏa sáng ở những vị trí đòi hỏi tính chính xác, quản trị ngân sách, điều hành vận hành hoặc tự doanh thực chất.',
        advice: 'Kết hợp kỷ luật thực thi với tầm nhìn chiến lược dài hạn.',
      },
      wealth: {
        headline: 'Đúng vị trí Tài Bạch chủ tinh — Có bản lĩnh tạo dòng tiền thực và tích sản lớn.',
        analysis: 'Vũ Khúc tại Tài Bạch chủ kiếm tiền bằng năng lực thật, mồ hôi công sức và óc quản lý sắc sảo. Đặc biệt kỵ đầu cơ vay mượn quá sức khi gặp Hóa Kỵ.',
        advice: 'Luôn kiểm soát chặt chẽ hợp đồng, công nợ và giữ tỷ lệ tiền mặt an toàn.',
      },
      health: {
        headline: 'Chú ý đường hô hấp, phế quản (Kim), răng xương và phòng chấn thương kim khí.',
        analysis: 'Ngũ hành Âm Kim tại Tật Ách liên quan đến phổi, xoang mũi, da và các vết mổ/va chạm vật sắc nhọn khi hội Kình Dương, Thất Sát.',
        advice: 'Giữ ấm hệ hô hấp, bảo hộ an toàn khi lao động và tập thở sâu hàng ngày.',
      },
      family: {
        headline: 'Anh em tự lập cao, ít dựa dẫm nhau nhưng tôn trọng ranh giới rõ ràng.',
        analysis: 'Vũ Khúc tại Huynh Đệ đề cao sự sòng phẳng; hợp tác với anh em cần quy chế tài chính rành mạch.',
        advice: 'Chủ động quan tâm hỏi thăm tình cảm để anh em thêm gắn bó.',
      },
      children: {
        headline: 'Con cái có cá tính mạnh, kỷ luật và tự lập sớm.',
        analysis: 'Vũ Khúc tại Tử Tức cho thấy con cái bướng bỉnh nhưng có chí khí và năng lực thực tế tốt.',
        advice: 'Khích lệ thay vì răn đe cứng nhắc để giữ sự gần gũi với con.',
      },
      move: {
        headline: 'Bôn ba thị trường bên ngoài càng dễ kiếm tiền và rèn luyện bản lĩnh.',
        analysis: 'Vũ Khúc tại Thiên Di mang tượng đi xa lập nghiệp, làm ăn giao thương buôn bán xa nhà càng gặp nhiều cơ hội thực tế.',
        advice: 'Tận dụng mạng lưới đối tác thương mại và mở rộng địa bàn kinh doanh.',
      },
      friends: {
        headline: 'Kết giao nhiều bạn bè làm kinh doanh, kỹ thuật, coi trọng hiệu quả công việc.',
        analysis: 'Vũ Khúc tại Nô Bộc thiên về quan hệ công việc, đối tác thực dụng hơn là tâm sự cảm xúc.',
        advice: 'Tìm thêm những người bạn tri kỷ có thể chia sẻ đời sống tinh thần.',
      },
      home: {
        headline: 'Có duyên sở hữu nhà đất giá trị, quản lý tài sản gia đình chặt chẽ.',
        analysis: 'Vũ Khúc tại Điền Trạch rất có lợi cho việc tích lũy bất động sản và giữ gìn gia sản vững chắc.',
        advice: 'Trang trí nhà cửa thêm yếu tố ấm áp (Mộc/Hỏa nhẹ) để không khí gia đình hài hòa.',
      },
      spirit: {
        headline: 'Nội tâm thực tế, ít mộng mơ nhưng đôi khi tự tạo áp lực kiếm tiền quá mức.',
        analysis: 'Vũ Khúc tại Phúc Đức luôn suy nghĩ về mục tiêu tài chính và công việc, khó thả lỏng hoàn toàn.',
        advice: 'Cho phép bản thân tận hưởng thành quả lao động và tìm niềm vui nghệ thuật nhẹ nhàng.',
      },
      parents: {
        headline: 'Cha mẹ nghiêm khắc, cần cù, rèn cho con tính tự lực cánh sinh từ nhỏ.',
        analysis: 'Vũ Khúc tại Phụ Mẫu phản ánh gia đình trọng nề nếp lao động và kỷ luật thực tế.',
        advice: 'Thể hiện sự quan tâm bằng hành động chăm sóc thiết thực bên cạnh hỗ trợ vật chất.',
      },
    },
  },

  '天同': {
    cn: '天同',
    nameVi: 'Thiên Đồng',
    slug: 'tiantong',
    elementVi: 'Dương Thủy',
    title: 'Phúc Đức Chủ Tinh · Hòa Giải Tinh',
    huaQi: 'Hóa khí vi Phúc (Chủ phúc lộc, an nhàn, hòa nhã)',
    brief: 'Thiên Đồng là Phúc tinh mang lại sự ôn hòa, nhân hậu, tâm hồn trẻ trung yêu cái đẹp và khả năng hóa giải xung đột bằng thiện tâm.',
    classicQuote: '«Toàn Thư»: "Thiên Đồng ích thọ bảo sinh, chủ nhân tính tình khiêm tốn, hữu văn nhã chi phong".',
    niHaiShaInsight: 'Thầy Nghê Hải Hà lưu ý: Thiên Đồng là Phúc tinh nhưng "Thiên Đồng sợ nhất không gặp thử thách". Vì quá ưa an nhàn nên Thiên Đồng cần một chút kích thích từ Sát tinh hoặc Hóa Quyền/Hóa Kỵ hợp lý để bật dậy tạo đại nghiệp, nếu không dễ bị ỳ trệ, bằng lòng với hiện tại.',
    sihuaNotes: 'Thiên Đồng Hóa Lộc chủ hưởng phúc, có lộc ăn uống nghệ thuật; Hóa Quyền giúp tăng động lực phấn đấu đáng kể; Hóa Khoa tạo duyên văn chương nghệ thuật; Hóa Kỵ dễ lo âu tâm lý hoặc trì trệ kế hoạch.',
    topicNotes: {
      overview: {
        headline: 'Phúc tinh hiền hòa — Giàu lòng trắc ẩn, trọng chất lượng sống và nhân duyên tốt.',
        analysis: 'Thiên Đồng thủ Mệnh có tâm hồn nghệ sĩ, dễ gần, được nhiều người yêu mến. Đường đời thường gặp hung hóa cát, nhưng cần rèn ý chí kiên định để bứt phá lên tầm cao mới.',
        advice: 'Đặt ra kỷ luật cá nhân rõ ràng và chủ động đón nhận thử thách ở tuổi trẻ.',
      },
      personality: {
        headline: 'Ôn nhu, lạc quan, giàu cảm xúc nhưng đôi lúc thiếu quyết đoán.',
        analysis: 'Dương Thủy mang lại khả năng thấu cảm và thích nghi cao. Tuy nhiên khi đứng trước lựa chọn khó, Thiên Đồng dễ chần chừ hoặc né tránh va chạm.',
        advice: 'Rèn thói quen quyết định dứt khoát và hoàn thành công việc đúng hạn.',
      },
      love: {
        headline: 'Tình duyên ngọt ngào, ân cần, coi trọng sự bình yên và nâng niu cảm xúc.',
        analysis: 'Thiên Đồng tại Phu Thê mang lại mối quan hệ tình cảm ấm áp, bạn đời thường dễ mến, biết quan tâm chăm sóc lẫn nhau.',
        advice: 'Giữ vững trách nhiệm thực tế bên cạnh sự lãng mạn để hôn nhân bền chặt.',
      },
      career: {
        headline: 'Phù hợp dịch vụ chăm sóc, nghệ thuật, ẩm thực, giáo dục, du lịch và nhân sự.',
        analysis: 'Thiên Đồng tại Quan Lộc phát huy tốt nhất trong môi trường thân thiện, sáng tạo hoặc phục vụ đời sống tinh thần con người.',
        advice: 'Kết hợp chuyên môn sâu với kỹ năng giao tiếp mềm dẻo để tiến thân.',
      },
      wealth: {
        headline: 'Tài vận bình ổn, có lộc bất ngờ và hưởng thụ cuộc sống thoải mái.',
        analysis: 'Thiên Đồng tại Tài Bạch kiếm tiền nhẹ nhàng hơn nhờ phúc duyên và hợp tác, ít phải tranh đoạt khốc liệt nhưng chi tiêu cũng theo sở thích.',
        advice: 'Xây dựng thói quen tích lũy định kỳ thay vì tiêu dùng theo hứng.',
      },
      health: {
        headline: 'Chú ý hệ tiết niệu, thận bàng quang (Thủy), cân nặng và đường huyết.',
        analysis: 'Vì tính thích hưởng thụ và ăn ngon, Thiên Đồng tại Tật Ách cần đề phòng tăng cân, thừa dinh dưỡng hoặc các bệnh liên quan đến chuyển hóa.',
        advice: 'Duy trì chế độ ăn thanh đạm, uống đủ nước và tập thể dục thường xuyên.',
      },
      family: {
        headline: 'Anh em hòa thuận, giàu tình cảm và sẵn sàng nâng đỡ nhau nhẹ nhàng.',
        analysis: 'Thiên Đồng tại Huynh Đệ mang lại không khí anh em thân tình, ít kèn cựa hơn thua.',
        advice: 'Cùng nhau duy trì những buổi sum họp gia đình ấm cúng.',
      },
      children: {
        headline: 'Con cái hiền lành, đáng yêu, tình cảm và có năng khiếu nghệ thuật.',
        analysis: 'Thiên Đồng tại Tử Tức chủ mối quan hệ cha mẹ - con cái gần gũi như bạn bè.',
        advice: 'Vừa yêu thương vừa rèn cho con tính tự lập và kỷ luật từ nhỏ.',
      },
      move: {
        headline: 'Ra ngoài gặp nhiều người tốt bụng, dễ thích nghi với môi trường mới.',
        analysis: 'Thiên Đồng tại Thiên Di mang lại quý nhân và trải nghiệm du lịch, giao lưu văn hóa phong phú.',
        advice: 'Tận dụng sự thân thiện để xây dựng mạng lưới bạn bè khắp nơi.',
      },
      friends: {
        headline: 'Nhiều bạn bè vui vẻ, hợp gu thưởng thức cuộc sống và nghệ thuật.',
        analysis: 'Thiên Đồng tại Nô Bộc dễ kết giao người hiền hòa, tạo không khí thoải mái.',
        advice: 'Chọn lọc thêm những người bạn cầu tiến để cùng nhau phát triển sự nghiệp.',
      },
      home: {
        headline: 'Không gian sống ấm cúng, tiện nghi, mang lại cảm giác thư thái khi trở về.',
        analysis: 'Thiên Đồng tại Điền Trạch rất coi trọng sự tiện nghi và thẩm mỹ trong tổ ấm.',
        advice: 'Chú ý tránh tích trữ quá nhiều đồ đạc không dùng tới trong nhà.',
      },
      spirit: {
        headline: 'Đời sống tinh thần phong phú, lạc quan và dễ tìm thấy niềm vui giản dị.',
        analysis: 'Thiên Đồng tại Phúc Đức là vị trí rất cát cho sự hưởng phúc và trường thọ, ít giữ hận thù.',
        advice: 'Duy trì tâm thế biết đủ và chia sẻ niềm vui sống tới mọi người.',
      },
      parents: {
        headline: 'Cha mẹ hiền từ, thương yêu và tạo môi trường tuổi thơ êm đềm.',
        analysis: 'Thiên Đồng tại Phụ Mẫu thể hiện trưởng bối sống tình cảm, ít áp đặt.',
        advice: 'Thường xuyên về thăm và trò chuyện tâm tình cùng cha mẹ.',
      },
    },
  },

  '廉贞': {
    cn: '廉贞',
    nameVi: 'Liêm Trinh',
    slug: 'lianzhen',
    elementVi: 'Âm Hỏa',
    title: 'Thứ Đào Hoa Tinh · Tù Tinh',
    huaQi: 'Hóa khí vi Tù (Chủ lý tưởng, quy củ, tài hoa và đa tình)',
    brief: 'Liêm Trinh vừa mang sức hút đào hoa nghệ sĩ vừa đại diện cho pháp độ kỷ cương, có trực giác cực nhạy và bản lĩnh vượt nghịch cảnh.',
    classicQuote: '«Toàn Thư»: "Liêm Trinh tại Quan Lộc chủ quyền quý, tại Thân Mệnh vi Thứ Đào Hoa, thanh bạch năng thủ tắc cát".',
    niHaiShaInsight: 'Thầy Nghê Hải Hà giảng: Liêm Trinh là ngôi sao có hai mặt đối lập ("Thiện ác phân minh" và "Tự trói buộc"). Khi gặp cát tinh hoặc Hóa Lộc, Liêm Trinh là nghệ sĩ tài ba hay quan thanh liêm uy tín; khi gặp Hóa Kỵ và Sát tinh dễ vướng thị phi pháp lý hoặc tự giam mình trong chấp niệm tình cảm.',
    sihuaNotes: 'Liêm Trinh chỉ có Hóa Lộc và Hóa Kỵ trong bảng Tứ Hóa chuẩn! Hóa Lộc cực vượng về giao tế, nghệ thuật và duyên thương trường; Hóa Kỵ đặc biệt phải giữ mình trước cạm bẫy pháp lý, giấy tờ và đổ vỡ tình cảm.',
    topicNotes: {
      overview: {
        headline: 'Sắc sảo, tài hoa và đầy cá tính — Kết hợp giữa quy củ kỷ luật và tâm hồn nghệ sĩ.',
        analysis: 'Liêm Trinh thủ Mệnh có gu thẩm mỹ tinh tế, khả năng ngoại giao khéo léo và tinh thần phấn đấu mạnh mẽ. Khi giữ được tâm thanh bạch, đương số gặt hái thành tựu rất nổi bật.',
        advice: 'Thượng tôn pháp luật, minh bạch giấy tờ và làm chủ cảm xúc trước cám dỗ.',
      },
      personality: {
        headline: 'Nhiệt huyết, thẳng thắn, giàu tự tôn và có trực giác nhìn người chuẩn xác.',
        analysis: 'Âm Hỏa của Liêm Trinh cháy âm ỉ bên trong: bề ngoài lịch thiệp nhưng bên trong nguyên tắc rất cao, yêu ghét rõ ràng.',
        advice: 'Học cách buông bỏ chấp niệm cũ để nội tâm được thanh thản.',
      },
      love: {
        headline: 'Tình cảm sâu sắc, cuồng nhiệt nhưng dễ vướng thử thách ghen tuông hoặc thị phi.',
        analysis: 'Vì là Thứ Đào Hoa tinh, Liêm Trinh tại Phu Thê mang lại sức hấp dẫn đặc biệt; tuy nhiên nếu gặp Hóa Kỵ hoặc Sát tinh dễ nảy sinh sóng gió tình cảm.',
        advice: 'Giữ ranh giới lành mạnh trong các mối quan hệ xã giao và đặt niềm tin làm nền tảng.',
      },
      career: {
        headline: 'Xuất sắc ở lĩnh vực pháp chế, kiểm toán, chính trị, thiết kế, truyền thông và ngoại giao.',
        analysis: 'Liêm Trinh vốn là Quan Lộc tinh thứ hai, rất hợp môi trường vừa đòi hỏi kỷ cương chặt chẽ vừa cần tài nghệ giao tế.',
        advice: 'Tuân thủ tuyệt đối quy trình pháp lý và đạo đức nghề nghiệp khi thăng tiến.',
      },
      wealth: {
        headline: 'Kiếm tiền bằng tài năng chuyên biệt, quan hệ công chúng hoặc ngành thẩm mỹ công nghệ.',
        analysis: 'Liêm Trinh tại Tài Bạch nhạy bén với cơ hội sinh lời cao, nhưng cần tránh các khoản tiền thiếu minh bạch nguồn gốc.',
        advice: 'Đầu tư vào các kênh hợp pháp, rõ ràng sổ sách chứng từ.',
      },
      health: {
        headline: 'Chú ý hệ tuần hoàn máu, tim mạch (Hỏa), dị ứng da và phòng ngừa chấn thương.',
        analysis: 'Liêm Trinh thuộc Hỏa chủ huyết dịch; khi gặp Hóa Kỵ hoặc Kình Dương cần lưu ý huyết áp, bệnh viêm nhiễm hoặc phẫu thuật nhỏ.',
        advice: 'Kiểm tra sức khỏe định kỳ, tránh nóng giận và hạn chế chất kích thích.',
      },
      family: {
        headline: 'Quan hệ anh em có cá tính mạnh, dễ giữ khoảng cách hoặc nguyên tắc riêng.',
        analysis: 'Liêm Trinh tại Huynh Đệ cho thấy anh em sống rạch ròi, ít chiều chuộng lẫn nhau.',
        advice: 'Nên dùng sự bao dung thay cho lý lẽ cứng nhắc khi xử lý việc gia đình.',
      },
      children: {
        headline: 'Con cái thông minh, cá tính sắc sảo và có khiếu nghệ thuật hoặc thể thao.',
        analysis: 'Liêm Trinh tại Tử Tức thể hiện thế hệ sau có bản lĩnh riêng, không chịu khuất phục.',
        advice: 'Làm gương về kỷ luật và lắng nghe tâm tư tuổi trẻ của con.',
      },
      move: {
        headline: 'Giao tế xã hội rộng, có sức hút cá nhân nổi bật khi bước ra môi trường mới.',
        analysis: 'Liêm Trinh tại Thiên Di giúp đương số nhanh chóng tạo ấn tượng trong giao tiếp và hợp tác bên ngoài.',
        advice: 'Giữ tác phong chuyên nghiệp và chọn lọc môi trường giao du lành mạnh.',
      },
      friends: {
        headline: 'Nhiều bạn bè tài hoa, đa dạng tầng lớp nhưng cần đề phòng thị phi từ bạn xấu.',
        analysis: 'Liêm Trinh tại Nô Bộc mang tính đào hoa giao tế mạnh, dễ kết nối nhanh với đối tác mới.',
        advice: 'Không ký bảo lãnh tài chính hay hùn vốn vội vàng vì cả nể bạn bè.',
      },
      home: {
        headline: 'Chú trọng an ninh, tính riêng tư và phong thủy ánh sáng trong ngôi nhà.',
        analysis: 'Liêm Trinh tại Điền Trạch có thể phản ánh môi trường sống gần khu hành chính, thương mại sầm uất.',
        advice: 'Kiểm tra kỹ pháp lý sổ đỏ và an toàn điện/cháy nổ trong gia đình.',
      },
      spirit: {
        headline: 'Nội tâm sâu kín, hay tự đặt ra rào cản tiêu chuẩn khắt khe cho bản thân.',
        analysis: 'Liêm Trinh tại Phúc Đức đôi lúc khiến đương số suy nghĩ quá sâu về chuyện đúng - sai.',
        advice: 'Nuôi dưỡng sự khoan dung với chính mình và học cách thả lỏng.',
      },
      parents: {
        headline: 'Cha mẹ nghiêm minh, trọng danh dự và rèn giũa con cái vào khuôn khổ.',
        analysis: 'Liêm Trinh tại Phụ Mẫu cho thấy gia đình đề cao nguyên tắc sống và sự tự trọng.',
        advice: 'Thấu hiểu sự nghiêm khắc của cha mẹ xuất phát từ mong muốn con nên người.',
      },
    },
  },

  '天府': {
    cn: '天府',
    nameVi: 'Thiên Phủ',
    slug: 'tianfu',
    elementVi: 'Dương Thổ',
    title: 'Tài Khố Tinh · Nam Đẩu Chi Chủ',
    huaQi: 'Hóa khí vi Lệnh (Chủ kho tàng, ổn định, bảo thủ thông thái)',
    brief: 'Thiên Phủ là Nam Đẩu Đế tinh cai quản kho tàng thiên hạ, chủ về sự điềm tĩnh, khả năng tích lũy bền vững, quản trị xuất sắc và hậu vận an khang.',
    classicQuote: '«Toàn Thư»: "Thiên Phủ vi Tài Khố chi chủ, năng giải ách chế sát, tính ổn trọng đa mưu".',
    niHaiShaInsight: 'Thầy Nghê Hải Hà ví Thiên Phủ như "Ngân hàng trung ương hoặc vị Tể tướng giữ kho". Thiên Phủ không bao giờ mang Tứ Hóa trực tiếp, nhưng rất cần gặp Lộc Tồn hoặc Hóa Lộc ("Phùng Phủ khán Lộc") để kho tiền thực sự đầy ắp chứ không bị "Không Khố" (kho rỗng).',
    sihuaNotes: 'Thiên Phủ không tự biến Tứ Hóa, nên sức mạnh phụ thuộc vào việc có gặp Lộc Tồn / Hóa Lộc đồng cung hay tam phương hội chiếu không, và tránh gặp Địa Không / Địa Kiếp làm thất thoát kho tàng.',
    topicNotes: {
      overview: {
        headline: 'Tài khố vững vàng — Điềm đạm, bao dung, giỏi giữ thành quả và điều phối hệ thống.',
        analysis: 'Thiên Phủ thủ Mệnh mang phong thái ung dung của người giữ trọng trách, biết giữ chữ tín, không mạo hiểm liều lĩnh nên sự nghiệp càng đi đường dài càng bền.',
        advice: 'Tránh bảo thủ thái quá mà bỏ lỡ thời cơ đổi mới; kết hợp giữ kho với đầu tư sinh lời.',
      },
      personality: {
        headline: 'Chín chắn, trọng thể diện, cẩn trọng và có tấm lòng nhân hậu bao dung.',
        analysis: 'Dương Thổ tạo nền tảng tâm lý ổn định, ít dao động trước biến cố. Tuy nhiên mặt trái là ngại thay đổi thói quen cũ.',
        advice: 'Linh hoạt tiếp thu phương pháp mới để nâng cao hiệu suất công việc.',
      },
      love: {
        headline: 'Gia đạo ổn định, bạn đời chững chạc, biết vun vén kinh tế và tổ ấm.',
        analysis: 'Thiên Phủ tại Phu Thê là cách cục khá lành cho hôn nhân: hai người coi trọng sự bền vững, thực tế và cùng nhau xây dựng nền tảng gia đình.',
        advice: 'Tạo thêm những khoảnh khắc lãng mạn mới mẻ để đời sống vợ chồng thêm sinh động.',
      },
      career: {
        headline: 'Thế mạnh về quản trị vận hành, tài chính ngân hàng, bất động sản, hậu cần và lãnh đạo.',
        analysis: 'Thiên Phủ tại Quan Lộc cực giỏi xây dựng quy trình ổn định, quản lý ngân sách lớn hoặc kế thừa phát triển sự nghiệp gia đình.',
        advice: 'Phát huy năng lực tổ chức hệ thống và đào tạo lớp kế cận đáng tin cậy.',
      },
      wealth: {
        headline: 'Kho tiền vững chắc — Giỏi tích lũy, chi tiêu hợp lý và bảo toàn vốn xuất sắc.',
        analysis: 'Thiên Phủ tại Tài Bạch tượng trưng cho cái kho lớn, giúp đương số ít rơi vào cảnh túng thiếu kéo dài, thích hợp tích sản trung - dài hạn.',
        advice: 'Đề phòng tâm lý quá an toàn hoặc cả nể đứng ra bảo lãnh nợ cho người khác.',
      },
      health: {
        headline: 'Thể chất khỏe mạnh, chú ý hệ tiêu hóa (Tỳ Vị - Thổ) và kiểm soát cân nặng.',
        analysis: 'Thiên Phủ là sao giải ách tốt, giúp sức khỏe dẻo dai; chỉ cần lưu ý ăn uống điều độ, tránh béo phì hoặc rối loạn tiêu hóa nhẹ.',
        advice: 'Duy trì vận động đều đặn và khám sức khỏe định kỳ.',
      },
      family: {
        headline: 'Anh em đông đủ hoặc hòa thuận, có người giữ vai trò trụ cột nâng đỡ gia đình.',
        analysis: 'Thiên Phủ tại Huynh Đệ mang lại mối quan hệ anh em ổn định, tôn trọng nề nếp gia phong.',
        advice: 'Cùng nhau bảo tồn và phát huy truyền thống tốt đẹp của dòng họ.',
      },
      children: {
        headline: 'Con cái hiếu thảo, chững chạc và biết giữ gìn gia sản.',
        analysis: 'Thiên Phủ tại Tử Tức chủ con cái ngoan ngoãn, có trách nhiệm với gia đình.',
        advice: 'Khuyến khích con tự tin sáng tạo, không chỉ đi theo lối mòn an toàn.',
      },
      move: {
        headline: 'Ra ngoài đĩnh đạc, được người tin cậy giao phó trọng trách.',
        analysis: 'Thiên Phủ tại Thiên Di tạo phong thái đáng tin, thuận lợi cho công tác đối ngoại hoặc định cư lâu dài ở nơi mới.',
        advice: 'Chủ động mở rộng giao lưu để tránh tự thu mình trong vùng an toàn.',
      },
      friends: {
        headline: 'Bạn bè phần lớn là người đáng tin, ổn định và có nền tảng kinh tế tốt.',
        analysis: 'Thiên Phủ tại Nô Bộc giúp đương số có được những cộng sự trung thành, làm việc chắc chắn.',
        advice: 'Trân trọng và duy trì tình bạn bền chặt theo năm tháng.',
      },
      home: {
        headline: 'Rất vượng Điền Trạch — Dễ sở hữu nhà cửa rộng rãi, đất đai có giá trị bền lâu.',
        analysis: 'Thiên Phủ thuộc Thổ cư Điền Trạch là một trong những cách cục đẹp nhất về bất động sản, tổ ấm sung túc.',
        advice: 'Lấy bất động sản và tài sản thực làm kênh tích lũy nền tảng cho gia đình.',
      },
      spirit: {
        headline: 'Tâm thế bình an, biết tận hưởng cuộc sống thanh lịch và giữ chữ tín.',
        analysis: 'Thiên Phủ tại Phúc Đức giúp đương số ít bị hoảng loạn trước sóng gió, biết nhìn nhận sự việc điềm tĩnh.',
        advice: 'Chia sẻ phúc lộc với cộng đồng để phúc đức càng thêm dày.',
      },
      parents: {
        headline: 'Gia cảnh ổn định, cha mẹ chu đáo và để lại nền tảng giáo dục vững vàng.',
        analysis: 'Thiên Phủ tại Phụ Mẫu cho thấy trưởng bối sống mực thước, có khả năng bao bọc con cái.',
        advice: 'Hiếu kính và gìn giữ sự gắn kết ấm áp giữa các thế hệ.',
      },
    },
  },

  '太阴': {
    cn: '太阴',
    nameVi: 'Thái Âm',
    slug: 'taiyin',
    elementVi: 'Âm Thủy',
    title: 'Điền Trạch Chủ Tinh · Phú Tinh',
    huaQi: 'Hóa khí vi Phú (Chủ tài sản tích lũy, nhà đất, nhu hòa tinh tế)',
    brief: 'Thái Âm tượng trưng cho ánh trăng dịu dàng, chủ về sự tinh tế, trực giác nghệ thuật, tài sản điền trạch và lòng bao dung sâu sắc.',
    classicQuote: '«Toàn Thư»: "Thái Âm vi Điền Trạch chủ, miếu vượng phùng cát chủ đại phú; nữ mệnh đắc chi tối giai".',
    niHaiShaInsight: 'Thầy Nghê Hải Hà đặc biệt lưu ý quy luật sáng tối của Thái Âm giống như Thái Dương: Thái Âm miếu vượng vào ban đêm (cung Tuất, Hợi, Tý, Sửu — nổi tiếng cách "Nguyệt Lãng Thiên Môn" ở Hợi). Sáng thì giàu sang thanh nhã, còn hãm vào ban ngày (Dần-Ngọ) thì nội tâm hay lo âu và vất vả cho gia đình.',
    sihuaNotes: 'Thái Âm Hóa Lộc chủ giàu có điền sản dồi dào; Hóa Quyền tăng bản lĩnh quản lý tài sản; Hóa Khoa cực đẹp về văn chương thanh quý; Hóa Kỵ chủ tổn hao tiền bạc ngầm, mất ngủ hoặc bất hòa với mẹ/phụ nữ.',
    topicNotes: {
      overview: {
        headline: 'Ánh nguyệt thanh nhã — Tâm hồn tinh tế, giàu trực giác và duyên tích lũy điền sản.',
        analysis: 'Thái Âm thủ Mệnh ở cung vượng địa thường có dung mạo thanh tú, cư xử khéo léo, giỏi quản lý tài chính thầm lặng và có hậu vận giàu có bình yên.',
        advice: 'Tăng cường sự quyết đoán và tránh để cảm xúc nhạy cảm dẫn dắt quá nhiều.',
      },
      personality: {
        headline: 'Nhân hậu, chu đáo, yêu cái đẹp nhưng hay giấu nỗi buồn vào trong.',
        analysis: 'Âm Thủy khiến tâm tư sâu lắng như mặt hồ tĩnh lặng; đương số quan sát tinh tường và rất giữ thể diện cho người khác.',
        advice: 'Chia sẻ tâm sự với người tin cậy thay vì giữ hết tâm tư một mình.',
      },
      love: {
        headline: 'Tình cảm lãng mạn, dịu dàng, bạn đời có nét duyên dáng và chu toàn gia đình.',
        analysis: 'Thái Âm tại Phu Thê chủ mối lương duyên nhẹ nhàng, biết chăm sóc nhau từng chi tiết nhỏ; nam mệnh dễ lấy được vợ hiền đảm.',
        advice: 'Tránh suy diễn nhạy cảm quá mức khi giữa hai người có hiểu lầm nhỏ.',
      },
      career: {
        headline: 'Phù hợp tài chính, bất động sản, nghệ thuật, thiết kế, y tế chăm sóc và ngoại giao.',
        analysis: 'Thái Âm tại Quan Lộc thích hợp làm chiến lược hậu trường, quản lý tài sản, mỹ thuật hoặc các ngành phục vụ nhu cầu làm đẹp và đời sống.',
        advice: 'Phát huy sự tỉ mỉ và óc thẩm mỹ để tạo dấu ấn chuyên môn độc đáo.',
      },
      wealth: {
        headline: 'Tài lộc tích tụ âm thầm nhưng bền chắc, đặc biệt có duyên với bất động sản.',
        analysis: 'Thái Âm là Phú tinh: tiền bạc đến từ sự tích góp khéo léo, đầu tư dài hạn hoặc lợi nhuận thụ động hơn là phô trương ồn ào.',
        advice: 'Ưu tiên tích sản nhà đất hoặc kênh đầu tư ổn định, tránh hùn hạp mập mờ khi gặp Hóa Kỵ.',
      },
      health: {
        headline: 'Chú ý hệ nội tiết, thận thủy, phụ khoa/tiết niệu, mắt và chất lượng giấc ngủ.',
        analysis: 'Thái Âm tại Tật Ách phản ánh cơ địa nhạy cảm với thời tiết và tâm trạng; thức khuya nhiều dễ suy nhược âm huyết.',
        advice: 'Ngủ đủ giấc, giữ ấm cơ thể và cân bằng tâm lý nhẹ nhàng.',
      },
      family: {
        headline: 'Tình cảm anh em nhẹ nhàng, hay có chị em gái quan tâm giúp đỡ.',
        analysis: 'Thái Âm tại Huynh Đệ mang lại sự gắn kết tình cảm kín đáo nhưng chân thành.',
        advice: 'Quan tâm hỏi han thường xuyên để tình thân luôn ấm áp.',
      },
      children: {
        headline: 'Con cái ngoan hiền, tinh tế, có duyên với con gái và giàu tình cảm.',
        analysis: 'Thái Âm tại Tử Tức chủ hậu duệ hiểu chuyện, biết yêu thương cha mẹ.',
        advice: 'Nuôi dưỡng sự tự tin và bản lĩnh hành động cho con.',
      },
      move: {
        headline: 'Đi xa gặp quý nhân nữ giúp đỡ, thích hợp môi trường văn minh yên tĩnh.',
        analysis: 'Thái Âm tại Thiên Di chủ xuất ngoại êm thuận, kiếm tiền từ thị trường bên ngoài khá tốt.',
        advice: 'Chủ động cởi mở kết nối thay vì quá rụt rè ở môi trường mới.',
      },
      friends: {
        headline: 'Nhiều bạn bè tinh tế, lịch thiệp, dễ kết giao với người giới nghệ thuật hoặc tài chính.',
        analysis: 'Thái Âm tại Nô Bộc mang lại các mối quan hệ nhẹ nhàng, tôn trọng sự riêng tư.',
        advice: 'Giữ rõ ranh giới tiền bạc khi hợp tác bạn bè.',
      },
      home: {
        headline: 'Đại cát Điền Trạch — Đúng vị trí Điền Trạch chủ tinh, vượng điền sản và gia đạo.',
        analysis: 'Thái Âm cư Điền Trạch (nhất là vượng địa) giúp nhà cửa khang trang, êm ấm, dễ sở hữu nhiều bất động sản về hậu vận.',
        advice: 'Giữ ngôi nhà sạch đẹp, hài hòa phong thủy thủy - mộc.',
      },
      spirit: {
        headline: 'Đời sống tinh thần lãng mạn, sâu sắc nhưng dễ trăn trở về đêm.',
        analysis: 'Thái Âm tại Phúc Đức yêu thiên nhiên, âm nhạc, đọc sách và thích không gian bình yên.',
        advice: 'Buông bỏ lo âu vụn vặt trước khi ngủ để tâm hồn luôn thanh thản.',
      },
      parents: {
        headline: 'Chịu ảnh hưởng sâu sắc từ sự chăm lo của mẹ; trưởng bối sống tình cảm.',
        analysis: 'Thái Âm đại diện cho người mẹ; sáng sủa thì mẹ hiền thọ khang, gia đình đầm ấm.',
        advice: 'Quan tâm chăm sóc tinh thần và sức khỏe cho mẹ nhiều hơn.',
      },
    },
  },

  '贪狼': {
    cn: '贪狼',
    nameVi: 'Tham Lang',
    slug: 'tanlang',
    elementVi: 'Mộc · Thủy',
    title: 'Chính Đào Hoa Tinh · Đa Tài Tinh',
    huaQi: 'Hóa khí vi Đào Hoa (Chủ dục vọng cầu tiến, giao tế, đa tài đa nghệ)',
    brief: 'Tham Lang là đệ nhất Đào Hoa và Đa Tài tinh, đại diện cho khát vọng chinh phục, sức hút xã hội, khả năng thích nghi siêu phàm và duyên với huyền học về hậu vận.',
    classicQuote: '«Toàn Thư»: "Tham Lang dữ Hỏa Linh đồng cung vi Hỏa Tham / Linh Tham cách, chủ bạo phát công danh tài phú; bất phát thiếu niên nhân".',
    niHaiShaInsight: 'Thầy Nghê Hải Hà chỉ ra chìa khóa lớn nhất của Tham Lang: "Không phát sớm ở tuổi trẻ, phải qua rèn giũa trung vận mới thành đại khí". Tham Lang kỵ nhất phóng túng dục vọng; khi biết chuyển hóa khát vọng thành đam mê nghề nghiệp hoặc tu tập dịch lý thì tài lộc và danh vọng đều rực rỡ.',
    sihuaNotes: 'Tham Lang Hóa Lộc chủ giao tế sinh tài cực mạnh; Hóa Quyền giúp kiểm soát dục vọng để nắm thực quyền; Hóa Kỵ biến đào hoa thành sự chuyên tâm nghiên cứu kỹ thuật/tâm linh nhưng dễ lận đận tình duyên sớm.',
    topicNotes: {
      overview: {
        headline: 'Đa tài lôi cuốn — Khát vọng lớn, giao thiệp rộng và sức bật mạnh từ trung vận.',
        analysis: 'Tham Lang thủ Mệnh học gì cũng nhanh, khéo ăn nói, thích cái mới và giỏi nắm bắt tâm lý người khác. Hội Hỏa Tinh hoặc Linh Tinh (Hỏa Tham / Linh Tham) tạo nên bước đột phá lớn về tài chính.',
        advice: 'Chuyên nhất một mục tiêu cốt lõi, tiết chế thú vui phù phiếm để thành công bền vững.',
      },
      personality: {
        headline: 'Linh hoạt, quyến rũ, ham học hỏi nhưng dễ cả thèm chóng chán.',
        analysis: 'Mang hai hành Mộc và Thủy giúp Tham Lang thích ứng nhanh với mọi tầng lớp xã hội, tham vọng lớn nhưng đôi lúc thiếu kiên nhẫn.',
        advice: 'Lập kỷ luật hoàn thành đến cùng những dự án đã khởi sự.',
      },
      love: {
        headline: 'Nhân duyên phong phú, giàu sức hút; tình cảm cần sự thủy chung và rõ ràng.',
        analysis: 'Tham Lang tại Phu Thê dễ thu hút người khác giới tài hoa, quyến rũ; tuy nhiên nếu thiếu sao chế ngự (như Triệt/Tuần hoặc Hóa Kỵ tiết chế) dễ nảy sinh đào hoa rắc rối.',
        advice: 'Trân trọng người đồng hành hiện tại và giữ ranh giới chuẩn mực trong giao tế.',
      },
      career: {
        headline: 'Tỏa sáng ở thương mại, truyền thông, giải trí, ngoại giao, thẩm mỹ và nghiên cứu sâu.',
        analysis: 'Tham Lang tại Quan Lộc thích hợp công việc năng động, cần tiếp xúc khách hàng, đàm phán hoặc các ngành sáng tạo xu hướng.',
        advice: 'Kết hợp tài giao tế với kiến thức chuyên môn vững để giữ vị thế dài lâu.',
      },
      wealth: {
        headline: 'Có duyên với cơ hội tài chính bứt phá bất ngờ, kiếm tiền từ quan hệ và thị trường mới.',
        analysis: 'Tham Lang tại Tài Bạch nhạy bén nắm bắt xu hướng làm ăn, nhưng cũng chi tiêu phóng khoáng cho ngoại giao và sở thích cá nhân.',
        advice: 'Giữ kỷ luật trích lập quỹ tích lũy ngay khi có nguồn thu lớn.',
      },
      health: {
        headline: 'Chú ý gan mật (Mộc), thận tiết niệu (Thủy) và tiết chế sinh hoạt tiệc tùng.',
        analysis: 'Lối sống sôi nổi khiến Tham Lang tại Tật Ách dễ quá tải gan thận hoặc mất cân bằng sinh hoạt.',
        advice: 'Hạn chế rượu bia, thức khuya và duy trì lối sống điều độ.',
      },
      family: {
        headline: 'Anh em có tài năng riêng, giao thiệp rộng và phong cách sống hiện đại.',
        analysis: 'Tham Lang tại Huynh Đệ thể hiện các mối quan hệ anh em đa dạng tính cách, mỗi người một thế mạnh.',
        advice: 'Giữ sự chân thành, tránh so sánh hơn thua vật chất.',
      },
      children: {
        headline: 'Con cái thông minh, hoạt bát, giàu năng khiếu giao tiếp hoặc nghệ thuật.',
        analysis: 'Tham Lang tại Tử Tức cho thấy con cái nhanh nhạy nắm bắt xu hướng xã hội từ sớm.',
        advice: 'Định hướng cho con rèn luyện tính kiên trì bên cạnh sự năng động.',
      },
      move: {
        headline: 'Ra ngoài cực kỳ đắt duyên — Càng mở rộng giao lưu càng nhiều cơ hội vàng.',
        analysis: 'Tham Lang tại Thiên Di gặp thời tại chốn đô thị phồn hoa, môi trường cạnh tranh năng động.',
        advice: 'Tận dụng sức hút giao tiếp để mở rộng mạng lưới đối tác chất lượng.',
      },
      friends: {
        headline: 'Bạn bè muôn màu muôn vẻ, nhiều cơ hội hợp tác nhưng cần chọn bạn đáng tin.',
        analysis: 'Tham Lang tại Nô Bộc rất dễ làm quen, nhưng dễ lẫn bạn xã giao ăn chơi với bạn tri kỷ thực sự.',
        advice: 'Biết chọn lọc vòng tròn thân thiết để cùng nhau nâng tầm.',
      },
      home: {
        headline: 'Ưa thích nhà cửa sang trọng, tiện nghi hoặc nằm ở khu vực sầm uất.',
        analysis: 'Tham Lang tại Điền Trạch thích chăm chút không gian sống hiện đại, có gu thẩm mỹ riêng.',
        advice: 'Tránh vay mượn quá sức chỉ để chạy theo hình thức hào nhoáng.',
      },
      spirit: {
        headline: 'Tâm trí thích trải nghiệm, càng về sau càng có duyên với triết học, dưỡng sinh, huyền học.',
        analysis: 'Tham Lang tại Phúc Đức luôn tìm kiếm sự thỏa mãn tinh thần và ý nghĩa sâu xa của cuộc sống.',
        advice: 'Chuyển hóa ham muốn bên ngoài thành niềm vui sáng tạo và tu dưỡng nội tâm.',
      },
      parents: {
        headline: 'Cha mẹ cởi mở, giao tế tốt hoặc có phong cách sống hiện đại.',
        analysis: 'Tham Lang tại Phụ Mẫu cho thấy gia đình ít gò bó, tôn trọng sở thích cá nhân.',
        advice: 'Dành thời gian chia sẻ cùng cha mẹ thay vì quá mải mê giao du bên ngoài.',
      },
    },
  },

  '巨门': {
    cn: '巨门',
    nameVi: 'Cự Môn',
    slug: 'jumen',
    elementVi: 'Âm Thủy',
    title: 'Ám Tinh · Hùng Biện Tinh',
    huaQi: 'Hóa khí vi Ám (Chủ ngôn từ, phản biện, nghiên cứu sâu và thị phi)',
    brief: 'Cự Môn là ngôi sao của ngôn ngữ, tư duy phản biện sắc sảo và năng lực nghiên cứu tận gốc vấn đề; nếu tu dưỡng khẩu đức sẽ thành bậc thầy thuyết phục.',
    classicQuote: '«Toàn Thư»: "Cự Môn vi Ám tinh, chủ thị phi khẩu thiệt; nhập miếu phùng Hóa Lộc, Hóa Quyền tắc chủ ngôn từ phục chúng, đại quý".',
    niHaiShaInsight: 'Thầy Nghê Hải Hà giảng rất thâm thúy: "Ám tinh không phải sao xấu, mà là ngôi sao che giấu chân lý, bắt con người phải đặt câu hỏi và đi tìm sự thật". Cự Môn sợ nhất Hóa Kỵ và Sát tinh gây tai tiếng thị phi; nhưng khi gặp Thái Dương sáng chiếu ("Cự Nhật đồng cung") hoặc Hóa Lộc/Quyền/Khoa thì khẩu tài thành vàng ngọc.',
    sihuaNotes: 'Cự Môn Hóa Lộc cực lợi cho nghề nói, giảng dạy, thương thuyết kiếm tiền ("Khẩu tài sinh lộc"); Hóa Quyền lời nói đầy trọng lượng; Hóa Kỵ phải cực kỳ thận trọng lời ăn tiếng nói và điều khoản hợp đồng.',
    topicNotes: {
      overview: {
        headline: 'Khẩu tài sắc bén — Đầu óc phân tích thấu đáo, nhìn ra điểm mù mà người khác bỏ qua.',
        analysis: 'Cự Môn thủ Mệnh thông minh sâu sắc, giỏi đặt nghi vấn và tìm bản chất vấn đề. Thành công lớn khi theo nghề dùng ngôn ngữ và tri thức chuyên sâu.',
        advice: 'Tu dưỡng khẩu đức ("nói lời xây dựng"), biến tính hoài nghi thành tư duy khoa học.',
      },
      personality: {
        headline: 'Nhạy bén, thẳng tính, giàu chính kiến nhưng dễ đa nghi và khắt khe.',
        analysis: 'Âm Thủy của Cự Môn sâu như giếng thẳm; đương số ít tin ngay điều gì nếu chưa tự kiểm chứng, dễ tự tạo áp lực tâm lý.',
        advice: 'Học cách bao dung tiểu tiết và tin tưởng đúng người.',
      },
      love: {
        headline: 'Hôn nhân cần giao tiếp khéo léo để tránh tranh luận hơn thua chuyện nhỏ.',
        analysis: 'Cự Môn tại Phu Thê dễ gặp cảnh khẩu chiến hoặc hiểu lầm nếu hai người giữ im lặng nghi ngờ nhau.',
        advice: 'Nói chuyện thẳng thắn trên tinh thần lắng nghe và tôn trọng lẫn nhau.',
      },
      career: {
        headline: 'Đắc địa trong luật sư, giảng dạy, truyền thông, kiểm toán, nghiên cứu và đàm phán.',
        analysis: 'Cự Môn tại Quan Lộc mang tượng "lấy miệng và trí óc lập thân", rất sáng ở các nghề tư vấn, báo chí, phiên dịch, kỹ thuật phân tích.',
        advice: 'Giữ uy tín phát ngôn và làm việc dựa trên bằng chứng xác thực.',
      },
      wealth: {
        headline: 'Kiếm tiền bằng tài ăn nói, tư vấn chuyên môn và khả năng thương thảo sắc bén.',
        analysis: 'Cự Môn tại Tài Bạch thường là nguồn thu đến từ tri thức, hợp đồng dịch vụ hoặc giải quyết tranh chấp/vấn đề hóc búa cho khách hàng.',
        advice: 'Đọc kỹ mọi điều khoản giấy tờ trước khi ký kết tiền bạc.',
      },
      health: {
        headline: 'Chú ý hệ tiêu hóa, dạ dày, cổ họng - thanh quản và giấc ngủ.',
        analysis: 'Cự Môn đại diện cho "cái miệng" và đường tiêu hóa; suy nghĩ nghi ngại nhiều cũng dễ ảnh hưởng dạ dày.',
        advice: 'Bảo vệ cổ họng, ăn uống hợp vệ sinh và giữ tâm thế nhẹ nhàng.',
      },
      family: {
        headline: 'Anh em dễ bất đồng quan điểm nếu tranh luận thắng thua.',
        analysis: 'Cự Môn tại Huynh Đệ nhắc nhở việc giữ hòa khí ngôn từ trong gia đình.',
        advice: 'Biết nhường một lời trong gia đình để giữ tình thân bền chặt.',
      },
      children: {
        headline: 'Con cái lý luận sắc sảo, hay đặt câu hỏi tò mò từ nhỏ.',
        analysis: 'Cự Môn tại Tử Tức cho thấy trẻ có tư duy phản biện mạnh, không dễ nghe lời nếu thiếu giải thích hợp lý.',
        advice: 'Giải thích cặn kẽ lý lẽ với con thay vì áp đặt mệnh lệnh.',
      },
      move: {
        headline: 'Ra ngoài giao tiếp khéo léo sẽ hóa giải thị phi, mở đường công danh.',
        analysis: 'Cự Môn tại Thiên Di đòi hỏi giữ lời ăn tiếng nói chuẩn mực nơi công cộng để tránh hiểu lầm vô cớ.',
        advice: 'Lấy sự chân thành và chứng cứ rõ ràng làm lá chắn trước thị phi.',
      },
      friends: {
        headline: 'Dễ kết giao bạn bè thông minh hay tranh luận, cần phân biệt góp ý và soi mói.',
        analysis: 'Cự Môn tại Nô Bộc cảnh báo thị phi từ lời đồn thổi trong nhóm bạn hoặc đồng nghiệp.',
        advice: 'Không tham gia bàn tán chuyện người khác, giữ bí mật thông tin cá nhân.',
      },
      home: {
        headline: 'Chú ý hòa khí tiếng nói trong nhà và kiểm tra giấy tờ pháp lý nhà đất.',
        analysis: 'Cự Môn tại Điền Trạch nhắc nhở giữ không gian sống yên tĩnh, tránh tranh chấp hàng xóm hoặc ranh giới.',
        advice: 'Minh bạch pháp lý khi mua bán bất động sản.',
      },
      spirit: {
        headline: 'Nội tâm hay suy tư tìm hiểu sâu xa, dễ trăn trở về những điều chưa rõ ràng.',
        analysis: 'Cự Môn tại Phúc Đức mang lại khả năng nghiên cứu thâm sâu nhưng cần tránh suy nghĩ tiêu cực.',
        advice: 'Thực hành thiền định hoặc nghe nhạc nhẹ để tâm trí lắng dịu.',
      },
      parents: {
        headline: 'Giữa hai thế hệ đôi lúc có khác biệt cách nhìn hoặc ít tâm sự nhẹ nhàng.',
        analysis: 'Cự Môn tại Phụ Mẫu thể hiện cha mẹ thẳng tính, hay nhắc nhở kỹ lưỡng.',
        advice: 'Lắng nghe thiện ý phía sau lời khuyên nghiêm khắc của cha mẹ.',
      },
    },
  },

  '天相': {
    cn: '天相',
    nameVi: 'Thiên Tướng',
    slug: 'tianxiang',
    elementVi: 'Dương Thủy',
    title: 'Ấn Thụ Tinh · Quan Lộc Phò Tá Tinh',
    huaQi: 'Hóa khí vi Ấn (Chủ chính trực, trung tín, điều phối và nghi lễ)',
    brief: 'Thiên Tướng là Ấn tinh tượng trưng cho con dấu quyền bính và cán cân công lý, chủ về phong thái lịch lãm, chữ tín, tài phò tá và giữ trật tự.',
    classicQuote: '«Toàn Thư»: "Thiên Tướng vi Ấn tinh, tính trung hậu chính trực, hỉ dữ Tử Vi, Thiên Phủ hội chiếu (Phủ Tướng Triều Viên)".',
    niHaiShaInsight: 'Thầy Nghê Hải Hà nhấn mạnh: Thiên Tướng là "tấm gương" soi chiếu các sao bên cạnh ("Phùng thiện tắc thiện, phùng ác tắc ác"). Bản chất Thiên Tướng rất coi trọng hình ảnh, văn bằng, hợp đồng và công bằng; rất kỵ bị Kình Đà hoặc Hình Kỵ kẹp hai bên ("Hình Kỵ Giáp Ấn").',
    sihuaNotes: 'Thiên Tướng không tự biến Tứ Hóa, nên cát hung phụ thuộc vào cung giáp hai bên và bộ Phủ Tướng Triều Viên. Nếu được Tài Ấm (Lộc/Thiên Lương) kẹp thì cực quý; bị Kình/Đà/Hóa Kỵ kẹp cần cẩn trọng thủ tục pháp lý.',
    topicNotes: {
      overview: {
        headline: 'Ấn thụ chính trực — Lịch thiệp, giữ chữ tín, giỏi điều phối và giữ cân bằng tập thể.',
        analysis: 'Thiên Tướng thủ Mệnh có gu ăn mặc tươm tất, hành xử đúng mực và đáng tin cậy. Đương số thường trở thành cánh tay phải đắc lực hoặc người đại diện uy tín cho tổ chức.',
        advice: 'Giữ vững nguyên tắc độc lập, tránh cả nể ký giấy tờ hay đứng ra bảo lãnh cho người thiếu tin cậy.',
      },
      personality: {
        headline: 'Ôn hòa, công bằng, trọng thể diện và có tinh thần phục vụ cộng đồng.',
        analysis: 'Dương Thủy của Thiên Tướng mang nét thanh lịch, biết lắng nghe hai chiều để làm trung gian hòa giải.',
        advice: 'Rèn bản lĩnh tự quyết khi đứng trước các ngã rẽ quan trọng.',
      },
      love: {
        headline: 'Bạn đời đoan trang, lịch sự, coi trọng lễ nghĩa và sự tương kính lẫn nhau.',
        analysis: 'Thiên Tướng tại Phu Thê thường mang lại cuộc hôn nhân hài hòa, đối phương chỉn chu và biết đối nhân xử thế.',
        advice: 'Thể hiện sự quan tâm tự nhiên, tránh quá câu nệ hình thức.',
      },
      career: {
        headline: 'Hợp hành chính quản trị, pháp lý, nhân sự, ngoại giao, dịch vụ cao cấp và cố vấn.',
        analysis: 'Thiên Tướng tại Quan Lộc tượng trưng cho con dấu chức vụ, rất thuận cho lộ trình công danh bài bản, chứng chỉ chuyên môn và quản lý cấp trung/cao.',
        advice: 'Xây dựng uy tín từ sự chuẩn xác, đúng hẹn và minh bạch hồ sơ.',
      },
      wealth: {
        headline: 'Tài vận ổn định theo nấc thang vị thế, lương thưởng và hợp đồng dài hạn.',
        analysis: 'Thiên Tướng tại Tài Bạch ít làm ăn mạo hiểm mà chuộng nguồn thu hợp pháp, bền vững và giữ gìn thương hiệu cá nhân.',
        advice: 'Kiểm soát chặt hợp đồng văn bản, tránh đứng tên vay hộ người khác.',
      },
      health: {
        headline: 'Chú ý da liễu, hệ tiết niệu - thận (Thủy) và vùng mặt, khoang miệng.',
        analysis: 'Thiên Tướng liên quan đến dung mạo và thủy khí; khi hội sát tinh cần giữ vệ sinh da và cân bằng nước trong cơ thể.',
        advice: 'Chăm sóc da, uống đủ nước và giữ tinh thần thoải mái.',
      },
      family: {
        headline: 'Anh em hòa nhã, biết điều, cư xử giữ lễ với nhau.',
        analysis: 'Thiên Tướng tại Huynh Đệ mang lại mối quan hệ anh em tôn trọng ranh giới và giúp đỡ đúng mực.',
        advice: 'Giữ sự công bằng trong các công việc chung của gia đình.',
      },
      children: {
        headline: 'Con cái ngoan ngoãn, khôi ngô, biết lễ phép và có ý thức kỷ luật.',
        analysis: 'Thiên Tướng tại Tử Tức chủ con cái dễ dạy, chỉn chu trong học tập và sinh hoạt.',
        advice: 'Khuyến khích con phát triển thêm khả năng tự chủ và sáng tạo.',
      },
      move: {
        headline: 'Ra ngoài ăn nói lịch thiệp, dễ được quý nhân tin tưởng nâng đỡ.',
        analysis: 'Thiên Tướng tại Thiên Di tạo ấn tượng ngoại giao xuất sắc trong lần gặp đầu tiên.',
        advice: 'Giữ phong thái điềm đạm, chuẩn mực khi làm việc ở môi trường mới.',
      },
      friends: {
        headline: 'Bạn bè đàng hoàng, có học thức và biết giữ chữ tín trong quan hệ.',
        analysis: 'Thiên Tướng tại Nô Bộc giúp có nhiều cộng sự đáng tin cậy hỗ trợ đắc lực.',
        advice: 'Trân trọng các mối quan hệ bền chặt dựa trên sự tương trợ công bằng.',
      },
      home: {
        headline: 'Nhà cửa ngăn nắp, thẩm mỹ, hợp pháp lý và không khí gia đình ôn hòa.',
        analysis: 'Thiên Tướng tại Điền Trạch ưa thích không gian sống gọn gàng, vị trí đẹp và giấy tờ minh bạch.',
        advice: 'Chú trọng sự hài hòa nội thất và giữ nhà cửa sạch sẽ.',
      },
      spirit: {
        headline: 'Tâm thế cân bằng, thích cái đẹp thanh nhã và sống có quy củ.',
        analysis: 'Thiên Tướng tại Phúc Đức biết tận hưởng ẩm thực, trang phục và đời sống tinh thần văn minh.',
        advice: 'Tránh tự làm mình mệt mỏi vì quá cầu toàn hình thức trong mắt người khác.',
      },
      parents: {
        headline: 'Cha mẹ mẫu mực, coi trọng đạo đức, lễ nghi và danh dự gia đình.',
        analysis: 'Thiên Tướng tại Phụ Mẫu thể hiện gia phong giáo dục tốt và mối quan hệ hài hòa.',
        advice: 'Gìn giữ nét đẹp gia phong và báo hiếu cha mẹ chu đáo.',
      },
    },
  },

  '天梁': {
    cn: '天梁',
    nameVi: 'Thiên Lương',
    slug: 'tianliang',
    elementVi: 'Dương Thổ',
    title: 'Ấm Tinh · Thọ Tinh',
    huaQi: 'Hóa khí vi Ấm (Chủ che chở, giải ách, y dược, giáo dục và trường thọ)',
    brief: 'Thiên Lương là Ấm tinh mang năng lượng che chở, gặp dữ hóa lành, tính tình ngay thẳng giàu lòng từ bi và có duyên với nghề cứu người, dạy học.',
    classicQuote: '«Toàn Thư»: "Thiên Lương vi Thọ tinh, hóa khí viết Ấm, năng giải tai ách; đồng Văn Xương Lộc Tồn tắc dương danh vu y học, pháp luật".',
    niHaiShaInsight: 'Thầy Nghê Hải Hà đánh giá rất cao Thiên Lương ở chữ "Lương" (lương tâm, lương y, lương sư). Tuy nhiên Thiên Lương có đặc tính "gặp khó mới phát huy hết khả năng giải cứu", nên cuộc đời thường trải qua vài thử thách để tôi luyện bản lĩnh, và kỵ nhất là đứng vai trò đầu cơ thương trường tính toán quá chi li.',
    sihuaNotes: 'Thiên Lương Hóa Quyền chủ có uy tín chuyên môn đầu ngành; Hóa Khoa cực đẹp cho y học, giáo dục, học thuật nghiên cứu và mang lại quý nhân giải nạn tức thì; Hóa Lộc đôi lúc khiến Thiên Lương khó xử vì dễ vướng chuyện tiền nong tình nghĩa.',
    topicNotes: {
      overview: {
        headline: 'Ngôi sao phúc ấm — Đạo đức sáng trong, gặp hung hóa cát và thiên hướng phụng sự.',
        analysis: 'Thiên Lương thủ Mệnh thường có phong thái điềm đạm, già dặn trước tuổi, thích khuyên bảo giúp đỡ người xung quanh và được nhiều người kính trọng.',
        advice: 'Giữ cái tâm trong sáng, tránh nói chuyện quá giáo điều để người nghe dễ tiếp nhận.',
      },
      personality: {
        headline: 'Chính trực, từ tâm, nguyên tắc cao nhưng đôi lúc hơi cổ điển và bướng bỉnh.',
        analysis: 'Dương Thổ khiến Thiên Lương kiên định với chuẩn mực đạo đức của mình, không ngại đứng về phía lẽ phải.',
        advice: 'Cởi mở lắng nghe góc nhìn mới của thế hệ trẻ hoặc người khác biệt.',
      },
      love: {
        headline: 'Tình cảm bền vững dựa trên sự chăm sóc, tin cậy và nghĩa tình sâu nặng.',
        analysis: 'Thiên Lương tại Phu Thê thường mang lại bạn đời chín chắn, hơn tuổi hoặc tính cách điềm đạm biết lo toan.',
        advice: 'Thêm sự lắng nghe cảm xúc nhẹ nhàng thay vì chỉ góp ý lý trí.',
      },
      career: {
        headline: 'Tuyệt vời cho y dược, giáo dục, luật pháp, kiểm tra giám sát, công tác xã hội và tư vấn.',
        analysis: 'Thiên Lương tại Quan Lộc (đặc biệt cách Dương Lương Xương Lộc) tỏa sáng ở những nghề dùng chuyên môn cao và đạo đức nghề nghiệp làm gốc.',
        advice: 'Đào sâu chuyên môn để trở thành chuyên gia đầu ngành được tín nhiệm.',
      },
      wealth: {
        headline: 'Tài lộc đến từ chuyên môn uy tín, phúc ấm gia đình hoặc nghề cố vấn giải pháp.',
        analysis: 'Thiên Lương tại Tài Bạch không hợp kinh doanh chộp giật mà hợp tích lũy đều đặn từ danh tiếng nghề nghiệp.',
        advice: 'Không nên ham đầu tư mạo hiểm thiếu cơ sở, lấy an toàn bền vững làm trọng.',
      },
      health: {
        headline: 'Là Thọ tinh giúp phục hồi bệnh tật nhanh; chú ý dạ dày (Thổ) và xương khớp.',
        analysis: 'Thiên Lương tại Tật Ách thường mang lại khả năng gặp thầy gặp thuốc tốt khi ốm đau.',
        advice: 'Duy trì chế độ ăn uống thanh sạch và vận động dưỡng sinh đều đặn.',
      },
      family: {
        headline: 'Anh em trọng tình nghĩa, hay có anh/chị lớn đứng ra che chở các em.',
        analysis: 'Thiên Lương tại Huynh Đệ thể hiện sự quan tâm bảo bọc lẫn nhau trong đại gia đình.',
        advice: 'Tôn trọng sự tự lập của từng thành viên khi trưởng thành.',
      },
      children: {
        headline: 'Con cái hiếu thuận, hiểu đạo lý và sớm có ý thức tự giác.',
        analysis: 'Thiên Lương tại Tử Tức chủ con cái lành tính, biết kính trên nhường dưới.',
        advice: 'Khích lệ sự năng động và dấn thân trải nghiệm của con.',
      },
      move: {
        headline: 'Ra ngoài gặp quý nhân trưởng bối nâng đỡ, đi xa bình an hóa giải trắc trở.',
        analysis: 'Thiên Lương tại Thiên Di có quý nhân phù trợ mạnh mẽ mỗi khi gặp tình huống khó khăn.',
        advice: 'Sẵn sàng giúp người khi có cơ hội, phúc báo sẽ quay lại che chở bạn.',
      },
      friends: {
        headline: 'Kết giao nhiều bạn bè đứng tuổi, trí thức, sống trọng tình nghĩa.',
        analysis: 'Thiên Lương tại Nô Bộc mang lại những người thầy, người bạn lớn đáng kính.',
        advice: 'Tránh tỏ ra bề trên khi góp ý với bạn bè đồng trang lứa.',
      },
      home: {
        headline: 'Có duyên thừa hưởng nhà đất gia đình hoặc sống ở khu vực yên tĩnh văn hóa.',
        analysis: 'Thiên Lương tại Điền Trạch mang lại sự che chở cho gia đạo và phúc ấm tổ tiên.',
        advice: 'Gìn giữ nếp nhà ấm êm và chăm lo bàn thờ gia tiên trang nghiêm.',
      },
      spirit: {
        headline: 'Tâm hồn an tĩnh, nhân hậu, hợp với triết lý sống chậm và hướng thiện.',
        analysis: 'Thiên Lương tại Phúc Đức chủ thọ khảo và sự bình yên nội tâm rất tốt.',
        advice: 'Tiếp tục lan tỏa năng lượng thiện lành và kiến thức hữu ích.',
      },
      parents: {
        headline: 'Cha mẹ phúc hậu, trường thọ, truyền lại nền tảng đạo đức sâu dày.',
        analysis: 'Thiên Lương tại Phụ Mẫu mang phúc ấm bảo bọc rất tốt từ đấng sinh thành.',
        advice: 'Phụng dưỡng cha mẹ bằng sự ân cần và kiên nhẫn.',
      },
    },
  },

  '七杀': {
    cn: '七杀',
    nameVi: 'Thất Sát',
    slug: 'qisha',
    elementVi: 'Kim · Hỏa',
    title: 'Dũng Tướng Tinh · Tiên Phong Tinh',
    huaQi: 'Hóa khí vi Tướng (Chủ uy quyền, đột phá, độc lập và vượt nghịch cảnh)',
    brief: 'Thất Sát là vị đại tướng ngoài biên ải, đại diện cho bản lĩnh quật cường, dám xông pha mở đường và sức mạnh chuyển bại thành thắng trong nghịch cảnh.',
    classicQuote: '«Toàn Thư»: "Thất Sát Dần Thân Tý Ngọ, nhất sinh tước lộc vinh xương; Sát Phá Tham chủ biến động khai sáng".',
    niHaiShaInsight: 'Thầy Nghê Hải Hà cực kỳ tâm đắc với Thất Sát: "Đời người có Thất Sát giống như thanh bảo kiếm — càng rèn qua lửa thử thách càng sắc bén". Thất Sát không bao giờ đầu hàng khó khăn, nhưng không hợp cuộc sống quá êm đềm tẻ nhạt; miễn là giữ được chính đạo thì càng về sau uy thế càng lớn.',
    sihuaNotes: 'Thất Sát không trực tiếp mang Tứ Hóa, nhưng cực kỳ nhạy cảm với Lộc Tồn, Hóa Quyền từ cung tam hợp chiếu về và Tử Vi đồng cung ("Tử Sát hóa quyền" cực uy nghiêm). Cần tiết chế Kình Dương hoặc Hỏa Linh quá gắt để tránh nóng vội.',
    topicNotes: {
      overview: {
        headline: 'Bản lĩnh đại tướng — Quyết đoán, độc lập, không ngại gian nan để tạo kỳ tích.',
        analysis: 'Thất Sát thủ Mệnh ghét sự dựa dẫm, thích tự mình chinh phục mục tiêu khó. Khi tọa ở Dần, Thân, Tý, Ngọ ("Thất Sát Triều Đẩu" / "Ngưỡng Đẩu"), công danh sự nghiệp rất lẫy lừng.',
        advice: 'Biết tiến biết lùi đúng lúc, rèn sự điềm tĩnh để tránh quyết định vội vàng trong cơn nóng giận.',
      },
      personality: {
        headline: 'Cương trực, gan dạ, dứt khoát nhưng nội tâm cô độc và ít bộc lộ yếu đuối.',
        analysis: 'Sự kết hợp giữa Kim và Hỏa mang lại khí phách mạnh mẽ, dám chịu trách nhiệm một mình.',
        advice: 'Học cách tin tưởng và san sẻ bớt gánh nặng với người thân tín.',
      },
      love: {
        headline: 'Yêu mạnh mẽ, dứt khoát; hôn nhân cần tránh cái tôi đối đầu hoặc xa cách vì công việc.',
        analysis: 'Thất Sát tại Phu Thê thường báo hiệu bạn đời cá tính mạnh, tự lập, tình cảm có nét kịch tính hoặc đến sau những trải nghiệm sâu sắc.',
        advice: 'Đặt cái tôi xuống khi về nhà, dùng sự ấm áp thay cho khẩu khí ra lệnh.',
      },
      career: {
        headline: 'Rất mạnh ở khởi nghiệp, quản trị khủng hoảng, quân đội, an ninh, kỹ thuật và ngoại khoa.',
        analysis: 'Thất Sát tại Quan Lộc là người mở đường tiên phong, càng ở môi trường cạnh tranh khốc liệt càng chứng tỏ được giá trị.',
        advice: 'Luôn chuẩn bị phương án dự phòng trước khi đánh những trận lớn.',
      },
      wealth: {
        headline: 'Tài vận thăng trầm theo chu kỳ lớn — Đột phá mạnh khi nắm đúng thời vận.',
        analysis: 'Thất Sát tại Tài Bạch kiếm tiền quyết liệt bằng bản lĩnh thực tế nhưng cũng dám chi đậm cho mục tiêu lớn.',
        advice: 'Đóng gói một phần lợi nhuận vào tài sản an toàn sau mỗi thắng lợi lớn.',
      },
      health: {
        headline: 'Chú ý hệ hô hấp (Kim), gan hỏa (Hỏa) và đề phòng va chạm vật sắc nhọn, tai nạn nhanh.',
        analysis: 'Thất Sát tại Tật Ách nhắc nhở cẩn trọng khi tham gia giao thông, thể thao mạnh hoặc lao lực quá sức.',
        advice: 'Kiểm soát tốc độ, rèn luyện thể lực bài bản và giữ tinh thần bình tĩnh.',
      },
      family: {
        headline: 'Anh em tự lập rất sớm, ít dựa dẫm nhau, mỗi người tự xây sự nghiệp riêng.',
        analysis: 'Thất Sát tại Huynh Đệ mang tính độc lập cao; khi gặp khó vẫn có khí phách giúp nhau nếu giữ tôn trọng.',
        advice: 'Tránh áp đặt quan điểm mạnh lên anh chị em.',
      },
      children: {
        headline: 'Con cái gan dạ, cá tính độc lập, không thích bị kiểm soát gò bó.',
        analysis: 'Thất Sát tại Tử Tức chủ thế hệ sau có khí chất tự chủ mạnh.',
        advice: 'Nuôi dạy bằng sự tôn trọng và kỷ luật công minh.',
      },
      move: {
        headline: 'Bôn ba phương xa lập nghiệp càng dễ bộc phát tài năng tiên phong.',
        analysis: 'Thất Sát tại Thiên Di là người hợp đi ra ngoài thử sức thương trường rộng lớn, nhưng cần chú ý an toàn đi lại.',
        advice: 'Giữ sự khiêm tốn khi mới bước vào vùng đất mới.',
      },
      friends: {
        headline: 'Bạn bè ít nhưng chất, thích kết giao người bản lĩnh thực tế.',
        analysis: 'Thất Sát tại Nô Bộc cần lưu ý chọn bạn đồng hành trung thực, tránh người quá hiếu thắng.',
        advice: 'Dùng nhân nghĩa để thu phục lòng người bên cạnh uy quyền.',
      },
      home: {
        headline: 'Tự tay gây dựng nhà cửa từ hai bàn tay trắng, ít nhờ cậy sẵn có.',
        analysis: 'Thất Sát tại Điền Trạch phản ánh tinh thần tự lập sản nghiệp qua nhiều nỗ lực.',
        advice: 'Kiểm tra kỹ độ an toàn kết cấu và giữ không khí gia đình nhẹ nhàng.',
      },
      spirit: {
        headline: 'Nội tâm kiên cường, luôn hướng về phía trước nhưng ít khi cho phép mình nghỉ ngơi.',
        analysis: 'Thất Sát tại Phúc Đức lúc nào cũng có tâm thế chiến đấu chinh phục mục tiêu mới.',
        advice: 'Tập thói quen thư giãn và tha thứ cho những sai sót nhỏ của bản thân.',
      },
      parents: {
        headline: 'Cha mẹ cứng cỏi, dạy con bài học tự lập sớm trong cuộc sống.',
        analysis: 'Thất Sát tại Phụ Mẫu thể hiện trưởng bối thẳng thắn, giàu nghị lực.',
        advice: 'Giữ sự giao tiếp mềm mỏng để hai thế hệ dễ gần gũi hơn.',
      },
    },
  },

  '破军': {
    cn: '破军',
    nameVi: 'Phá Quân',
    slug: 'pojun',
    elementVi: 'Âm Thủy',
    title: 'Hao Tinh · Cách Tân Khai Phá Tinh',
    huaQi: 'Hóa khí vi Hao (Chủ phá cũ lập mới, tiên phong cải cách và biến động lớn)',
    brief: 'Phá Quân là ngôi sao tiên phong cải cách của Sát Phá Tham, chủ về tinh thần dám đập bỏ lối mòn để kiến tạo cái mới, biến động mạnh nhưng tạo đột phá vĩ đại.',
    classicQuote: '«Toàn Thư»: "Phá Quân chi tinh, bất nhân bất nghĩa nhi đa biến động; đắc Tử Vi chế hóa hoặc Lộc Tồn điều hòa tắc vi khai quốc công thần".',
    niHaiShaInsight: 'Thầy Nghê Hải Hà giải thích: Chữ "Hao" của Phá Quân là tiêu hao cái cũ để sinh ra cái mới — giống như phải phá dỡ ngôi nhà cũ mới xây được tòa nhà chọc trời. Người mang Phá Quân giỏi sáng tạo, cải tổ từ con số 0; điểm sống còn là sau khi phá xong phải biết dừng lại để xây dựng và gìn giữ.',
    sihuaNotes: 'Phá Quân Hóa Lộc chủ đại cải cách thu được nguồn lợi khổng lồ (chú ý tiêu tán trước khi thu về); Hóa Quyền tăng mạnh uy lực kiểm soát biến động và biến Phá Quân từ hao tán thành người cải tổ thành công rực rỡ.',
    topicNotes: {
      overview: {
        headline: 'Nhà cải cách táo bạo — Phá bỏ giới hạn cũ, tái thiết tương lai bằng tầm nhìn khác biệt.',
        analysis: 'Phá Quân thủ Mệnh không chịu nổi sự gò bó rập khuôn. Cuộc đời trải qua những bước ngoặt thay đổi lớn về nơi ở, nghề nghiệp hoặc tư duy, càng dấn thân sáng tạo càng thành công.',
        advice: 'Xác định rõ mục tiêu trước khi "phá" cái cũ, và học nghệ thuật giữ gìn thành quả sau khi đã kiến tạo.',
      },
      personality: {
        headline: 'Phóng khoáng, quyết liệt, giàu sáng tạo nhưng hay đổi ý nhanh và nóng nảy.',
        analysis: 'Âm Thủy dữ dội như thác đổ giúp Phá Quân sẵn sàng bỏ qua mọi rào cản khi đã quyết.',
        advice: 'Giữ khoảng lặng suy xét hậu quả trước mỗi quyết định bước ngoặt.',
      },
      love: {
        headline: 'Tình cảm có biến động bất ngờ hoặc yêu theo kiểu vượt qua khuôn mẫu thông thường.',
        analysis: 'Phá Quân tại Phu Thê thường báo hiệu người bạn đời cá tính khác biệt, hoặc tình cảm chỉ thực sự ổn định sau khi hai người cùng trưởng thành qua thử thách.',
        advice: 'Tránh bốc đồng nói lời chia tay hay quyết định lớn lúc đang mất bình tĩnh.',
      },
      career: {
        headline: 'Đột phá ở lĩnh vực công nghệ mới, khởi nghiệp, tái cấu trúc doanh nghiệp, thiết kế và kỹ thuật.',
        analysis: 'Phá Quân tại Quan Lộc làm rất tốt vai trò người mở thị trường mới, chuyển đổi số hoặc xây dựng dự án từ vạch xuất phát.',
        advice: 'Phối hợp với cộng sự giỏi vận hành ổn định (Thiên Phủ/Thiên Tướng) để giữ vững thành quả.',
      },
      wealth: {
        headline: 'Tiền bạc vào ra quy mô lớn — Cần kiểm soát dòng tiền sau giai đoạn đầu tư tái thiết.',
        analysis: 'Phá Quân tại Tài Bạch hay có xu hướng "tiền vào tay trái ra tay phải" để tái đầu tư cho dự án mới.',
        advice: 'Tách biệt rõ quỹ đầu tư mạo hiểm và quỹ dự phòng an toàn gia đình.',
      },
      health: {
        headline: 'Chú ý hệ thận thủy, tiêu hóa, răng miệng và tránh lao lực quá mức khi chuyển giai đoạn.',
        analysis: 'Phá Quân tại Tật Ách nhắc nhở giữ cân bằng nhịp sinh học, tránh bỏ ăn bỏ ngủ theo cường độ dự án.',
        advice: 'Kiểm tra sức khỏe tổng quát định kỳ và giữ nhịp sinh hoạt điều độ.',
      },
      family: {
        headline: 'Anh em cá tính độc đáo, ít đi chung một con đường nghề nghiệp.',
        analysis: 'Phá Quân tại Huynh Đệ thể hiện sự độc lập cao và đôi lúc khác biệt lối sống giữa anh chị em.',
        advice: 'Tôn trọng lựa chọn riêng của nhau để giữ hòa khí.',
      },
      children: {
        headline: 'Con cái năng động, sáng tạo, thích tự khám phá con đường riêng.',
        analysis: 'Phá Quân tại Tử Tức mang lại thế hệ sau có tư duy đổi mới mạnh mẽ.',
        advice: 'Định hướng ranh giới an toàn và cổ vũ tinh thần tự lập của con.',
      },
      move: {
        headline: 'Di chuyển nhiều, lập nghiệp phương xa hoặc thay đổi môi trường mới phát tài.',
        analysis: 'Phá Quân tại Thiên Di mang tượng đi xa mở mang chân trời mới, càng bôn ba càng mở rộng tầm vóc.',
        advice: 'Chuẩn bị kỹ nền tảng tài chính và kỹ năng trước mỗi lần chuyển dịch lớn.',
      },
      friends: {
        headline: 'Bạn bè thay đổi theo từng chặng đường đời, dễ gặp người cá tính mạnh.',
        analysis: 'Phá Quân tại Nô Bộc khiến vòng tròn bạn bè có sự sàng lọc và đổi mới liên tục.',
        advice: 'Giữ lại những người bạn chân thành đã cùng bạn vượt qua lúc khó khăn.',
      },
      home: {
        headline: 'Hay chuyển nhà, sửa sang cải tạo không gian sống hoặc đổi mới bất động sản.',
        analysis: 'Phá Quân tại Điền Trạch có tượng đập cũ xây mới, thích hợp đầu tư cải tạo nâng cấp nhà đất.',
        advice: 'Tính toán kỹ ngân sách sửa chữa để tránh phát sinh vượt dự kiến.',
      },
      spirit: {
        headline: 'Tâm trí luôn khao khát đột phá, không thích sự yên ả lặp lại.',
        analysis: 'Phá Quân tại Phúc Đức mang lại sức sáng tạo dồi dào nhưng đôi lúc khiến tâm thế khó an định.',
        advice: 'Tìm niềm vui trong việc sáng tạo có ích và học cách tận hưởng hiện tại.',
      },
      parents: {
        headline: 'Cha mẹ có giai đoạn thăng trầm hoặc phong cách giáo dục khác biệt truyền thống.',
        analysis: 'Phá Quân tại Phụ Mẫu giúp con cái rèn ý chí tự thân lập nghiệp từ sớm.',
        advice: 'Thấu hiểu hoàn cảnh thế hệ trước và bày tỏ sự quan tâm chân thành.',
      },
    },
  },
};

export interface KnowledgeViContent {
  dingdiao: string;
  lundian: string;
  yiju: string;
  chuchu: string;
}

export function getVietnameseKnowledge(starCn: string, topic: TopicKey): KnowledgeViContent {
  const profile = STAR_VI_PROFILES[starCn] ?? STAR_VI_PROFILES['紫微'];
  const topicNote = profile.topicNotes[topic] ?? profile.topicNotes.overview;
  const palaceNameVi = TOPIC_PALACE_NAME_VI[topic];
  const topicLabelVi = TOPIC_LABEL_VI[topic];

  const dingdiao = topicNote.headline;

  const lundian =
    `Khi sao **${profile.nameVi}** (${profile.elementVi} — ${profile.title}) tọa thủ tại cung **${palaceNameVi}** (chủ đề *${topicLabelVi}*):\n\n` +
    `${topicNote.analysis}\n\n` +
    `**Góc nhìn trường phái Thiên Kỷ (Nghê Hải Hà):**\n${profile.niHaiShaInsight}\n\n` +
    `**Định hướng hành động thực tế ("Tri mệnh tạo vận"):**\n${topicNote.advice}`;

  const yiju =
    `• **Thuộc tính tinh diệu:** ${profile.nameVi} thuộc hành **${profile.elementVi}**, ${profile.huaQi}.\n` +
    `• **Nguyên tắc Tam Phương Tứ Chính:** Theo lý pháp Tử Vi Nghê Hải Hà, không thể luận đơn độc một cung **${palaceNameVi}**. Cần xem độ sáng Miếu/Vượng/Đắc/Hãm của sao ${profile.nameVi}, đối chiếu cung xung chiếu và hai cung tam hợp, đồng thời xét có bị Không Kiếp, Kình Đà, Hỏa Linh xâm phạm hay được Tả Hữu, Xương Khúc, Khôi Việt phò tá.\n` +
    `• **Tác động của Tứ Hóa:** ${profile.sihuaNotes}`;

  const chuchu =
    `${profile.classicQuote}\n\n` +
    `*(Tổng hợp dựa trên tinh hoa 《Tử Vi Đẩu Số Toàn Thư》, 《Cốt Tủy Phú》 và hệ thống giảng huấn 《Thiên Kỷ》 của đại sư Nghê Hải Hà).*`;

  return { dingdiao, lundian, yiju, chuchu };
}
