import { UI_COPY } from '@/data/content';
import { useMotionControl } from '@/hooks/useMotionControl';

export function MotionToggle() {
  const { prefersReducedMotion, userPaused, toggleUserPaused } =
    useMotionControl();

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={toggleUserPaused}
      aria-pressed={userPaused}
      className="focus-ink rounded-sm border border-rule bg-paper-card px-2.5 py-1 font-sans text-xs font-medium text-ink hover:bg-paper-alt transition-colors"
    >
      {userPaused ? UI_COPY.resumeAnimationsLabel : UI_COPY.pauseAnimationsLabel}
    </button>
  );
}
