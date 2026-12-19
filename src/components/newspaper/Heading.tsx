import type { ReactNode } from 'react';

export interface HeadingProps {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p';
  variant?: 'masthead' | 'headline' | 'subhead' | 'deck';
  id?: string;
  tabIndex?: number;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<NonNullable<HeadingProps['variant']>, string> = {
  masthead:
    'font-display font-extrabold tracking-tight text-ink leading-[1.02] text-4xl sm:text-5xl md:text-6xl',
  headline:
    'font-display font-bold tracking-tight text-ink leading-[1.12] text-2xl sm:text-3xl md:text-4xl',
  subhead:
    'font-serif font-semibold text-ink leading-[1.25] text-xl sm:text-2xl',
  deck:
    'font-serif italic text-ink-soft leading-[1.45] text-lg sm:text-xl max-w-measure',
};

export function Heading({
  as: Tag = 'h2',
  variant = 'headline',
  id,
  tabIndex,
  className = '',
  children,
}: HeadingProps) {
  return (
    <Tag
      id={id}
      tabIndex={tabIndex}
      className={`focus-ink ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </Tag>
  );
}
