import { Camera, ClipboardCheck, MapPin, PhoneCall } from 'lucide-react';
import { VERIFIED_BENEFITS, type BenefitItem } from '../../data/business';
import { useScrollReveal } from '../../hooks/useMotionPreferences';
import { SectionHeading } from '../ui/SectionHeading';

function BenefitIcon({ icon }: { icon: BenefitItem['icon'] }) {
  switch (icon) {
    case 'camera':
      return <Camera size={22} aria-hidden="true" />;
    case 'phone':
      return <PhoneCall size={22} aria-hidden="true" />;
    case 'clipboard':
      return <ClipboardCheck size={22} aria-hidden="true" />;
    case 'mapPin':
      return <MapPin size={22} aria-hidden="true" />;
  }
}

export function BenefitsSection() {
  const { ref, revealed } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="diem-noi-bat"
      ref={ref}
      className={`td-section td-section--light-soft td-reveal ${revealed ? 'is-revealed' : ''}`}
      aria-labelledby="td-benefits-title"
    >
      <div className="td-container">
        <SectionHeading
          headingId="td-benefits-title"
          theme="light"
          eyebrow="Vì sao chọn Tấn Đạt"
          title="Rõ ràng trong từng bước trao đổi"
          description="Website chỉ giới thiệu những thông tin thực tế có thể xác minh và cập nhật bổ sung ngay khi chủ cửa hàng cung cấp thêm chi tiết."
        />

        <div className="td-benefits-grid">
          {VERIFIED_BENEFITS.map((item, idx) => (
            <article key={item.id} className="td-benefit-card">
              <div className="td-benefit-card__top">
                <span className="td-benefit-card__icon">
                  <BenefitIcon icon={item.icon} />
                </span>
                <span className="td-benefit-card__num" aria-hidden="true">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="td-benefit-card__title">{item.title}</h3>
              <p className="td-benefit-card__desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
