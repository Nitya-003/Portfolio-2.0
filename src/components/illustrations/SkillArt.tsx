export type SkillArtKind =
  | 'books'
  | 'pencils'
  | 'computer'
  | 'notebook'
  | 'gears'
  | 'lightbulb'
  | 'flask'
  | 'database'
  | 'toolbox';

export interface SkillArtProps {
  kind: SkillArtKind;
  title?: string;
  className?: string;
}

export function SkillArt({ kind, title, className = '' }: SkillArtProps) {
  const renderSpot = () => {
    switch (kind) {
      case 'books':
        return (
          <>
            <rect
              x="14"
              y="48"
              width="52"
              height="14"
              rx="2"
              fill="var(--color-accent-soft, #9DB09A)"
              fillOpacity="0.48"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <rect
              x="18"
              y="34"
              width="46"
              height="14"
              rx="2"
              fill="var(--color-accent-rose, #D9A5A6)"
              fillOpacity="0.48"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <rect
              x="15"
              y="20"
              width="48"
              height="14"
              rx="2"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <path d="M25 23 L25 31 M28 37 L28 45 M24 51 L24 59" stroke="currentColor" strokeWidth="1.2" />
          </>
        );
      case 'pencils':
        return (
          <>
            <path
              d="M22 60 L26 24 L34 24 L38 60 Z"
              fill="var(--color-paper-tint, #E6D8BC)"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path
              d="M26 24 L30 14 L34 24"
              fill="var(--color-accent-rose, #D9A5A6)"
              fillOpacity="0.6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M44 62 L52 22 L60 24 L52 64 Z"
              fill="var(--color-accent-soft, #9DB09A)"
              fillOpacity="0.48"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path d="M52 22 L57 13 L60 24" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          </>
        );
      case 'computer':
        return (
          <>
            <rect
              x="14"
              y="18"
              width="52"
              height="36"
              rx="3"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <rect
              x="19"
              y="23"
              width="42"
              height="26"
              fill="var(--color-ivory, #FBF6EA)"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M25 32 L45 32 M25 38 L53 38 M25 44 L38 44"
              stroke="var(--color-accent, #5F7B5E)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path d="M35 54 L33 62 L47 62 L45 54 M24 62 L56 62" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </>
        );
      case 'notebook':
        return (
          <>
            <rect
              x="20"
              y="16"
              width="42"
              height="50"
              rx="3"
              fill="var(--color-ivory, #FBF6EA)"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="M26 16 L26 66 M33 28 L54 28 M33 37 L54 37 M33 46 L48 46"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <rect
              x="16"
              y="22"
              width="6"
              height="6"
              rx="1"
              fill="var(--color-accent-rose, #D9A5A6)"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <rect
              x="16"
              y="36"
              width="6"
              height="6"
              rx="1"
              fill="var(--color-accent-rose, #D9A5A6)"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <rect
              x="16"
              y="50"
              width="6"
              height="6"
              rx="1"
              fill="var(--color-accent-rose, #D9A5A6)"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </>
        );
      case 'gears':
        return (
          <>
            <circle
              cx="34"
              cy="44"
              r="14"
              fill="var(--color-paper-tint, #E6D8BC)"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeDasharray="6 3"
            />
            <circle cx="34" cy="44" r="5" fill="var(--color-ivory, #FBF6EA)" stroke="currentColor" strokeWidth="1.5" />
            <circle
              cx="54"
              cy="28"
              r="10"
              fill="var(--color-accent-soft, #9DB09A)"
              fillOpacity="0.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeDasharray="5 2.5"
            />
            <circle cx="54" cy="28" r="3.5" fill="var(--color-ivory, #FBF6EA)" stroke="currentColor" strokeWidth="1.3" />
          </>
        );
      case 'lightbulb':
        return (
          <>
            <path
              d="M40 16 C29 16, 23 25, 25 35 C27 42, 32 45, 33 51 L47 51 C48 45, 53 42, 55 35 C57 25, 51 16, 40 16 Z"
              fill="var(--color-accent-warm, #7A5A3C)"
              fillOpacity="0.24"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M34 51 L46 51 M35 56 L45 56 M37 61 L43 61 M36 33 Q40 27 44 33"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M40 8 L40 12 M20 20 L23 23 M60 20 L57 23 M16 35 L20 35 M60 35 L64 35"
              stroke="currentColor"
              strokeOpacity="0.65"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </>
        );
      case 'flask':
        return (
          <>
            <path
              d="M34 16 L46 16 M36 16 L36 32 L21 57 C19 61, 22 64, 26 64 L54 64 C58 64, 61 61, 59 57 L44 32 L44 16"
              fill="var(--color-ivory, #FBF6EA)"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M27 48 L53 48 L57 57 C58 60, 56 62, 53 62 L27 62 C24 62, 22 60, 23 57 Z"
              fill="var(--color-accent-soft, #9DB09A)"
              fillOpacity="0.55"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <circle cx="37" cy="40" r="2.2" fill="var(--color-accent-rose, #D9A5A6)" stroke="currentColor" strokeWidth="1" />
            <circle cx="43" cy="34" r="1.7" fill="currentColor" fillOpacity="0.5" />
          </>
        );
      case 'database':
        return (
          <>
            <path
              d="M20 24 L20 56 C20 62, 60 62, 60 56 L60 24"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <ellipse
              cx="40"
              cy="24"
              rx="20"
              ry="7"
              fill="var(--color-accent-soft, #9DB09A)"
              fillOpacity="0.5"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="M20 35 C20 41, 60 41, 60 35 M20 46 C20 52, 60 52, 60 46"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          </>
        );
      case 'toolbox':
      default:
        return (
          <>
            <path
              d="M31 28 L31 22 C31 20, 49 20, 49 22 L49 28"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <rect
              x="16"
              y="28"
              width="48"
              height="32"
              rx="3"
              fill="var(--color-accent-rose, #D9A5A6)"
              fillOpacity="0.42"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path d="M16 40 L64 40" stroke="currentColor" strokeWidth="1.5" />
            <rect
              x="35"
              y="36"
              width="10"
              height="8"
              rx="1"
              fill="var(--color-ivory, #FBF6EA)"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          </>
        );
    }
  };

  return (
    <div className={`skill-art-hover inline-flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 80 80"
        fill="none"
        role={title ? 'img' : undefined}
        aria-label={title}
        aria-hidden={title ? undefined : true}
        className="h-full w-full text-ink select-none"
      >
        {title ? <title>{title}</title> : null}
        {renderSpot()}
      </svg>
    </div>
  );
}
