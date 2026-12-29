import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { FAQ_ITEMS } from '../../data/faq';
import { useScrollReveal } from '../../hooks/useMotionPreferences';
import { Button } from '../ui/Button';
import { FAQAccordion } from '../ui/FAQAccordion';
import { SectionHeading } from '../ui/SectionHeading';

export function FAQSection() {
  const { ref, revealed } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="hoi-dap"
      ref={ref}
      className={`td-section td-section--light-soft td-reveal ${revealed ? 'is-revealed' : ''}`}
      aria-labelledby="td-faq-title"
    >
      <div className="td-container td-faq-layout">
        <div className="td-faq-layout__aside">
          <SectionHeading
            headingId="td-faq-title"
            theme="light"
            eyebrow="Câu hỏi thường gặp"
            title="Giải đáp nhanh trước khi thuê xe"
            description="Những câu hỏi du khách thường tìm về thủ tục, giấy tờ, đặt cọc, bảng giá theo ngày và chọn xe đi đèo Hải Vân, Bà Nà Hills, Hội An tại Đà Nẵng."
          />

          <div className="td-faq-aside-box">
            <h3>Hỏi trực tiếp chủ cửa hàng</h3>
            <p>
              Với các thông tin phụ thuộc thời điểm hoặc dòng xe cụ thể, trao đổi qua Zalo hoặc điện
              thoại là cách nhanh và chính xác nhất.
            </p>
            <div className="td-faq-aside-box__actions">
              <Button variant="primary" size="sm" href={BUSINESS.phoneHref} icon={<Phone size={15} />}>
                Gọi {BUSINESS.phoneDisplay}
              </Button>
              <Button
                variant="outlineDark"
                size="sm"
                href={BUSINESS.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                icon={<MessageCircle size={15} />}
              >
                Chat Zalo
              </Button>
            </div>
          </div>
        </div>

        <div className="td-faq-layout__main">
          <FAQAccordion items={FAQ_ITEMS} />
        </div>
      </div>
    </section>
  );
}
