export interface RuleProps {
  variant?: 'thin' | 'thick' | 'double' | 'ornamental';
  className?: string;
}

export function Rule({ variant = 'thin', className = '' }: RuleProps) {
  if (variant === 'ornamental') {
    return (
      <div
        role="separator"
        className={`my-5 flex items-center gap-3 text-ink-soft ${className}`}
      >
        <span className="h-px flex-1 bg-rule" aria-hidden="true" />
        <svg
          width="36"
          height="18"
          viewBox="0 0 36 18"
          fill="none"
          aria-hidden="true"
          className="shrink-0 text-deep-sage"
        >
          {/* Small original ink-and-wash botanical sprig */}
          <path
            d="M3 9 C10 9, 14 9, 18 9 C22 9, 26 9, 33 9"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M18 9 C16 4, 12 3, 10 5 C12 7, 15 8, 18 9 Z"
            fill="currentColor"
            fillOpacity="0.24"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            d="M18 9 C20 4, 24 3, 26 5 C24 7, 21 8, 18 9 Z"
            fill="currentColor"
            fillOpacity="0.24"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            d="M18 9 C16.5 13.5, 19.5 13.5, 18 9 Z"
            fill="var(--color-accent-rose)"
            fillOpacity="0.55"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
        <span className="h-px flex-1 bg-rule" aria-hidden="true" />
      </div>
    );
  }

  if (variant === 'double') {
    return (
      <div
        role="separator"
        className={`my-4 border-y border-rule-strong py-[3px] ${className}`}
      />
    );
  }

  if (variant === 'thick') {
    return (
      <hr
        className={`my-4 border-0 border-t-[3px] border-rule-strong ${className}`}
      />
    );
  }

  return (
    <hr
      className={`my-4 border-0 border-t border-rule ${className}`}
    />
  );
}
