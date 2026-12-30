export interface PolicyGroup {
  id: string;
  order: string;
  title: string;
  summary: string;
  confirmedDetails: string[] | null;
  guidanceText: string;
}

export const RENTAL_POLICY_GROUPS: PolicyGroup[] = [
  {
    id: 'documents',
    order: '01',
    title: 'Giấy tờ cần chuẩn bị',
    summary: 'Yêu cầu giấy tờ bắt buộc đối với khách hàng làm thủ tục thuê xe tại cửa hàng.',
    confirmedDetails: [
      'Bắt buộc có Căn cước công dân (CCCD).',
      'Bắt buộc có Giấy phép lái xe (bằng lái xe) hợp lệ.',
    ],
    guidanceText: '',
  },
  {
    id: 'deposit',
    order: '02',
    title: 'Tiền đặt cọc',
    summary:
      'Mức tiền đặt cọc linh hoạt theo số lượng CCCD khách hàng để lại khi làm thủ tục thuê xe.',
    confirmedDetails: [
      'Để lại 2 CCCD: không cần đặt cọc tiền.',
      'Để lại 1 CCCD (xe số và xe côn): đặt cọc 1.000.000đ.',
      'Để lại 1 CCCD (xe tay ga): đặt cọc 2.000.000đ.',
    ],
    guidanceText: '',
  },
  {
    id: 'handover',
    order: '03',
    title: 'Làm hợp đồng & nhận xe',
    summary: 'Địa điểm thực hiện ký kết hợp đồng và bàn giao xe cho khách thuê.',
    confirmedDetails: [
      'Đến trực tiếp địa chỉ 199-201 Tôn Đức Thắng, Hòa Minh, Liên Chiểu, Đà Nẵng (đối diện cổng chính bến xe) để làm hợp đồng thuê xe.',
      'Mũ bảo hiểm được cấp miễn phí kèm theo khi thuê xe.',
    ],
    guidanceText: '',
  },
  {
    id: 'duration',
    order: '04',
    title: 'Giờ mở cửa & thời gian thuê',
    summary:
      'Cửa hàng mở cửa 05:00–20:30 hằng ngày; giá thuê tính theo đơn vị VNĐ/ngày và thời điểm nhận – trả xe được ghi rõ trong hợp đồng.',
    confirmedDetails: null,
    guidanceText:
      'Trao đổi trước lịch trình nhận – trả xe dự kiến (trong khung giờ 05:00–20:30) qua số 0931 981 789 hoặc tại cửa hàng khi làm hợp đồng.',
  },
  {
    id: 'care',
    order: '05',
    title: 'Trách nhiệm bảo quản xe',
    summary: 'Giữ gìn xe và mũ bảo hiểm được cấp, khóa xe cẩn thận và tuân thủ luật giao thông đường bộ.',
    confirmedDetails: null,
    guidanceText:
      'Kiểm tra ngoại quan xe và các lưu ý bảo quản được hướng dẫn trực tiếp khi nhận xe tại cửa hàng.',
  },
  {
    id: 'incidents',
    order: '06',
    title: 'Trách nhiệm khi có hư hỏng hoặc sự cố',
    summary: 'Liên hệ kịp thời với cửa hàng nếu xe phát sinh sự cố kỹ thuật hoặc va chạm trong quá trình sử dụng.',
    confirmedDetails: null,
    guidanceText:
      'Gọi ngay hotline 0931 981 789 để được hỗ trợ và xử lý theo nội dung hợp đồng thuê xe.',
  },
  {
    id: 'other',
    order: '07',
    title: 'Các điều khoản khác',
    summary: 'Các thỏa thuận bổ sung theo nhu cầu thực tế của khách hàng và điều kiện trong hợp đồng.',
    confirmedDetails: null,
    guidanceText:
      'Mọi chi tiết cụ thể được trao đổi minh bạch tại 199-201 Tôn Đức Thắng trước khi ký hợp đồng.',
  },
];
