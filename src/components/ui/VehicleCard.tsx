import { Expand, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import type { VehiclePhoto } from '../../data/vehicles';
import { useCardTilt } from '../../hooks/useMotionPreferences';
import { ResponsiveImage } from './ResponsiveImage';

interface VehicleCardProps {
  vehicle: VehiclePhoto;
  onInspect: (vehicle: VehiclePhoto) => void;
}

export function VehicleCard({ vehicle, onInspect }: VehicleCardProps) {
  const { tiltStyle, tiltHandlers } = useCardTilt(3.5);

  const title = vehicle.visualLabel;
  const badgeRight = vehicle.vehicleType ?? 'Xe máy thực tế';

  return (
    <article className="td-vehicle-card" style={tiltStyle} {...tiltHandlers}>
      <div className="td-vehicle-card__media">
        <ResponsiveImage
          avifSrc={vehicle.thumbAvifSrc}
          webpSrc={vehicle.thumbWebpSrc}
          jpgSrc={vehicle.thumbJpgSrc}
          alt={vehicle.altText}
          width={vehicle.width}
          height={vehicle.height}
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 370px"
          imgClassName="td-vehicle-card__img"
        />

        <div className="td-vehicle-card__top-bar">
          <span className="td-code-pill">Ảnh {vehicle.code}</span>
          <span className="td-meta-pill">{badgeRight}</span>
        </div>

        <button
          type="button"
          className="td-vehicle-card__zoom"
          onClick={() => onInspect(vehicle)}
          aria-label={`Phóng to xem ${title}`}
        >
          <Expand size={15} aria-hidden="true" />
          <span>Xem ảnh lớn</span>
        </button>
      </div>

      <div className="td-vehicle-card__body">
        <div className="td-vehicle-card__head">
          <h3 className="td-vehicle-card__title">{title}</h3>
          <span className="td-vehicle-card__tone">{vehicle.colorTone}</span>
        </div>

        <p className="td-vehicle-card__desc">{vehicle.photoSummary}</p>

        <div className="td-vehicle-card__footer">
          <p className="td-vehicle-card__price">{vehicle.priceDisplay}</p>
          <div className="td-vehicle-card__actions">
            <a
              className="td-chip-action td-chip-action--call"
              href={BUSINESS.phoneHref}
              aria-label={`Gọi hỏi thuê ${title}`}
            >
              <Phone size={15} aria-hidden="true" />
              <span>Gọi</span>
            </a>
            <a
              className="td-chip-action td-chip-action--zalo"
              href={BUSINESS.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Nhắn Zalo hỏi thuê ${title}`}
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
