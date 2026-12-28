import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResponsiveImageProps {
  avifSrc: string;
  webpSrc: string;
  jpgSrc: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}

export function ResponsiveImage({
  avifSrc,
  webpSrc,
  jpgSrc,
  alt,
  width,
  height,
  sizes = '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px',
  priority = false,
  className = '',
  imgClassName = '',
}: ResponsiveImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`td-img-fallback ${className}`.trim()} role="img" aria-label={alt}>
        <ImageOff size={28} aria-hidden="true" />
        <span>Không thể tải ảnh xe</span>
      </div>
    );
  }

  return (
    <picture className={`td-picture ${className}`.trim()}>
      <source srcSet={avifSrc} type="image/avif" sizes={sizes} />
      <source srcSet={webpSrc} type="image/webp" sizes={sizes} />
      <img
        src={jpgSrc}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onError={() => setFailed(true)}
        className={`td-img ${imgClassName}`.trim()}
      />
    </picture>
  );
}
