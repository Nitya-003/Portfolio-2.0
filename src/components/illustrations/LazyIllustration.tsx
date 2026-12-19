import { useEffect, useRef, useState, type ReactNode } from 'react';

export interface LazyIllustrationProps {
  children: ReactNode;
  minHeight?: string;
  className?: string;
}

/**
 * Defers mounting below-the-fold SVG illustrations until near the viewport
 * while reserving vertical space to avoid layout shift.
 */
export function LazyIllustration({
  children,
  minHeight = '9rem',
  className = '',
}: LazyIllustrationProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (visible) return;
    const el = hostRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '220px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      ref={hostRef}
      style={visible ? undefined : { minHeight }}
      className={className}
    >
      {visible ? children : null}
    </div>
  );
}
