import { UI_COPY } from '@/data/content';

export interface BylineProps {
  author: string;
  date?: string;
  readTime?: string;
  location?: string;
  className?: string;
}

export function Byline({
  author,
  date,
  readTime,
  location,
  className = '',
}: BylineProps) {
  const metaParts = [location, date, readTime].filter(Boolean);

  return (
    <p
      className={`font-sans text-sm tracking-wide text-ink-soft ${className}`}
    >
      <span className="font-semibold text-ink">
        {UI_COPY.bylinePrefix} {author}
      </span>
      {metaParts.length > 0 ? (
        <span aria-hidden="true" className="mx-2 text-rule-strong">
          ·
        </span>
      ) : null}
      {metaParts.length > 0 ? <span>{metaParts.join(' · ')}</span> : null}
    </p>
  );
}
