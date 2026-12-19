import type { ReactNode } from 'react';
import {
  Botanicals,
  Character,
  Doodles,
  SkillArt,
} from '@/components/illustrations';
import {
  Byline,
  Caption,
  Chip,
  Clipping,
  Column,
  ColumnGroup,
  DropCap,
  EditorialText,
  Heading,
  Kicker,
  PrintedReveal,
  PullQuote,
  Rule,
  Stamp,
  TodoBadge,
  UnderlineLink,
} from '@/components/newspaper';
import { ReadingProgress } from '@/components/ui/ReadingProgress';
import { TiltFrame } from '@/components/ui/TiltFrame';
import {
  ABOUT,
  COVER_STORY_COPY,
  EDUCATION,
  ISSUE_INFO,
  PROFILE,
  SKILL_DESKS,
} from '@/data/content';

function renderInterestIllustration(id: string): ReactNode {
  switch (id) {
    case 'books':
      return <SkillArt kind="books" className="h-10 w-10 shrink-0" />;
    case 'photography':
      return <Doodles kind="camera" className="h-9 w-10 shrink-0" />;
    case 'words-music-art':
      return <Doodles kind="stars" className="h-9 w-10 shrink-0" />;
    case 'creativity-design':
      return <SkillArt kind="pencils" className="h-10 w-10 shrink-0" />;
    case 'tech-exploration':
    default:
      return <SkillArt kind="lightbulb" className="h-10 w-10 shrink-0" />;
  }
}

export default function CoverStory() {
  return (
    <article aria-labelledby="page-heading" className="space-y-8">
      <ReadingProgress />

      {/* Magazine Feature Header + Large Illustrated Portrait */}
      <header className="grid grid-cols-1 gap-8 border-b border-rule pb-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 space-y-4">
          <Kicker tone="sage">{COVER_STORY_COPY.kicker}</Kicker>

          <Heading
            as="h1"
            id="page-heading"
            tabIndex={-1}
            variant="masthead"
            className="text-3xl sm:text-5xl"
          >
            {COVER_STORY_COPY.headline}
          </Heading>

          <Heading as="p" variant="deck">
            {COVER_STORY_COPY.deck}
          </Heading>

          <Byline
            author={PROFILE.name}
            location={ISSUE_INFO.locationLabel}
            date={ISSUE_INFO.publicationDate}
            readTime={COVER_STORY_COPY.readTime}
          />

          <div className="flex items-start gap-3 rounded-sm border-l-2 border-rose bg-paper-alt/45 px-4 py-2.5">
            <Doodles kind="stars" className="h-7 w-9 shrink-0 opacity-80" />
            <p className="font-hand text-xl leading-snug text-ink-soft">
              {COVER_STORY_COPY.marginNote}
            </p>
          </div>
        </div>

        <figure className="relative lg:col-span-5 rounded-sm border border-rule bg-paper-card p-5 shadow-sheet">
          <Botanicals
            variant="corner"
            className="pointer-events-none absolute left-1 top-1 h-16 w-16 opacity-75"
          />
          <Botanicals
            variant="corner"
            flip
            className="pointer-events-none absolute right-1 top-1 h-16 w-16 opacity-75"
          />

          <TiltFrame>
            <Character
              pose="reading-newspaper"
              title={`${PROFILE.name} reading a newspaper`}
              className="mx-auto h-64 w-full max-w-[260px]"
            />
          </TiltFrame>

          <Caption align="center">{COVER_STORY_COPY.portraitCaption}</Caption>
        </figure>
      </header>

      {/* Main 12-Column Feature Grid: Multi-Column Story + Sidebar */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Main Editorial Article (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          <ColumnGroup columns={2}>
            {/* I. Introduction */}
            <Column className="mb-6">
              <PrintedReveal>
                <Heading as="h2" variant="subhead" className="mb-3">
                  {COVER_STORY_COPY.sections.introHeading}
                </Heading>
              </PrintedReveal>
              <DropCap>{ABOUT.shortBio}</DropCap>
            </Column>

            {/* II. Education */}
            <Column className="mb-6">
              <PrintedReveal>
                <Heading as="h2" variant="subhead" className="mb-3">
                  {COVER_STORY_COPY.sections.educationHeading}
                </Heading>
              </PrintedReveal>
              <p className="editorial-measure font-serif text-ink mb-3">
                {ABOUT.educationSummary}
              </p>
              <ul className="space-y-2.5 border-l border-rule pl-4 font-sans text-sm">
                {EDUCATION.map((edu) => (
                  <li key={edu.id}>
                    <p className="font-semibold text-ink">
                      {edu.credential}
                      {edu.score ? ` · ${edu.score}` : ''}
                    </p>
                    <p className="text-ink-soft">
                      {edu.institution} ({edu.period})
                    </p>
                  </li>
                ))}
              </ul>
            </Column>

            {/* III. Technical Interests */}
            <Column className="mb-6">
              <PrintedReveal>
                <Heading as="h2" variant="subhead" className="mb-3">
                  {COVER_STORY_COPY.sections.technicalHeading}
                </Heading>
              </PrintedReveal>
              <p className="editorial-measure font-serif text-ink">
                {COVER_STORY_COPY.sections.technicalSummary}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {SKILL_DESKS.slice(0, 4).map((desk) => (
                  <Chip key={desk.id} tone="sage">
                    {desk.title}
                  </Chip>
                ))}
              </div>
              {ABOUT.firstProgrammingExperience ? (
                <div className="mt-3 rounded-sm border border-rule bg-paper-alt/45 p-3 font-sans text-sm">
                  <span className="font-semibold text-ink">
                    {COVER_STORY_COPY.sections.firstCodeLabel}:{' '}
                  </span>
                  <EditorialText field={ABOUT.firstProgrammingExperience} />
                </div>
              ) : null}
            </Column>

            {/* IV. Personal Philosophy (span all columns cleanly) */}
            {ABOUT.personalPhilosophyQuote ? (
              <Column spanAll className="my-4">
                <PrintedReveal>
                  <Heading as="h2" variant="subhead" className="mb-2">
                    {COVER_STORY_COPY.sections.philosophyHeading}
                  </Heading>
                </PrintedReveal>
                <PullQuote attribution={PROFILE.name}>
                  <EditorialText field={ABOUT.personalPhilosophyQuote} />
                </PullQuote>
              </Column>
            ) : null}

            {/* V. Learning Journey */}
            <Column className="mb-6">
              <PrintedReveal>
                <Heading as="h2" variant="subhead" className="mb-3">
                  {COVER_STORY_COPY.sections.journeyHeading}
                </Heading>
              </PrintedReveal>
              <p className="editorial-measure font-serif text-ink">
                {COVER_STORY_COPY.sections.journeySummary}
              </p>
            </Column>

            {/* VI. Future Aspirations (when provided) */}
            {ABOUT.futureAspirations ? (
              <Column className="mb-6">
                <PrintedReveal>
                  <Heading as="h2" variant="subhead" className="mb-3">
                    {COVER_STORY_COPY.sections.aspirationsHeading}
                  </Heading>
                </PrintedReveal>
                <div className="rounded-sm border border-rule bg-paper-alt/45 p-4 font-serif text-ink">
                  <EditorialText field={ABOUT.futureAspirations} />
                </div>
              </Column>
            ) : null}
          </ColumnGroup>

          <Rule variant="ornamental" />

          {/* Continue Reading Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-rule bg-paper-card p-5">
            <Kicker tone="brown">{COVER_STORY_COPY.nextLinksHeading}</Kicker>
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <UnderlineLink to="/technology">
                {COVER_STORY_COPY.ctaProjects}
              </UnderlineLink>
              <UnderlineLink to="/journey">
                {COVER_STORY_COPY.ctaJourney}
              </UnderlineLink>
              <UnderlineLink to="/sunday-column">
                {COVER_STORY_COPY.ctaSunday}
              </UnderlineLink>
            </div>
          </div>
        </div>

        {/* Right Editorial Sidebar (4 cols) */}
        <aside className="lg:col-span-4 space-y-8">
          {/* "At a glance" Fact Box */}
          <section
            aria-labelledby="at-a-glance-heading"
            className="rounded-sm border-2 border-rule-strong bg-paper-card p-5 shadow-sheet"
          >
            <div className="flex items-center justify-between gap-2 border-b border-rule pb-3">
              <Heading as="h2" id="at-a-glance-heading" variant="subhead">
                {COVER_STORY_COPY.atAGlanceTitle}
              </Heading>
              <Stamp
                label={ISSUE_INFO.establishedLabel}
                shape="rectangular"
                tone="olive"
              />
            </div>

            <dl className="mt-4 space-y-3 font-sans text-sm">
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-ink-soft">
                  {COVER_STORY_COPY.glanceNameLabel}
                </dt>
                <dd className="mt-0.5 font-semibold text-ink">{PROFILE.name}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-ink-soft">
                  {COVER_STORY_COPY.glanceStudyingLabel}
                </dt>
                <dd className="mt-0.5 text-ink">{ABOUT.educationSummary}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-ink-soft">
                  {COVER_STORY_COPY.glanceProgramsLabel}
                </dt>
                <dd className="mt-0.5 text-ink-soft">
                  {COVER_STORY_COPY.glanceProgramsValue}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-ink-soft">
                  {COVER_STORY_COPY.glanceInternshipLabel}
                </dt>
                <dd className="mt-0.5 text-ink-soft">
                  {COVER_STORY_COPY.glanceInternshipValue}
                </dd>
              </div>
            </dl>
          </section>

          {/* Sidebar: BEYOND THE SCREEN */}
          <Clipping
            kicker={COVER_STORY_COPY.beyondScreenTitle}
            tilt="right"
          >
            <p className="mb-4 font-serif text-sm italic text-ink-soft">
              {COVER_STORY_COPY.beyondScreenSubtitle}
            </p>

            <ul className="space-y-3">
              {ABOUT.beyondTheScreen.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-3 rounded-sm border border-rule/80 bg-paper-card/85 p-2.5"
                >
                  {renderInterestIllustration(item.id)}
                  <div className="min-w-0 flex-1">
                    <p className="font-serif text-sm font-semibold text-ink">
                      {item.label}
                    </p>
                    {item.status !== 'verified' ? (
                      <TodoBadge
                        status={item.status}
                        label={item.todoLabel}
                        className="mt-1"
                      />
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </Clipping>

          <div className="flex justify-center">
            <Botanicals variant="vine" className="h-12 w-48 opacity-80" />
          </div>
        </aside>
      </div>
    </article>
  );
}
