import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { MOTION_CONFIG } from '@/config/motion';
import { useMotionControl } from '@/hooks/useMotionControl';

export interface PrintedRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function PrintedReveal({
  children,
  delay = 0,
  className = '',
}: PrintedRevealProps) {
  const { shouldAnimate } = useMotionControl();

  if (!shouldAnimate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.15, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: MOTION_CONFIG.durations.printReveal,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
