import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { MOTION_CONFIG } from '@/config/motion';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useMotionControl } from '@/hooks/useMotionControl';

export interface TiltFrameProps {
  children: ReactNode;
  className?: string;
}

/**
 * Desktop-only subtle cursor tilt using transform only (no 3D perspective/reflow).
 */
export function TiltFrame({ children, className = '' }: TiltFrameProps) {
  const { shouldAnimate } = useMotionControl();
  const isDesktopFine = useMediaQuery('(pointer: fine) and (min-width: 768px)');
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const [tilt, setTilt] = useState({ rotate: 0, x: 0, y: 0 });

  const enabled = shouldAnimate && isDesktopFine;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!enabled || rafRef.current) return;
    const clientX = event.clientX;
    const clientY = event.clientY;
    const target = containerRef.current;

    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const nx = ((clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;

      setTilt({
        rotate: nx * MOTION_CONFIG.interactive.tiltMaxDeg,
        x: nx * MOTION_CONFIG.interactive.tiltShiftPx,
        y: ny * MOTION_CONFIG.interactive.tiltShiftPx,
      });
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    setTilt({ rotate: 0, x: 0, y: 0 });
  };

  if (!enabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotate: tilt.rotate, x: tilt.x, y: tilt.y }}
      transition={{ type: 'spring', stiffness: 220, damping: 22 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
