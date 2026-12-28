export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  note?: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-documents',
    question: 'Thuê xe máy tại Đà Nẵng cần chuẩn bị những gì?',
    answer:
      'Khách hàng cần có Căn cước công dân (CCCD) và Bằng lái xe hợp lệ, sau đó đến trực tiếp cửa hàng tại 199-201 Tôn Đức Thắng (đối diện cổng chính bến xe) để làm hợp đồng thuê xe. Mũ bảo hiểm sẽ được cấp kèm khi thuê xe.',
  },
  {
    id: 'faq-deposit',
    question: 'Quy định đặt cọc là gì?',
    answer:
      'Khi để lại 1 CCCD làm thủ tục thuê xe, mức đặt cọc áp dụng là 1.000.000đ đối với xe số và xe côn, và 2.000.000đ đối với xe tay ga.',
  },
  {
    id: 'faq-contact',
    question: 'Liên hệ và làm hợp đồng thuê xe ở đâu?',
    answer:
      'Bạn gọi trực tiếp hotline 0931 981 789 hoặc nhắn Zalo (https://zalo.me/0931981789) để kiểm tra xe còn sẵn, sau đó tới cửa hàng tại 199-201 Tôn Đức Thắng, Hòa Minh, Liên Chiểu, Đà Nẵng (đối diện cổng chính bến xe) để làm hợp đồng và nhận xe.',
  },
  {
    id: 'faq-pricing',
    question: 'Giá thuê xe được tính ra sao?',
    answer:
      'Giá thuê được tính theo đơn vị VNĐ/ngày, dao động từ 100.000đ/ngày đến 180.000đ/ngày tùy dòng xe (xe số từ 100.000–120.000đ/ngày, xe tay ga từ 110.000–180.000đ/ngày, xe côn tay 150.000đ/ngày). Với các dòng xe có khoảng giá như Vision, Air Blade hay Sirius, bạn vui lòng liên hệ 0931 981 789 để xác nhận xe còn sẵn và mức giá cụ thể.',
  },
  {
    id: 'faq-duration',
    question: 'Thời gian thuê xe được xác định như thế nào?',
    answer:
      'Giá niêm yết theo đơn vị ngày (VNĐ/ngày). Khung giờ nhận – trả xe và thời gian tính thuê cụ thể sẽ được ghi rõ khi hai bên làm hợp đồng trực tiếp tại cửa hàng.',
  },
];
