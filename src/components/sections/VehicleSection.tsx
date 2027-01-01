import { useMemo, useState } from 'react';
import { Info, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import {
  TOTAL_INVENTORY_COUNT,
  VEHICLE_MODELS,
  VEHICLE_PHOTOS,
  VEHICLE_TYPE_FILTERS,
  type VehicleModel,
  type VehiclePhoto,
  type VehicleType,
} from '../../data/vehicles';
import { useScrollReveal } from '../../hooks/useMotionPreferences';
import { Button } from '../ui/Button';
import { ModelCard } from '../ui/ModelCard';
import { ModelDetailModal } from '../ui/ModelDetailModal';
import { SectionHeading } from '../ui/SectionHeading';
import { VehicleCard } from '../ui/VehicleCard';
import { VehicleLightbox } from '../ui/VehicleLightbox';

export function VehicleSection() {
  const { ref, revealed } = useScrollReveal<HTMLElement>();
  const [selectedType, setSelectedType] = useState<'ALL' | VehicleType>('ALL');
  const [selectedModel, setSelectedModel] = useState<VehicleModel | null>(null);
  const [activeVehicleId, setActiveVehicleId] = useState<string | null>(null);

  const visibleModels = useMemo(() => {
    if (selectedType === 'ALL') return VEHICLE_MODELS;
    return VEHICLE_MODELS.filter((m) => m.vehicleType === selectedType);
  }, [selectedType]);

  const visibleCount = useMemo(
    () => visibleModels.reduce((sum, m) => sum + m.quantity, 0),
    [visibleModels],
  );

  const visiblePhotos = useMemo(() => {
    if (selectedType === 'ALL') return VEHICLE_PHOTOS;
    return VEHICLE_PHOTOS.filter((p) => p.vehicleType === selectedType);
  }, [selectedType]);

  const activeIndex = useMemo(
    () => visiblePhotos.findIndex((item) => item.id === activeVehicleId),
    [visiblePhotos, activeVehicleId],
  );
  const activeVehicle: VehiclePhoto | null =
    activeIndex >= 0 ? visiblePhotos[activeIndex] : null;

  const handlePrev = () => {
    if (activeIndex < 0 || visiblePhotos.length === 0) return;
    const prevIdx = (activeIndex - 1 + visiblePhotos.length) % visiblePhotos.length;
    setActiveVehicleId(visiblePhotos[prevIdx].id);
  };

  const handleNext = () => {
    if (activeIndex < 0 || visiblePhotos.length === 0) return;
    const nextIdx = (activeIndex + 1) % visiblePhotos.length;
    setActiveVehicleId(visiblePhotos[nextIdx].id);
  };

  return (
    <section
      id="xe-cho-thue"
      ref={ref}
      className={`td-section td-section--dark-elevated td-reveal ${revealed ? 'is-revealed' : ''}`}
      aria-labelledby="td-vehicles-title"
    >
      <div className="td-container">
        <div className="td-vehicles__top">
          <SectionHeading
            headingId="td-vehicles-title"
            theme="dark"
            eyebrow={`Danh mục ${VEHICLE_MODELS.length} dòng xe • ${TOTAL_INVENTORY_COUNT} xe có hình thực tế`}
            title="Các dòng xe và bảng giá tham khảo theo ngày"
            description="Bảng giá thuê tính theo đơn vị VNĐ/ngày cho 6 dòng xe Honda và Yamaha có hình ảnh thực tế tại cửa hàng. Nhấn vào từng dòng xe để xem đặc điểm động cơ, điểm mạnh, cung đường phù hợp và ảnh xe."
          />

          <div className="td-vehicles__notice" role="note">
            <Info size={18} aria-hidden="true" />
            <p>
              <strong>Lưu ý giá thuê:</strong> Đối với dòng xe có nhiều mức giá theo phiên bản
              (Vision, Air Blade, Sirius), trang hiển thị khoảng giá chung theo ngày.{' '}
              <strong>Liên hệ để xác nhận xe còn sẵn và giá thuê.</strong>
            </p>
          </div>
        </div>

        <div className="td-filter-bar" role="group" aria-label="Lọc theo loại xe">
          {VEHICLE_TYPE_FILTERS.map((type) => {
            const count =
              type === 'ALL'
                ? TOTAL_INVENTORY_COUNT
                : VEHICLE_MODELS.filter((m) => m.vehicleType === type).reduce(
                    (s, m) => s + m.quantity,
                    0,
                  );
            return (
              <button
                key={type}
                type="button"
                className={`td-filter-chip ${selectedType === type ? 'is-active' : ''}`}
                onClick={() => setSelectedType(type)}
                aria-pressed={selectedType === type}
              >
                {type === 'ALL' ? `Tất cả (${count} xe)` : `${type} (${count} xe)`}
              </button>
            );
          })}
        </div>

        <p className="td-catalog-summary">
          Đang hiển thị <strong>{visibleModels.length} dòng xe</strong> ({visibleCount} xe trong
          danh mục).
        </p>

        <div className="td-price-table-wrap" aria-label="Bảng giá tổng hợp thuê xe máy theo ngày">
          <table className="td-price-table">
            <thead>
              <tr>
                <th scope="col">Dòng xe</th>
                <th scope="col">Loại xe</th>
                <th scope="col">Số lượng</th>
                <th scope="col">Giá thuê / ngày</th>
                <th scope="col">Đặt cọc (2 CCCD / 1 CCCD)</th>
                <th scope="col">Cung đường phù hợp</th>
              </tr>
            </thead>
            <tbody>
              {VEHICLE_MODELS.map((model) => {
                const oneIdDeposit =
                  model.vehicleType === 'Xe tay ga' ? '2.000.000đ' : '1.000.000đ';
                return (
                  <tr key={model.id}>
                    <th scope="row">{model.name}</th>
                    <td>{model.vehicleType}</td>
                    <td>{model.quantity} xe</td>
                    <td className="td-mono td-price-table__rate">{model.priceDisplay}</td>
                    <td>0đ (2 CCCD) / {oneIdDeposit} (1 CCCD)</td>
                    <td>{model.recommendedRoutes}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="td-vehicle-grid">
          {visibleModels.map((model) => (
            <ModelCard
              key={model.id}
              model={model}
              onSelectModel={(m) => setSelectedModel(m)}
            />
          ))}
        </div>

        <div className="td-gallery-block">
          <div className="td-gallery-block__head">
            <div>
              <p className="td-eyebrow td-eyebrow--dark">
                <span className="td-eyebrow__dot" aria-hidden="true" />
                <span>Hình ảnh xe thực tế ({visiblePhotos.length} ảnh)</span>
              </p>
              <h3 className="td-gallery-block__title">
                Quan sát ngoại quan xe tại cửa hàng
              </h3>
            </div>
            <p className="td-gallery-block__sub">
              Nhấn vào từng ảnh để phóng to và gửi mã ảnh (ví dụ #05, #17) qua Zalo 0931 981 789.
            </p>
          </div>

          <div className="td-vehicle-grid">
            {visiblePhotos.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onInspect={(v) => setActiveVehicleId(v.id)}
              />
            ))}
          </div>
        </div>

        <div className="td-vehicles__cta-banner">
          <div>
            <h3>Liên hệ để xác nhận xe còn sẵn và giá thuê</h3>
            <p>
              Gọi trực tiếp hoặc nhắn Zalo 0931 981 789 kèm dòng xe hoặc mã ảnh bạn quan tâm để
              được Cho Thuê Xe Máy Tấn Đạt kiểm tra nhanh tình trạng xe tại 199-201 Tôn Đức Thắng
              (đối diện cổng chính bến xe).
            </p>
          </div>
          <div className="td-vehicles__cta-actions">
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
              Chat Zalo
            </Button>
          </div>
        </div>
      </div>

      <ModelDetailModal
        model={selectedModel}
        onClose={() => setSelectedModel(null)}
      />

      <VehicleLightbox
        vehicle={activeVehicle}
        totalCount={visiblePhotos.length}
        currentIndex={activeIndex}
        onClose={() => setActiveVehicleId(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
