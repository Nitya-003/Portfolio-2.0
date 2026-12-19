import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Botanicals,
  CertificateArt,
  Doodles,
} from '@/components/illustrations';
import {
  Button,
  Caption,
  Clipping,
  EditorialText,
  Heading,
  Kicker,
  PrintedReveal,
  Rule,
  Stamp,
} from '@/components/newspaper';
import { ACHIEVEMENTS, ACHIEVEMENTS_COPY } from '@/data/content';
import { ReadingProgress } from '@/components/ui/ReadingProgress';
import type { AchievementItem } from '@/data/types';

function getStampTone(group: AchievementItem['group']) {
  switch (group) {
    case 'hackathons':
      return 'rose' as const;
    case 'programs':
      return 'sage' as const;
    case 'events':
      return 'brown' as const;
    case 'open-source':
      return 'olive' as const;
    case 'academic':
    default:
      return 'sage' as const;
  }
}

interface ScrapbookCardProps {
  item: AchievementItem;
  index: number;
  onOpen: (item: AchievementItem, triggerEl: HTMLButtonElement) => void;
}

function ScrapbookCard({ item, index, onOpen }: ScrapbookCardProps) {
  const tilt = index % 3 === 0 ? 'left' : index % 3 === 1 ? 'right' : 'none';
  const stampTone = getStampTone(item.group);

  const cardInner = (
    <div className="space-y-3 text-left">
      <div className="flex items-start justify-between gap-3">
        <Stamp
          label={item.category}
          shape={item.displayKind === 'certificate' ? 'circular' : 'rectangular'}
          tone={stampTone}
        />
        {item.year && item.year.status === 'verified' ? (
          <span className="font-hand text-xl text-ink-soft">
            <EditorialText field={item.year} />
          </span>
        ) : null}
      </div>

      {item.displayKind === 'certificate' ? (
        <div className="flex justify-center py-1">
          <CertificateArt
            kind={index % 2 === 0 ? 'certificate' : 'ribbon'}
            className="h-20 w-28"
          />
        </div>
      ) : null}

      {item.displayKind === 'photo' ? (
        <div className="flex justify-center py-1">
          <CertificateArt kind="photo" className="h-20 w-28" />
        </div>
      ) : null}

      <div>
        <h3 className="font-serif text-lg font-bold leading-snug text-ink group-hover:text-[color:var(--color-accent-sage-ink)]">
          {item.title}
        </h3>
        <p className="mt-1 font-sans text-sm font-medium text-ink-soft">
          {item.org}
        </p>
      </div>

      {item.detail && item.detail.status === 'verified' ? (
        <div className="border-t border-rule pt-2 font-sans text-xs text-ink-soft">
          <p className="line-clamp-2">{item.detail.text}</p>
        </div>
      ) : null}
    </div>
  );

  return (
    <li>
      <button
        type="button"
        onClick={(e) => onOpen(item, e.currentTarget)}
        aria-label={`${ACHIEVEMENTS_COPY.openItemLabel}: ${item.title}, ${item.org}`}
        className="focus-ink group block h-full w-full text-left"
      >
        {item.displayKind === 'clipping' ? (
          <Clipping tilt={tilt} className="h-full">
            {cardInner}
          </Clipping>
        ) : item.displayKind === 'certificate' ? (
          <div className="h-full rounded-sm border-2 border-double border-rule-strong bg-paper-card p-5 shadow-clipping transition-transform duration-200 md:group-hover:-translate-y-0.5">
            {cardInner}
          </div>
        ) : (
          <div className="h-full rounded-sm border border-rule-strong bg-paper-card p-5 shadow-clipping transition-transform duration-200 md:rotate-[0.5deg] md:group-hover:rotate-0">
            {cardInner}
          </div>
        )}
      </button>
    </li>
  );
}

interface MilestoneModalProps {
  items: AchievementItem[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
}

function MilestoneModal({
  items,
  activeIndex,
  onSelectIndex,
  onClose,
}: MilestoneModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const item = items[activeIndex];

  const goPrev = useCallback(() => {
    onSelectIndex((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, onSelectIndex]);

  const goNext = useCallback(() => {
    onSelectIndex((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, onSelectIndex]);

  useEffect(() => {
    closeBtnRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
        return;
      }

      if (event.key === 'Tab' && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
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

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="milestone-modal-title"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-sm border-2 border-rule-strong bg-paper p-6 shadow-sheet sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-rule pb-4">
          <div>
            <Kicker tone="sage">{item.category}</Kicker>
            <Heading
              as="h2"
              id="milestone-modal-title"
              variant="headline"
              className="mt-1"
            >
              {item.title}
            </Heading>
          </div>

          <Button
            ref={closeBtnRef}
            variant="secondary"
            size="sm"
            onClick={onClose}
          >
            {ACHIEVEMENTS_COPY.closeModalLabel}
          </Button>
        </div>

        <div className="mt-5 space-y-5">
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 font-sans text-sm">
            <div className="rounded-sm border border-rule bg-paper-card p-3">
              <dt className="text-xs font-bold uppercase tracking-wider text-ink-soft">
                {ACHIEVEMENTS_COPY.modalOrgLabel}
              </dt>
              <dd className="mt-1 font-semibold text-ink">{item.org}</dd>
            </div>
            {item.year && item.year.status === 'verified' ? (
              <div className="rounded-sm border border-rule bg-paper-card p-3">
                <dt className="text-xs font-bold uppercase tracking-wider text-ink-soft">
                  {ACHIEVEMENTS_COPY.modalDateLabel}
                </dt>
                <dd className="mt-1 font-hand text-xl text-ink">
                  <EditorialText field={item.year} />
                </dd>
              </div>
            ) : null}
          </dl>

          {item.detail && item.detail.status === 'verified' ? (
            <div className="rounded-sm border border-rule bg-paper-card p-4">
              <Kicker className="mb-2">{ACHIEVEMENTS_COPY.modalDetailLabel}</Kicker>
              <div className="font-serif text-ink">
                <EditorialText field={item.detail} />
              </div>
            </div>
          ) : null}

          {item.certificateImage && item.certificateImage.status === 'verified' ? (
            <div className="rounded-sm border-2 border-dashed border-rule-strong bg-paper-alt/45 p-5 text-center">
              <Kicker className="mb-3">
                {ACHIEVEMENTS_COPY.modalCertificateLabel}
              </Kicker>
              <CertificateArt
                kind={item.displayKind === 'photo' ? 'photo' : 'certificate'}
                className="mx-auto h-28 w-44"
              />
              <div className="mt-3">
                <EditorialText field={item.certificateImage} />
              </div>
            </div>
          ) : null}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
          <p className="font-sans text-xs text-ink-soft">
            {ACHIEVEMENTS_COPY.modalKeyboardHint}
          </p>
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={goPrev}>
              ← {ACHIEVEMENTS_COPY.prevItemLabel}
            </Button>
            <Button variant="secondary" size="sm" onClick={goNext}>
              {ACHIEVEMENTS_COPY.nextItemLabel} →
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Achievements() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const groupedSections = useMemo(
    () =>
      ACHIEVEMENTS_COPY.groups.map((group) => ({
        ...group,
        items: ACHIEVEMENTS.filter((item) => item.group === group.id),
      })),
    [],
  );

  const flatItems = useMemo(
    () => groupedSections.flatMap((g) => g.items),
    [groupedSections],
  );

  const handleOpen = (item: AchievementItem, triggerEl: HTMLButtonElement) => {
    triggerRef.current = triggerEl;
    const idx = flatItems.findIndex((i) => i.id === item.id);
    if (idx >= 0) setActiveIndex(idx);
  };

  const handleClose = () => {
    setActiveIndex(null);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  return (
    <div className="space-y-10">
      <ReadingProgress />
      {/* Scrapbook Masthead */}
      <header className="relative border-b border-rule pb-8">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <Kicker tone="rose">{ACHIEVEMENTS_COPY.kicker}</Kicker>
            <Heading
              as="h1"
              id="page-heading"
              tabIndex={-1}
              variant="masthead"
              className="text-3xl sm:text-5xl"
            >
              {ACHIEVEMENTS_COPY.headline}
            </Heading>
            <Heading as="p" variant="deck">
              {ACHIEVEMENTS_COPY.deck}
            </Heading>
            <Caption>{ACHIEVEMENTS_COPY.scrapbookHint}</Caption>
          </div>

          <div className="hidden sm:flex items-center gap-3">
            <Doodles kind="stars" className="h-14 w-16 opacity-80" />
            <Botanicals variant="flower" className="h-24 w-20 opacity-85" />
          </div>
        </div>
      </header>

      {/* Five Scrapbook Groups */}
      <div className="space-y-12">
        {groupedSections.map((group, groupIdx) => (
          <section
            key={group.id}
            aria-labelledby={`group-${group.id}`}
            className="space-y-5"
          >
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <Kicker tone="brown">{group.kicker}</Kicker>
                <PrintedReveal>
                  <Heading as="h2" id={`group-${group.id}`} variant="headline">
                    {group.title}
                  </Heading>
                </PrintedReveal>
              </div>
              <Botanicals
                variant={groupIdx % 2 === 0 ? 'sprig' : 'fern'}
                className="h-12 w-12 opacity-70"
              />
            </div>

            <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item, idx) => (
                <ScrapbookCard
                  key={item.id}
                  item={item}
                  index={idx}
                  onOpen={handleOpen}
                />
              ))}
            </ul>

            {groupIdx < groupedSections.length - 1 ? (
              <Rule variant="ornamental" className="pt-4" />
            ) : null}
          </section>
        ))}
      </div>

      {activeIndex !== null ? (
        <MilestoneModal
          items={flatItems}
          activeIndex={activeIndex}
          onSelectIndex={setActiveIndex}
          onClose={handleClose}
        />
      ) : null}
    </div>
  );
}
