import { Bike, CheckCircle2, Compass, MessageSquare } from 'lucide-react';
import { RENTAL_PROCESS, type ProcessStep } from '../../data/business';
import { useScrollReveal } from '../../hooks/useMotionPreferences';
import { SectionHeading } from '../ui/SectionHeading';

function StepIcon({ icon }: { icon: ProcessStep['icon'] }) {
  switch (icon) {
    case 'message':
      return <MessageSquare size={22} aria-hidden="true" />;
    case 'compass':
      return <Compass size={22} aria-hidden="true" />;
    case 'check':
      return <CheckCircle2 size={22} aria-hidden="true" />;
    case 'bike':
      return <Bike size={22} aria-hidden="true" />;
  }
}

export function ProcessSection() {
  const { ref, revealed } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="quy-trinh"
      ref={ref}
      className={`td-section td-section--dark td-reveal ${revealed ? 'is-revealed' : ''}`}
      aria-labelledby="td-process-title"
    >
      <div className="td-container">
        <SectionHeading
          headingId="td-process-title"
          theme="dark"
          eyebrow="Quy trình thuê xe"
          title="4 bước liên hệ và nhận xe đơn giản"
          description="Quy trình trao đổi trực tiếp giúp bạn chọn đúng mẫu xe phù hợp và thống nhất mọi điều kiện trước khi khởi hành."
        />

        <ol className="td-process-grid">
          {RENTAL_PROCESS.map((step) => (
            <li key={step.number} className="td-process-card">
              <div className="td-process-card__head">
                <span className="td-process-card__num">{step.number}</span>
                <span className="td-process-card__icon">
                  <StepIcon icon={step.icon} />
                </span>
              </div>
              <h3 className="td-process-card__title">{step.title}</h3>
              <p className="td-process-card__desc">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
