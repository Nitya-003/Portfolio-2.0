import { useEffect, useState, type ReactNode } from 'react';
import { UI_COPY } from '@/data/content';
import { useMotionControl } from '@/hooks/useMotionControl';

const INTRO_SESSION_KEY = 'nitya-times-intro-seen';

export interface IntroRevealProps {
  children: (animateMasthead: boolean) => ReactNode;
}

export function IntroReveal({ children }: IntroRevealProps) {
  const { shouldAnimate } = useMotionControl();
  const [introActive, setIntroActive] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
  });

  const completeIntro = () => {
    setIntroActive(false);
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    }
  };

  useEffect(() => {
    if (!introActive || !shouldAnimate) {
      if (introActive) completeIntro();
      return;
    }

    const timer = window.setTimeout(completeIntro, 1100);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        completeIntro();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [introActive, shouldAnimate]);

  const runIntro = introActive && shouldAnimate;

  return (
    <div className="relative">
      {runIntro ? (
        <div className="fixed right-4 top-4 z-50 no-print">
          <button
            type="button"
            onClick={completeIntro}
            className="focus-ink min-h-[48px] md:min-h-0 rounded-sm border border-rule-strong bg-paper-card px-3.5 py-2 md:px-3 md:py-1 font-sans text-xs font-semibold text-ink shadow-clipping hover:bg-paper-alt"
          >
            {UI_COPY.skipIntro}
          </button>
        </div>
      ) : null}

      {children(runIntro)}
    </div>
  );
}
