import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { MOTION_CONFIG } from '@/config/motion';
import { useMotionControl } from '@/hooks/useMotionControl';

export interface IllustrationRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function IllustrationReveal({
  children,
  delay = 0,
  className = '',
}: IllustrationRevealProps) {
  const { shouldAnimate } = useMotionControl();

  if (!shouldAnimate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: MOTION_CONFIG.durations.illustrationReveal,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
