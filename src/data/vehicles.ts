export type VehicleType = 'Xe tay ga' | 'Xe số' | 'Xe côn tay';
export type BrandName = 'Honda' | 'Yamaha';

export interface VehicleModel {
  id: string;
  brand: BrandName;
  name: string;
  vehicleType: VehicleType;
  quantity: number;
  minPriceVnd: number;
  maxPriceVnd: number;
  priceDisplay: string;
  isPriceRange: boolean;
  /** Thông số động cơ tổng hợp từ tài liệu chính thức của Honda / Yamaha theo phiên bản */
  engineSummary: string;
  /** Điểm mạnh thực tế trong quá trình sử dụng */
  strengths: string[];
  /** Đối tượng khách hàng phù hợp */
  idealUsers: string;
  /** Hành trình phù hợp tại Đà Nẵng và khu vực lân cận */
  recommendedRoutes: string;
  /** Mã ảnh thực tế tương ứng */
  photoIds: string[];
}

export interface VehiclePhoto {
  id: string;
  code: string;
  originalFile: string;
  modelId: string | null;
  confirmedModelName: string | null;
  brand: BrandName | null;
  vehicleType: VehicleType | null;
  priceDisplay: string;
  isPriceRange: boolean;
  visualLabel: string;
  colorTone: string;
  angleNote: string;
  photoSummary: string;
  altText: string;
  width: number;
  height: number;
  featuredInHero?: boolean;
  avifSrc: string;
  webpSrc: string;
  jpgSrc: string;
  thumbAvifSrc: string;
  thumbWebpSrc: string;
  thumbJpgSrc: string;
}

/**
 * 6 dòng xe có hình ảnh thực tế đồng bộ trong bộ ảnh mới (tổng 19 xe).
 */
export const VEHICLE_MODELS: VehicleModel[] = [
  {
    id: 'honda-vision',
    brand: 'Honda',
    name: 'Honda Vision',
    vehicleType: 'Xe tay ga',
    quantity: 3,
    minPriceVnd: 130000,
    maxPriceVnd: 150000,
    priceDisplay: '130.000–150.000đ/ngày',
    isPriceRange: true,
    engineSummary:
      'Trang bị động cơ eSP 4 kỳ, 1 xi-lanh 109,5 cm³, làm mát bằng không khí, phun xăng điện tử PGM-FI và hệ thống ngắt động cơ tạm thời Idling Stop (tùy phiên bản).',
    strengths: [
      'Thân xe nhỏ gọn, trọng lượng nhẹ, dễ xoay trở khi đi phố hoặc dừng đỗ.',
      'Chiều cao yên thân thiện, tư thế ngồi thẳng thoải mái cho người mới làm quen xe ga.',
      'Vận hành êm ái và tối ưu mức tiêu hao nhiên liệu trong phân khúc xe tay ga phổ thông.',
    ],
    idealUsers: 'Khách du lịch cá nhân, cặp đôi hoặc người ưu tiên sự nhẹ nhàng, dễ điều khiển.',
    recommendedRoutes:
      'Di chuyển nội thành Đà Nẵng, dạo biển Mỹ Khê, cầu Rồng, Ngũ Hành Sơn và cung đường bằng đi Hội An.',
    photoIds: ['xe-10', 'xe-09', 'xe-11'],
  },
  {
    id: 'honda-air-blade',
    brand: 'Honda',
    name: 'Honda Air Blade',
    vehicleType: 'Xe tay ga',
    quantity: 5,
    minPriceVnd: 150000,
    maxPriceVnd: 180000,
    priceDisplay: '150.000–180.000đ/ngày',
    isPriceRange: true,
    engineSummary:
      'Động cơ 4 kỳ, 1 xi-lanh làm mát bằng dung dịch kết hợp phun xăng điện tử PGM-FI; tùy phiên bản/đời xe dùng nền tảng eSP 125cc hoặc eSP+ 4 van 125cc/160cc.',
    strengths: [
      'Khung sườn đầm chắc hơn xe tay ga cỡ nhỏ, giữ ổn định tốt khi chạy hai người.',
      'Cốp chứa đồ dưới yên rộng, đáp ứng tốt nhu cầu cất mũ bảo hiểm và đồ cá nhân.',
      'Sàn để chân có gờ trung tâm tạo tư thế ngồi vững vàng trên hành trình dài.',
    ],
    idealUsers: 'Cặp đôi, khách đi 2 người hoặc người muốn cảm giác lái đầm chắc trong nhóm xe tay ga.',
    recommendedRoutes:
      'Phù hợp cả nội thành Đà Nẵng lẫn tuyến đường dài hơn như Bà Nà, bán đảo Sơn Trà và Hội An.',
    photoIds: ['xe-02', 'xe-03', 'xe-05', 'xe-04', 'xe-01', 'xe-06'],
  },
  {
    id: 'honda-lead',
    brand: 'Honda',
    name: 'Honda Lead',
    vehicleType: 'Xe tay ga',
    quantity: 1,
    minPriceVnd: 150000,
    maxPriceVnd: 150000,
    priceDisplay: '150.000đ/ngày',
    isPriceRange: false,
    engineSummary:
      'Động cơ 4 kỳ, 1 xi-lanh ~124,8–124,9 cm³ làm mát bằng dung dịch, phun xăng điện tử PGM-FI (sử dụng động cơ eSP hoặc eSP+ 4 van tùy theo phiên bản).',
    strengths: [
      'Khoang chứa đồ dưới yên dung tích lớn đặc trưng (khoảng 37 lít trên các đời phổ biến), dễ chứa nhiều hành lý gọn.',
      'Sàn để chân phẳng rộng rãi giúp người lái thoải mái khi di chuyển nhiều điểm trong ngày.',
      'Bình xăng dung tích lớn (~6,0 lít) giảm số lần dừng đổ xăng trên hành trình dài.',
    ],
    idealUsers: 'Khách mang theo nhiều đồ cá nhân, balo, áo mưa hoặc đi 2 người cần cốp rộng.',
    recommendedRoutes:
      'Nội thành Đà Nẵng, mua sắm – ăn uống quanh thành phố, Mỹ Khê, Ngũ Hành Sơn và Hội An.',
    photoIds: ['xe-08'],
  },
  {
    id: 'yamaha-sirius',
    brand: 'Yamaha',
    name: 'Yamaha Sirius',
    vehicleType: 'Xe số',
    quantity: 8,
    minPriceVnd: 80000,
    maxPriceVnd: 120000,
    priceDisplay: '80.000–120.000đ/ngày',
    isPriceRange: true,
    engineSummary:
      'Động cơ xe số 4 thì, 2 van, SOHC, làm mát bằng không khí (~110–113,7 cm³), gồm biến thể dùng bộ chế hòa khí hoặc Sirius Fi phun xăng điện tử tùy phiên bản.',
    strengths: [
      'Số lượng nhiều nhất tại cửa hàng (8 xe), thuận tiện khi đi theo nhóm bạn.',
      'Thân xe gọn gàng, tăng tốc nhanh ở nước đề và dễ kiểm soát trên đường dốc.',
      'Mức giá thuê hợp lý từ 80.000–120.000đ/ngày tùy xe và phiên bản.',
    ],
    idealUsers: 'Khách du lịch tự túc, sinh viên hoặc nhóm bạn muốn thuê nhiều xe số cùng lúc.',
    recommendedRoutes:
      'Linh hoạt cho cả nội thành Đà Nẵng, bán đảo Sơn Trà, đèo Hải Vân và tuyến Đà Nẵng – Hội An.',
    photoIds: ['xe-16', 'xe-14', 'xe-15', 'xe-17', 'xe-18', 'xe-19', 'xe-20'],
  },
  {
    id: 'yamaha-janus',
    brand: 'Yamaha',
    name: 'Yamaha Janus',
    vehicleType: 'Xe tay ga',
    quantity: 1,
    minPriceVnd: 150000,
    maxPriceVnd: 150000,
    priceDisplay: '150.000đ/ngày',
    isPriceRange: false,
    engineSummary:
      'Động cơ Blue Core 125cc (124 cm³), 4 thì, 2 van, SOHC, làm mát bằng không khí kết hợp phun xăng điện tử Fi, tối ưu hiệu suất và độ êm ái.',
    strengths: [
      'Trọng lượng nhẹ hàng đầu trong phân khúc tay ga 125cc, rất dễ dắt và điều khiển.',
      'Động cơ Blue Core vận hành mượt, tiết kiệm nhiên liệu (~1,88–1,98 lít/100 km tùy phiên bản).',
      'Kiểu dáng gọn đẹp, dễ sử dụng trong nhóm xe tay ga (150.000đ/ngày).',
    ],
    idealUsers: 'Khách nữ, bạn trẻ hoặc khách cá nhân thích xe ga nhẹ nhàng, thanh lịch.',
    recommendedRoutes:
      'Dạo phố Đà Nẵng, tuyến đường biển Mỹ Khê – Sơn Trà (khu vực đường bằng) và Hội An.',
    photoIds: ['xe-13'],
  },
  {
    id: 'yamaha-exciter',
    brand: 'Yamaha',
    name: 'Yamaha Exciter',
    vehicleType: 'Xe côn tay',
    quantity: 1,
    minPriceVnd: 150000,
    maxPriceVnd: 150000,
    priceDisplay: '150.000đ/ngày',
    isPriceRange: false,
    engineSummary:
      'Động cơ 4 thì, 4 van, SOHC làm mát bằng dung dịch, phun xăng điện tử; xe trong ảnh #12 có tem EXCITER 150 (nền tảng 149,7 cm³, hộp số côn tay 5 cấp).',
    strengths: [
      'Hộp số côn tay cho khả năng làm chủ vòng tua và lực kéo khi vượt dốc.',
      'Dáng ngồi thể thao, lốp bản lớn bám đường tốt hơn trên cung đường đèo.',
      'Phù hợp người đã quen vận hành xe côn tay muốn trải nghiệm cảm giác lái chủ động.',
    ],
    idealUsers: 'Người có kinh nghiệm lái xe côn tay, yêu thích cảm giác lái thể thao và đi đường đèo.',
    recommendedRoutes:
      'Đèo Hải Vân, bán đảo Sơn Trà và các hành trình khám phá đường dài từ Đà Nẵng.',
    photoIds: ['xe-12'],
  },
];

export const TOTAL_INVENTORY_COUNT = VEHICLE_MODELS.reduce(
  (sum, model) => sum + model.quantity,
  0,
);

const MODEL_MAP = new Map(VEHICLE_MODELS.map((m) => [m.id, m]));

const makeAsset = (
  id: string,
  code: string,
  originalFile: string,
  modelId: string | null,
  visualLabel: string,
  colorTone: string,
  angleNote: string,
  photoSummary: string,
  width: number,
  height: number,
  featuredInHero = false,
): VehiclePhoto => {
  const model = modelId ? MODEL_MAP.get(modelId) : undefined;
  const displayName = model ? `${model.name} (${code})` : visualLabel;

  return {
    id,
    code,
    originalFile,
    modelId,
    confirmedModelName: model?.name ?? null,
    brand: model?.brand ?? null,
    vehicleType: model?.vehicleType ?? null,
    priceDisplay: model?.priceDisplay ?? 'Liên hệ báo giá',
    isPriceRange: model?.isPriceRange ?? true,
    visualLabel,
    colorTone,
    angleNote,
    photoSummary,
    altText: `Ảnh thực tế ${displayName} màu ${colorTone} (${angleNote}) tại Cho Thuê Xe Máy Tấn Đạt – 199-201 Tôn Đức Thắng, Đà Nẵng`,
    width,
    height,
    featuredInHero,
    avifSrc: `/images/vehicles/optimized/${id}.avif`,
    webpSrc: `/images/vehicles/optimized/${id}.webp`,
    jpgSrc: `/images/vehicles/optimized/${id}.jpg`,
    thumbAvifSrc: `/images/vehicles/thumbnails/${id}.avif`,
    thumbWebpSrc: `/images/vehicles/thumbnails/${id}.webp`,
    thumbJpgSrc: `/images/vehicles/thumbnails/${id}.jpg`,
  };
};

/**
 * 20 hình ảnh xe máy mới được cập nhật đồng bộ (tỷ lệ 4:3, phông cảnh công viên đồng nhất).
 */
export const VEHICLE_PHOTOS: VehiclePhoto[] = [
  makeAsset(
    'xe-02',
    '#02',
    'image1.png',
    'honda-air-blade',
    'Honda Air Blade • Đen Bóng Yên Nâu',
    'Đen bóng – Xám – Yên nâu',
    'Góc 3/4 trước phải',
    'Ảnh mới đồng bộ (tem 150). Giá dòng Honda Air Blade từ 150.000–180.000đ/ngày tùy xe cụ thể.',
    1024,
    768,
    true,
  ),
  makeAsset(
    'xe-10',
    '#10',
    'image9.png',
    'honda-vision',
    'Honda Vision • Đỏ Bóng',
    'Đỏ – Đen – Mâm bạc',
    'Góc ngang phải',
    'Thuộc nhóm Honda Vision (3 xe trong danh mục). Khoảng giá 130.000–150.000đ/ngày tùy xe.',
    1024,
    768,
    true,
  ),
  makeAsset(
    'xe-12',
    '#12',
    'image11.png',
    'yamaha-exciter',
    'Yamaha Exciter (tem Exciter 150)',
    'Xanh dương – Bạc',
    'Góc ngang phải',
    'Xe côn tay duy nhất trong danh mục (tem thân xe Exciter 150). Giá thuê 150.000đ/ngày.',
    1024,
    768,
    true,
  ),
  makeAsset(
    'xe-01',
    '#01',
    'image.png',
    'honda-air-blade',
    'Honda Air Blade • Xanh Tím Than',
    'Xanh tím than – Đen',
    'Góc cao bên trái',
    'Giá dòng Honda Air Blade từ 150.000–180.000đ/ngày tùy xe cụ thể.',
    1024,
    768,
  ),
  makeAsset(
    'xe-03',
    '#03',
    'image2.png',
    'honda-air-blade',
    'Honda Air Blade • Xám Xi Măng',
    'Xám xi măng – Đen – Cam',
    'Góc 3/4 phải',
    'Giá dòng Honda Air Blade từ 150.000–180.000đ/ngày tùy xe cụ thể.',
    1024,
    768,
  ),
  makeAsset(
    'xe-04',
    '#04',
    'image3.png',
    'honda-air-blade',
    'Honda Air Blade • Xanh Đen Nhám',
    'Xanh đen nhám',
    'Góc ngang trái',
    'Giá dòng Honda Air Blade từ 150.000–180.000đ/ngày tùy xe cụ thể.',
    1024,
    768,
  ),
  makeAsset(
    'xe-05',
    '#05',
    'image4.png',
    'honda-air-blade',
    'Honda Air Blade • Đỏ Đen',
    'Đỏ – Đen',
    'Góc ngang phải',
    'Giá dòng Honda Air Blade từ 150.000–180.000đ/ngày tùy xe cụ thể.',
    1024,
    768,
  ),
  makeAsset(
    'xe-06',
    '#06',
    'image5.png',
    'honda-air-blade',
    'Honda Air Blade • Đỏ Bạc Vàng',
    'Đỏ – Bạc – Vàng',
    'Góc sau phải',
    'Giá dòng Honda Air Blade từ 150.000–180.000đ/ngày tùy xe cụ thể.',
    1024,
    768,
  ),
  makeAsset(
    'xe-07',
    '#07',
    'image6.png',
    null,
    'Xe số Honda Blade 110 • Đen Đỏ',
    'Đen – Đỏ',
    'Góc sau phải',
    'Ảnh thực tế tại cửa hàng (tem thân xe ghi Blade 110). Nhóm xe số 80.000–120.000đ/ngày; vui lòng liên hệ để xác nhận xe còn sẵn và giá thuê.',
    1024,
    768,
  ),
  makeAsset(
    'xe-08',
    '#08',
    'image7.png',
    'honda-lead',
    'Honda Lead • Đen Bóng',
    'Đen bóng',
    'Góc ngang phải',
    'Xe tay ga cốp rộng Honda Lead (1 xe trong danh mục). Giá thuê 150.000đ/ngày.',
    1024,
    768,
  ),
  makeAsset(
    'xe-09',
    '#09',
    'image8.png',
    'honda-vision',
    'Honda Vision • Bạc Đen',
    'Bạc – Đen',
    'Góc 3/4 phải',
    'Thuộc nhóm Honda Vision (3 xe trong danh mục). Khoảng giá 130.000–150.000đ/ngày tùy xe.',
    1024,
    768,
  ),
  makeAsset(
    'xe-11',
    '#11',
    'image10.png',
    'honda-vision',
    'Honda Vision • Đỏ Đô Nhám',
    'Đỏ đô nhám – Yên nâu',
    'Góc ngang phải',
    'Thuộc nhóm Honda Vision (3 xe trong danh mục). Khoảng giá 130.000–150.000đ/ngày tùy xe.',
    1024,
    768,
  ),
  makeAsset(
    'xe-13',
    '#13',
    'image12.png',
    'yamaha-janus',
    'Yamaha Janus • Xám Titan Yên Nâu',
    'Xám titan – Yên nâu',
    'Góc ngang phải',
    'Xe tay ga Blue Core 125cc Yamaha Janus (1 xe trong danh mục). Giá thuê 150.000đ/ngày.',
    1024,
    768,
  ),
  makeAsset(
    'xe-14',
    '#14',
    'image13.png',
    'yamaha-sirius',
    'Yamaha Sirius • Đỏ Đen (Mâm đúc)',
    'Đỏ – Đen',
    'Góc sau phải',
    'Thuộc nhóm Yamaha Sirius (8 xe trong danh mục). Khoảng giá 80.000–120.000đ/ngày tùy xe.',
    1024,
    768,
  ),
  makeAsset(
    'xe-15',
    '#15',
    'image14.png',
    'yamaha-sirius',
    'Yamaha Sirius • Xám Đậm Nhám',
    'Xám đậm nhám',
    'Góc sau phải',
    'Thuộc nhóm Yamaha Sirius (8 xe trong danh mục). Khoảng giá 80.000–120.000đ/ngày tùy xe.',
    1024,
    768,
  ),
  makeAsset(
    'xe-16',
    '#16',
    'image15.webp',
    'yamaha-sirius',
    'Yamaha Sirius • Trắng Đen',
    'Trắng – Đen',
    'Góc ngang phải',
    'Thuộc nhóm Yamaha Sirius (8 xe trong danh mục). Khoảng giá 80.000–120.000đ/ngày tùy xe.',
    1200,
    900,
  ),
  makeAsset(
    'xe-17',
    '#17',
    'image16.webp',
    'yamaha-sirius',
    'Yamaha Sirius • Đỏ Đen (Bánh căm)',
    'Đỏ – Đen',
    'Góc sau phải',
    'Thuộc nhóm Yamaha Sirius (8 xe trong danh mục). Khoảng giá 80.000–120.000đ/ngày tùy xe.',
    1200,
    900,
  ),
  makeAsset(
    'xe-18',
    '#18',
    'image17.webp',
    'yamaha-sirius',
    'Yamaha Sirius • Đen Đỏ (Mâm đúc)',
    'Đen – Đỏ',
    'Góc ngang phải',
    'Thuộc nhóm Yamaha Sirius (8 xe trong danh mục). Khoảng giá 80.000–120.000đ/ngày tùy xe.',
    1200,
    900,
  ),
  makeAsset(
    'xe-19',
    '#19',
    'image18.webp',
    'yamaha-sirius',
    'Yamaha Sirius • Đỏ Đen (Góc trước)',
    'Đỏ – Đen',
    'Góc 3/4 trước phải',
    'Thuộc nhóm Yamaha Sirius (8 xe trong danh mục). Khoảng giá 80.000–120.000đ/ngày tùy xe.',
    1200,
    900,
  ),
  makeAsset(
    'xe-20',
    '#20',
    'image19.webp',
    'yamaha-sirius',
    'Yamaha Sirius (tem Fi RC)',
    'Đen – Đỏ',
    'Góc cao bên phải',
    'Thuộc nhóm Yamaha Sirius (8 xe trong danh mục). Khoảng giá 80.000–120.000đ/ngày tùy xe.',
    1200,
    900,
  ),
];

export const HERO_FEATURED_PHOTOS = VEHICLE_PHOTOS.filter((item) => item.featuredInHero);

export const VEHICLE_TYPE_FILTERS: Array<'ALL' | VehicleType> = [
  'ALL',
  'Xe tay ga',
  'Xe số',
  'Xe côn tay',
];

export function getPhotosForModel(modelId: string): VehiclePhoto[] {
  return VEHICLE_PHOTOS.filter((p) => p.modelId === modelId);
}
