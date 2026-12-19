import type { ReactNode } from 'react';

export interface DropCapProps {
  children: ReactNode;
  className?: string;
}

export function DropCap({ children, className = '' }: DropCapProps) {
  const isSingleChar = typeof children === 'string' && children.trim().length <= 2;

  if (isSingleChar) {
    return (
      <span
        className={`float-left mr-3 mt-1 inline-flex h-12 w-12 items-center justify-center border border-rule-strong bg-paper-alt font-display text-4xl font-bold leading-none text-ink ${className}`}
      >
        {children}
      </span>
    );
  }

  return (
    <p
      className={`editorial-measure font-serif text-ink first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:border first-letter:border-rule-strong first-letter:bg-paper-alt first-letter:px-2.5 first-letter:py-1 first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-ink ${className}`}
    >
      {children}
    </p>
  );
}
