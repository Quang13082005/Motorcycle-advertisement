import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../../data/faq';

interface FAQAccordionProps {
  items: FaqItem[];
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  return (
    <div className="td-faq-list">
      {items.map((item, idx) => (
        <details
          key={item.id}
          name="tan-dat-faq"
          className="td-faq-item"
          open={idx === 0}
        >
          <summary className="td-faq-summary">
            <span className="td-faq-summary__num" aria-hidden="true">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <span className="td-faq-summary__text">{item.question}</span>
            <span className="td-faq-summary__icon" aria-hidden="true">
              <ChevronDown size={18} />
            </span>
          </summary>
          <div className="td-faq-panel">
            <p className="td-faq-answer">{item.answer}</p>
            {item.note && <p className="td-faq-note">{item.note}</p>}
          </div>
        </details>
      ))}
    </div>
  );
}
