import { motion } from 'framer-motion';
import { useMotionControl } from '@/hooks/useMotionControl';

export interface EnvelopeProps {
  isOpen?: boolean;
  title?: string;
  className?: string;
}

export function Envelope({
  isOpen = false,
  title,
  className = '',
}: EnvelopeProps) {
  const { shouldAnimate } = useMotionControl();
  const prefersReducedMotion = !shouldAnimate;

  return (
    <svg
      viewBox="0 0 280 210"
      fill="none"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={`text-ink select-none ${className}`}
    >
      {title ? <title>{title}</title> : null}

      {/* Soft watercolor puddle */}
      <ellipse
        cx="140"
        cy="128"
        rx="105"
        ry="58"
        fill="var(--color-accent-soft, #9DB09A)"
        fillOpacity="0.16"
      />

      {/* Pressed botanical flowers tucked behind envelope */}
      <g>
        <path
          d="M66 112 C56 84, 48 64, 42 48 M54 88 C38 80, 34 68, 42 63 C48 67, 52 78, 54 88 Z"
          fill="var(--color-accent-soft, #9DB09A)"
          fillOpacity="0.45"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle
          cx="41"
          cy="44"
          r="9"
          fill="var(--color-accent-rose, #D9A5A6)"
          fillOpacity="0.65"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle cx="41" cy="44" r="3" fill="var(--color-accent-warm, #7A5A3C)" />

        <path
          d="M216 114 C224 88, 234 68, 240 52"
          stroke="var(--color-accent, #5F7B5E)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M225 88 C238 82, 245 70, 238 64 C230 68, 226 78, 225 88 Z"
          fill="var(--color-accent-olive, #6B6B3F)"
          fillOpacity="0.4"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      </g>

      {/* Envelope back interior */}
      <rect
        x="52"
        y="84"
        width="176"
        height="102"
        rx="3"
        fill="var(--color-paper-tint, #E6D8BC)"
        stroke="currentColor"
        strokeWidth="1.9"
      />

      {/* Open top flap (behind rising letter when opened) */}
      <motion.path
        d="M52 84 L140 28 L228 84 Z"
        fill="var(--color-paper-alt, #F3EAD3)"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        initial={false}
        animate={{
          opacity: isOpen ? 1 : 0,
          y: isOpen ? 0 : 8,
        }}
        transition={prefersReducedMotion ? { duration: 0.15 } : { duration: 0.3 }}
      />

      {/* Rising letter paper when opened */}
      <motion.g
        initial={false}
        animate={{
          y: isOpen ? -24 : 18,
          opacity: isOpen ? 1 : 0,
        }}
        transition={
          prefersReducedMotion
            ? { duration: 0.2 }
            : { type: 'spring', stiffness: 160, damping: 18 }
        }
      >
        <rect
          x="68"
          y="64"
          width="144"
          height="94"
          rx="2"
          fill="var(--color-ivory, #FBF6EA)"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M84 82 L156 82 M84 95 L196 95 M84 108 L188 108 M84 121 L172 121"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        {/* Tiny heart/star ink flourish on letter */}
        <circle
          cx="188"
          cy="79"
          r="5"
          fill="var(--color-accent-rose, #D9A5A6)"
          fillOpacity="0.6"
          stroke="currentColor"
          strokeWidth="1.1"
        />
      </motion.g>

      {/* Envelope front pocket */}
      <path
        d="M52 84 L140 142 L228 84 L228 186 L52 186 Z"
        fill="var(--color-paper-alt, #F3EAD3)"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M52 186 L112 126 M228 186 L168 126"
        stroke="currentColor"
        strokeOpacity="0.5"
        strokeWidth="1.3"
        strokeLinecap="round"
      />

      {/* Closed top flap + wax seal (fades/lifts when opened) */}
      <motion.g
        initial={false}
        animate={{
          opacity: isOpen ? 0 : 1,
          y: isOpen ? -10 : 0,
        }}
        transition={prefersReducedMotion ? { duration: 0.15 } : { duration: 0.25 }}
      >
        <path
          d="M52 84 L140 138 L228 84 Z"
          fill="var(--color-ivory, #FBF6EA)"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <circle
          cx="140"
          cy="134"
          r="13"
          fill="var(--color-accent-rose, #D9A5A6)"
          fillOpacity="0.82"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M136 134 L140 129 L144 134 L140 139 Z"
          fill="var(--color-ivory, #FBF6EA)"
          stroke="currentColor"
          strokeWidth="1.1"
        />
      </motion.g>

      {/* Little paper plane resting beside envelope */}
      <g transform="translate(206, 152) rotate(-10)">
        <path
          d="M0 18 L42 6 L28 32 L20 22 Z"
          fill="var(--color-ivory, #FBF6EA)"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M20 22 L42 6" stroke="currentColor" strokeWidth="1.2" />
      </g>
    </svg>
  );
}
