import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '../../data/business';

export function MobileContactBar() {
  return (
    <div className="td-mobile-bar" role="region" aria-label="Liên hệ nhanh trên di động">
      <a href={BUSINESS.phoneHref} className="td-mobile-bar__btn td-mobile-bar__btn--call">
        <Phone size={18} aria-hidden="true" />
        <span>Gọi {BUSINESS.phoneDisplay}</span>
      </a>
      <a
        href={BUSINESS.zaloHref}
        target="_blank"
        rel="noopener noreferrer"
        className="td-mobile-bar__btn td-mobile-bar__btn--zalo"
      >
        <MessageCircle size={18} aria-hidden="true" />
        <span>Chat Zalo</span>
      </a>
    </div>
  );
}
