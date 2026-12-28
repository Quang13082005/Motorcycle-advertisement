import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, Phone, X } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import type { VehiclePhoto } from '../../data/vehicles';
import { Button } from './Button';
import { ResponsiveImage } from './ResponsiveImage';

interface VehicleLightboxProps {
  vehicle: VehiclePhoto | null;
  totalCount: number;
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function VehicleLightbox({
  vehicle,
  totalCount,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: VehicleLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (vehicle && !dialog.open) {
      dialog.showModal();
    } else if (!vehicle && dialog.open) {
      dialog.close();
    }
  }, [vehicle]);

  useEffect(() => {
    if (!vehicle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [vehicle, onPrev, onNext]);

  return (
    <dialog
      ref={dialogRef}
      className="td-lightbox"
      aria-labelledby="td-lightbox-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      {vehicle && (
        <div className="td-lightbox__inner">
          <div className="td-lightbox__header">
            <div>
              <p className="td-lightbox__eyebrow">
                Ảnh xe thực tế {vehicle.code} • {currentIndex + 1}/{totalCount} •{' '}
                {vehicle.priceDisplay}
              </p>
              <h3 id="td-lightbox-title" className="td-lightbox__title">
                {vehicle.visualLabel} — {vehicle.colorTone}
              </h3>
            </div>
            <button
              type="button"
              className="td-lightbox__close"
              onClick={onClose}
              aria-label="Đóng cửa sổ xem ảnh"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="td-lightbox__stage">
            <button
              type="button"
              className="td-lightbox__nav td-lightbox__nav--prev"
              onClick={onPrev}
              aria-label="Xem ảnh xe trước"
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>

            <ResponsiveImage
              avifSrc={vehicle.avifSrc}
              webpSrc={vehicle.webpSrc}
              jpgSrc={vehicle.jpgSrc}
              alt={vehicle.altText}
              width={vehicle.width}
              height={vehicle.height}
              sizes="(max-width: 768px) 94vw, 860px"
              priority
              className="td-lightbox__picture"
              imgClassName="td-lightbox__img"
            />

            <button
              type="button"
              className="td-lightbox__nav td-lightbox__nav--next"
              onClick={onNext}
              aria-label="Xem ảnh xe tiếp theo"
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </div>

          <div className="td-lightbox__footer">
            <p className="td-lightbox__note">
              {vehicle.photoSummary} Liên hệ để xác nhận xe còn sẵn và giá thuê.
            </p>
            <div className="td-lightbox__actions">
              <Button
                variant="primary"
                size="sm"
                href={BUSINESS.phoneHref}
                icon={<Phone size={16} />}
              >
                Gọi {BUSINESS.phoneDisplay}
              </Button>
              <Button
                variant="zalo"
                size="sm"
                href={BUSINESS.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                icon={<MessageCircle size={16} />}
              >
                Nhắn Zalo
              </Button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
