import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Character } from '@/components/illustrations';
import { Clipping } from '@/components/newspaper';
import { PROFILE, UI_COPY } from '@/data/content';
import { useMotionControl } from '@/hooks/useMotionControl';

export interface SecretEditionEggProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SecretEditionEgg({ isOpen, onClose }: SecretEditionEggProps) {
  const { shouldAnimate } = useMotionControl();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <div aria-live="polite" className="no-print">
      <AnimatePresence>
        {isOpen ? (
          <motion.aside
            role="status"
            aria-label={UI_COPY.secretEggSpeech}
            initial={
              shouldAnimate ? { opacity: 0, y: 24, scale: 0.96 } : { opacity: 0 }
            }
            animate={
              shouldAnimate ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1 }
            }
            exit={
              shouldAnimate ? { opacity: 0, y: 16, scale: 0.96 } : { opacity: 0 }
            }
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="fixed bottom-4 right-4 z-40 w-[calc(100vw-2rem)] max-w-sm rounded-sm border-2 border-rule-strong bg-paper p-4 shadow-sheet"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="rounded-sm border border-deep-sage bg-paper-alt px-3 py-1.5 font-hand text-xl font-bold text-ink">
                &ldquo;{UI_COPY.secretEggSpeech}&rdquo;
              </div>
              <button
                type="button"
                onClick={onClose}
                className="focus-ink shrink-0 rounded-sm border border-rule bg-paper-card px-2 py-0.5 font-sans text-xs font-semibold text-ink hover:bg-paper-alt"
              >
                {UI_COPY.closeLabel}
              </button>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <Character
                pose="waving"
                title={`${PROFILE.name} — ${UI_COPY.secretEggSpeech}`}
                className="h-24 w-24 shrink-0"
              />
              <Clipping
                kicker={UI_COPY.secretEggTitle}
                tilt="right"
                className="flex-1"
              >
                <p className="text-xs">{UI_COPY.secretEggBody}</p>
              </Clipping>
            </div>
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
