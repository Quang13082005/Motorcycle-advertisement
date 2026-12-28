import { useEffect, useRef, useState } from 'react';
import { Check, Compass, Cpu, MessageCircle, Phone, Users, X } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import { getPhotosForModel, type VehicleModel } from '../../data/vehicles';
import { Button } from './Button';
import { ResponsiveImage } from './ResponsiveImage';

interface ModelDetailModalProps {
  model: VehicleModel | null;
  onClose: () => void;
}

export function ModelDetailModal({ model, onClose }: ModelDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [photoIdx, setPhotoIdx] = useState(0);

  const photos = model ? getPhotosForModel(model.id) : [];
  const activePhoto = photos[photoIdx] ?? photos[0];

  useEffect(() => {
    setPhotoIdx(0);
  }, [model?.id]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (model && !dialog.open) {
      dialog.showModal();
    } else if (!model && dialog.open) {
      dialog.close();
    }
  }, [model]);

  return (
    <dialog
      ref={dialogRef}
      className="td-lightbox td-model-modal"
      aria-labelledby="td-model-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      {model && (
        <div className="td-model-modal__inner">
          <div className="td-lightbox__header">
            <div>
              <p className="td-lightbox__eyebrow">
                {model.brand} • {model.vehicleType} • Số lượng trong danh mục: {model.quantity} xe
              </p>
              <h3 id="td-model-modal-title" className="td-lightbox__title">
                {model.name} — {model.priceDisplay}
              </h3>
            </div>
            <button
              type="button"
              className="td-lightbox__close"
              onClick={onClose}
              aria-label="Đóng chi tiết dòng xe"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="td-model-modal__body">
            {activePhoto && (
              <div className="td-model-modal__gallery">
                <div className="td-model-modal__stage">
                  <ResponsiveImage
                    avifSrc={activePhoto.avifSrc}
                    webpSrc={activePhoto.webpSrc}
                    jpgSrc={activePhoto.jpgSrc}
                    alt={activePhoto.altText}
                    width={activePhoto.width}
                    height={activePhoto.height}
                    sizes="(max-width: 768px) 92vw, 440px"
                    priority
                    imgClassName="td-model-modal__img"
                  />
                  <span className="td-model-modal__photo-code">
                    Ảnh thực tế {activePhoto.code} • {activePhoto.colorTone}
                  </span>
                </div>

                {photos.length > 1 && (
                  <div className="td-model-modal__thumbs" role="group" aria-label="Chọn ảnh xe thực tế">
                    {photos.map((p, idx) => (
                      <button
                        key={p.id}
                        type="button"
                        className={`td-model-modal__thumb ${idx === photoIdx ? 'is-active' : ''}`}
                        onClick={() => setPhotoIdx(idx)}
                        aria-label={`Xem ảnh ${p.code}`}
                        aria-pressed={idx === photoIdx}
                      >
                        <img src={p.thumbWebpSrc} alt={p.altText} loading="lazy" />
                        <span>{p.code}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="td-model-modal__specs">
              <div className="td-model-modal__price-box">
                <div>
                  <span>Giá thuê tham khảo</span>
                  <strong>{model.priceDisplay}</strong>
                </div>
                <span className="td-model-modal__qty">Số lượng: {model.quantity} xe</span>
              </div>

              <div className="td-model-spec-block">
                <h4>
                  <Cpu size={16} aria-hidden="true" />
                  <span>Đặc điểm động cơ theo phiên bản</span>
                </h4>
                <p>{model.engineSummary}</p>
              </div>

              <div className="td-model-spec-block">
                <h4>
                  <Check size={16} aria-hidden="true" />
                  <span>Điểm mạnh thực tế</span>
                </h4>
                <ul>
                  {model.strengths.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>

              <div className="td-model-spec-block">
                <h4>
                  <Users size={16} aria-hidden="true" />
                  <span>Đối tượng khách hàng phù hợp</span>
                </h4>
                <p>{model.idealUsers}</p>
              </div>

              <div className="td-model-spec-block">
                <h4>
                  <Compass size={16} aria-hidden="true" />
                  <span>Hành trình phù hợp</span>
                </h4>
                <p>{model.recommendedRoutes}</p>
              </div>
            </div>
          </div>

          <div className="td-lightbox__footer">
            <p className="td-lightbox__note">
              Liên hệ để xác nhận xe còn sẵn và giá thuê. Làm hợp đồng tại {BUSINESS.address}.
            </p>
            <div className="td-lightbox__actions">
              <Button variant="primary" size="sm" href={BUSINESS.phoneHref} icon={<Phone size={16} />}>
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
                Chat Zalo
              </Button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
