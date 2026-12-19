import { UI_COPY } from '@/data/content';
import { EDITIONS } from '@/data/editions';
import type { EditionId } from '@/data/types';

export interface EditionSelectorProps {
  value: EditionId;
  onChange: (edition: EditionId) => void;
}

export function EditionSelector({ value, onChange }: EditionSelectorProps) {
  return (
    <div className="inline-flex items-center gap-1.5">
      <label
        htmlFor="edition-select"
        className="sr-only sm:not-sr-only font-sans text-xs text-ink-soft"
      >
        {UI_COPY.editionLabel}
      </label>
      <select
        id="edition-select"
        value={value}
        onChange={(e) => onChange(e.target.value as EditionId)}
        className="focus-ink rounded-sm border border-rule bg-paper-card px-2 py-1 font-sans text-xs font-medium text-ink"
      >
        {EDITIONS.map((edition) => (
          <option key={edition.id} value={edition.id}>
            {edition.shortLabel}
          </option>
        ))}
      </select>
    </div>
  );
}
