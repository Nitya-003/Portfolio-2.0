import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export interface UnderlineLinkProps {
  to?: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  className?: string;
  children: ReactNode;
}

const BASE_CLASSES =
  'focus-ink group relative inline-flex items-center gap-1 font-medium text-ink transition-colors hover:text-[color:var(--color-accent-sage-ink)]';

export function UnderlineLink({
  to,
  href,
  external = false,
  onClick,
  className = '',
  children,
}: UnderlineLinkProps) {
  const inner = (
    <span className="relative pb-0.5">
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-rule-strong/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-deep-sage transition-transform duration-200 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
      />
    </span>
  );

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={`${BASE_CLASSES} ${className}`}>
        {inner}
      </Link>
    );
  }

  return (
    <a
      href={href ?? '#'}
      onClick={onClick}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`${BASE_CLASSES} ${className}`}
    >
      {inner}
    </a>
  );
}
