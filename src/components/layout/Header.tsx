import { useEffect, useRef, useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { BUSINESS, NAV_ITEMS } from '../../data/business';
import { Button } from '../ui/Button';

export function Header() {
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
          <a href="#trang-chu" className="td-wordmark" aria-label="Cho Thuê Xe Máy Tấn Đạt – Trang chủ">
            <span className="td-wordmark__mark" aria-hidden="true">TĐ</span>
            <span className="td-wordmark__text">
              <span className="td-wordmark__brand">{BUSINESS.displayName}</span>
              <span className="td-wordmark__sub">Cho Thuê Xe Máy • Đà Nẵng</span>
            </span>
          </a>

          <nav className="td-nav" aria-label="Điều hướng chính">
            <ul className="td-nav__list">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a className="td-nav__link" href={item.href}>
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
            <Button variant="primary" size="sm" href="#lien-he">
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
          <span className="td-wordmark__brand">{BUSINESS.brandName}</span>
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
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Liên kết nhanh trên di động">
          <ul className="td-drawer__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  className="td-drawer__link"
                  href={item.href}
                  onClick={closeMenu}
                  tabIndex={menuOpen ? 0 : -1}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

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
      </aside>
    </>
  );
}
