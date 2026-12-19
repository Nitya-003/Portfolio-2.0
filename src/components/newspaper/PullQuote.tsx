import type { ReactNode } from 'react';

export interface PullQuoteProps {
  children: ReactNode;
  attribution?: string;
  className?: string;
}

export function PullQuote({
  children,
  attribution,
  className = '',
}: PullQuoteProps) {
  return (
    <blockquote
      className={`editorial-measure my-6 border-y border-rule-strong bg-paper-alt/40 px-5 py-4 ${className}`}
    >
      <p className="font-display text-xl italic leading-snug text-ink sm:text-2xl">
        <span aria-hidden="true" className="mr-1.5 font-serif text-2xl text-brown">
          &ldquo;
        </span>
        {children}
        <span aria-hidden="true" className="ml-1 font-serif text-2xl text-brown">
          &rdquo;
        </span>
      </p>
      {attribution ? (
        <cite className="mt-2 block font-sans text-sm not-italic tracking-wide text-ink-soft">
          — {attribution}
        </cite>
      ) : null}
    </blockquote>
  );
}
