import { useState } from 'react';
import { UI_COPY } from '@/data/content';
import { useMotionControl } from '@/hooks/useMotionControl';

export interface TickerProps {
  items?: string[];
}

export function Ticker({ items = [] }: TickerProps) {
  const { prefersReducedMotion, shouldAnimate } = useMotionControl();
  const [userPaused, setUserPaused] = useState(false);
  const [hoverOrFocusPaused, setHoverOrFocusPaused] = useState(false);

  if (items.length === 0) return null;

  const isPaused = userPaused || hoverOrFocusPaused || !shouldAnimate;

  return (
    <section
      aria-label={UI_COPY.tickerAriaLabel}
      className="no-print border-b border-rule bg-paper-alt/70"
    >
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-1.5 sm:px-6 lg:px-8">
        <span className="shrink-0 rounded-sm border border-rule-strong bg-ink px-2 py-0.5 font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-paper">
          {UI_COPY.tickerBadge}
        </span>

        {prefersReducedMotion ? (
          /* Static readable list when reduced motion is enabled */
          <ul className="flex flex-1 flex-wrap items-center gap-x-5 gap-y-1 font-sans text-xs text-ink-soft">
            {items.map((item, idx) => (
              <li key={idx} className="inline-flex items-center gap-2">
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : (
          <>
            {/* Screen-reader friendly single static list */}
            <ul className="sr-only">
              {items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            {/* Visual scrolling ticker that pauses on hover, focus, or button */}
            <div
              className={`min-w-0 flex-1 overflow-hidden ${isPaused ? 'ticker-paused' : ''}`}
              onMouseEnter={() => setHoverOrFocusPaused(true)}
              onMouseLeave={() => setHoverOrFocusPaused(false)}
              onFocus={() => setHoverOrFocusPaused(true)}
              onBlur={() => setHoverOrFocusPaused(false)}
            >
              <div className="ticker-track font-sans text-xs text-ink" aria-hidden="true">
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex shrink-0 items-center">
                    {items.map((item, idx) => (
                      <span
                        key={`${dup}-${idx}`}
                        className="inline-flex items-center whitespace-nowrap pr-6"
                      >
                        <span>{item}</span>
                        <span className="ml-6 text-brown" aria-hidden="true">
                          ◆
                        </span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setUserPaused((prev) => !prev)}
              aria-pressed={userPaused}
              aria-label={
                userPaused ? UI_COPY.tickerResumeLabel : UI_COPY.tickerPauseLabel
              }
              className="focus-ink shrink-0 min-h-[48px] md:min-h-0 rounded-sm border border-rule bg-paper-card px-3 py-1 md:px-2 md:py-0.5 font-sans text-[11px] font-semibold text-ink hover:bg-paper-tint"
            >
              {userPaused ? UI_COPY.tickerPlayButtonText : UI_COPY.tickerPauseButtonText}
            </button>
          </>
        )}
      </div>
    </section>
  );
}
