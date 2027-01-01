import { VEHICLE_MODELS, VEHICLE_PHOTOS, type VehicleModel, type VehiclePhoto } from './vehicles';

export interface GuideSectionBlock {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideInternalLink {
  label: string;
  href: string;
}

export interface GuideArticle {
  slug: string;
  path: string;
  shortTitle: string;
  eyebrow: string;
  title: string;
  metaDescription: string;
  h1: string;
  lead: string;
  readingTime: string;
  routeSummary: string;
  recommendedModelIds: string[];
  coverPhotoId: string;
  publishedDate: string;
  modifiedDate: string;
  sections: GuideSectionBlock[];
  checklistTitle: string;
  checklistItems: string[];
  hubLinks?: GuideInternalLink[];
}

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    slug: 'deo-hai-van',
    path: '/cam-nang/deo-hai-van/',
    shortTitle: 'Đi Đèo Hải Vân – Lăng Cô',
    eyebrow: 'Cẩm nang cung đường đèo',
    title: 'Kinh Nghiệm Thuê Xe Máy Đi Đèo Hải Vân Từ Liên Chiểu, Đà Nẵng | Tấn Đạt',
    metaDescription:
      'Hướng dẫn chọn xe máy đi Đèo Hải Vân – Lăng Cô từ 199-201 Tôn Đức Thắng, Liên Chiểu, Đà Nẵng (đối diện Bến xe Trung tâm). Gợi ý Yamaha Sirius (100.000–120.000đ/ngày), Exciter, Air Blade và lưu ý đổ đèo an toàn.',
    h1: 'Kinh nghiệm thuê xe máy đi Đèo Hải Vân – Lăng Cô từ Liên Chiểu, Đà Nẵng',
    lead: 'Xuất phát từ 199-201 Tôn Đức Thắng, Hòa Minh, Liên Chiểu (ngay đối diện cổng chính Bến xe Trung tâm Đà Nẵng), bạn đi thẳng trục Tôn Đức Thắng – Nguyễn Lương Bằng là hướng lên chân Đèo Hải Vân. Bài viết tổng hợp cách chọn xe phù hợp và các lưu ý kiểm tra xe thực tế trước khi chạy đèo.',
    readingTime: '4 phút đọc',
    routeSummary: 'Bến xe Trung tâm (Liên Chiểu) → Nguyễn Lương Bằng → Đèo Hải Vân → Hải Vân Quan → Lăng Cô',
    recommendedModelIds: ['yamaha-sirius', 'yamaha-exciter', 'honda-air-blade'],
    coverPhotoId: 'xe-16',
    publishedDate: '2026-12-31',
    modifiedDate: '2026-12-31',
    sections: [
      {
        heading: '1. Lợi thế xuất phát từ Liên Chiểu khi đi Đèo Hải Vân',
        paragraphs: [
          'Cửa hàng Cho Thuê Xe Máy Tấn Đạt nằm tại 199-201 Tôn Đức Thắng, Hòa Minh, Liên Chiểu (đối diện cổng chính Bến xe Trung tâm Đà Nẵng). Đây là cửa ngõ phía Tây Bắc thành phố, thuận tiện cho khách vừa xuống xe khách hoặc lưu trú khu vực Hòa Minh – Hòa Khánh di chuyển thẳng hướng Nguyễn Lương Bằng lên chân Đèo Hải Vân.',
          'Cửa hàng mở cửa từ 05:00 đến 20:30 hằng ngày (Thứ 2 – Chủ Nhật), phù hợp cả với du khách muốn nhận xe từ sáng sớm để đón bình minh trên đèo và quay về làm thủ tục trả xe trong ngày theo thỏa thuận hợp đồng.',
        ],
      },
      {
        heading: '2. Nên thuê dòng xe nào tại Tấn Đạt để leo và đổ Đèo Hải Vân?',
        paragraphs: [
          'Đèo Hải Vân có nhiều khúc cua tay áo liên tiếp và độ dốc thay đổi liên tục. Khi chọn xe trong danh mục 6 dòng xe của Tấn Đạt, bạn nên ưu tiên xe số hoặc xe côn tay để chủ động trả số hãm tốc khi xuống đèo, hạn chế tình trạng rà phanh liên tục gây nóng phanh.',
        ],
        bullets: [
          'Yamaha Sirius (xe số, 100.000–120.000đ/ngày, 8 xe có ảnh thực tế): Trọng lượng nhẹ, nước đề bốc, dễ vào số thấp (số 2 hoặc số 3) để ghìm máy khi đổ đèo; phù hợp cả đi một mình hoặc theo nhóm bạn.',
          'Yamaha Exciter (xe côn tay 150, 150.000đ/ngày, ảnh #12): Lực kéo tốt, lốp bản lớn bám đường ổn định khi vào cua, dành cho người đã có kinh nghiệm điều khiển xe côn tay.',
          'Honda Air Blade (xe tay ga, 150.000–180.000đ/ngày, 5 xe): Nếu đi 2 người quen dùng xe ga và cần cốp chứa đồ rộng, Air Blade có khung sườn đầm chắc hơn xe ga cỡ nhỏ; cần lưu ý bóp nhả phanh đúng kỹ thuật và không thả trôi xe khi xuống dốc.',
        ],
      },
      {
        heading: '3. Lưu ý an toàn và quy trình nhận xe tại 199-201 Tôn Đức Thắng',
        paragraphs: [
          'Trước khi khởi hành lên đèo, bạn nên kiểm tra kỹ hệ thống phanh trước/sau, độ căng lốp, đèn pha/cos, xi-nhan, còi và gương chiếu hậu cùng cửa hàng ngay khi làm hợp đồng. Trên tuyến đèo ít trạm xăng, hãy chủ động đổ đầy bình xăng ở khu vực chân đèo trước khi bắt đầu leo dốc.',
          'Thủ tục tại Tấn Đạt yêu cầu Căn cước công dân (CCCD) và Bằng lái xe hợp lệ, làm hợp đồng trực tiếp tại 199-201 Tôn Đức Thắng. Khi để lại 2 CCCD bạn được miễn đặt cọc tiền; nếu để 1 CCCD mức cọc là 1.000.000đ (xe số/côn tay) hoặc 2.000.000đ (xe tay ga), và được cấp mũ bảo hiểm miễn phí kèm theo.',
        ],
      },
    ],
    checklistTitle: 'Checklist trước khi xuất phát Đèo Hải Vân',
    checklistItems: [
      'Gọi hoặc nhắn Zalo 0931 981 789 trước để kiểm tra xe Sirius, Exciter hoặc Air Blade còn sẵn.',
      'Mang theo CCCD + Bằng lái xe hợp lệ (chuẩn bị 2 CCCD nếu muốn miễn cọc tiền).',
      'Kiểm tra phanh trước/sau, lốp, đèn và nhận mũ bảo hiểm tại 199-201 Tôn Đức Thắng.',
      'Đổ đầy bình xăng ở khu vực Liên Chiểu trước khi lên đèo và trả số thấp khi xuống dốc.',
    ],
  },
  {
    slug: 'ba-na-son-tra',
    path: '/cam-nang/ba-na-son-tra/',
    shortTitle: 'Đi Bà Nà Hills & Sơn Trà',
    eyebrow: 'Hướng dẫn chọn xe theo địa hình',
    title: 'Thuê Xe Máy Đi Bà Nà Hills & Bán Đảo Sơn Trà Chọn Xe Nào? | Tấn Đạt',
    metaDescription:
      'So sánh địa hình tuyến Bà Nà Hills (đường trường Hoàng Văn Thái) và Bán đảo Sơn Trà (dốc đứng). Gợi ý thuê Honda Air Blade, Yamaha Sirius, Exciter hoặc Vision tại Cho Thuê Xe Máy Tấn Đạt Đà Nẵng.',
    h1: 'Hướng dẫn thuê xe máy đi Bà Nà Hills và Bán đảo Sơn Trà',
    lead: 'Bà Nà Hills và Bán đảo Sơn Trà là hai điểm đến hút khách nhất tại Đà Nẵng nhưng tính chất đường đi hoàn toàn khác nhau. Chọn đúng dòng xe ngay từ đầu tại 199-201 Tôn Đức Thắng giúp hành trình êm ái, đủ lực leo dốc và đủ chỗ cất đồ cá nhân.',
    readingTime: '4 phút đọc',
    routeSummary: 'Liên Chiểu → Hoàng Văn Thái → Bà Nà Hills | Cầu Thuận Phước / Võ Nguyên Giáp → Chùa Linh Úng – Sơn Trà',
    recommendedModelIds: ['honda-air-blade', 'yamaha-sirius', 'yamaha-exciter', 'honda-vision'],
    coverPhotoId: 'xe-02',
    publishedDate: '2026-12-31',
    modifiedDate: '2027-01-01',
    sections: [
      {
        heading: '1. Tuyến Bà Nà Hills: Thuận tiện đi thẳng từ trục Tôn Đức Thắng – Hoàng Văn Thái',
        paragraphs: [
          'Từ cửa hàng Cho Thuê Xe Máy Tấn Đạt tại 199-201 Tôn Đức Thắng, Hòa Minh, Liên Chiểu, du khách rẽ sang trục Hoàng Văn Thái (tuyến Bà Nà – Suối Mơ) để chạy thẳng lên khu du lịch Bà Nà Hills. Đoạn đường này mặt đường rộng, tương đối phẳng và thoáng, phù hợp với hầu hết xe tay ga lẫn xe số.',
          'Vì thời tiết trên đỉnh Bà Nà thường se lạnh hơn trung tâm thành phố, nhiều cặp đôi hoặc nhóm bạn mang theo áo khoác, nước uống và đồ cá nhân. Honda Air Blade (150.000–180.000đ/ngày) hoặc Honda Lead (150.000đ/ngày, cốp rộng ~37 lít) rất tiện để cất gọn hành lý trong cốp trước khi gửi xe ở bãi.',
        ],
      },
      {
        heading: '2. Tuyến Bán đảo Sơn Trà: Quy định xe tay ga & tuyến dốc cao sau Chùa Linh Úng',
        paragraphs: [
          'Nếu chỉ tham quan trục đường ven biển Hoàng Sa đến Chùa Linh Úng Bãi Bụt, đường rộng và độ dốc thoải nên phù hợp với các dòng xe tay ga như Honda Vision (130.000–150.000đ/ngày), Honda Air Blade (150.000–180.000đ/ngày) hay Yamaha Janus (150.000đ/ngày).',
          'Tuy nhiên, tại Bán đảo Sơn Trà có quy định không cho xe tay ga đi lên các tuyến đường đèo dốc gắt phía trên (như đoạn hướng lên Đỉnh Bàn Cờ hoặc Cây Đa ngàn năm) để phòng ngừa mất phanh khi đổ dốc. Vì vậy, nếu lịch trình của bạn có đi sâu lên các điểm cao trên Sơn Trà, hãy chọn xe số Yamaha Sirius (100.000–120.000đ/ngày) hoặc xe côn tay Yamaha Exciter (150.000đ/ngày) để leo dốc khỏe, về số ghìm máy khi xuống dốc và đi đúng quy định an toàn.',
        ],
      },
      {
        heading: '3. Chủ động khung giờ nhận và trả xe trong ngày (05:00–20:30)',
        paragraphs: [
          'Cả hai hành trình Bà Nà Hills và Sơn Trà thường kéo dài từ sáng tới chiều muộn. Tấn Đạt mở cửa từ 05:00 đến 20:30 hằng ngày, giúp bạn nhận xe sớm và trả xe vào buổi tối trong khung giờ hoạt động của cửa hàng.',
          'Trước khi tới 199-201 Tôn Đức Thắng làm hợp đồng, hãy gọi hoặc nhắn Zalo 0931 981 789 kèm tên dòng xe hoặc mã ảnh thực tế trên website để kiểm tra xe còn sẵn và thống nhất thời gian thuê theo ngày.',
        ],
      },
    ],
    checklistTitle: 'Gợi ý nhanh theo tuyến điểm',
    checklistItems: [
      'Đi Bà Nà Hills 2 người cần đầm chắc & cốp chứa áo khoác: ưu tiên Honda Air Blade (150.000–180.000đ/ngày).',
      'Đi Sơn Trà lên điểm dốc cao: chọn Yamaha Sirius (100.000–120.000đ/ngày) hoặc Yamaha Exciter (150.000đ/ngày).',
      'Chỉ dạo biển Hoàng Sa – Chùa Linh Úng: Honda Vision (130.000–150.000đ/ngày) chạy nhẹ, êm và tiết kiệm.',
      'Thống nhất khung giờ trả xe (trước 20:30) ngay khi ký hợp đồng tại 199-201 Tôn Đức Thắng.',
    ],
  },
  {
    slug: 'my-khe-hoi-an',
    path: '/cam-nang/my-khe-hoi-an/',
    shortTitle: 'Biển Mỹ Khê – Ngũ Hành Sơn – Hội An',
    eyebrow: 'Lộ trình đường bằng & dạo phố',
    title: 'Thuê Xe Máy Dạo Biển Mỹ Khê, Ngũ Hành Sơn & Phố Cổ Hội An | Tấn Đạt',
    metaDescription:
      'Gợi ý thuê xe tay ga nhẹ, cốp rộng (Honda Vision, Honda Lead, Yamaha Janus) đi nội thành Đà Nẵng, Cầu Rồng, biển Mỹ Khê, Ngũ Hành Sơn và Phố cổ Hội An tại Cho Thuê Xe Máy Tấn Đạt (100.000–180.000đ/ngày).',
    h1: 'Lộ trình xe máy nội thành Đà Nẵng – Biển Mỹ Khê – Ngũ Hành Sơn – Hội An',
    lead: 'Với các điểm tham quan nội thành và cung đường ven biển Trường Sa – Võ Nguyên Giáp chạy thẳng vào Hội An, địa hình hoàn toàn bằng phẳng. Đây là cung đường lý tưởng cho các dòng xe tay ga êm ái, dễ điều khiển và có cốp tiện dụng.',
    readingTime: '3 phút đọc',
    routeSummary: 'Cầu Rồng – Chợ Hàn → Biển Mỹ Khê → Danh thắng Ngũ Hành Sơn → Phố cổ Hội An',
    recommendedModelIds: ['honda-vision', 'honda-lead', 'yamaha-janus'],
    coverPhotoId: 'xe-10',
    publishedDate: '2026-12-31',
    modifiedDate: '2026-12-31',
    sections: [
      {
        heading: '1. Ba mẫu xe tay ga phù hợp nhất cho cung đường biển và phố cổ',
        paragraphs: [
          'Không cần leo đèo dốc gắt như Hải Vân hay Đỉnh Bàn Cờ, tuyến nội thành Đà Nẵng – Biển Mỹ Khê – Ngũ Hành Sơn – Hội An ưu tiên sự nhẹ nhàng, tư thế ngồi thoải mái và khoang chứa đồ tiện cất mũ bảo hiểm, túi xách hoặc đồ đi biển.',
        ],
        bullets: [
          'Honda Vision (130.000–150.000đ/ngày, 3 xe): Nhỏ gọn, chiều cao yên thân thiện, dễ luồn lách dạo phố ăn vặt và dừng đỗ quanh Cầu Rồng, chợ Cồn, chợ Hàn.',
          'Honda Lead (150.000đ/ngày, ảnh #08): Nổi bật với cốp dưới yên rất rộng (khoảng 37 lít) và sàn để chân phẳng, cực kỳ hợp cho khách mang nhiều đồ cá nhân hoặc đi 2 người từ sáng đến tối.',
          'Yamaha Janus (150.000đ/ngày, ảnh #13): Động cơ Blue Core 125cc nhẹ nhàng, kiểu dáng thanh lịch, dễ dắt xe khi gửi xe ở khu vực phố cổ Hội An hoặc bãi biển.',
        ],
      },
      {
        heading: '2. Gợi ý sắp xếp lịch trình tham quan trong ngày bằng xe máy',
        paragraphs: [
          'Bạn có thể nhận xe từ sáng tại 199-201 Tôn Đức Thắng, Hòa Minh, Liên Chiểu (giờ mở cửa từ 05:00), di chuyển vào trung tâm ăn sáng mì Quảng, buổi trưa – đầu giờ chiều ghé danh thắng Ngũ Hành Sơn, rồi chạy tiếp dọc tuyến đường biển xuống Hội An dạo phố buổi chiều.',
          'Nếu thuê xe nhiều ngày để thoải mái dạo Hội An buổi tối và quay lại Đà Nẵng hôm sau, bạn chỉ cần trao đổi rõ số ngày thuê và khung giờ dự kiến khi gọi 0931 981 789 và làm hợp đồng trực tiếp tại cửa hàng.',
        ],
      },
      {
        heading: '3. Lưu ý giữ xe và tuân thủ giao thông khu vực trung tâm',
        paragraphs: [
          'Khu vực trung tâm Đà Nẵng có một số tuyến phố một chiều quanh khu vực ven sông Hàn và các điểm cấm dừng đỗ, hãy chú ý quan sát biển báo khi di chuyển. Khi gửi xe tại bãi biển Mỹ Khê, Ngũ Hành Sơn hoặc quanh Phố cổ Hội An, nhớ khóa cổ cẩn thận và bảo quản mũ bảo hiểm được cấp kèm theo đúng quy định hợp đồng.',
        ],
      },
    ],
    checklistTitle: 'Lưu ý nhanh cho tuyến Mỹ Khê – Hội An',
    checklistItems: [
      'Chọn Honda Lead (#08, 150.000đ/ngày) nếu mang theo nhiều đồ hoặc cần cốp rộng.',
      'Chọn Honda Vision (130.000–150.000đ/ngày) hoặc Yamaha Janus (#13, 150.000đ/ngày) nếu thích xe ga gọn nhẹ.',
      'Khóa xe cẩn thận tại các bãi gửi xe và giữ số hotline 0931 981 789 phòng trường hợp cần hỗ trợ kỹ thuật.',
    ],
  },
  {
    slug: 'chon-xe-thu-tuc',
    path: '/cam-nang/chon-xe-thu-tuc/',
    shortTitle: 'Chọn 6 dòng xe & thủ tục 2 CCCD',
    eyebrow: 'Bảng giá & thủ tục xác nhận',
    title: 'Bảng Giá 6 Dòng Xe & Thủ Tục Thuê Xe Không Cần Cọc Tiền (2 CCCD) | Tấn Đạt',
    metaDescription:
      'Tổng hợp đầy đủ 6 dòng xe cho thuê (100.000–180.000đ/ngày), quy định để 2 CCCD miễn cọc tiền và hướng dẫn khách từ Bến xe Trung tâm, Hòa Khánh, Sân bay, Ga Đà Nẵng đến 199-201 Tôn Đức Thắng.',
    h1: 'Cách chọn 6 dòng xe máy & thủ tục thuê xe 2 CCCD miễn cọc tiền tại Đà Nẵng',
    lead: 'Mọi thông tin về giá thuê theo ngày, quy định đặt cọc và cách nhận xe tại Cho Thuê Xe Máy Tấn Đạt đều được công khai minh bạch để khách chủ động chuẩn bị trước khi tới 199-201 Tôn Đức Thắng, Hòa Minh, Liên Chiểu.',
    readingTime: '4 phút đọc',
    routeSummary: 'Đón khách từ Bến xe Trung tâm (đối diện), Hòa Khánh – Liên Chiểu, Sân bay & Ga Đà Nẵng',
    recommendedModelIds: ['yamaha-sirius', 'honda-vision', 'honda-air-blade', 'honda-lead', 'yamaha-janus', 'yamaha-exciter'],
    coverPhotoId: 'xe-08',
    publishedDate: '2026-12-31',
    modifiedDate: '2026-12-31',
    sections: [
      {
        heading: '1. So sánh nhanh 6 dòng xe chính thức có ảnh thực tế tại cửa hàng',
        paragraphs: [
          'Website chính thức hiển thị ảnh chụp thực tế của 19 xe thuộc 6 dòng xe Honda & Yamaha (cùng ảnh #07 Honda Blade 110 để khách liên hệ xác nhận nếu quan tâm). Mức giá thuê niêm yết theo đơn vị VNĐ/ngày từ 100.000đ đến 180.000đ/ngày:',
        ],
        bullets: [
          'Yamaha Sirius (8 xe, Xe số): 100.000–120.000đ/ngày — phù hợp đi đèo Hải Vân, Sơn Trà, nhóm bạn.',
          'Honda Vision (3 xe, Xe tay ga): 130.000–150.000đ/ngày — gọn nhẹ, êm ái đi phố, Mỹ Khê, Hội An.',
          'Honda Air Blade (5 xe, Xe tay ga): 150.000–180.000đ/ngày — đầm chắc đi 2 người, Bà Nà Hills, Sơn Trà.',
          'Honda Lead (1 xe #08, Xe tay ga): 150.000đ/ngày — cốp rộng ~37 lít, sàn để chân phẳng.',
          'Yamaha Janus (1 xe #13, Xe tay ga): 150.000đ/ngày — nhẹ nhàng, động cơ Blue Core 125cc.',
          'Yamaha Exciter (1 xe #12, Xe côn tay): 150.000đ/ngày — côn tay thể thao cho người quen chạy xe côn đi đường đèo.',
        ],
      },
      {
        heading: '2. Thủ tục thuê xe máy và quy định đặt cọc bằng 2 CCCD hoặc 1 CCCD',
        paragraphs: [
          'Khách hàng thuê xe tại Tấn Đạt cần có đủ Căn cước công dân (CCCD) và Bằng lái xe hợp lệ, sau đó đến trực tiếp 199-201 Tôn Đức Thắng, Hòa Minh, Liên Chiểu, Đà Nẵng (đối diện cổng chính Bến xe Trung tâm Đà Nẵng) để kiểm tra xe và ký hợp đồng.',
        ],
        bullets: [
          'Để lại 2 CCCD: Không cần đặt cọc tiền (0đ).',
          'Để lại 1 CCCD đối với xe số hoặc xe côn tay: Đặt cọc 1.000.000đ.',
          'Để lại 1 CCCD đối với xe tay ga: Đặt cọc 2.000.000đ.',
          'Trang bị kèm theo: Cấp mũ bảo hiểm miễn phí khi thuê xe; hỗ trợ xử lý sự cố qua hotline 0931 981 789 theo hợp đồng.',
        ],
      },
      {
        heading: '3. Hướng dẫn di chuyển từ Bến xe, Hòa Khánh, Sân bay và Ga Đà Nẵng',
        paragraphs: [
          'Nếu bạn đi xe khách đến Bến xe Trung tâm Đà Nẵng, chỉ cần đi bộ băng qua đường là tới ngay số 199-201 Tôn Đức Thắng đối diện cổng chính bến xe — không mất thời gian chờ đợi.',
          'Nếu bạn ở khu vực Hòa Minh – Hòa Khánh (Liên Chiểu, dọc trục Tôn Đức Thắng gần ĐH Bách Khoa / ĐH Sư Phạm) hoặc di chuyển từ Sân bay Đà Nẵng, Ga Đà Nẵng tới, vui lòng gọi hoặc nhắn Zalo 0931 981 789 trong khung giờ 05:00–20:30 để kiểm tra mẫu xe còn sẵn trước khi qua cửa hàng làm hợp đồng nhận xe.',
        ],
      },
    ],
    checklistTitle: 'Tóm tắt nhanh trước khi ghé cửa hàng',
    checklistItems: [
      'Địa chỉ duy nhất: 199-201 Tôn Đức Thắng, Hòa Minh, Liên Chiểu, Đà Nẵng (mã bưu chính 550000).',
      'Giờ mở cửa hằng ngày: 05:00–20:30 (Thứ 2 – Chủ Nhật).',
      'Hotline & Zalo chính thức: 0931 981 789 — luôn xác nhận xe còn sẵn trước khi tới.',
    ],
  },
  {
    slug: 'an-uong-da-nang',
    path: '/cam-nang/an-uong-da-nang/',
    shortTitle: 'Ăn uống Đà Nẵng bằng xe máy',
    eyebrow: 'Ẩm thực & di chuyển bằng xe máy',
    title: 'Ăn Uống Ở Đâu Tại Đà Nẵng? Lộ Trình Food Tour Bằng Xe Máy Từ Liên Chiểu | Tấn Đạt',
    metaDescription:
      'Gợi ý các khu ăn uống đặc sản Đà Nẵng thuận tiện chạy xe máy từ Chợ Hòa Khánh (Liên Chiểu), Chợ Cồn – Chợ Hàn (Hải Châu) đến hải sản biển Mỹ Khê. Chọn xe cốp rộng tại Cho Thuê Xe Máy Tấn Đạt.',
    h1: 'Ăn uống ở đâu tại Đà Nẵng? Lộ trình chạy xe máy qua 3 khu ẩm thực nổi bật',
    lead: 'Các quán đặc sản tại Đà Nẵng nằm rải rác từ khu sinh viên Hòa Khánh (Liên Chiểu), lõi trung tâm Chợ Cồn – Chợ Hàn (Hải Châu) đến tuyến hải sản ven biển Mỹ Khê. Chủ động một chiếc xe máy gọn nhẹ hoặc cốp rộng giúp bạn ghép nhiều điểm ăn sáng – ăn trưa – ăn đêm trong một ngày.',
    readingTime: '4 phút đọc',
    routeSummary: 'Hòa Khánh (Liên Chiểu) → Chợ Cồn / Chợ Hàn (Hải Châu) → Biển Mỹ Khê (Sơn Trà)',
    recommendedModelIds: ['honda-lead', 'honda-vision', 'yamaha-janus'],
    coverPhotoId: 'xe-13',
    publishedDate: '2026-12-31',
    modifiedDate: '2026-12-31',
    sections: [
      {
        heading: '1. Khu Hòa Khánh – Liên Chiểu: Tiện ghé ngay gần 199-201 Tôn Đức Thắng',
        paragraphs: [
          'Nếu bạn vừa nhận xe sớm tại Cho Thuê Xe Máy Tấn Đạt (199-201 Tôn Đức Thắng, Hòa Minh, Liên Chiểu — đối diện cổng chính Bến xe Trung tâm Đà Nẵng), khu vực Hòa Khánh quanh trục Tôn Đức Thắng, ĐH Bách Khoa và Ngô Văn Sở có rất nhiều món ăn sáng và ăn vặt bình dân.',
          'Buổi chiều tối, khu Chợ Hòa Khánh và Chợ đêm Hòa Khánh tập trung đa dạng bún mắm nêm, bánh căn, ốc hút, lẩu nướng giá hợp lý. Khách thuê Yamaha Sirius (100.000–120.000đ/ngày) hoặc Honda Vision (130.000–150.000đ/ngày) rất dễ dừng đỗ dọc các tuyến phố nhỏ.',
        ],
      },
      {
        heading: '2. Khu trung tâm Hải Châu (Chợ Cồn – Chợ Hàn): Thiên đường đặc sản miền Trung',
        paragraphs: [
          'Chạy xe máy từ Liên Chiểu theo trục Điện Biên Phủ vào trung tâm Hải Châu chỉ mất khoảng 10–15 phút. Khu ẩm thực bên trong Chợ Cồn cùng các tuyến Hùng Vương, Ông Ích Khiêm, Phan Châu Trinh và Chợ Hàn quy tụ đầy đủ mì Quảng, bánh tráng cuốn thịt heo, bánh xèo – nem lụi, bún chả cá và các món chè.',
          'Với du khách muốn mua thêm quà đặc sản như chả bò, tré hay mực khô mang về khách sạn, Honda Lead (150.000đ/ngày, cốp rộng ~37 lít) hoặc Honda Air Blade (150.000–180.000đ/ngày) giúp cất gọn đồ mua sắm và mũ bảo hiểm mà không phải treo lỉnh kỉnh ở tay lái.',
        ],
      },
      {
        heading: '3. Khu Biển Mỹ Khê – Sơn Trà: Hải sản tươi sống và dạo mát ven biển',
        paragraphs: [
          'Buổi chiều tối, bạn chạy xe qua Cầu Rồng hoặc Cầu Sông Hàn ra tuyến Võ Nguyên Giáp – Hoàng Sa ven biển Mỹ Khê. Khu vực này tập trung dày đặc hàng quán hải sản tươi sống và khu phố du lịch An Thượng nhiều quán cà phê, quán ăn mở muộn.',
          'Lưu ý khu trung tâm Hải Châu có nhiều đoạn đường một chiều và khu vực chợ đông xe giờ cao điểm; hãy gửi xe đúng nơi quy định, khóa cổ cẩn thận và kết hợp tham khảo lộ trình biển Mỹ Khê – Ngũ Hành Sơn – Hội An nếu đi trọn ngày.',
        ],
      },
    ],
    checklistTitle: 'Kinh nghiệm chọn xe đi food tour Đà Nẵng',
    checklistItems: [
      'Đi 2 người và hay mua đặc sản mang về: ưu tiên Honda Lead (#08, cốp ~37 lít) hoặc Honda Air Blade.',
      'Đi dạo phố ăn vặt nhiều điểm gần nhau: Honda Vision hoặc Yamaha Janus (#13) nhẹ, dễ xoay trở và dắt xe.',
      'Gọi hoặc nhắn Zalo 0931 981 789 kiểm tra xe sẵn có trước khi ghé 199-201 Tôn Đức Thắng làm hợp đồng.',
    ],
    hubLinks: [
      { label: 'Thuê xe máy tại Đà Nẵng – Cho Thuê Xe Máy Tấn Đạt (Trang chủ)', href: '/' },
      { label: 'Xem bảng giá 6 dòng xe & 19 ảnh thực tế tại cửa hàng', href: '/#xe-cho-thue' },
      { label: 'Lộ trình Biển Mỹ Khê – Ngũ Hành Sơn – Hội An', href: '/cam-nang/my-khe-hoi-an/' },
      { label: 'Thủ tục 2 CCCD không cần đặt cọc tiền', href: '/cam-nang/chon-xe-thu-tuc/' },
    ],
  },
  {
    slug: 'luu-tru-da-nang',
    path: '/cam-nang/luu-tru-da-nang/',
    shortTitle: 'Chọn khu vực nghỉ ngơi & thuê xe',
    eyebrow: 'Lưu trú & kết nối di chuyển',
    title: 'Nghỉ Ở Đâu Tại Đà Nẵng? Chọn Khu Lưu Trú Thuận Tiện Thuê Xe Máy | Tấn Đạt',
    metaDescription:
      'So sánh 4 khu vực nghỉ ngơi tại Đà Nẵng (Mỹ Khê – An Thượng, Hải Châu – sông Hàn, Ngũ Hành Sơn, Liên Chiểu) và kinh nghiệm nhận xe máy từ 05:00 sáng với chính sách 2 CCCD miễn cọc tại Tấn Đạt.',
    h1: 'Nghỉ ở đâu tại Đà Nẵng? Kinh nghiệm chọn khu lưu trú và thuê xe máy tiện đường',
    lead: 'Chọn đúng khu vực đặt khách sạn hoặc homestay giúp bạn tối ưu thời gian di chuyển. Dù ở sát biển Mỹ Khê, trung tâm Hải Châu hay khu Liên Chiểu gần Bến xe Trung tâm, việc hiểu trước khoảng cách, bãi giữ xe và giờ nhận xe từ 05:00 sáng giúp chuyến đi nhẹ nhàng hơn.',
    readingTime: '5 phút đọc',
    routeSummary: 'Liên Chiểu (Bến xe Trung tâm) ↔ Hải Châu (Ga & Sân bay) ↔ Mỹ Khê (Sơn Trà) ↔ Ngũ Hành Sơn',
    recommendedModelIds: ['honda-air-blade', 'honda-vision', 'yamaha-sirius'],
    coverPhotoId: 'xe-12',
    publishedDate: '2026-12-31',
    modifiedDate: '2026-12-31',
    sections: [
      {
        heading: '1. So sánh 4 khu vực nghỉ ngơi phổ biến theo nhu cầu di chuyển bằng xe máy',
        paragraphs: [
          'Đà Nẵng có hạ tầng giao thông thoáng, cầu bắc qua sông Hàn nối liền các quận nên chạy xe máy giữa các khu vực chỉ mất từ 10–25 phút. Tùy lịch trình chuyến đi, bạn có thể cân nhắc 4 khu vực lưu trú chính:',
        ],
        bullets: [
          'Khu Biển Mỹ Khê – Phố An Thượng (Quận Sơn Trà): Phù hợp người thích tắm biển sáng chiều, nhiều khách sạn và homestay; tiện chạy xe máy qua Cầu Rồng ăn uống hoặc đi Bán đảo Sơn Trà, Hội An.',
          'Khu Trung tâm Hải Châu (Ven sông Hàn, gần Ga & Sân bay): Gần Chợ Cồn, Chợ Hàn, Cầu Rồng, cách Sân bay Đà Nẵng chỉ khoảng 5–10 phút; thuận tiện cho khách thích ăn uống nội đô và tối ưu chi phí phòng.',
          'Khu Ngũ Hành Sơn (Dọc biển Non Nước – Trường Sa): Phù hợp gia đình, cặp đôi muốn nghỉ dưỡng resort yên tĩnh và chạy xe máy tham quan Danh thắng Ngũ Hành Sơn hoặc sang Phố cổ Hội An.',
          'Khu Liên Chiểu – Hòa Minh (Gần Bến xe Trung tâm & biển Nguyễn Tất Thành): Phù hợp khách đi xe khách tới bến, người thích không gian thoáng hoặc xuất phát sớm đi Đèo Hải Vân – Bà Nà Hills vì nằm ngay cạnh 199-201 Tôn Đức Thắng.',
        ],
      },
      {
        heading: '2. Mẹo xử lý giờ check-in khách sạn (14:00) và giờ mở cửa nhận xe (05:00)',
        paragraphs: [
          'Nhiều chuyến xe khách đường dài đến Bến xe Trung tâm Đà Nẵng vào sáng sớm (05:00–07:00), trong khi đa số khách sạn quy định giờ nhận phòng từ 14:00 chiều. Với giờ mở cửa 05:00–20:30 hằng ngày tại 199-201 Tôn Đức Thắng (đối diện cổng chính bến xe), bạn có thể sang cửa hàng làm hợp đồng nhận xe ngay từ sáng sớm.',
          'Sau khi có xe máy, bạn chủ động chạy về khách sạn gửi hành lý ở quầy lễ tân rồi đi ăn sáng, cà phê hoặc tham quan trước khi quay lại nhận phòng — không mất công chờ đợi hay tốn nhiều chặng taxi trung chuyển.',
        ],
      },
      {
        heading: '3. Lưu ý giữ giấy tờ CCCD và chỗ đậu xe máy tại nơi lưu trú',
        paragraphs: [
          'Khi đặt phòng khách sạn hoặc homestay, bạn nên kiểm tra trước xem chỗ ở có bãi giữ xe máy qua đêm (hoặc hầm để xe) an toàn hay không, đặc biệt với các homestay trong hẻm nhỏ khu Hải Châu hoặc An Thượng.',
          'Về thủ tục thuê xe tại Tấn Đạt: khách cần có CCCD và Bằng lái xe hợp lệ. Nếu đi 2 người hoặc mang theo 2 CCCD để lại khi làm hợp đồng thì không cần đặt cọc tiền (0đ); trường hợp chỉ để lại 1 CCCD (do dùng CCCD còn lại cho thủ tục cá nhân khác) thì mức cọc là 1.000.000đ cho xe số/xe côn tay hoặc 2.000.000đ cho xe tay ga. Khách từ khu Hải Châu, Mỹ Khê, Sân bay hoặc Ga Đà Nẵng vui lòng gọi hoặc nhắn Zalo 0931 981 789 kiểm tra xe sẵn có trước khi qua 199-201 Tôn Đức Thắng làm hợp đồng.',
        ],
      },
    ],
    checklistTitle: 'Checklist phối hợp đặt phòng & thuê xe máy',
    checklistItems: [
      'Hỏi trước khách sạn/homestay về chỗ gửi xe máy qua đêm trước khi nhận xe nhiều ngày.',
      'Chuẩn bị sẵn CCCD + Bằng lái xe hợp lệ (ưu tiên 2 CCCD để miễn đặt cọc tiền).',
      'Khách đến Bến xe Trung tâm sáng sớm có thể nhận xe từ 05:00 tại 199-201 Tôn Đức Thắng (đối diện bến xe).',
      'Khách ở Hải Châu, Mỹ Khê, Sân bay hoặc Ga Đà Nẵng gọi/Zalo 0931 981 789 xác nhận xe trước khi qua cửa hàng.',
    ],
    hubLinks: [
      { label: 'Trang chủ Cho Thuê Xe Máy Tấn Đạt (199-201 Tôn Đức Thắng)', href: '/' },
      { label: 'Xem bảng giá thuê xe 100.000–180.000đ/ngày', href: '/#xe-cho-thue' },
      { label: 'Hướng dẫn chọn 6 dòng xe & thủ tục 2 CCCD', href: '/cam-nang/chon-xe-thu-tuc/' },
      { label: 'Kinh nghiệm đi Bà Nà Hills & Bán đảo Sơn Trà', href: '/cam-nang/ba-na-son-tra/' },
    ],
  },
  {
    slug: 'ben-xe-ga-san-bay-da-nang',
    path: '/cam-nang/ben-xe-ga-san-bay-da-nang/',
    shortTitle: 'Bến xe, Ga & Sân bay Đà Nẵng',
    eyebrow: 'Hướng dẫn điểm đón & nhận xe',
    title: 'Thuê Xe Máy Gần Bến Xe, Ga & Sân Bay Đà Nẵng: Hướng Dẫn Nhận Xe | Tấn Đạt',
    metaDescription:
      'Hướng dẫn thuê xe máy khi đến Bến xe Trung tâm Đà Nẵng (ngay đối diện 199-201 Tôn Đức Thắng), Ga Đà Nẵng và Sân bay Đà Nẵng. Mở cửa 05:00–20:30, 2 CCCD miễn cọc tiền, xem trước 19 ảnh xe thực tế.',
    h1: 'Hướng dẫn thuê xe máy từ Bến xe Trung tâm, Ga Đà Nẵng & Sân bay Đà Nẵng',
    lead: 'Dù bạn xuống xe khách tại Bến xe Trung tâm Đà Nẵng hay di chuyển từ Ga Đà Nẵng, Sân bay Đà Nẵng, việc nắm rõ vị trí 199-201 Tôn Đức Thắng, khung giờ mở cửa 05:00–20:30 và thủ tục 2 CCCD không cần cọc giúp bạn nhận xe đúng ý và khởi hành nhanh gọn.',
    readingTime: '4 phút đọc',
    routeSummary: 'Bến xe Trung tâm (đối diện) / Ga Đà Nẵng / Sân bay Đà Nẵng → 199-201 Tôn Đức Thắng (Liên Chiểu)',
    recommendedModelIds: ['honda-vision', 'yamaha-sirius', 'honda-air-blade', 'honda-lead'],
    coverPhotoId: 'xe-10',
    publishedDate: '2027-01-01',
    modifiedDate: '2027-01-01',
    sections: [
      {
        heading: '1. Khách xuống Bến xe Trung tâm Đà Nẵng: Đi bộ qua đường nhận xe từ 05:00 sáng',
        paragraphs: [
          'Cửa hàng Cho Thuê Xe Máy Tấn Đạt tọa lạc tại 199-201 Tôn Đức Thắng, Hòa Minh, Liên Chiểu — ngay đối diện cổng chính Bến xe Trung tâm Đà Nẵng. Khác với các dịch vụ ở xa cần đặt trước và chờ người chạy xe ra bến, bạn chỉ cần đi bộ băng qua đường là có thể xem trực tiếp dàn xe thực tế tại cửa hàng.',
          'Đặc biệt với các chuyến xe khách đường dài cập bến lúc 05:00–06:00 sáng, cửa hàng đã mở cửa (khung giờ 05:00–20:30 hằng ngày, Thứ 2 – Chủ Nhật) để bạn làm hợp đồng nhận xe ngay, chủ động đi ăn sáng hoặc gửi hành lý về khách sạn trước giờ check-in.',
        ],
      },
      {
        heading: '2. Khách đến từ Ga Đà Nẵng hoặc Sân bay Đà Nẵng: Chủ động kiểm tra xe trước khi qua',
        paragraphs: [
          'Hiện tại Tấn Đạt làm hợp đồng và bàn giao xe trực tiếp tại 199-201 Tôn Đức Thắng, Hòa Minh, Liên Chiểu để khách kiểm tra ngoại quan xe, thử phanh/đèn/lốp cùng cửa hàng và nhận mũ bảo hiểm kèm theo minh bạch nhất.',
          'Nếu bạn di chuyển từ Ga Đà Nẵng hoặc Sân bay Đà Nẵng (hoặc đang lưu trú quanh Hòa Khánh, Hải Châu, Mỹ Khê), hãy gọi hotline hoặc nhắn Zalo 0931 981 789 kèm dòng xe hoặc mã ảnh thực tế trên website để xác nhận xe còn sẵn trước khi ghé cửa hàng ký hợp đồng.',
        ],
      },
      {
        heading: '3. Thủ tục nhanh gọn: Không cần hộ khẩu, 2 CCCD không cần đặt cọc tiền',
        paragraphs: [
          'Bạn chỉ cần mang theo Căn cước công dân (CCCD) và Bằng lái xe hợp lệ. Nếu đi theo cặp đôi hoặc nhóm có 2 CCCD để lại làm thủ tục thuê xe, bạn được miễn đặt cọc tiền (0đ). Trường hợp chỉ để lại 1 CCCD, mức cọc rõ ràng là 1.000.000đ cho xe số/xe côn tay hoặc 2.000.000đ cho xe tay ga.',
        ],
        bullets: [
          'Yamaha Sirius (xe số, 8 xe): 100.000–120.000đ/ngày — tiện đi đèo Hải Vân, lên đỉnh Sơn Trà, nhóm bạn.',
          'Honda Vision (xe ga, 3 xe): 130.000–150.000đ/ngày — nhẹ nhàng, dễ chạy phố & biển Mỹ Khê.',
          'Honda Air Blade (xe ga, 5 xe): 150.000–180.000đ/ngày — đầm chắc đi 2 người, cốp tiện lợi đi Bà Nà Hills.',
          'Honda Lead (1 xe #08, 150.000đ/ngày): Cốp siêu rộng ~37 lít, chứa gọn balo hoặc túi đồ cá nhân.',
        ],
      },
    ],
    checklistTitle: 'Checklist trước khi ghé 199-201 Tôn Đức Thắng',
    checklistItems: [
      'Gọi hoặc nhắn Zalo 0931 981 789 kiểm tra mẫu xe & mã ảnh còn sẵn tại cửa hàng.',
      'Chuẩn bị sẵn CCCD + Bằng lái xe hợp lệ (ưu tiên 2 CCCD để không cần đặt cọc tiền).',
      'Ghé trực tiếp 199-201 Tôn Đức Thắng (đối diện cổng chính Bến xe Trung tâm Đà Nẵng) trong khung giờ 05:00–20:30.',
    ],
    hubLinks: [
      { label: 'Trang chủ Cho Thuê Xe Máy Tấn Đạt – Đối diện Bến xe Đà Nẵng', href: '/' },
      { label: 'Bảng giá 6 dòng xe & 19 ảnh thực tế tại cửa hàng', href: '/#xe-cho-thue' },
      { label: 'Quy định giấy tờ & đặt cọc 2 CCCD miễn cọc', href: '/#quy-dinh' },
      { label: 'Kinh nghiệm thuê xe máy đi Đèo Hải Vân từ Liên Chiểu', href: '/cam-nang/deo-hai-van/' },
    ],
  },
];

const GUIDE_MAP = new Map(GUIDE_ARTICLES.map((g) => [normalizePath(g.path), g]));
const PHOTO_MAP = new Map(VEHICLE_PHOTOS.map((p) => [p.id, p]));
const MODEL_MAP = new Map(VEHICLE_MODELS.map((m) => [m.id, m]));

export function normalizePath(pathname: string): string {
  const clean = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return clean === '' || clean === '/index.html' ? '/' : clean;
}

export function getGuideByPathname(pathname: string): GuideArticle | undefined {
  return GUIDE_MAP.get(normalizePath(pathname));
}

export function getGuideCoverPhoto(guide: GuideArticle): VehiclePhoto {
  return PHOTO_MAP.get(guide.coverPhotoId) ?? VEHICLE_PHOTOS[0];
}

export function getGuideRecommendedModels(guide: GuideArticle): VehicleModel[] {
  return guide.recommendedModelIds
    .map((id) => MODEL_MAP.get(id))
    .filter((m): m is VehicleModel => Boolean(m));
}
