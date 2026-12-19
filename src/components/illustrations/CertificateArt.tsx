export type CertificateArtKind = 'certificate' | 'photo' | 'ribbon';

export interface CertificateArtProps {
  kind?: CertificateArtKind;
  title?: string;
  className?: string;
}

export function CertificateArt({
  kind = 'certificate',
  title,
  className = '',
}: CertificateArtProps) {
  return (
    <svg
      viewBox="0 0 120 84"
      fill="none"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={`text-ink select-none ${className}`}
    >
      {title ? <title>{title}</title> : null}

      {kind === 'certificate' ? (
        <>
          <rect
            x="10"
            y="10"
            width="100"
            height="64"
            rx="2"
            fill="var(--color-ivory, #FBF6EA)"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <rect
            x="15"
            y="15"
            width="90"
            height="54"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="1"
            strokeDasharray="3 2"
          />
          <path
            d="M26 29 L76 29 M26 39 L86 39 M26 48 L64 48"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Ribbon & wax seal */}
          <path
            d="M84 52 L80 72 L86 67 L92 72 L88 52"
            fill="var(--color-accent-rose, #D9A5A6)"
            fillOpacity="0.6"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle
            cx="86"
            cy="51"
            r="9"
            fill="var(--color-accent-rose, #D9A5A6)"
            fillOpacity="0.72"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <circle cx="86" cy="51" r="4" stroke="currentColor" strokeWidth="1" />
        </>
      ) : null}

      {kind === 'photo' ? (
        <>
          {/* Tape strip */}
          <rect
            x="45"
            y="4"
            width="30"
            height="9"
            transform="rotate(-3 60 8)"
            fill="var(--color-accent-soft, #9DB09A)"
            fillOpacity="0.45"
            stroke="currentColor"
            strokeWidth="1"
          />
          <rect
            x="18"
            y="10"
            width="84"
            height="66"
            rx="2"
            fill="var(--color-ivory, #FBF6EA)"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <rect
            x="25"
            y="17"
            width="70"
            height="42"
            fill="var(--color-paper-alt, #F3EAD3)"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          {/* Botanical hill & sun sketch inside photo */}
          <circle
            cx="78"
            cy="28"
            r="5"
            fill="var(--color-accent-rose, #D9A5A6)"
            fillOpacity="0.55"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <path
            d="M25 51 Q44 37 62 47 T95 45 L95 59 L25 59 Z"
            fill="var(--color-accent-soft, #9DB09A)"
            fillOpacity="0.45"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </>
      ) : null}

      {kind === 'ribbon' ? (
        <>
          <path
            d="M50 48 L42 74 L54 68 L60 76 L60 48 M70 48 L78 74 L66 68 L60 76"
            fill="var(--color-accent-soft, #9DB09A)"
            fillOpacity="0.45"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle
            cx="60"
            cy="34"
            r="20"
            fill="var(--color-paper-tint, #E6D8BC)"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeDasharray="4 2"
          />
          <circle
            cx="60"
            cy="34"
            r="13"
            fill="var(--color-accent-rose, #D9A5A6)"
            fillOpacity="0.52"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </>
      ) : null}
    </svg>
  );
}
