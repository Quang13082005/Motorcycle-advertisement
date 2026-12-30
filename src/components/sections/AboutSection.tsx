import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { TOTAL_INVENTORY_COUNT, VEHICLE_MODELS, VEHICLE_PHOTOS } from '../../data/vehicles';
import { useScrollReveal } from '../../hooks/useMotionPreferences';
import { Button } from '../ui/Button';
import { ResponsiveImage } from '../ui/ResponsiveImage';
import { SectionHeading } from '../ui/SectionHeading';

export function AboutSection() {
  const { ref, revealed } = useScrollReveal<HTMLElement>();
  const highlightPhoto = VEHICLE_PHOTOS[1] ?? VEHICLE_PHOTOS[0];

  return (
    <section
      id="gioi-thieu"
      ref={ref}
      className={`td-section td-section--light td-reveal ${revealed ? 'is-revealed' : ''}`}
      aria-labelledby="td-about-title"
    >
      <div className="td-container td-about__grid">
        <div className="td-about__media-wrap">
          <div className="td-about__card">
            <ResponsiveImage
              avifSrc={highlightPhoto.avifSrc}
              webpSrc={highlightPhoto.webpSrc}
              jpgSrc={highlightPhoto.jpgSrc}
              alt={highlightPhoto.altText}
              width={highlightPhoto.width}
              height={highlightPhoto.height}
              sizes="(max-width: 768px) 92vw, 520px"
              imgClassName="td-about__img"
            />
            <div className="td-about__badge">
              <MapPin size={15} aria-hidden="true" />
              <span>199-201 Tôn Đức Thắng (Đối diện cổng chính bến xe)</span>
            </div>
          </div>
        </div>

        <div className="td-about__content">
          <SectionHeading
            headingId="td-about-title"
            theme="light"
            eyebrow="Giới thiệu dịch vụ"
            title="Cho Thuê Xe Máy Tấn Đạt – Liên Chiểu, Đà Nẵng"
            description="Cho Thuê Xe Máy Tấn Đạt tại 199-201 Tôn Đức Thắng, Hòa Minh, Liên Chiểu (đối diện cổng chính Bến xe Trung tâm Đà Nẵng) phục vụ du khách nhận xe trực tiếp đi nội thành, biển Mỹ Khê, bán đảo Sơn Trà, đèo Hải Vân, Bà Nà Hills và Hội An. Giá thuê rõ ràng từ 100.000đ đến 180.000đ/ngày và cấp mũ bảo hiểm khi thuê xe."
          />

          <div className="td-about__points">
            <div className="td-about__point">
              <span className="td-about__point-label">Địa chỉ làm hợp đồng &amp; nhận xe</span>
              <p>{BUSINESS.address}</p>
            </div>
            <div className="td-about__point">
              <span className="td-about__point-label">Giờ mở cửa</span>
              <p>{BUSINESS.openingHoursDisplay}</p>
            </div>
            <div className="td-about__point">
              <span className="td-about__point-label">Hotline &amp; Zalo</span>
              <p>{BUSINESS.phoneDisplay}</p>
            </div>
            <div className="td-about__point">
              <span className="td-about__point-label">Danh mục xe có hình ảnh</span>
              <p>
                {VEHICLE_MODELS.length} dòng xe (Vision, Air Blade, Lead, Sirius, Janus, Exciter) •
                Tổng {TOTAL_INVENTORY_COUNT} xe
              </p>
            </div>
          </div>

          <div className="td-about__actions">
            <Button variant="primary" size="md" href={BUSINESS.phoneHref} icon={<Phone size={17} />}>
              Gọi tư vấn
            </Button>
            <Button
              variant="outlineDark"
              size="md"
              href={BUSINESS.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              icon={<MessageCircle size={17} />}
            >
              Chat Zalo
            </Button>
            <Button
              variant="outlineDark"
              size="md"
              href={BUSINESS.googleMapsDirectionsHref}
              target="_blank"
              rel="noopener noreferrer"
              icon={<ExternalLink size={16} />}
            >
              Xem chỉ đường
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
