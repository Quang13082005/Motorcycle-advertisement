import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export function useCanHoverFinePointer(): boolean {
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setCanHover(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setCanHover(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return canHover;
}

/**
 * Scroll reveal an toàn: nội dung luôn hiển thị mặc định nếu trình duyệt không hỗ trợ
 * IntersectionObserver hoặc JS bị gián đoạn; chỉ áp dụng animation vào khi có observer.
 */
export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [revealed, setRevealed] = useState(true);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const shouldReveal = () => {
      const rect = el.getBoundingClientRect();
      return rect.top <= window.innerHeight * 1.02;
    };

    if (shouldReveal()) {
      setRevealed(true);
      return;
    }

    setRevealed(false);

    let observer: IntersectionObserver | null = null;
    const revealNow = () => {
      setRevealed(true);
      observer?.disconnect();
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };

    const onScrollOrResize = () => {
      if (shouldReveal()) {
        revealNow();
      }
    };

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.intersectionRatio > 0 || shouldReveal()) {
            revealNow();
            break;
          }
        }
      },
      // threshold: 0 ensures tall mobile sections trigger as soon as 1px enters the viewport
      { threshold: 0, rootMargin: '100px 0px 100px 0px' },
    );

    observer.observe(el);
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [reducedMotion]);

  return { ref, revealed };
}

/**
 * Subtle 3D mouse-follow tilt trên desktop có chuột chính xác và không bật reduced-motion.
 */
export function useCardTilt(maxDeg = 5) {
  const canHover = useCanHoverFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const [style, setStyle] = useState<CSSProperties | undefined>(undefined);
  const frameRef = useRef<number | null>(null);

  const enabled = canHover && !reducedMotion;

  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!enabled) return;
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = px * maxDeg * 2;
    const rotateX = -py * maxDeg * 2;

    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      setStyle({
        transform: `perspective(960px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -4px, 0)`,
      });
    });
  };

  const onMouseLeave = () => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    setStyle(undefined);
  };

  useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return {
    tiltStyle: style,
    tiltHandlers: enabled ? { onMouseMove, onMouseLeave } : {},
  };
}
