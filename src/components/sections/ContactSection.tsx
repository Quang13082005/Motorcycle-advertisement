import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { useScrollReveal } from '../../hooks/useMotionPreferences';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';

export function ContactSection() {
  const { ref, revealed } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="lien-he"
      ref={ref}
      className={`td-section td-section--dark td-contact td-reveal ${revealed ? 'is-revealed' : ''}`}
      aria-labelledby="td-contact-title"
    >
      <div className="td-container">
        <div className="td-contact__panel">
          <div className="td-contact__info">
            <SectionHeading
              headingId="td-contact-title"
              theme="dark"
              eyebrow="Liên hệ đặt tư vấn"
              title="CHO THUÊ XE MÁY TẤN ĐẠT"
              description="Liên hệ để xác nhận xe còn sẵn và giá thuê, hoặc ghé trực tiếp cửa hàng tại Liên Chiểu, Đà Nẵng."
            />

            <dl className="td-contact__details">
              <div>
                <dt>Địa chỉ cửa hàng (làm hợp đồng &amp; nhận xe)</dt>
                <dd>
                  <MapPin size={16} aria-hidden="true" />
                  <span>{BUSINESS.address}</span>
                </dd>
              </div>
              <div>
                <dt>Giờ mở cửa</dt>
                <dd>
                  <Clock size={16} aria-hidden="true" />
                  <span>{BUSINESS.openingHoursDisplay}</span>
                </dd>
              </div>
              <div>
                <dt>Hotline</dt>
                <dd className="td-mono">{BUSINESS.phoneDisplay}</dd>
              </div>
              <div>
                <dt>Zalo</dt>
                <dd className="td-mono">{BUSINESS.zaloDisplay}</dd>
              </div>
            </dl>

            <div className="td-contact__directions">
              <Button
                variant="outlineLight"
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

          <div className="td-contact__cta-box">
            <div className="td-contact__channel-card td-contact__channel-card--phone">
              <span className="td-contact__channel-label">Hotline tư vấn trực tiếp</span>
              <strong className="td-contact__channel-value td-mono">{BUSINESS.phoneDisplay}</strong>
              <p>Kiểm tra nhanh xe còn sẵn, xác nhận mức giá theo ngày và điều kiện nhận xe.</p>
              <Button
                variant="primary"
                size="lg"
                href={BUSINESS.phoneHref}
                icon={<Phone size={18} />}
                className="td-btn--full"
              >
                Gọi tư vấn
              </Button>
            </div>

            <div className="td-contact__channel-card td-contact__channel-card--zalo">
              <span className="td-contact__channel-label">Nhắn tin qua Zalo</span>
              <strong className="td-contact__channel-value td-mono">
                Zalo: {BUSINESS.zaloDisplay}
              </strong>
              <p>Gửi tên dòng xe hoặc mã ảnh bạn quan tâm cùng số ngày dự kiến để được phản hồi.</p>
              <Button
                variant="zalo"
                size="lg"
                href={BUSINESS.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                icon={<MessageCircle size={18} />}
                className="td-btn--full"
              >
                Chat Zalo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
