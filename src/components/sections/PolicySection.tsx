import { Check, Info, Phone } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { RENTAL_POLICY_GROUPS } from '../../data/rentalPolicy';
import { useScrollReveal } from '../../hooks/useMotionPreferences';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';

export function PolicySection() {
  const { ref, revealed } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="quy-dinh"
      ref={ref}
      className={`td-section td-section--light td-reveal ${revealed ? 'is-revealed' : ''}`}
      aria-labelledby="td-policy-title"
    >
      <div className="td-container">
        <div className="td-policy__header-row">
          <SectionHeading
            headingId="td-policy-title"
            theme="light"
            eyebrow="Quy định thuê xe"
            title="Thủ tục, tiền đặt cọc & hợp đồng tại cửa hàng"
            description="Khách hàng cần có CCCD và bằng lái xe hợp lệ, đến trực tiếp 199-201 Tôn Đức Thắng (đối diện cổng chính bến xe) để làm hợp đồng và nhận xe kèm mũ bảo hiểm."
          />

          <div className="td-policy__callout" role="note">
            <Info size={18} aria-hidden="true" />
            <div>
              <strong>Mức cọc rõ ràng theo CCCD</strong>
              <p>
                Để lại <strong>2 CCCD</strong> được <strong>miễn đặt cọc tiền</strong>; nếu để{' '}
                <strong>1 CCCD</strong>, đặt cọc <strong>1.000.000đ</strong> (xe số/xe côn) hoặc{' '}
                <strong>2.000.000đ</strong> (xe tay ga). Mở cửa{' '}
                <strong>{BUSINESS.openingHoursShort}</strong>, cấp mũ bảo hiểm khi thuê xe. Hotline:{' '}
                <strong>{BUSINESS.phoneDisplay}</strong>.
              </p>
            </div>
          </div>
        </div>

        <div className="td-policy-grid">
          {RENTAL_POLICY_GROUPS.map((group) => (
            <article key={group.id} className="td-policy-card">
              <div className="td-policy-card__head">
                <span className="td-policy-card__num">{group.order}</span>
                <h3 className="td-policy-card__title">{group.title}</h3>
              </div>

              <p className="td-policy-card__summary">{group.summary}</p>

              {group.confirmedDetails ? (
                <ul className="td-policy-card__list">
                  {group.confirmedDetails.map((line, i) => (
                    <li key={i}>
                      <Check size={15} aria-hidden="true" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="td-policy-card__pending">
                  <span className="td-pending-badge">Xác nhận khi liên hệ</span>
                  <p>{group.guidanceText}</p>
                </div>
              )}
            </article>
          ))}

          <article className="td-policy-card td-policy-card--cta">
            <span className="td-policy-card__num">Tư vấn</span>
            <h3 className="td-policy-card__title">Kiểm tra thủ tục &amp; xe còn sẵn</h3>
            <p className="td-policy-card__summary">
              Gọi trực tiếp Cho Thuê Xe Máy Tấn Đạt để được kiểm tra xe sẵn có và hướng dẫn làm
              hợp đồng tại 199-201 Tôn Đức Thắng (đối diện cổng chính bến xe).
            </p>
            <Button variant="primary" size="md" href={BUSINESS.phoneHref} icon={<Phone size={16} />}>
              Gọi {BUSINESS.phoneDisplay}
            </Button>
          </article>
        </div>
      </div>
    </section>
  );
}
