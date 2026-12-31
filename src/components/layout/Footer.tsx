import { ArrowUp, Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, NAV_ITEMS } from '../../data/business';
import { BrandMark } from '../ui/BrandMark';

interface FooterProps {
  isSubpage?: boolean;
}

export function Footer({ isSubpage = false }: FooterProps) {
  const resolveHref = (href: string) => (isSubpage && href.startsWith('#') ? `/${href}` : href);

  return (
    <footer className="td-footer">
      <div className="td-container td-footer__grid">
        <div className="td-footer__brand">
          <BrandMark subtitle={BUSINESS.brandName} href={isSubpage ? '/' : '#trang-chu'} />
          <p className="td-footer__intro">
            Dịch vụ cho thuê xe máy tại Đà Nẵng (làm hợp đồng tại cửa hàng, cấp mũ bảo hiểm khi
            thuê xe), giá thuê theo ngày từ 100.000đ đến 180.000đ/ngày.
          </p>
          <p className="td-footer__area">
            <MapPin size={16} aria-hidden="true" />
            <span>{BUSINESS.address}</span>
          </p>
          <p className="td-footer__area">
            <Clock size={16} aria-hidden="true" />
            <span>Giờ mở cửa: {BUSINESS.openingHoursDisplay}</span>
          </p>
        </div>

        <nav className="td-footer__nav" aria-label="Điều hướng cuối trang">
          <h3 className="td-footer__heading">Điều hướng</h3>
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={resolveHref(item.href)}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="td-footer__contact">
          <h3 className="td-footer__heading">Liên hệ trực tiếp</h3>
          <ul className="td-footer__contact-list">
            <li>
              <a href={BUSINESS.phoneHref}>
                <Phone size={16} aria-hidden="true" />
                <span>Hotline: {BUSINESS.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={BUSINESS.zaloHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={16} aria-hidden="true" />
                <span>Zalo: {BUSINESS.zaloDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={BUSINESS.googleMapsDirectionsHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink size={16} aria-hidden="true" />
                <span>Xem chỉ đường Google Maps</span>
              </a>
            </li>
          </ul>
          <a href={isSubpage ? '#top' : '#trang-chu'} className="td-back-top">
            <ArrowUp size={15} aria-hidden="true" />
            <span>Lên đầu trang</span>
          </a>
        </div>
      </div>

      <div className="td-container td-footer__bottom">
        <p>
          © {BUSINESS.copyrightYear} {BUSINESS.brandName} – {BUSINESS.address}.
        </p>
        <p className="td-footer__disclaimer">
          Liên hệ {BUSINESS.phoneDisplay} để xác nhận xe còn sẵn và giá thuê cụ thể.
        </p>
      </div>
    </footer>
  );
}
