export interface NavItem {
  label: string;
  href: string;
}

export const BUSINESS = {
  brandName: 'Cho Thuê Xe Máy Tấn Đạt',
  displayName: 'TẤN ĐẠT',
  address:
    '199-201 Tôn Đức Thắng, Hòa Minh, Liên Chiểu, Đà Nẵng (đối diện cổng chính Bến xe Trung tâm Đà Nẵng)',
  openingHoursDisplay: '05:00–20:30 hằng ngày (Thứ 2 – Chủ Nhật)',
  openingHoursShort: '05:00–20:30 hằng ngày',
  googleMapsDirectionsHref:
    'https://www.google.com/maps/place/Cho+thu%C3%AA+xe+m%C3%A1y+T%E1%BA%A5n+%C4%90%E1%BA%A1t/@16.0569425,108.172269,17z/data=!3m1!4b1!4m6!3m5!1s0x314219413ec74911:0xa41c45eedbae6d48!8m2!3d16.0569425!4d108.172269!16s%2Fg%2F11_1jdb0sp?hl=vi',
  phoneDisplay: '0931 981 789',
  phoneHref: 'tel:+84931981789',
  zaloDisplay: '0931 981 789',
  zaloHref: 'https://zalo.me/0931981789',
  copyrightYear: 2026,
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Trang chủ', href: '#trang-chu' },
  { label: 'Xe cho thuê', href: '#xe-cho-thue' },
  { label: 'Giới thiệu', href: '#gioi-thieu' },
  { label: 'Quy định', href: '#quy-dinh' },
  { label: 'Cẩm nang', href: '#cam-nang-cung-duong' },
  { label: 'Liên hệ', href: '#lien-he' },
];

export const HERO_CONTENT = {
  eyebrow: '199-201 Tôn Đức Thắng, Liên Chiểu • Đối diện cổng chính Bến xe Trung tâm Đà Nẵng',
  headline: 'Cho Thuê Xe Máy Đà Nẵng – Tấn Đạt',
  slogan: 'Chủ động hành trình – Tự do khám phá Đà Nẵng.',
  description:
    'Mở cửa 05:00–20:30 hằng ngày tại đối diện cổng chính Bến xe Trung tâm Đà Nẵng, giá từ 100.000đ/ngày (Sirius, Vision, Air Blade, Lead, Janus, Exciter). Làm hợp đồng trực tiếp, để lại 2 CCCD miễn đặt cọc tiền và cấp mũ bảo hiểm khi thuê xe.',
  ctaCall: 'Gọi 0931 981 789',
  ctaZalo: 'Nhắn Zalo ngay',
  ctaExplore: 'Khám phá các dòng xe',
} as const;

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  icon: 'camera' | 'phone' | 'clipboard' | 'mapPin';
}

export const VERIFIED_BENEFITS: BenefitItem[] = [
  {
    id: 'real-photos',
    icon: 'camera',
    title: 'Hình ảnh xe thực tế & mũ bảo hiểm đi kèm',
    description:
      'Toàn bộ ảnh xe máy trên website là ảnh thực tế của cửa hàng; khách hàng được cấp mũ bảo hiểm khi thuê xe.',
  },
  {
    id: 'direct-contact',
    icon: 'phone',
    title: 'Tư vấn trực tiếp với Tấn Đạt',
    description:
      'Trao đổi nhanh qua Hotline hoặc Zalo 0931 981 789 để kiểm tra xe còn sẵn và lựa chọn mẫu xe phù hợp.',
  },
  {
    id: 'clear-contract-deposit',
    icon: 'clipboard',
    title: 'Hợp đồng & đặt cọc linh hoạt',
    description:
      'Khách hàng có CCCD và bằng lái xe, đến cửa hàng làm hợp đồng; để lại 2 CCCD không cần cọc tiền, hoặc để 1 CCCD cọc 1.000.000đ (xe số/xe côn) hay 2.000.000đ (xe ga).',
  },
  {
    id: 'confirmed-location',
    icon: 'mapPin',
    title: 'Ngay đối diện cổng chính bến xe',
    description:
      'Địa chỉ 199-201 Tôn Đức Thắng, Hòa Minh, Liên Chiểu, Đà Nẵng – mở cửa 05:00–20:30 hằng ngày, dễ tìm đường và thuận tiện ghé nhận xe.',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: 'message' | 'compass' | 'check' | 'bike';
}

export const RENTAL_PROCESS: ProcessStep[] = [
  {
    number: '01',
    icon: 'message',
    title: 'Liên hệ qua điện thoại / Zalo',
    description:
      'Gọi trực tiếp 0931 981 789 hoặc nhắn Zalo (khung giờ mở cửa 05:00–20:30) để kiểm tra xe còn sẵn và được tư vấn dòng xe phù hợp.',
  },
  {
    number: '02',
    icon: 'compass',
    title: 'Chuẩn bị CCCD, bằng lái xe & phương án cọc',
    description:
      'Mang theo CCCD và bằng lái xe hợp lệ; để lại 2 CCCD được miễn cọc tiền, hoặc để 1 CCCD đặt cọc 1.000.000đ (xe số/xe côn) hay 2.000.000đ (xe tay ga).',
  },
  {
    number: '03',
    icon: 'check',
    title: 'Đến 199-201 Tôn Đức Thắng làm hợp đồng',
    description:
      'Ghé cửa hàng tại 199-201 Tôn Đức Thắng (đối diện cổng chính bến xe) để làm hợp đồng thuê xe minh bạch.',
  },
  {
    number: '04',
    icon: 'bike',
    title: 'Nhận xe, nhận mũ bảo hiểm & khởi hành',
    description:
      'Kiểm tra xe cùng cửa hàng, nhận mũ bảo hiểm được cấp kèm và bắt đầu hành trình khám phá Đà Nẵng.',
  },
];
