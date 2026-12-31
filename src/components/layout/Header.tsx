import { useEffect, useRef, useState } from 'react';
import {
  Bike,
  ChevronRight,
  Clock,
  Compass,
  ExternalLink,
  FileText,
  Home,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  PhoneCall,
  X,
} from 'lucide-react';
import { BUSINESS, NAV_ITEMS } from '../../data/business';
import { BrandMark } from '../ui/BrandMark';
import { Button } from '../ui/Button';

const DRAWER_META: Record<string, { subtitle: string; icon: typeof Home }> = {
  '#trang-chu': { subtitle: 'Tổng quan dịch vụ tại Đà Nẵng', icon: Home },
  '#xe-cho-thue': { subtitle: '6 dòng xe từ 100.000đ/ngày', icon: Bike },
  '#gioi-thieu': { subtitle: 'Thông tin cửa hàng & ưu điểm', icon: Compass },
  '#quy-dinh': { subtitle: 'CCCD, bằng lái & mức cọc', icon: FileText },
  '#cam-nang-cung-duong': { subtitle: 'Đèo Hải Vân, Bà Nà, Sơn Trà, Hội An', icon: Compass },
  '#lien-he': { subtitle: '199-201 Tôn Đức Thắng • Zalo', icon: PhoneCall },
};

interface HeaderProps {
  isSubpage?: boolean;
}

export function Header({ isSubpage = false }: HeaderProps) {
  const resolveHref = (href: string) => (isSubpage && href.startsWith('#') ? `/${href}` : href);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`td-header ${scrolled ? 'td-header--scrolled' : ''}`}>
        <div className="td-container td-header__inner">
          <BrandMark href={isSubpage ? '/' : '#trang-chu'} />

          <nav className="td-nav" aria-label="Điều hướng chính">
            <ul className="td-nav__list">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a className="td-nav__link" href={resolveHref(item.href)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="td-header__actions">
            <a
              href={BUSINESS.phoneHref}
              className="td-header__phone"
              aria-label={`Gọi ngay ${BUSINESS.phoneDisplay}`}
            >
              <Phone size={15} aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
            <Button variant="primary" size="sm" href={resolveHref('#lien-he')}>
              Liên hệ thuê xe
            </Button>
            <button
              ref={menuBtnRef}
              type="button"
              className="td-menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="td-mobile-drawer"
              aria-label={menuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer rendered outside backdrop-filter header */}
      <div
        className={`td-drawer-backdrop ${menuOpen ? 'is-open' : ''}`}
        onClick={closeMenu}
        aria-hidden={!menuOpen}
      />
      <aside
        id="td-mobile-drawer"
        className={`td-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-label="Menu điều hướng di động"
        aria-hidden={!menuOpen}
      >
        <div className="td-drawer__head">
          <span className="td-drawer__brand">
            <img
              src="/images/brand/logo-mark.svg"
              alt=""
              width={36}
              height={36}
              className="td-wordmark__logo"
              aria-hidden="true"
            />
            <span className="td-wordmark__text">
              <span className="td-wordmark__brand">{BUSINESS.displayName}</span>
              <span className="td-wordmark__sub">Cho Thuê Xe Máy • Đà Nẵng</span>
            </span>
          </span>
          <button
            type="button"
            className="td-menu-toggle"
            onClick={() => {
              closeMenu();
              menuBtnRef.current?.focus();
            }}
            aria-label="Đóng menu"
            tabIndex={menuOpen ? 0 : -1}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Liên kết nhanh trên di động">
          <p className="td-drawer__section-label">Điều hướng nhanh</p>
          <ul className="td-drawer__list">
            {NAV_ITEMS.map((item) => {
              const meta = DRAWER_META[item.href] ?? { subtitle: item.label, icon: ChevronRight };
              const IconComp = meta.icon;
              return (
                <li key={item.href}>
                  <a
                    className="td-drawer__link"
                    href={resolveHref(item.href)}
                    onClick={closeMenu}
                    tabIndex={menuOpen ? 0 : -1}
                  >
                    <span className="td-drawer__link-icon" aria-hidden="true">
                      <IconComp size={16} />
                    </span>
                    <span className="td-drawer__link-text">
                      <span className="td-drawer__link-title">{item.label}</span>
                      <span className="td-drawer__link-sub">{meta.subtitle}</span>
                    </span>
                    <ChevronRight size={16} className="td-drawer__link-arrow" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="td-drawer__quick">
            <a
              className="td-drawer__quick-chip"
              href={resolveHref('#quy-trinh')}
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              Quy trình 4 bước
            </a>
            <a
              className="td-drawer__quick-chip"
              href={resolveHref('#hoi-dap')}
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              Câu hỏi thường gặp
            </a>
          </div>
        </nav>

        <div className="td-drawer__footer">
          <div className="td-drawer__store">
            <p className="td-drawer__store-row">
              <MapPin size={15} aria-hidden="true" />
              <span>{BUSINESS.address}</span>
            </p>
            <p className="td-drawer__store-row">
              <Clock size={15} aria-hidden="true" />
              <span>Mở cửa: {BUSINESS.openingHoursDisplay}</span>
            </p>
            <a
              href={BUSINESS.googleMapsDirectionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="td-drawer__map-link"
              tabIndex={menuOpen ? 0 : -1}
            >
              <span>Xem chỉ đường Google Maps</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>

          <div className="td-drawer__cta">
            <Button
              variant="primary"
              size="md"
              href={BUSINESS.phoneHref}
              icon={<Phone size={17} />}
              tabIndex={menuOpen ? 0 : -1}
            >
              Gọi {BUSINESS.phoneDisplay}
            </Button>
            <Button
              variant="zalo"
              size="md"
              href={BUSINESS.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              icon={<MessageCircle size={17} />}
              tabIndex={menuOpen ? 0 : -1}
            >
              Chat qua Zalo
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
}
