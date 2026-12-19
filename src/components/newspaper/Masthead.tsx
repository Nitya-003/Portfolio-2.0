import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Botanicals } from '@/components/illustrations';
import { EditorialText } from './TodoBadge';
import { ISSUE_INFO, NEWSPAPER_NAME, PROFILE, UI_COPY } from '@/data/content';
import type { EditionConfig } from '@/data/types';
import { useMotionControl } from '@/hooks/useMotionControl';

export interface MastheadProps {
  edition: EditionConfig;
  actions?: ReactNode;
  animatePrint?: boolean;
  onSecretTrigger?: () => void;
  mobileMenuOpen?: boolean;
  onOpenMobileMenu?: () => void;
  onOpenSearch?: () => void;
}

export function Masthead({
  edition,
  actions,
  animatePrint = false,
  onSecretTrigger,
  mobileMenuOpen = false,
  onOpenMobileMenu,
  onOpenSearch,
}: MastheadProps) {
  const { shouldAnimate } = useMotionControl();
  const shouldPrintAnimate = animatePrint && shouldAnimate;
  const [mobileCollapsed, setMobileCollapsed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setMobileCollapsed(window.scrollY > 72);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* MOBILE (<768px): Sticky compact masthead that collapses secondary rows on scroll */}
      <div className="no-print md:hidden sticky top-0 z-30 border-b border-rule-strong bg-paper/95 backdrop-blur-sm">
        <div className="flex items-center justify-between gap-2 px-3 py-1.5">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-label={UI_COPY.mobileMenuButtonLabel}
            className="focus-ink inline-flex min-h-[48px] min-w-[48px] items-center justify-center gap-1.5 rounded-sm border border-rule bg-paper-card px-2.5 font-sans text-xs font-bold uppercase tracking-wider text-ink hover:bg-paper-alt"
          >
            <svg viewBox="0 0 18 14" fill="none" aria-hidden="true" className="h-3.5 w-4">
              <path
                d="M1 2 H17 M1 7 H17 M1 12 H17"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <span className="sr-only sm:not-sr-only">{UI_COPY.mobileMenuButtonLabel}</span>
          </button>

          <Link
            to="/"
            className={`focus-ink truncate font-display font-extrabold tracking-tight text-ink transition-all duration-200 ${
              mobileCollapsed ? 'text-lg' : 'text-xl'
            }`}
          >
            {NEWSPAPER_NAME}
          </Link>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={UI_COPY.searchButtonLabel}
            className="focus-ink inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-sm border border-rule bg-paper-card text-ink hover:bg-paper-alt"
          >
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-4 w-4">
              <circle cx="7" cy="7" r="4.75" stroke="currentColor" strokeWidth="1.5" />
              <path d="M10.5 10.5 L14 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {!mobileCollapsed ? (
          <div className="border-t border-rule px-3 py-2 text-center">
            <p className="font-serif text-xs italic text-ink-soft">
              &ldquo;{PROFILE.tagline}&rdquo;
            </p>
            <div className="mt-1 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 font-sans text-[11px] text-ink-soft">
              <span className="font-semibold text-[color:var(--color-accent-sage-ink)]">
                {edition.label}
              </span>
              <span aria-hidden="true">·</span>
              <span>{ISSUE_INFO.establishedLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{ISSUE_INFO.publicationDate}</span>
            </div>
          </div>
        ) : null}
      </div>

      {/* TABLET & DESKTOP (>=768px): Full Editorial Masthead */}
      <header className="hidden md:block mx-auto w-full max-w-6xl px-6 pt-4 lg:px-8">
        {/* Top Utility & Editorial Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-2.5 text-xs text-ink-soft">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans">
            <span className="font-semibold uppercase tracking-[0.14em] text-ink">
              {ISSUE_INFO.establishedLabel}
            </span>
            <span aria-hidden="true" className="text-rule-strong">
              ·
            </span>
            <span>{ISSUE_INFO.locationLabel}</span>
            <span aria-hidden="true" className="text-rule-strong">
              ·
            </span>
            <span className="italic font-serif">{ISSUE_INFO.weatherNote}</span>
            {onSecretTrigger ? (
              <button
                type="button"
                onClick={onSecretTrigger}
                aria-label={UI_COPY.secretEggTriggerLabel}
                title={UI_COPY.secretEggTriggerLabel}
                className="focus-ink inline-flex items-center justify-center rounded-sm px-1 text-brown hover:text-ink transition-colors"
              >
                <span aria-hidden="true">✦</span>
              </button>
            ) : null}
          </div>

          {actions ? (
            <div className="no-print flex flex-wrap items-center gap-2">
              {actions}
            </div>
          ) : null}
        </div>

        {/* Fine top rules */}
        <motion.div
          initial={shouldPrintAnimate ? { scaleX: 0 } : false}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.45, delay: 0.15, ease: 'easeOut' }}
          className="mt-3 origin-center border-t-2 border-rule-strong"
        />
        <motion.div
          initial={shouldPrintAnimate ? { scaleX: 0 } : false}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.45, delay: 0.22, ease: 'easeOut' }}
          className="mt-[3px] origin-center border-t border-rule-strong"
        />

        {/* Main Title & Botanicals */}
        <div className="relative flex min-h-[124px] items-center justify-center gap-4 py-5">
          <Botanicals
            variant="sprig"
            className="h-16 w-14 shrink-0 opacity-85 lg:h-20 lg:w-16"
          />

          <div className="text-center">
            <motion.div
              initial={shouldPrintAnimate ? { opacity: 0.45, y: 4 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to="/"
                className="focus-ink inline-block font-display text-5xl font-extrabold tracking-tight text-ink lg:text-[4rem] leading-none"
              >
                {NEWSPAPER_NAME}
              </Link>
            </motion.div>

            <p className="mt-2 font-serif text-base italic leading-normal text-ink-soft">
              &ldquo;{PROFILE.tagline}&rdquo;
            </p>
          </div>

          <Botanicals
            variant="sprig"
            flip
            className="h-16 w-14 shrink-0 opacity-85 lg:h-20 lg:w-16"
          />
        </div>

        {/* Fine bottom rules + Issue Strip */}
        <motion.div
          initial={shouldPrintAnimate ? { scaleX: 0 } : false}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.45, delay: 0.3, ease: 'easeOut' }}
          className="origin-center border-t border-rule-strong"
        />
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-b-2 border-rule-strong py-2 font-sans text-xs tracking-wide text-ink-soft">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-ink">
              <EditorialText field={ISSUE_INFO.issueNumber} />
            </span>
            <span aria-hidden="true" className="text-rule-strong">
              ·
            </span>
            <span className="font-semibold uppercase tracking-[0.12em] text-[color:var(--color-accent-sage-ink)]">
              {edition.label}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <time dateTime={ISSUE_INFO.publicationDate}>
              {ISSUE_INFO.publicationDate}
            </time>
            <span aria-hidden="true" className="text-rule-strong">
              ·
            </span>
            <span>{ISSUE_INFO.priceLabel}</span>
          </div>
        </div>
      </header>
    </>
  );
}
