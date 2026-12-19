import { motion } from 'framer-motion';
import { MOTION_CONFIG } from '@/config/motion';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useMotionControl } from '@/hooks/useMotionControl';

const PETAL_SLOTS = [
  { top: '12%', left: '8%', delay: 0, dur: 14 },
  { top: '28%', right: '9%', delay: 2.5, dur: 16 },
  { top: '58%', left: '5%', delay: 4.5, dur: 15 },
  { top: '76%', right: '7%', delay: 1.5, dur: 17 },
];

const BUTTERFLY_SLOTS = [
  { top: '18%', right: '14%', dx: 26, dy: -16, dur: 13 },
  { top: '48%', left: '10%', dx: -22, dy: -14, dur: 15 },
  { top: '72%', right: '16%', dx: 20, dy: -12, dur: 14 },
];

const DOODLE_SLOTS = [
  { top: '36%', right: '4%', delay: 0.8 },
  { top: '64%', left: '4%', delay: 2.2 },
];

export function AmbientLayer() {
  const { shouldAnimate } = useMotionControl();
  const isDesktop = useMediaQuery('(min-width: 768px)');

  if (!shouldAnimate) {
    return null;
  }

  const petals = PETAL_SLOTS.slice(
    0,
    isDesktop
      ? MOTION_CONFIG.environment.desktopPetals
      : MOTION_CONFIG.environment.mobilePetals,
  );

  const butterflies = BUTTERFLY_SLOTS.slice(
    0,
    isDesktop
      ? MOTION_CONFIG.environment.desktopButterflies
      : MOTION_CONFIG.environment.mobileButterflies,
  );

  const doodles = DOODLE_SLOTS.slice(
    0,
    isDesktop
      ? MOTION_CONFIG.environment.desktopDoodles
      : MOTION_CONFIG.environment.mobileDoodles,
  );

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {/* Drifting botanical petals */}
      {petals.map((petal, idx) => (
        <motion.div
          key={`petal-${idx}`}
          style={{
            position: 'absolute',
            top: petal.top,
            left: petal.left,
            right: petal.right,
          }}
          initial={{ opacity: 0.35, x: 0, y: 0, rotate: 0 }}
          animate={{
            opacity: [0.3, 0.55, 0.3],
            x: [0, idx % 2 === 0 ? 18 : -16, 0],
            y: [0, 22, 0],
            rotate: [0, idx % 2 === 0 ? 14 : -14, 0],
          }}
          transition={{
            duration: petal.dur,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-ink">
            <path
              d="M12 3 C18 7, 19 15, 12 20 C5 15, 6 7, 12 3 Z"
              fill="var(--color-accent-rose, #D9A5A6)"
              fillOpacity="0.45"
              stroke="currentColor"
              strokeOpacity="0.4"
              strokeWidth="1.1"
            />
          </svg>
        </motion.div>
      ))}

      {/* 2–3 gentle butterflies (1 on mobile) */}
      {butterflies.map((b, idx) => (
        <motion.div
          key={`butterfly-${idx}`}
          style={{
            position: 'absolute',
            top: b.top,
            left: b.left,
            right: b.right,
          }}
          animate={{
            x: [0, b.dx, 0],
            y: [0, b.dy, 0],
            opacity: [0.55, 0.8, 0.55],
          }}
          transition={{
            duration: b.dur,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg viewBox="0 0 34 28" fill="none" className="h-6 w-7 text-ink">
            <g className="butterfly-wings">
              <path
                d="M16 14 C10 4, 3 5, 5 12 C6 16, 12 16, 16 14 Z"
                fill="var(--color-accent-rose, #D9A5A6)"
                fillOpacity="0.5"
                stroke="currentColor"
                strokeOpacity="0.6"
                strokeWidth="1.1"
              />
              <path
                d="M18 14 C24 4, 31 5, 29 12 C28 16, 22 16, 18 14 Z"
                fill="var(--color-accent-soft, #9DB09A)"
                fillOpacity="0.5"
                stroke="currentColor"
                strokeOpacity="0.6"
                strokeWidth="1.1"
              />
            </g>
            <line
              x1="17"
              y1="9"
              x2="17"
              y2="20"
              stroke="currentColor"
              strokeOpacity="0.7"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
      ))}

      {/* Subtle floating ink doodles */}
      {doodles.map((d, idx) => (
        <motion.div
          key={`doodle-${idx}`}
          style={{
            position: 'absolute',
            top: d.top,
            left: d.left,
            right: d.right,
          }}
          animate={{
            y: [0, -8, 0],
            opacity: [0.28, 0.48, 0.28],
          }}
          transition={{
            duration: 9,
            delay: d.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-ink">
            <path
              d="M12 3 L13.5 10.5 L21 12 L13.5 13.5 L12 21 L10.5 13.5 L3 12 L10.5 10.5 Z"
              fill="var(--color-accent-warm, #7A5A3C)"
              fillOpacity="0.28"
              stroke="currentColor"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
