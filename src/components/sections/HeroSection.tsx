import { useEffect, useState } from 'react';
import { ArrowDown, MapPin, MessageCircle, Phone, Sparkles } from 'lucide-react';
import { BUSINESS, HERO_CONTENT } from '../../data/business';
import { HERO_FEATURED_PHOTOS, TOTAL_INVENTORY_COUNT, VEHICLE_MODELS } from '../../data/vehicles';
import { useCardTilt, usePrefersReducedMotion } from '../../hooks/useMotionPreferences';
import { Button } from '../ui/Button';
import { ResponsiveImage } from '../ui/ResponsiveImage';

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [parallaxY, setParallaxY] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const { tiltStyle, tiltHandlers } = useCardTilt(3);

  const featured = HERO_FEATURED_PHOTOS[activeIndex] ?? HERO_FEATURED_PHOTOS[0];

  useEffect(() => {
    if (reducedMotion) {
      setParallaxY(0);
      return;
    }
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY * 0.12, 42);
        setParallaxY(y);
        raf = 0;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  return (
    <section id="trang-chu" className="td-hero" aria-labelledby="td-hero-title">
      <div
        className="td-hero__backdrop"
        aria-hidden="true"
        style={reducedMotion ? undefined : { transform: `translate3d(0, ${parallaxY * 0.5}px, 0)` }}
      />
      <div className="td-hero__grid-lines" aria-hidden="true" />

      <div className="td-container td-hero__layout">
        <div className="td-hero__copy">
          <div className="td-hero__badge">
            <MapPin size={14} aria-hidden="true" />
            <span>{HERO_CONTENT.eyebrow}</span>
          </div>

          <h1 id="td-hero-title" className="td-hero__title">
            {HERO_CONTENT.headline}
          </h1>

          <p className="td-hero__slogan">{HERO_CONTENT.slogan}</p>

          <p className="td-hero__desc">{HERO_CONTENT.description}</p>

          <div className="td-hero__cta-group">
            <Button
              variant="primary"
              size="lg"
              href={BUSINESS.phoneHref}
              icon={<Phone size={18} />}
            >
              {HERO_CONTENT.ctaCall}
            </Button>
            <Button
              variant="zalo"
              size="lg"
              href={BUSINESS.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              icon={<MessageCircle size={18} />}
            >
              {HERO_CONTENT.ctaZalo}
            </Button>
            <Button
              variant="outlineLight"
              size="lg"
              href="#xe-cho-thue"
              icon={<ArrowDown size={18} />}
            >
              {HERO_CONTENT.ctaExplore}
            </Button>
          </div>

          <dl className="td-hero__facts">
            <div className="td-hero__fact">
              <dt>Danh mục xe</dt>
              <dd>{VEHICLE_MODELS.length} dòng xe • {TOTAL_INVENTORY_COUNT} xe</dd>
            </div>
            <div className="td-hero__fact">
              <dt>Giá thuê theo ngày</dt>
              <dd>100.000–180.000đ/ngày</dd>
            </div>
            <div className="td-hero__fact">
              <dt>Địa chỉ cửa hàng</dt>
              <dd>199-201 Tôn Đức Thắng (đối diện bến xe)</dd>
            </div>
          </dl>
        </div>

        <div className="td-hero__stage">
          <div
            className="td-hero__stage-plate"
            aria-hidden="true"
            style={reducedMotion ? undefined : { transform: `translate3d(0, ${-parallaxY * 0.35}px, 0)` }}
          />
          <figure className="td-hero__frame" style={tiltStyle} {...tiltHandlers}>
            <div className="td-hero__frame-bar">
              <span className="td-hero__frame-tag">
                <Sparkles size={13} aria-hidden="true" />
                <span>{featured.confirmedModelName ?? featured.visualLabel} • {featured.code}</span>
              </span>
              <span className="td-hero__frame-tone">{featured.priceDisplay}</span>
            </div>

            <div className="td-hero__media">
              <ResponsiveImage
                avifSrc={featured.avifSrc}
                webpSrc={featured.webpSrc}
                jpgSrc={featured.jpgSrc}
                alt={featured.altText}
                width={featured.width}
                height={featured.height}
                sizes="(max-width: 768px) 92vw, 560px"
                priority
                imgClassName="td-hero__img"
              />
            </div>

            <figcaption className="td-hero__caption">
              <span>{featured.colorTone} • Ảnh xe thực tế tại 199-201 Tôn Đức Thắng</span>
              <div className="td-hero__switcher" role="group" aria-label="Chọn ảnh xe nổi bật">
                {HERO_FEATURED_PHOTOS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`td-hero__dot ${idx === activeIndex ? 'is-active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Xem ảnh xe nổi bật ${item.code}`}
                    aria-pressed={idx === activeIndex}
                  >
                    {item.code}
                  </button>
                ))}
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
