import type { ReactNode } from 'react';

export interface ChipProps {
  children: ReactNode;
  tone?: 'default' | 'sage' | 'rose' | 'olive';
  className?: string;
}

const CHIP_TONES: Record<NonNullable<ChipProps['tone']>, string> = {
  default: 'border-rule bg-paper-alt text-ink',
  sage: 'border-deep-sage/50 bg-sage/20 text-ink',
  rose: 'border-rose/60 bg-rose/20 text-ink',
  olive: 'border-olive/50 bg-paper-tint/70 text-ink',
};

export function Chip({ children, tone = 'default', className = '' }: ChipProps) {
  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2.5 py-0.5 font-sans text-xs font-medium tracking-wide ${CHIP_TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
