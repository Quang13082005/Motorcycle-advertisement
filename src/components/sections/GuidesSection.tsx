import { ArrowRight, BookOpen, Clock, Compass } from 'lucide-react';
import {
  GUIDE_ARTICLES,
  getGuideCoverPhoto,
  getGuideRecommendedModels,
} from '../../data/guides';
import { useScrollReveal } from '../../hooks/useMotionPreferences';
import { ResponsiveImage } from '../ui/ResponsiveImage';
import { SectionHeading } from '../ui/SectionHeading';

export function GuidesSection() {
  const { ref, revealed } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="cam-nang-cung-duong"
      ref={ref}
      className={`td-section td-section--dark-elevated td-reveal ${revealed ? 'is-revealed' : ''}`}
      aria-labelledby="td-guides-title"
    >
      <div className="td-container">
        <SectionHeading
          headingId="td-guides-title"
          theme="dark"
          eyebrow="Cẩm nang du lịch bằng xe máy"
          title="Hướng dẫn chọn xe, cung đường, ăn uống & lưu trú Đà Nẵng"
          description="Chia sẻ kinh nghiệm thực tế khi xuất phát từ 199-201 Tôn Đức Thắng (đối diện cổng chính Bến xe Trung tâm Đà Nẵng) đi Đèo Hải Vân, Bà Nà Hills, Bán đảo Sơn Trà, Biển Mỹ Khê, Hội An cùng lộ trình ăn uống và chọn khu vực nghỉ ngơi."
        />

        <div className="td-guides-grid">
          {GUIDE_ARTICLES.map((guide) => {
            const cover = getGuideCoverPhoto(guide);
            const models = getGuideRecommendedModels(guide);

            return (
              <article key={guide.slug} className="td-guide-card">
                <a href={guide.path} className="td-guide-card__media" aria-label={guide.h1}>
                  <ResponsiveImage
                    avifSrc={cover.thumbAvifSrc}
                    webpSrc={cover.thumbWebpSrc}
                    jpgSrc={cover.thumbJpgSrc}
                    alt={cover.altText}
                    width={cover.width}
                    height={cover.height}
                    sizes="(max-width: 768px) 92vw, 560px"
                    imgClassName="td-guide-card__img"
                  />
                  <span className="td-guide-card__badge">
                    <BookOpen size={13} aria-hidden="true" />
                    <span>{guide.eyebrow}</span>
                  </span>
                </a>

                <div className="td-guide-card__body">
                  <div className="td-guide-card__meta">
                    <span>
                      <Clock size={14} aria-hidden="true" />
                      {guide.readingTime}
                    </span>
                    <span>
                      <Compass size={14} aria-hidden="true" />
                      {models.slice(0, 3).map((m) => m.name).join(' • ')}
                    </span>
                  </div>

                  <h3 className="td-guide-card__title">
                    <a href={guide.path}>{guide.h1}</a>
                  </h3>

                  <p className="td-guide-card__lead">{guide.lead}</p>

                  <p className="td-guide-card__route">
                    <strong>Lộ trình:</strong> {guide.routeSummary}
                  </p>

                  <div className="td-guide-card__footer">
                    <a href={guide.path} className="td-guide-card__link">
                      <span>Đọc hướng dẫn chi tiết</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
