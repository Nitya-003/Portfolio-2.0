import { useState, type ReactNode } from 'react';
import {
  Botanicals,
  Character,
  Doodles,
  TrainScene,
} from '@/components/illustrations';
import {
  Button,
  Caption,
  Chip,
  Clipping,
  EditorialText,
  Heading,
  Kicker,
  PrintedReveal,
  Rule,
  Stamp,
  UnderlineLink,
} from '@/components/newspaper';
import {
  EXPERIENCE_AND_ACTIVITIES,
  JOURNEY_COPY,
  JOURNEY_STATIONS,
} from '@/data/content';
import { ReadingProgress } from '@/components/ui/ReadingProgress';

function renderStationIllustration(stationId: string): ReactNode {
  switch (stationId) {
    case 'station-2021-22':
      return <Botanicals variant="sprig" className="h-28 w-24" />;
    case 'station-2023-24':
      return <Doodles kind="stars" className="h-24 w-28" />;
    case 'station-2024':
      return <Character pose="writing-notebook" className="h-36 w-36" />;
    case 'station-2025':
      return <Character pose="beside-laptop" className="h-36 w-36" />;
    case 'station-2026':
      return <Character pose="holding-camera" className="h-36 w-36" />;
    case 'station-now':
      return <Character pose="turning-pages" className="h-36 w-36" />;
    case 'station-next':
    default:
      return <Doodles kind="paper-plane" className="h-24 w-28" />;
  }
}

export default function Journey() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'scenic' | 'list'>('scenic');

  const activeStation = JOURNEY_STATIONS[activeIndex] ?? JOURNEY_STATIONS[0];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + JOURNEY_STATIONS.length) % JOURNEY_STATIONS.length,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % JOURNEY_STATIONS.length);
  };

  return (
    <div className="space-y-10">
      <ReadingProgress />
      {/* Header & View Mode Controls */}
      <header className="space-y-4 border-b border-rule pb-6">
        <Kicker tone="sage">{JOURNEY_COPY.kicker}</Kicker>

        <Heading
          as="h1"
          id="page-heading"
          tabIndex={-1}
          variant="masthead"
          className="text-3xl sm:text-5xl"
        >
          {JOURNEY_COPY.headline}
        </Heading>

        <Heading as="p" variant="deck">
          {JOURNEY_COPY.deck}
        </Heading>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <Caption>{JOURNEY_COPY.keyboardHint}</Caption>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant={viewMode === 'scenic' ? 'primary' : 'secondary'}
              size="sm"
              aria-pressed={viewMode === 'scenic'}
              onClick={() => setViewMode('scenic')}
            >
              {JOURNEY_COPY.scenicViewLabel}
            </Button>
            <Button
              variant={viewMode === 'list' ? 'primary' : 'secondary'}
              size="sm"
              aria-pressed={viewMode === 'list'}
              onClick={() => setViewMode('list')}
            >
              {JOURNEY_COPY.listViewLabel}
            </Button>
          </div>
        </div>
      </header>

      {viewMode === 'scenic' ? (
        <section aria-label={JOURNEY_COPY.scenicViewLabel} className="space-y-8">
          {/* Illustrated Railway Track */}
          <TrainScene
            stations={JOURNEY_STATIONS}
            activeIndex={activeIndex}
            onSelectStation={setActiveIndex}
            stationPrefix={JOURNEY_COPY.stationPrefix}
          />

          {/* Screen-reader chronological list always accessible */}
          <ol className="sr-only">
            {JOURNEY_STATIONS.map((station) => (
              <li key={station.id}>
                {station.period}: {station.title} —{' '}
                {station.highlights.map((h) => h.text).join('; ')}
              </li>
            ))}
          </ol>

          {/* Selected Station Newspaper Clipping Story Card */}
          <div className="mx-auto max-w-4xl">
            <Clipping tilt="none" className="w-full">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
                <div className="md:col-span-4 flex flex-col items-center justify-center rounded-sm border border-rule bg-paper/70 p-4">
                  <Stamp
                    label={`${JOURNEY_COPY.stationPrefix} ${activeStation.stationNumber}`}
                    sublabel={activeStation.period}
                    shape="circular"
                    tone="sage"
                    className="mb-2"
                  />
                  {renderStationIllustration(activeStation.id)}
                </div>

                <div className="md:col-span-8 space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-2">
                    <Heading as="h2" variant="subhead">
                      {activeStation.title}
                    </Heading>
                    <span className="font-hand text-2xl font-bold text-brown">
                      {activeStation.period}
                    </span>
                  </div>

                  <Kicker>{JOURNEY_COPY.milestonesLabel}</Kicker>

                  <ul className="space-y-2 list-disc pl-5 font-serif text-base text-ink">
                    {activeStation.highlights.map((item, idx) => (
                      <li key={`${activeStation.id}-hl-${idx}`}>
                        <EditorialText field={item} />
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
                    <Button variant="secondary" size="sm" onClick={handlePrev}>
                      ← {JOURNEY_COPY.prevStationLabel}
                    </Button>
                    <Button variant="secondary" size="sm" onClick={handleNext}>
                      {JOURNEY_COPY.nextStationLabel} →
                    </Button>
                  </div>
                </div>
              </div>
            </Clipping>
          </div>
        </section>
      ) : (
        /* Plain Chronological List View */
        <section aria-label={JOURNEY_COPY.listViewLabel}>
          <ol className="space-y-5 border-l-2 border-deep-sage/60 pl-6">
            {JOURNEY_STATIONS.map((station) => (
              <li
                key={station.id}
                className="rounded-sm border border-rule bg-paper-card p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <Heading as="h2" variant="subhead">
                    {JOURNEY_COPY.stationPrefix} {station.stationNumber}:{' '}
                    {station.title}
                  </Heading>
                  <span className="font-hand text-2xl font-bold text-brown">
                    {station.period}
                  </span>
                </div>

                <ul className="mt-3 space-y-1.5 list-disc pl-5 font-serif text-ink">
                  {station.highlights.map((item, idx) => (
                    <li key={`${station.id}-list-${idx}`}>
                      <EditorialText field={item} />
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>
      )}

      <Rule variant="ornamental" />

      {/* Full Experience & Community Roles Ledger */}
      <section aria-labelledby="experience-ledger-heading" className="space-y-6">
        <div>
          <Kicker tone="brown">{JOURNEY_COPY.experienceSectionKicker}</Kicker>
          <PrintedReveal>
            <Heading as="h2" id="experience-ledger-heading" variant="headline">
              {JOURNEY_COPY.experienceSectionHeading}
            </Heading>
          </PrintedReveal>
        </div>

        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {EXPERIENCE_AND_ACTIVITIES.map((item) => (
            <li
              key={item.id}
              className="flex flex-col justify-between rounded-sm border border-rule bg-paper-card p-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Chip tone="sage">{item.kind}</Chip>
                  {item.period && item.period.status === 'verified' ? (
                    <span className="font-hand text-lg text-ink-soft">
                      <EditorialText field={item.period} />
                    </span>
                  ) : null}
                </div>
                <h3 className="font-serif text-base font-bold text-ink">
                  {item.role}
                </h3>
                <p className="font-sans text-sm font-medium text-ink-soft">
                  {item.organization}
                </p>
                {item.summary ? (
                  <p className="font-sans text-sm text-ink">{item.summary}</p>
                ) : null}
              </div>

              {item.url ? (
                <div className="mt-3 border-t border-rule pt-2 text-xs">
                  <UnderlineLink href={item.url} external>
                    {JOURNEY_COPY.articleLinkLabel}
                  </UnderlineLink>
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
