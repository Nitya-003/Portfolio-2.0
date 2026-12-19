import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UI_COPY } from '@/data/content';
import { useSearch } from '@/hooks/useSearch';

export interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function HighlightMatch({ text, query }: { text: string; query: string }) {
  const trimmed = query.trim();
  if (!trimmed) return <>{text}</>;

  const terms = trimmed
    .split(/\s+/)
    .filter(Boolean)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

  if (terms.length === 0) return <>{text}</>;

  const regex = new RegExp(`(${terms.join('|')})`, 'gi');
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, idx) =>
        idx % 2 === 1 ? (
          <mark
            key={idx}
            className="rounded-xs bg-rose/35 px-0.5 text-ink font-semibold"
          >
            {part}
          </mark>
        ) : (
          <span key={idx}>{part}</span>
        ),
      )}
    </>
  );
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const navigate = useNavigate();
  const { query, setQuery, groupedResults } = useSearch();
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const flatItems = useMemo(
    () => groupedResults.flatMap((g) => g.items),
    [groupedResults],
  );

  useEffect(() => {
    setActiveIdx(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();

    const handleGlobalKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'input, button, a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [isOpen, onClose]);

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (flatItems.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIdx((prev) => (prev + 1) % flatItems.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIdx((prev) => (prev - 1 + flatItems.length) % flatItems.length);
    } else if (event.key === 'Enter') {
      const target = flatItems[activeIdx];
      if (target) {
        event.preventDefault();
        navigate(target.route);
        onClose();
      }
    }
  };

  if (!isOpen) return null;

  let runningIndex = -1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={UI_COPY.searchModalLabel}
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-12 sm:pt-16 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-xl rounded-sm border-2 border-rule-strong bg-paper p-5 shadow-sheet"
      >
        <div className="flex items-center justify-between gap-3 border-b border-rule pb-3">
          <label
            htmlFor="newspaper-search"
            className="font-serif text-base font-semibold text-ink"
          >
            {UI_COPY.searchModalLabel}
          </label>
          <button
            type="button"
            onClick={onClose}
            className="focus-ink rounded-sm border border-rule bg-paper-card px-2.5 py-1 font-sans text-xs font-semibold text-ink hover:bg-paper-alt"
          >
            {UI_COPY.closeLabel}
          </button>
        </div>

        <input
          ref={inputRef}
          id="newspaper-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleInputKeyDown}
          placeholder={UI_COPY.searchPlaceholder}
          aria-activedescendant={
            flatItems[activeIdx] ? `search-opt-${flatItems[activeIdx].id}` : undefined
          }
          className="focus-ink mt-3 w-full rounded-sm border border-rule-strong bg-paper-card px-3 py-2 font-sans text-sm text-ink placeholder:text-ink-soft"
        />

        <div className="mt-4 max-h-80 overflow-y-auto pr-1">
          {groupedResults.length === 0 ? (
            <p className="py-6 text-center font-serif italic text-sm text-ink-soft">
              {UI_COPY.searchNoResults}
            </p>
          ) : (
            <div className="space-y-4">
              {groupedResults.map((bucket) => (
                <div key={bucket.group}>
                  <p className="mb-1.5 border-b border-rule pb-1 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-brown">
                    {UI_COPY.searchGroupLabels[bucket.group]}
                  </p>
                  <ul className="space-y-1">
                    {bucket.items.map((item) => {
                      runningIndex += 1;
                      const isActive = runningIndex === activeIdx;
                      const currentIdx = runningIndex;
                      return (
                        <li key={item.id}>
                          <Link
                            id={`search-opt-${item.id}`}
                            to={item.route}
                            onMouseEnter={() => setActiveIdx(currentIdx)}
                            onClick={onClose}
                            className={`focus-ink block rounded-sm border px-2.5 py-2 transition-colors ${
                              isActive
                                ? 'border-deep-sage bg-paper-alt'
                                : 'border-transparent hover:border-rule hover:bg-paper-alt/65'
                            }`}
                          >
                            <span className="block font-serif text-sm font-semibold text-ink">
                              <HighlightMatch text={item.title} query={query} />
                            </span>
                            <span className="mt-0.5 block font-sans text-xs text-ink-soft line-clamp-2">
                              {item.section} ·{' '}
                              <HighlightMatch text={item.excerpt} query={query} />
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="mt-3 border-t border-rule pt-2 font-sans text-[11px] text-ink-soft">
          {UI_COPY.searchKeyboardHint}
        </p>
      </div>
    </div>
  );
}
