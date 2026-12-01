/**
 * 《Tử Vi Đẩu Số Toàn Thư》— Tuyển tập hệ thống 12 Cung & Tứ Hóa
 *
 * Ấn bản cổ truyền (đời Minh, La Hồng Tiên biên soạn).
 * Bộ tài liệu hệ thống hóa mối quan hệ giữa 12 Cung vị, Tứ Hóa và các cách cục trọng yếu.
 */

import type { Book } from '../types';

export const ziWeiQuanShu: Book = {
  title: 'Tử Vi Đẩu Số Toàn Thư',
  slug: 'quanshu',
  dynasty: 'Đời Minh',
  author: 'La Hồng Tiên biên soạn',
  intro:
    'Bộ cổ thư có tính hệ thống bậc nhất của Tử Vi Đẩu Số, nhấn mạnh mối liên hệ liên hoàn giữa 12 Cung vị và Tứ Hóa; là giáo trình kinh điển của các học giả từ đời Minh - Thanh đến nay.',
  wordCount: 100000,
  chapters: [
    {
      title: 'Thập Nhị Cung Luận · Cung Mệnh',
      subtitle: 'Gốc rễ xem mệnh trọn đời',
      paragraphs: [
        {
          id: 'qs-1-1',
          idx: 1,
          text: 'Cung Mệnh là cội gốc của một thân, đầu mối của muôn sự. Cung Mệnh an định thì cục diện trọn đời hình thành. Xem cung Mệnh trước tiên xét chính tinh, kế xét phụ tinh và sát tinh, sau mới phối Tứ Hóa và tam phương tứ chính hội chiếu.',
          original: '命宫者，一身之根本，万事之枢纽。命宫定，则一生格局定。看命宫先看主星，次看辅煞，再看四化与三方四正之会照。',
        },
        {
          id: 'qs-1-2',
          idx: 2,
          text: 'Chính tinh cung Mệnh được Miếu Vượng chủ ưu thế tiên thiên, làm việc ít tốn sức mà dễ thành; nếu Lạc Hãm tuy khởi đầu chật vật nhưng lại dễ tôi luyện chí khí không cam chịu, tạo ra những cú lội ngược dòng mà lá số thuận lợi ít có được.',
          original: '命宫主星庙旺，主先天优势，做事事半功倍；落陷则主先天劣势，但反主大成——落陷之人有"不甘"二字推动，反能爆发出庙旺命格做不到的逆袭。',
        },
        {
          id: 'qs-1-3',
          idx: 3,
          text: 'Mệnh gặp Lục Cát tinh (Tả Phụ, Hữu Bật, Văn Xương, Văn Khúc, Thiên Khôi, Thiên Việt) chủ cả đời không dứt quý nhân; gặp Lục Sát tinh (Kình, Đà, Hỏa, Linh, Không, Kiếp) chủ nhiều thử thách mài giũa, biết nhẫn nại vượt qua ắt thành đại khí.',
          original: '命宫见六吉星（左辅右弼文昌文曲天魁天钺），主一生贵人不绝；命宫见六煞星（擎羊陀罗火星铃星地空地劫），主多波折磨砺，但若能忍过，反成大器。',
        },
      ],
    },
    {
      title: 'Thập Nhị Cung Luận · Cung Tài Bạch',
      subtitle: 'Nguồn gốc tài lộc và cách giữ tiền',
      paragraphs: [
        {
          id: 'qs-2-1',
          idx: 1,
          text: 'Cung Tài Bạch chủ nguồn thu nhập, dòng tiền và phương thức tạo tài sản cả đời. Chính tinh khác nhau cho lối kiếm tiền khác nhau: Tử Vi hợp tài lộc quản trị, Vũ Khúc hợp thực nghiệp thương mại, Thái Âm hợp điền sản tích lũy, Cự Môn hợp tài lộc từ ngôn ngữ và tư vấn.',
          original: '财帛宫主一生之财源、收入、理财方式。财帛宫主星不同，赚钱方式各异：紫微在财主官财，武曲在财主商财，太阴在财主田宅财，巨门在财主口才财。',
        },
        {
          id: 'qs-2-2',
          idx: 2,
          text: 'Tài Bạch có Hóa Lộc chiếu Mệnh chủ tài nguyên rộng mở; Tài Bạch gặp Hóa Kỵ chủ tiền vào rồi ra cần kỷ luật chi tiêu; gặp Lộc Tồn chủ tích lũy bền bỉ; gặp Không Kiếp cần tránh đầu cơ mạo hiểm dễ thất thoát.',
          original: '财帛宫化禄入命，主财源广进；财帛宫化忌，主财来财去；财帛宫见禄存，主稳定积累；财帛宫遇空劫，主财耗虚名。',
        },
      ],
    },
    {
      title: 'Thập Nhị Cung Luận · Cung Quan Lộc',
      subtitle: 'Gốc rễ sự nghiệp và địa vị xã hội',
      paragraphs: [
        {
          id: 'qs-3-1',
          idx: 1,
          text: 'Cung Quan Lộc phản ánh nghề nghiệp, vị thế và thành tựu xã hội. Tử Vi tại Quan hợp hệ thống lớn và vị trí điều hành; Thái Dương hợp công vụ, giáo dục và danh tiếng; Vũ Khúc hợp tài chính thực nghiệp; Liêm Trinh hợp lĩnh vực đòi hỏi vừa kỷ luật vừa nghệ thuật ứng xử.',
          original: '官禄宫主事业、地位、社会成就。官禄宫主星不同，事业方向各异：紫微在官宜大平台高位，太阳在官宜公务名声，武曲在官宜金融实业，廉贞在官宜文武兼备。',
        },
        {
          id: 'qs-3-2',
          idx: 2,
          text: 'Quan Lộc có Hóa Quyền trợ lực chủ gánh vác độc lập; có Hóa Lộc chủ tài lộc sinh ra từ chính chuyên môn nghề nghiệp; có Hóa Kỵ chủ môi trường công việc lắm áp lực thử thách, càng làm chuyên sâu càng vững.',
          original: '官禄宫化权入命，主能独当一面；化禄入官，主财从职业来；化忌入官，主职场波折。',
        },
      ],
    },
    {
      title: 'Thập Nhị Cung Luận · Cung Phu Thê',
      subtitle: 'Duyên phối ngẫu và hòa khí gia đạo',
      paragraphs: [
        {
          id: 'qs-4-1',
          idx: 1,
          text: 'Cung Phu Thê phản ánh khí chất bạn đời và trạng thái hôn nhân. Tử Vi tại Phu Thê chủ bạn đời chững chạc có chính kiến, hợp kết hôn muộn; Tham Lang chủ người phối ngẫu có sức hút đào hoa; Thiên Lương chủ người điềm đạm trưởng thành.',
          original: '夫妻宫主配偶气质、婚姻状态。夫妻宫紫微主配偶端庄威权，宜迟婚；夫妻宫贪狼主配偶多情，桃花重；夫妻宫天梁主配偶成熟稳重，年长。',
        },
        {
          id: 'qs-4-2',
          idx: 2,
          text: 'Phu Thê gặp Hóa Kỵ xung chiếu cung Mệnh chủ chuyện tình cảm dễ phát sinh khúc mắc; gặp Lục Sát cần chú trọng lắng nghe và nhường nhịn; gặp Lục Cát chủ bạn đời là quý nhân hỗ trợ đắc lực.',
          original: '夫妻宫化忌冲命，主婚姻多波折。夫妻宫见六煞，需特别注意感情之磨砺。夫妻宫见六吉，主配偶贵人。',
        },
      ],
    },
    {
      title: 'Tứ Hóa Luận',
      subtitle: 'Hóa Lộc · Hóa Quyền · Hóa Khoa · Hóa Kỵ',
      paragraphs: [
        {
          id: 'qs-5-1',
          idx: 1,
          text: 'Tứ Hóa là tinh hoa vận động của lá số — Hóa Lộc chủ tài duyên, Hóa Quyền chủ thế lực, Hóa Khoa chủ thanh danh, Hóa Kỵ chủ thử thách chuyển hóa. Tọa độ của Tứ Hóa định ra những bước ngoặt trọng đại trong đời.',
          original: '四化为命盘之精华——化禄主财、化权主势、化科主名、化忌主病。四化所在宫位，决定一生重大事件之节点。',
        },
        {
          id: 'qs-5-2',
          idx: 2,
          text: 'Theo học thuyết Nghê Hải Hà, Tứ Hóa Năm Sinh là gốc cố định vĩnh viễn của Bản Mệnh; khi luận Đại Hạn và Lưu Niên chỉ xét thêm Tứ Hóa của Đại Hạn và Lưu Niên đó chiếu vào đâu, giữ sự mạch lạc cổ pháp mà không lạm dụng các phép suy diễn rối rắm.',
          original: '生年四化为本命四化，永远固定；倪师强调四化星不动，只看大限流年走到何处。北派飞星派之自化、宫干飞化、来因宫等，倪师不主张使用。',
        },
        {
          id: 'qs-5-3',
          idx: 3,
          text: 'Hóa Lộc nhập tam phương tứ chính của Mệnh chủ tài nguyên thuận lợi, giao tiếp rộng mở; nhập Phu Thê tình cảm đầm ấm; nhập Quan Lộc sự nghiệp gắn liền tài lộc.',
          original: '化禄入命三方四正：财源稳定，缘分广，能力可变现。化禄入夫妻：婚姻甜蜜。化禄入官禄：事业财源相应。',
        },
        {
          id: 'qs-5-4',
          idx: 4,
          text: 'Hóa Kỵ nhập tam phương tứ chính của Mệnh là bài học sâu sắc đòi hỏi đối diện trực tiếp thay vì né tránh. Nhập Phu Thê cần học bao dung; nhập Quan Lộc sau nhiều năm mài giũa thường trở thành chuyên gia hàng đầu trong ngành.',
          original: '化忌入命三方四正：一生有深刻功课，宜面对而非逃避。化忌入夫妻：婚姻多磨砺。化忌入官禄：事业多波折，但磨练后反成专业人才。',
        },
      ],
    },
    {
      title: 'Cơ Nguyệt Đồng Lương Cách',
      subtitle: 'Cách cục tích lũy bền bỉ',
      paragraphs: [
        {
          id: 'qs-6-1',
          idx: 1,
          text: 'Thiên Cơ, Thái Âm, Thiên Đồng, Thiên Lương tứ tinh hội tụ trong tam phương tứ chính Mệnh gọi là cách Cơ Nguyệt Đồng Lương. Chủ cốt cách ôn hòa, sáng trí, hợp công chức, học thuật, y tế, văn hóa và dịch vụ bền vững.',
          original: '天机太阴天同天梁四星齐入命三方四正，称机月同梁格。文质彬彬、聪慧善谋，最适合公职、学术、文艺、医疗、服务等需稳定累积的行业。',
        },
        {
          id: 'qs-6-2',
          idx: 2,
          text: 'Cổ thư viết "Cơ Nguyệt Đồng Lương tác lại nhân", ý chỉ người giữ cách này phát huy cao nhất trong bộ máy quản lý, hành chính, văn thư chuyên môn; gặp thêm Xương Khúc Hóa Khoa thì công danh thanh hiển.',
          original: '机月同梁作吏人——古云此格者宜担任公职、行政文书工作，安稳一生。再会昌曲化科，主名声远播。最忌煞星过多，则反主多变难安。',
        },
      ],
    },
    {
      title: 'Song Lộc Triều Viên Cách',
      subtitle: 'Phú túc tựa Đào Chu Công',
      paragraphs: [
        {
          id: 'qs-7-1',
          idx: 1,
          text: 'Hóa Lộc và Lộc Tồn cùng hội về tam phương tứ chính của Mệnh Cung gọi là cách Song Lộc Triều Viên. Cổ ngữ khen "Song Lộc triều viên, phú tỷ Đào Chu", chủ dòng tiền chính tài lẫn tài lộc cơ hội song hành.',
          original: '化禄与禄存同会命宫三方四正，称双禄朝垣格。古云"双禄朝垣，富比陶朱"，主一生不愁财，多有正财横财兼得。',
        },
        {
          id: 'qs-7-2',
          idx: 2,
          text: 'Song Lộc Triều Viên tối kỵ Địa Không, Địa Kiếp xung phá trực diện khiến lộc tụ rồi lại tán; trái lại nếu có Tả Hữu hoặc Xương Khúc đồng hành thì phú quý vững vàng trọn vẹn.',
          original: '双禄朝垣最忌空劫——空劫一冲，则双禄成虚名。需见左辅右弼或文昌文曲，方为正格。',
        },
      ],
    },
  ],
};
