export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  note?: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-bus-station',
    question: 'Thuê xe máy gần Bến xe Trung tâm Đà Nẵng ở đâu thuận tiện nhất?',
    answer:
      'Cửa hàng Cho Thuê Xe Máy Tấn Đạt nằm tại 199-201 Tôn Đức Thắng, Hòa Minh, Liên Chiểu, Đà Nẵng, ngay đối diện cổng chính Bến xe Trung tâm Đà Nẵng. Du khách xuống xe khách có thể sang cửa hàng xem xe thực tế, làm hợp đồng và nhận xe trực tiếp mà không phải chờ giao xe từ trung tâm.',
  },
  {
    id: 'faq-documents',
    question: 'Thuê xe máy tại Đà Nẵng ở Tấn Đạt cần chuẩn bị giấy tờ gì?',
    answer:
      'Khách thuê cần có Căn cước công dân (CCCD) và Bằng lái xe hợp lệ, sau đó đến trực tiếp cửa hàng tại 199-201 Tôn Đức Thắng, Hòa Minh, Liên Chiểu, Đà Nẵng (đối diện cổng chính Bến xe Trung tâm Đà Nẵng) để làm hợp đồng thuê xe.',
  },
  {
    id: 'faq-deposit',
    question: 'Quy định đặt cọc khi thuê xe máy tại Tấn Đạt là gì?',
    answer:
      'Nếu để lại 2 CCCD làm thủ tục thuê xe, khách hàng không cần đặt cọc tiền. Trường hợp để lại 1 CCCD, mức đặt cọc là 1.000.000đ đối với xe số và xe côn tay, và 2.000.000đ đối với xe tay ga. Khi thuê xe khách hàng được cấp mũ bảo hiểm miễn phí kèm theo.',
  },
  {
    id: 'faq-pricing',
    question: 'Giá thuê xe máy theo ngày tại Cho Thuê Xe Máy Tấn Đạt là bao nhiêu?',
    answer:
      'Giá thuê tính theo đơn vị VNĐ/ngày từ 100.000đ đến 180.000đ/ngày tùy dòng xe: Yamaha Sirius 100.000–120.000đ/ngày, Honda Vision 130.000–150.000đ/ngày, Honda Lead 150.000đ/ngày, Yamaha Janus 150.000đ/ngày, Yamaha Exciter 150.000đ/ngày và Honda Air Blade 150.000–180.000đ/ngày.',
  },
  {
    id: 'faq-routes',
    question: 'Đi đèo Hải Vân, Bà Nà Hills hoặc bán đảo Sơn Trà nên thuê xe nào?',
    answer:
      'Nếu đi đèo Hải Vân hoặc lên các đoạn dốc cao trên bán đảo Sơn Trà (như Đỉnh Bàn Cờ, Cây Đa), bạn nên chọn xe số Yamaha Sirius (100.000–120.000đ/ngày) hoặc xe côn tay Yamaha Exciter (150.000đ/ngày) để chủ động trả số và tuân thủ quy định không đi xe tay ga lên các tuyến dốc cao ở Sơn Trà. Với hành trình Bà Nà Hills, tuyến ven biển Hoàng Sa đến Chùa Linh Úng Bãi Bụt hoặc đi 2 người cần đầm chắc và cốp rộng, Honda Air Blade (150.000–180.000đ/ngày) là lựa chọn phù hợp; còn di chuyển nội thành, biển Mỹ Khê, Ngũ Hành Sơn và Hội An có thể chọn Honda Vision, Honda Lead hoặc Yamaha Janus.',
  },
  {
    id: 'faq-contact',
    question: 'Liên hệ kiểm tra xe còn sẵn và làm hợp đồng thuê xe ở đâu?',
    answer:
      'Bạn gọi trực tiếp hotline 0931 981 789 hoặc nhắn Zalo (https://zalo.me/0931981789) kèm dòng xe hoặc mã ảnh quan tâm để kiểm tra xe còn sẵn và giá cụ thể, sau đó đến 199-201 Tôn Đức Thắng, Hòa Minh, Liên Chiểu, Đà Nẵng làm hợp đồng nhận xe.',
  },
  {
    id: 'faq-duration',
    question: 'Giờ mở cửa của cửa hàng và thời gian thuê xe được xác định như thế nào?',
    answer:
      'Cửa hàng Cho Thuê Xe Máy Tấn Đạt mở cửa từ 05:00 sáng đến 20:30 hằng ngày (Thứ Hai đến Chủ Nhật), thuận tiện cho khách xuống xe khách sáng sớm tại Bến xe Trung tâm hoặc xuất phát sớm đi đèo Hải Vân, Bà Nà Hills. Giá thuê niêm yết theo đơn vị ngày (VNĐ/ngày); khung giờ nhận – trả xe dự kiến và thời gian tính thuê cụ thể sẽ được trao đổi trước qua 0931 981 789 và ghi rõ khi hai bên làm hợp đồng trực tiếp tại cửa hàng.',
  },
  {
    id: 'faq-helmet-support',
    question: 'Thuê xe máy tại Tấn Đạt có kèm mũ bảo hiểm và hỗ trợ sự cố không?',
    answer:
      'Khách hàng được cấp mũ bảo hiểm miễn phí kèm theo khi thuê xe và kiểm tra ngoại quan xe cùng cửa hàng trước khi nhận. Nếu phát sinh sự cố kỹ thuật hoặc va chạm trong quá trình di chuyển, bạn gọi ngay hotline 0931 981 789 để được hỗ trợ xử lý theo nội dung hợp đồng.',
  },
  {
    id: 'faq-airport-station',
    question: 'Khách từ Sân bay Đà Nẵng, Ga Đà Nẵng hoặc Bến xe nhận xe tại Tấn Đạt như thế nào?',
    answer:
      'Cửa hàng Cho Thuê Xe Máy Tấn Đạt tọa lạc tại 199-201 Tôn Đức Thắng, Hòa Minh, Liên Chiểu, Đà Nẵng (ngay đối diện cổng chính Bến xe Trung tâm Đà Nẵng). Du khách xuống xe tại bến xe có thể đi bộ qua đường đến thẳng cửa hàng xem xe, còn khách di chuyển từ Sân bay Đà Nẵng hoặc Ga Đà Nẵng vui lòng gọi hoặc nhắn Zalo 0931 981 789 để kiểm tra xe còn sẵn trước khi đến 199-201 Tôn Đức Thắng làm hợp đồng và nhận xe.',
  },
  {
    id: 'faq-lien-chieu-real-photos',
    question: 'Có thể xem trước ảnh xe thực tế và thuê xe tại khu vực Hòa Minh, Hòa Khánh, Liên Chiểu không?',
    answer:
      'Trên website chính thức https://chothuexemay.quangdev.id.vn/, khách hàng có thể xem trước ảnh thực tế của 19 xe thuộc 6 dòng (Sirius, Vision, Air Blade, Lead, Janus, Exciter) cùng ảnh #07 Honda Blade 110. Cửa hàng tại 199-201 Tôn Đức Thắng, Hòa Minh, Liên Chiểu thuận tiện cho khách tại Bến xe Trung tâm Đà Nẵng cũng như khu vực Hòa Khánh, trục Tôn Đức Thắng – Hoàng Văn Thái đi Bà Nà Hills hoặc đèo Hải Vân; vui lòng gọi hoặc nhắn Zalo 0931 981 789 kèm mã ảnh để xác nhận xe còn sẵn trước khi qua làm hợp đồng.',
  },
  {
    id: 'faq-no-household-book',
    question: 'Thuê xe máy giá rẻ từ 100.000đ/ngày tại Tấn Đạt có cần hộ khẩu hay phát sinh phụ phí ẩn không?',
    answer:
      'Không yêu cầu hộ khẩu. Khách thuê chỉ cần có CCCD và Bằng lái xe hợp lệ; để lại 2 CCCD được miễn đặt cọc tiền (0đ), hoặc để 1 CCCD đặt cọc 1.000.000đ (xe số/xe côn tay) hay 2.000.000đ (xe tay ga). Giá thuê niêm yết rõ ràng từ 100.000đ đến 180.000đ/ngày tùy dòng xe, cấp kèm mũ bảo hiểm miễn phí và thống nhất minh bạch mọi điều kiện trong hợp đồng tại 199-201 Tôn Đức Thắng trước khi nhận xe.',
  },
  {
    id: 'faq-inspection-fuel',
    question: 'Khi nhận xe tại Cho Thuê Xe Máy Tấn Đạt cần kiểm tra những gì và đổ xăng ở đâu?',
    answer:
      'Trước khi ký hợp đồng và nhận xe tại 199-201 Tôn Đức Thắng, Hòa Minh, Liên Chiểu, Đà Nẵng, khách hàng kiểm tra ngoại quan xe, phanh trước/sau, lốp, đèn pha, xi-nhan và còi cùng cửa hàng để thống nhất tình trạng xe ban đầu. Sau khi nhận xe và mũ bảo hiểm miễn phí kèm theo, bạn có thể ghé các cây xăng trên trục Tôn Đức Thắng hoặc khu vực Liên Chiểu ngay gần cửa hàng để đổ xăng trước khi khởi hành đi trung tâm, đèo Hải Vân hay Bà Nà Hills.',
  },
];
