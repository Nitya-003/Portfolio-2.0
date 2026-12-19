import { motion } from 'framer-motion';
import { MOTION_CONFIG } from '@/config/motion';
import { useMotionControl } from '@/hooks/useMotionControl';

export interface StampProps {
  label: string;
  sublabel?: string;
  shape?: 'circular' | 'rectangular';
  tone?: 'sage' | 'rose' | 'brown' | 'olive';
  className?: string;
}

const TONE_STYLES: Record<NonNullable<StampProps['tone']>, string> = {
  sage: 'border-deep-sage text-[color:var(--color-accent-sage-ink)] bg-sage/10',
  rose: 'border-rose text-[color:var(--color-accent-rose-ink)] bg-rose/10',
  brown: 'border-brown text-brown bg-paper-tint/30',
  olive: 'border-olive text-olive bg-paper-alt/60',
};

export function Stamp({
  label,
  sublabel,
  shape = 'rectangular',
  tone = 'brown',
  className = '',
}: StampProps) {
  const { shouldAnimate } = useMotionControl();

  const shapeClasses =
    shape === 'circular'
      ? 'h-24 w-24 rounded-full p-2 text-center -rotate-6'
      : 'rounded-sm px-3.5 py-1.5 -rotate-2';

  const content = (
    <span
      className={`inline-flex flex-col items-center justify-center border-2 border-dashed font-sans uppercase tracking-[0.14em] select-none ${TONE_STYLES[tone]} ${shapeClasses} ${className}`}
    >
      <span className="text-[11px] font-bold leading-tight">{label}</span>
      {sublabel ? (
        <span className="mt-0.5 text-[10px] font-semibold opacity-90">
          {sublabel}
        </span>
      ) : null}
    </span>
  );

  if (!shouldAnimate) {
    return content;
  }

  return (
    <motion.span
      className="inline-block"
      initial={{ scale: 1.24, opacity: 0, rotate: -10 }}
      whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={MOTION_CONFIG.durations.stampSpring}
    >
      {content}
    </motion.span>
  );
}
