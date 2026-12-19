import type { ReactNode } from 'react';

export interface KickerProps {
  children: ReactNode;
  tone?: 'default' | 'sage' | 'rose' | 'brown';
  className?: string;
}

const TONE_CLASSES: Record<NonNullable<KickerProps['tone']>, string> = {
  default: 'text-ink-soft',
  sage: 'text-deep-sage',
  rose: 'text-rose',
  brown: 'text-brown',
};

export function Kicker({
  children,
  tone = 'default',
  className = '',
}: KickerProps) {
  return (
    <p
      className={`font-sans text-xs font-semibold uppercase tracking-[0.16em] ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </p>
  );
}
