import { Info, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { getPhotosForModel, type VehicleModel } from '../../data/vehicles';
import { useCardTilt } from '../../hooks/useMotionPreferences';
import { ResponsiveImage } from './ResponsiveImage';

interface ModelCardProps {
  model: VehicleModel;
  onSelectModel: (model: VehicleModel) => void;
}

export function ModelCard({ model, onSelectModel }: ModelCardProps) {
  const { tiltStyle, tiltHandlers } = useCardTilt(3);
  const photos = getPhotosForModel(model.id);
  const cover = photos[0];

  return (
    <article className="td-model-card" style={tiltStyle} {...tiltHandlers}>
      <div className="td-model-card__media">
        {cover && (
          <ResponsiveImage
            avifSrc={cover.thumbAvifSrc}
            webpSrc={cover.thumbWebpSrc}
            jpgSrc={cover.thumbJpgSrc}
            alt={cover.altText}
            width={cover.width}
            height={cover.height}
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 370px"
            imgClassName="td-model-card__img"
          />
        )}

        <div className="td-vehicle-card__top-bar">
          <span className="td-code-pill">
            {model.brand} • {model.vehicleType}
          </span>
          <span className="td-meta-pill">Số lượng: {model.quantity} xe</span>
        </div>

        <button
          type="button"
          className="td-vehicle-card__zoom"
          onClick={() => onSelectModel(model)}
          aria-label={`Xem thông số và chi tiết ${model.name}`}
        >
          <Info size={15} aria-hidden="true" />
          <span>Chi tiết xe</span>
        </button>
      </div>

      <div className="td-model-card__body">
        <div className="td-model-card__head">
          <h3 className="td-vehicle-card__title">{model.name}</h3>
          <span className="td-model-card__price">{model.priceDisplay}</span>
        </div>

        <p className="td-model-card__engine">{model.engineSummary}</p>

        <ul className="td-model-card__highlights">
          <li>
            <strong>Phù hợp:</strong> {model.idealUsers}
          </li>
          <li>
            <strong>Cung đường:</strong> {model.recommendedRoutes}
          </li>
        </ul>

        <p className="td-model-card__confirm-hint">
          Liên hệ để xác nhận xe còn sẵn và giá thuê.
        </p>

        <div className="td-model-card__footer">
          <button
            type="button"
            className="td-model-card__detail-btn"
            onClick={() => onSelectModel(model)}
          >
            Xem chi tiết ({photos.length} ảnh)
          </button>

          <div className="td-vehicle-card__actions">
            <a
              className="td-chip-action td-chip-action--call"
              href={BUSINESS.phoneHref}
              aria-label={`Gọi tư vấn thuê ${model.name}`}
            >
              <Phone size={15} aria-hidden="true" />
              <span>Gọi</span>
            </a>
            <a
              className="td-chip-action td-chip-action--zalo"
              href={BUSINESS.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat Zalo tư vấn thuê ${model.name}`}
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>Zalo</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
