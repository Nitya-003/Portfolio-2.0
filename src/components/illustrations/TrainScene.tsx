import { useEffect, useId, useRef, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import type { JourneyStation } from '@/data/types';
import { useMotionControl } from '@/hooks/useMotionControl';

export interface TrainSceneProps {
  stations: JourneyStation[];
  activeIndex: number;
  onSelectStation: (index: number) => void;
  stationPrefix: string;
  className?: string;
}

function SteamTrainSvgGroup({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <g className={reducedMotion ? '' : 'train-chug'}>
      {/* Rising smoke puffs from funnel */}
      <g className={reducedMotion ? '' : 'illu-steam'}>
        <circle
          cx="104"
          cy="14"
          r="7"
          fill="var(--color-paper-alt, #F3EAD3)"
          fillOpacity="0.82"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <circle
          cx="91"
          cy="7"
          r="9"
          fill="var(--color-ivory, #FBF6EA)"
          fillOpacity="0.72"
          stroke="currentColor"
          strokeOpacity="0.38"
          strokeWidth="1.1"
        />
        <circle
          cx="76"
          cy="3"
          r="6"
          fill="var(--color-paper-alt, #F3EAD3)"
          fillOpacity="0.58"
          stroke="currentColor"
          strokeOpacity="0.3"
          strokeWidth="1"
        />
      </g>

      {/* Tender / passenger carriage */}
      <rect
        x="4"
        y="40"
        width="44"
        height="34"
        rx="3"
        fill="var(--color-paper-alt, #F3EAD3)"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <rect
        x="10"
        y="47"
        width="13"
        height="12"
        rx="1.5"
        fill="var(--color-ivory, #FBF6EA)"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <rect
        x="29"
        y="47"
        width="13"
        height="12"
        rx="1.5"
        fill="var(--color-ivory, #FBF6EA)"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M1 40 L51 40"
        stroke="var(--color-accent-warm, #7A5A3C)"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Coupling */}
      <path d="M48 67 L58 67" stroke="currentColor" strokeWidth="2.2" />

      {/* Locomotive cabin */}
      <rect
        x="56"
        y="32"
        width="28"
        height="42"
        rx="2"
        fill="var(--color-accent-warm, #7A5A3C)"
        fillOpacity="0.45"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M52 32 L87 32"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <rect
        x="63"
        y="39"
        width="14"
        height="13"
        rx="1.5"
        fill="var(--color-ivory, #FBF6EA)"
        stroke="currentColor"
        strokeWidth="1.3"
      />

      {/* Boiler */}
      <rect
        x="84"
        y="44"
        width="40"
        height="30"
        rx="4"
        fill="var(--color-accent-soft, #9DB09A)"
        fillOpacity="0.62"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      {/* Boiler bands */}
      <path
        d="M96 44 L96 74 M110 44 L110 74"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />

      {/* Funnel / smokestack */}
      <path
        d="M106 44 L104 25 L114 25 L112 44 Z"
        fill="var(--color-ink-primary, #1F1D1A)"
        fillOpacity="0.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Brass headlamp */}
      <circle
        cx="126"
        cy="54"
        r="4"
        fill="var(--color-accent-warm, #E8C36A)"
        stroke="currentColor"
        strokeWidth="1.3"
      />

      {/* Cowcatcher */}
      <path
        d="M124 74 L135 79 L124 79 Z"
        fill="var(--color-accent-rose, #D9A5A6)"
        fillOpacity="0.7"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />

      {/* Chassis */}
      <path
        d="M4 75 L126 75"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Spoked wheels */}
      {[16, 36, 68, 92, 113].map((cx, i) => (
        <g key={cx}>
          <circle
            cx={cx}
            cy="81"
            r={i === 2 ? 7.5 : 6}
            fill="var(--color-paper-tint, #E6D8BC)"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx={cx} cy="81" r="2" fill="currentColor" />
        </g>
      ))}
      <path
        d="M68 81 L113 81"
        stroke="var(--color-accent-rose, #D9A5A6)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  );
}

export function TrainScene({
  stations,
  activeIndex,
  onSelectStation,
  stationPrefix,
  className = '',
}: TrainSceneProps) {
  const uid = useId().replace(/:/g, '');
  const { shouldAnimate } = useMotionControl();
  const prefersReducedMotion = !shouldAnimate;
  const desktopButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mobileButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const count = Math.max(1, stations.length);
  const svgWidth = 1120;
  const firstX = 95;
  const lastX = 1025;
  const getStationX = (idx: number) =>
    count === 1 ? svgWidth / 2 : firstX + (idx / (count - 1)) * (lastX - firstX);

  const activeStationX = getStationX(activeIndex);
  const trainX = activeStationX - 68;
  const cloudParallax = prefersReducedMotion ? 0 : -(activeIndex - 3) * 14;

  useEffect(() => {
    const btn = desktopButtonRefs.current[activeIndex];
    if (btn && typeof btn.scrollIntoView === 'function') {
      btn.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        inline: 'nearest',
        block: 'nearest',
      });
    }
  }, [activeIndex, prefersReducedMotion]);

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    idx: number,
    refs: React.MutableRefObject<Array<HTMLButtonElement | null>>,
  ) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      const next = (idx + 1) % stations.length;
      onSelectStation(next);
      refs.current[next]?.focus();
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      const prev = (idx - 1 + stations.length) % stations.length;
      onSelectStation(prev);
      refs.current[prev]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      onSelectStation(0);
      refs.current[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      const last = stations.length - 1;
      onSelectStation(last);
      refs.current[last]?.focus();
    }
  };

  return (
    <div className={className}>
      {/* DESKTOP & TABLET: Horizontal Countryside Railway */}
      <div className="hidden md:block overflow-x-auto rounded-sm border border-rule bg-paper-card shadow-sheet">
        <div className="relative min-w-[920px] select-none pb-28">
          <svg
            viewBox={`0 0 ${svgWidth} 240`}
            fill="none"
            aria-hidden="true"
            className="block w-full h-auto text-ink"
          >
            <defs>
              <filter id={`hill-wash-${uid}`} x="-5%" y="-5%" width="110%" height="110%">
                <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" result="n" />
                <feDisplacementMap in="SourceGraphic" in2="n" scale="2" />
              </filter>
            </defs>

            {/* Drifting parallax clouds */}
            <motion.g
              animate={{ x: cloudParallax }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 70, damping: 18 }
              }
            >
              <g className={prefersReducedMotion ? '' : 'cloud-drift'}>
                <path
                  d="M110 56 C110 42, 134 38, 144 48 C154 36, 180 40, 182 54 C194 56, 196 70, 180 70 L114 70 C100 70, 98 58, 110 56 Z"
                  fill="var(--color-paper-alt, #F3EAD3)"
                  fillOpacity="0.8"
                  stroke="currentColor"
                  strokeOpacity="0.45"
                  strokeWidth="1.3"
                />
                <path
                  d="M740 48 C740 35, 762 32, 770 42 C780 30, 806 34, 808 48 C818 50, 818 62, 804 62 L744 62 C730 62, 730 50, 740 48 Z"
                  fill="var(--color-paper-alt, #F3EAD3)"
                  fillOpacity="0.8"
                  stroke="currentColor"
                  strokeOpacity="0.45"
                  strokeWidth="1.3"
                />
              </g>
              <g className={prefersReducedMotion ? '' : 'cloud-drift-slow'}>
                <path
                  d="M420 40 C420 26, 444 22, 454 32 C466 20, 494 24, 496 38 C508 40, 508 54, 494 54 L424 54 C410 54, 410 42, 420 40 Z"
                  fill="var(--color-ivory, #FBF6EA)"
                  fillOpacity="0.85"
                  stroke="currentColor"
                  strokeOpacity="0.4"
                  strokeWidth="1.3"
                />
              </g>
            </motion.g>

            {/* Rolling distant hills */}
            <g filter={`url(#hill-wash-${uid})`}>
              <path
                d="M0 175 Q170 105 340 155 T680 148 T1020 158 L1120 140 L1120 220 L0 220 Z"
                fill="var(--color-accent-soft, #9DB09A)"
                fillOpacity="0.22"
              />
              <path
                d="M0 185 Q220 132 460 178 T900 168 L1120 178 L1120 225 L0 225 Z"
                fill="var(--color-accent-olive, #6B6B3F)"
                fillOpacity="0.16"
              />
              <rect
                x="0"
                y="198"
                width={svgWidth}
                height="42"
                fill="var(--color-paper-tint, #E6D8BC)"
                fillOpacity="0.38"
              />
            </g>

            {/* Ink hill outlines */}
            <path
              d="M0 175 Q170 108 340 155 T680 148 T1020 158 L1120 142"
              stroke="currentColor"
              strokeOpacity="0.35"
              strokeWidth="1.2"
            />

            {/* Swaying wildflowers along the countryside */}
            {[160, 290, 440, 610, 770, 930].map((fx, i) => (
              <g
                key={fx}
                transform={`translate(${fx}, 198)`}
                className={prefersReducedMotion ? '' : 'flower-sway'}
              >
                <path
                  d="M0 0 C-2 -8, 1 -14, 0 -19"
                  stroke="var(--color-accent, #5F7B5E)"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                <circle
                  cx="0"
                  cy="-21"
                  r="4"
                  fill={
                    i % 2 === 0
                      ? 'var(--color-accent-rose, #D9A5A6)'
                      : 'var(--color-paper-alt, #F3EAD3)'
                  }
                  fillOpacity="0.85"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </g>
            ))}

            {/* Railway sleepers & rail */}
            <g>
              {Array.from({ length: 44 }).map((_, i) => (
                <line
                  key={i}
                  x1={32 + i * 24}
                  y1={212}
                  x2={32 + i * 24}
                  y2={220}
                  stroke="var(--color-accent-warm, #7A5A3C)"
                  strokeWidth="2.4"
                />
              ))}
              <line
                x1="20"
                y1="213"
                x2={svgWidth - 20}
                y2="213"
                stroke="currentColor"
                strokeWidth="2.2"
              />
              <line
                x1="20"
                y1="218"
                x2={svgWidth - 20}
                y2="218"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
            </g>

            {/* Station milestone posts on track */}
            {stations.map((station, idx) => {
              const x = getStationX(idx);
              const isSelected = idx === activeIndex;
              return (
                <g key={station.id}>
                  <line
                    x1={x}
                    y1={194}
                    x2={x}
                    y2={216}
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <circle
                    cx={x}
                    cy={213}
                    r={isSelected ? 5.5 : 4}
                    fill={
                      isSelected
                        ? 'var(--color-accent-rose, #D9A5A6)'
                        : 'var(--color-paper-card, #FCF8EF)'
                    }
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </g>
              );
            })}

            {/* Animated Steam Train */}
            <motion.g
              initial={false}
              animate={{ x: trainX, y: 126 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 110, damping: 18 }
              }
            >
              <SteamTrainSvgGroup reducedMotion={prefersReducedMotion} />
            </motion.g>
          </svg>

          {/* Interactive Station Signpost Overlay */}
          <div className="relative mx-auto h-24 w-full">
            {stations.map((station, idx) => {
              const leftPct = (getStationX(idx) / svgWidth) * 100;
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={station.id}
                  ref={(el) => {
                    desktopButtonRefs.current[idx] = el;
                  }}
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={`${stationPrefix} ${station.stationNumber}: ${station.period} — ${station.title}`}
                  onClick={() => onSelectStation(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx, desktopButtonRefs)}
                  style={{ left: `${leftPct}%` }}
                  className={`focus-ink absolute top-2 -translate-x-1/2 w-[124px] rounded-sm border px-2 py-2 text-center transition-all ${
                    isSelected
                      ? 'border-2 border-deep-sage bg-paper-alt shadow-clipping -translate-y-0.5'
                      : 'border-rule-strong bg-paper-card hover:bg-paper-alt/80'
                  }`}
                >
                  <span className="block font-hand text-lg font-bold leading-none text-brown">
                    {station.period}
                  </span>
                  <span className="mt-1 block font-sans text-[11px] font-semibold leading-tight text-ink line-clamp-2">
                    {station.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* MOBILE: Dedicated Vertical Railway & Station Signs */}
      <div className="md:hidden rounded-sm border border-rule bg-paper-card p-4 shadow-sheet">
        <div className="relative pl-12">
          {/* Vertical railway track */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-5 top-4 w-1 border-x border-rule-strong bg-paper-tint/70"
          />

          {/* Compact vertical locomotive indicator */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 transition-transform duration-300 motion-reduce:transition-none"
            style={{
              transform: `translateY(${activeIndex * 76}px)`,
            }}
          >
            <svg viewBox="0 0 46 44" fill="none" className="h-11 w-11 text-ink">
              <rect
                x="6"
                y="12"
                width="32"
                height="24"
                rx="4"
                fill="var(--color-accent-soft, #9DB09A)"
                fillOpacity="0.65"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <circle
                cx="22"
                cy="24"
                r="5"
                fill="var(--color-accent-warm, #E8C36A)"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <path d="M12 12 L14 4 L30 4 L32 12" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </div>

          <ul className="space-y-3">
            {stations.map((station, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <li key={station.id} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-8 top-4 h-3 w-3 rounded-full border border-ink ${
                      isSelected ? 'bg-rose' : 'bg-paper'
                    }`}
                  />
                  <button
                    ref={(el) => {
                      mobileButtonRefs.current[idx] = el;
                    }}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectStation(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx, mobileButtonRefs)}
                    className={`focus-ink min-h-[52px] w-full rounded-sm border px-3.5 py-2.5 text-left transition-colors ${
                      isSelected
                        ? 'border-2 border-deep-sage bg-paper-alt shadow-clipping'
                        : 'border-rule bg-paper/70 hover:bg-paper-alt/60'
                    }`}
                  >
                    <span className="font-hand text-lg font-bold text-brown">
                      {station.period}
                    </span>
                    <span className="ml-2 font-serif text-sm font-semibold text-ink">
                      {station.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
