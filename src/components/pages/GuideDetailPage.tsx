import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Clock,
  Compass,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BUSINESS } from '../../data/business';
import {
  GUIDE_ARTICLES,
  getGuideCoverPhoto,
  getGuideRecommendedModels,
  type GuideArticle,
} from '../../data/guides';
import { Button } from '../ui/Button';
import { ResponsiveImage } from '../ui/ResponsiveImage';

interface GuideDetailPageProps {
  guide: GuideArticle;
}

export function GuideDetailPage({ guide }: GuideDetailPageProps) {
  const cover = getGuideCoverPhoto(guide);
  const recommendedModels = getGuideRecommendedModels(guide);
  const currentIdx = GUIDE_ARTICLES.findIndex((g) => g.slug === guide.slug);
  const rotatedGuides =
    currentIdx >= 0
      ? [...GUIDE_ARTICLES.slice(currentIdx + 1), ...GUIDE_ARTICLES.slice(0, currentIdx)]
      : GUIDE_ARTICLES.filter((g) => g.slug !== guide.slug);
  const relatedGuides = rotatedGuides.slice(0, 3);
  const hubLinks = guide.hubLinks ?? [
    { label: 'Trang chủ Cho Thuê Xe Máy Tấn Đạt (199-201 Tôn Đức Thắng)', href: '/' },
    { label: 'Xem bảng giá 6 dòng xe & 19 ảnh thực tế', href: '/#xe-cho-thue' },
    { label: 'Quy định thuê xe & chính sách 2 CCCD miễn cọc', href: '/#quy-dinh' },
    { label: 'Bảng giá & hướng dẫn đón khách Bến xe / Sân bay / Ga', href: '/cam-nang/chon-xe-thu-tuc/' },
  ];

  return (
    <div id="top" className="td-guide-page">
      <section className="td-section td-section--dark td-guide-hero" aria-labelledby="td-guide-h1">
        <div className="td-container td-guide-hero__grid">
          <div className="td-guide-hero__copy">
            <nav className="td-breadcrumb" aria-label="Đường dẫn trang">
              <a href="/">Trang chủ</a>
              <ChevronRight size={14} aria-hidden="true" />
              <a href="/#cam-nang-cung-duong">Cẩm nang cung đường</a>
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page">{guide.shortTitle}</span>
            </nav>

            <p className="td-eyebrow td-eyebrow--dark">
              <span className="td-eyebrow__dot" aria-hidden="true" />
              <span>{guide.eyebrow}</span>
            </p>

            <h1 id="td-guide-h1" className="td-guide-hero__title">
              {guide.h1}
            </h1>

            <p className="td-guide-hero__lead">{guide.lead}</p>

            <div className="td-guide-hero__meta">
              <span>
                <Clock size={15} aria-hidden="true" />
                {guide.readingTime} • Cập nhật {guide.modifiedDate}
              </span>
              <span>
                <MapPin size={15} aria-hidden="true" />
                Xuất phát: 199-201 Tôn Đức Thắng, Liên Chiểu
              </span>
            </div>

            <div className="td-guide-hero__route">
              <Compass size={17} aria-hidden="true" />
              <div>
                <strong>Tuyến gợi ý</strong>
                <p>{guide.routeSummary}</p>
              </div>
            </div>

            <div className="td-guide-hero__actions">
              <Button variant="primary" size="md" href={BUSINESS.phoneHref} icon={<Phone size={17} />}>
                Gọi {BUSINESS.phoneDisplay}
              </Button>
              <Button
                variant="zalo"
                size="md"
                href={BUSINESS.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                icon={<MessageCircle size={17} />}
              >
                Chat Zalo đặt xe
              </Button>
              <Button variant="outlineLight" size="md" href="/#xe-cho-thue" icon={<ArrowLeft size={16} />}>
                Xem tất cả xe
              </Button>
            </div>
          </div>

          <figure className="td-guide-hero__media">
            <ResponsiveImage
              avifSrc={cover.avifSrc}
              webpSrc={cover.webpSrc}
              jpgSrc={cover.jpgSrc}
              alt={cover.altText}
              width={cover.width}
              height={cover.height}
              sizes="(max-width: 768px) 92vw, 540px"
              priority
              imgClassName="td-guide-hero__img"
            />
            <figcaption>
              Ảnh thực tế xe {cover.code} tại {BUSINESS.brandName} ({BUSINESS.openingHoursShort})
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="td-section td-section--light">
        <div className="td-container td-guide-layout">
          <article className="td-guide-article">
            {guide.sections.map((section) => (
              <section key={section.heading} className="td-guide-block">
                <h2>{section.heading}</h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                {section.bullets && (
                  <ul className="td-guide-block__list">
                    {section.bullets.map((item, idx) => (
                      <li key={idx}>
                        <Check size={16} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="td-guide-checklist" role="note">
              <h2>{guide.checklistTitle}</h2>
              <ul>
                {guide.checklistItems.map((item, idx) => (
                  <li key={idx}>
                    <Check size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <nav className="td-guide-hub-links" aria-label="Liên kết hữu ích về thuê xe máy Tấn Đạt">
              <h2>Xem nhanh thông tin thuê xe máy tại Tấn Đạt</h2>
              <ul>
                {hubLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>
                      <ArrowRight size={15} aria-hidden="true" />
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </article>

          <aside className="td-guide-sidebar" aria-label="Thông tin xe & liên hệ nhanh">
            <div className="td-guide-sidebar__card">
              <h3>Dòng xe phù hợp cho tuyến này</h3>
              <ul className="td-guide-models-list">
                {recommendedModels.map((model) => (
                  <li key={model.id}>
                    <div>
                      <strong>{model.name}</strong>
                      <span>
                        {model.vehicleType} • {model.quantity} xe
                      </span>
                    </div>
                    <span className="td-mono">{model.priceDisplay}</span>
                  </li>
                ))}
              </ul>
              <a href="/#xe-cho-thue" className="td-guide-sidebar__more">
                <span>Xem ảnh thực tế 6 dòng xe (19 xe)</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="td-guide-sidebar__card td-guide-sidebar__card--dark">
              <h3>Liên hệ Cho Thuê Xe Máy Tấn Đạt</h3>
              <p>
                Địa chỉ: {BUSINESS.address}. Mở cửa {BUSINESS.openingHoursDisplay}. Để 2 CCCD không
                cần đặt cọc tiền; để 1 CCCD cọc 1.000.000đ (xe số/côn) hoặc 2.000.000đ (xe ga).
              </p>
              <div className="td-guide-sidebar__actions">
                <Button
                  variant="primary"
                  size="md"
                  href={BUSINESS.phoneHref}
                  icon={<Phone size={16} />}
                  className="td-btn--full"
                >
                  Gọi {BUSINESS.phoneDisplay}
                </Button>
                <Button
                  variant="zalo"
                  size="md"
                  href={BUSINESS.zaloHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  icon={<MessageCircle size={16} />}
                  className="td-btn--full"
                >
                  Nhắn Zalo kiểm tra xe
                </Button>
                <Button
                  variant="outlineLight"
                  size="md"
                  href={BUSINESS.googleMapsDirectionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  icon={<ExternalLink size={15} />}
                  className="td-btn--full"
                >
                  Xem chỉ đường Google Maps
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="td-section td-section--light-soft" aria-labelledby="td-related-guides-title">
        <div className="td-container">
          <div className="td-guide-related__head">
            <h2 id="td-related-guides-title">Cẩm nang thuê xe &amp; cung đường khác tại Đà Nẵng</h2>
            <a href="/" className="td-guide-related__home">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Quay lại trang chủ</span>
            </a>
          </div>

          <div className="td-guide-related__grid">
            {relatedGuides.map((item) => (
              <a key={item.slug} href={item.path} className="td-guide-related__card">
                <span className="td-guide-related__eyebrow">{item.eyebrow}</span>
                <h3>{item.h1}</h3>
                <p>{item.routeSummary}</p>
                <span className="td-guide-related__cta">
                  Đọc bài viết <ArrowRight size={15} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
