export type BotanicalVariant =
  | 'sprig'
  | 'flower'
  | 'fern'
  | 'vine'
  | 'corner'
  | 'divider';

export interface BotanicalsProps {
  variant?: BotanicalVariant;
  flip?: boolean;
  title?: string;
  className?: string;
}

export function Botanicals({
  variant = 'sprig',
  flip = false,
  title,
  className = '',
}: BotanicalsProps) {
  const flipClass = flip ? '-scale-x-100' : '';

  if (variant === 'divider') {
    return (
      <svg
        viewBox="0 0 260 36"
        fill="none"
        role={title ? 'img' : undefined}
        aria-label={title}
        aria-hidden={title ? undefined : true}
        className={`text-ink ${flipClass} ${className}`}
      >
        {title ? <title>{title}</title> : null}
        <path
          d="M12 18 C65 18, 92 18, 130 18 C168 18, 195 18, 248 18"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.6"
          strokeLinecap="round"
        />
        {/* Left leaves */}
        <path
          d="M118 18 C108 8, 92 8, 86 14 C94 18, 108 19, 118 18 Z"
          fill="var(--color-accent-soft, #9DB09A)"
          fillOpacity="0.42"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M104 18 C96 27, 84 27, 78 22 C86 19, 96 18, 104 18 Z"
          fill="var(--color-accent-soft, #9DB09A)"
          fillOpacity="0.34"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Right leaves */}
        <path
          d="M142 18 C152 8, 168 8, 174 14 C166 18, 152 19, 142 18 Z"
          fill="var(--color-accent-soft, #9DB09A)"
          fillOpacity="0.42"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M156 18 C164 27, 176 27, 182 22 C174 19, 164 18, 156 18 Z"
          fill="var(--color-accent-soft, #9DB09A)"
          fillOpacity="0.34"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Center bloom */}
        <circle
          cx="130"
          cy="18"
          r="6.5"
          fill="var(--color-accent-rose, #D9A5A6)"
          fillOpacity="0.58"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle cx="130" cy="18" r="2.2" fill="var(--color-accent-warm, #7A5A3C)" />
      </svg>
    );
  }

  if (variant === 'corner') {
    return (
      <svg
        viewBox="0 0 110 110"
        fill="none"
        role={title ? 'img' : undefined}
        aria-label={title}
        aria-hidden={title ? undefined : true}
        className={`text-ink ${flipClass} ${className}`}
      >
        {title ? <title>{title}</title> : null}
        <path
          d="M12 96 C12 58, 18 22, 92 14"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Corner leaves */}
        <path
          d="M14 70 C30 66, 36 52, 27 45 C18 49, 14 60, 14 70 Z"
          fill="var(--color-accent-soft, #9DB09A)"
          fillOpacity="0.42"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M36 30 C42 15, 58 13, 64 22 C54 30, 44 31, 36 30 Z"
          fill="var(--color-accent-soft, #9DB09A)"
          fillOpacity="0.42"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M66 18 C72 8, 86 9, 88 18 C80 23, 72 22, 66 18 Z"
          fill="var(--color-accent-olive, #6B6B3F)"
          fillOpacity="0.34"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        {/* Corner rose blossom */}
        <circle
          cx="22"
          cy="24"
          r="9"
          fill="var(--color-accent-rose, #D9A5A6)"
          fillOpacity="0.52"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle
          cx="22"
          cy="24"
          r="3.2"
          fill="var(--color-accent-warm, #7A5A3C)"
          fillOpacity="0.7"
        />
      </svg>
    );
  }

  if (variant === 'flower') {
    return (
      <svg
        viewBox="0 0 110 130"
        fill="none"
        role={title ? 'img' : undefined}
        aria-label={title}
        aria-hidden={title ? undefined : true}
        className={`text-ink ${flipClass} ${className}`}
      >
        {title ? <title>{title}</title> : null}
        <path
          d="M54 118 C52 88, 54 64, 56 42"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M54 88 C36 80, 28 67, 37 62 C45 66, 51 77, 54 88 Z"
          fill="var(--color-accent-soft, #9DB09A)"
          fillOpacity="0.45"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M54 78 C72 70, 81 58, 72 52 C64 56, 57 67, 54 78 Z"
          fill="var(--color-accent-soft, #9DB09A)"
          fillOpacity="0.38"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        {/* Petals */}
        <circle
          cx="56"
          cy="26"
          r="9"
          fill="var(--color-accent-rose, #D9A5A6)"
          fillOpacity="0.45"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle
          cx="42"
          cy="35"
          r="9"
          fill="var(--color-accent-rose, #D9A5A6)"
          fillOpacity="0.45"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle
          cx="70"
          cy="35"
          r="9"
          fill="var(--color-accent-rose, #D9A5A6)"
          fillOpacity="0.45"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle
          cx="48"
          cy="48"
          r="8.5"
          fill="var(--color-accent-rose, #D9A5A6)"
          fillOpacity="0.4"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle
          cx="65"
          cy="48"
          r="8.5"
          fill="var(--color-accent-rose, #D9A5A6)"
          fillOpacity="0.4"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle
          cx="56"
          cy="38"
          r="6"
          fill="var(--color-accent-warm, #7A5A3C)"
          fillOpacity="0.65"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      </svg>
    );
  }

  if (variant === 'fern') {
    return (
      <svg
        viewBox="0 0 110 130"
        fill="none"
        role={title ? 'img' : undefined}
        aria-label={title}
        aria-hidden={title ? undefined : true}
        className={`text-ink ${flipClass} ${className}`}
      >
        {title ? <title>{title}</title> : null}
        <path
          d="M30 118 C38 78, 56 42, 84 18"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        {[
          { y: 98, lx: 22, rx: 52 },
          { y: 82, lx: 26, rx: 58 },
          { y: 66, lx: 34, rx: 66 },
          { y: 50, lx: 44, rx: 74 },
          { y: 36, lx: 56, rx: 80 },
        ].map((pinna, idx) => (
          <g key={idx}>
            <path
              d={`M${40 + idx * 6} ${pinna.y} C${pinna.lx} ${pinna.y - 6}, ${pinna.lx - 2} ${pinna.y - 12}, ${pinna.lx + 6} ${pinna.y - 10}`}
              fill="var(--color-accent-soft, #9DB09A)"
              fillOpacity="0.4"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d={`M${40 + idx * 6} ${pinna.y} C${pinna.rx} ${pinna.y + 4}, ${pinna.rx + 4} ${pinna.y - 3}, ${pinna.rx - 4} ${pinna.y - 6}`}
              fill="var(--color-accent-olive, #6B6B3F)"
              fillOpacity="0.32"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>
        ))}
      </svg>
    );
  }

  if (variant === 'vine') {
    return (
      <svg
        viewBox="0 0 220 56"
        fill="none"
        role={title ? 'img' : undefined}
        aria-label={title}
        aria-hidden={title ? undefined : true}
        className={`text-ink ${flipClass} ${className}`}
      >
        {title ? <title>{title}</title> : null}
        <path
          d="M10 34 C44 16, 76 44, 110 26 C144 8, 176 38, 210 22"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M38 24 C32 10, 44 6, 50 16 C46 21, 41 24, 38 24 Z"
          fill="var(--color-accent-soft, #9DB09A)"
          fillOpacity="0.45"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M84 34 C82 48, 95 50, 98 38 C93 34, 88 33, 84 34 Z"
          fill="var(--color-accent-soft, #9DB09A)"
          fillOpacity="0.4"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M134 18 C130 6, 144 4, 148 14 C143 18, 138 19, 134 18 Z"
          fill="var(--color-accent-olive, #6B6B3F)"
          fillOpacity="0.35"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M178 29 C178 42, 192 43, 194 31 C188 28, 182 28, 178 29 Z"
          fill="var(--color-accent-soft, #9DB09A)"
          fillOpacity="0.45"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle
          cx="110"
          cy="26"
          r="4.2"
          fill="var(--color-accent-rose, #D9A5A6)"
          fillOpacity="0.6"
          stroke="currentColor"
          strokeWidth="1.1"
        />
      </svg>
    );
  }

  // Default: 'sprig'
  return (
    <svg
      viewBox="0 0 110 130"
      fill="none"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={`text-ink ${flipClass} ${className}`}
    >
      {title ? <title>{title}</title> : null}
      <path
        d="M48 118 C48 86, 52 54, 62 18"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M50 92 C31 84, 24 72, 34 65 C43 70, 48 80, 50 92 Z"
        fill="var(--color-accent-soft, #9DB09A)"
        fillOpacity="0.44"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M52 72 C71 67, 79 54, 70 47 C60 51, 54 61, 52 72 Z"
        fill="var(--color-accent-soft, #9DB09A)"
        fillOpacity="0.4"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M56 50 C40 44, 34 32, 43 26 C51 30, 55 40, 56 50 Z"
        fill="var(--color-accent-olive, #6B6B3F)"
        fillOpacity="0.34"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M62 18 C58 10, 68 8, 70 17 C67 20, 64 20, 62 18 Z"
        fill="var(--color-accent-rose, #D9A5A6)"
        fillOpacity="0.55"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      {/* Leaf veins */}
      <path
        d="M48 88 L37 72 M54 69 L66 53 M54 47 L45 33"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </svg>
  );
}
