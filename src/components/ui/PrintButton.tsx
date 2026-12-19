import { UI_COPY } from '@/data/content';

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="focus-ink no-print inline-flex items-center gap-1 rounded-sm border border-rule bg-paper-card px-2.5 py-1.5 font-sans text-xs font-medium text-ink hover:bg-paper-alt transition-colors"
    >
      {UI_COPY.printLabel}
    </button>
  );
}
