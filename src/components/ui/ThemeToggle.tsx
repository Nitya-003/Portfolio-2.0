import { UI_COPY } from '@/data/content';
import type { ThemeMode } from '@/data/types';

export interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDay = theme === 'day';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={!isDay}
      title={`Switch to ${isDay ? UI_COPY.eveningThemeLabel : UI_COPY.dayThemeLabel}`}
      className="focus-ink rounded-sm border border-rule bg-paper-card px-2.5 py-1 font-sans text-xs font-medium text-ink hover:bg-paper-alt transition-colors"
    >
      {isDay ? UI_COPY.dayThemeLabel : UI_COPY.eveningThemeLabel}
    </button>
  );
}
