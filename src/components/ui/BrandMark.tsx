import { BUSINESS } from '../../data/business';

interface BrandMarkProps {
  subtitle?: string;
  href?: string;
}

export function BrandMark({
  subtitle = 'Cho Thuê Xe Máy • Đà Nẵng',
  href = '#trang-chu',
}: BrandMarkProps) {
  return (
    <a href={href} className="td-wordmark" aria-label={`${BUSINESS.brandName} – Trang chủ`}>
      <img
        src="/images/brand/logo-mark.svg"
        alt=""
        width={40}
        height={40}
        className="td-wordmark__logo"
        aria-hidden="true"
      />
      <span className="td-wordmark__text">
        <span className="td-wordmark__brand">{BUSINESS.displayName}</span>
        <span className="td-wordmark__sub">{subtitle}</span>
      </span>
    </a>
  );
}
