import type { ReactNode } from 'react';

export interface CaptionProps {
  children: ReactNode;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

const ALIGN_CLASSES: Record<NonNullable<CaptionProps['align']>, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

export function Caption({
  children,
  align = 'left',
  className = '',
}: CaptionProps) {
  return (
    <figcaption
      className={`mt-1.5 font-hand text-lg leading-snug text-ink-soft ${ALIGN_CLASSES[align]} ${className}`}
    >
      {children}
    </figcaption>
  );
}
