import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { MOTION_CONFIG } from '@/config/motion';
import { useMotionControl } from '@/hooks/useMotionControl';
import { Kicker } from './Kicker';

export interface ClippingProps {
  kicker?: string;
  title?: string;
  headingAs?: 'h2' | 'h3';
  tilt?: 'left' | 'right' | 'none';
  className?: string;
  children: ReactNode;
}

const TILT_CLASSES: Record<NonNullable<ClippingProps['tilt']>, string> = {
  left: 'md:-rotate-[0.85deg] md:hover:rotate-0 md:focus-within:rotate-0 md:hover:-translate-y-1 md:focus-within:-translate-y-1',
  right:
    'md:rotate-[0.85deg] md:hover:rotate-0 md:focus-within:rotate-0 md:hover:-translate-y-1 md:focus-within:-translate-y-1',
  none: 'md:hover:-translate-y-0.5 md:focus-within:-translate-y-0.5',
};

export function Clipping({
  kicker,
  title,
  headingAs: TitleTag = 'h3',
  tilt = 'left',
  className = '',
  children,
}: ClippingProps) {
  const { shouldAnimate } = useMotionControl();

  const inner = (
    <div className="clipping-torn bg-paper-alt px-5 py-5 shadow-clipping border border-rule transition-shadow duration-200 hover:shadow-sheet focus-within:shadow-sheet">
      <div
        aria-hidden="true"
        className="mx-auto mb-3 h-2 w-12 -mt-2 bg-rose/35 border border-rose/40"
      />
      {kicker ? <Kicker className="mb-1">{kicker}</Kicker> : null}
      {title ? (
        <TitleTag className="font-serif text-lg font-bold leading-snug text-ink mb-2">
          {title}
        </TitleTag>
      ) : null}
      <div className="font-sans text-sm leading-relaxed text-ink-soft">
        {children}
      </div>
    </div>
  );

  if (!shouldAnimate) {
    return (
      <aside className={`relative transition-transform duration-150 ${TILT_CLASSES[tilt]} ${className}`}>
        {inner}
      </aside>
    );
  }

  return (
    <motion.aside
      initial={{ opacity: 0.25, scale: 0.985 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: MOTION_CONFIG.durations.clippingHover }}
      className={`relative transition-transform duration-200 ${TILT_CLASSES[tilt]} ${className}`}
    >
      {inner}
    </motion.aside>
  );
}
