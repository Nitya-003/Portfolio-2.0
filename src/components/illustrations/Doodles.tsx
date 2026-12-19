export type DoodleKind =
  | 'stars'
  | 'arrow'
  | 'scribble'
  | 'coffee'
  | 'camera'
  | 'paper-plane';

export interface DoodlesProps {
  kind?: DoodleKind;
  title?: string;
  className?: string;
}

export function Doodles({ kind = 'stars', title, className = '' }: DoodlesProps) {
  const renderDoodle = () => {
    switch (kind) {
      case 'arrow':
        return (
          <path
            d="M10 38 C28 36, 46 26, 62 20 M52 14 L64 19 L55 30"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      case 'scribble':
        return (
          <path
            d="M8 28 Q24 22 40 28 T72 26 M12 34 Q36 30 68 33"
            stroke="var(--color-accent-rose, #D9A5A6)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        );
      case 'coffee':
        return (
          <>
            <path
              d="M24 24 L50 24 L47 46 C46 50, 28 50, 27 46 Z"
              fill="var(--color-paper-tint, #E6D8BC)"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path d="M50 29 C56 29, 56 39, 49 39" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M31 18 Q29 13 33 10 M41 18 Q44 13 40 10" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.3" strokeLinecap="round" />
          </>
        );
      case 'camera':
        return (
          <>
            <rect
              x="16"
              y="22"
              width="48"
              height="30"
              rx="4"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <circle
              cx="40"
              cy="37"
              r="9"
              fill="var(--color-accent-soft, #9DB09A)"
              fillOpacity="0.45"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <rect x="49" y="17" width="8" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
          </>
        );
      case 'paper-plane':
        return (
          <>
            <path
              d="M14 30 L64 16 L46 48 L36 35 Z"
              fill="var(--color-ivory, #FBF6EA)"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path d="M36 35 L64 16" stroke="currentColor" strokeWidth="1.3" />
            <path
              d="M8 44 Q16 42 22 38"
              stroke="currentColor"
              strokeOpacity="0.55"
              strokeWidth="1.2"
              strokeDasharray="3 3"
              strokeLinecap="round"
            />
          </>
        );
      case 'stars':
      default:
        return (
          <>
            <path
              d="M30 12 L33 23 L44 26 L33 29 L30 40 L27 29 L16 26 L27 23 Z"
              fill="var(--color-accent-warm, #7A5A3C)"
              fillOpacity="0.3"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M54 32 L56 38 L62 40 L56 42 L54 48 L52 42 L46 40 L52 38 Z"
              fill="var(--color-accent-rose, #D9A5A6)"
              fillOpacity="0.55"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <circle cx="52" cy="18" r="2" fill="currentColor" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 80 60"
      fill="none"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={`text-ink select-none ${className}`}
    >
      {title ? <title>{title}</title> : null}
      {renderDoodle()}
    </svg>
  );
}
