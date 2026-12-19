import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MOTION_CONFIG } from '@/config/motion';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useMotionControl } from '@/hooks/useMotionControl';
import { TiltFrame } from '@/components/ui/TiltFrame';
import { useEdition } from '@/app/Layout';
import {
  Botanicals,
  Character,
  Doodles,
  LazyIllustration,
  ProjectArt,
  SkillArt,
} from '@/components/illustrations';
import {
  Button,
  Byline,
  Caption,
  Chip,
  Clipping,
  DropCap,
  EditorialText,
  Heading,
  IllustrationReveal,
  Kicker,
  PrintedReveal,
  PullQuote,
  Rule,
  Stamp,
  UnderlineLink,
} from '@/components/newspaper';
import {
  ABOUT,
  ACHIEVEMENTS,
  CLASSIFIEDS,
  FRONT_PAGE_COPY,
  ISSUE_INFO,
  JOURNEY_STATIONS,
  PROFILE,
  PROJECTS,
  SKILL_DESKS,
  SUNDAY_COLUMN,
} from '@/data/content';
import type { FrontPageBlockId, ProjectItem } from '@/data/types';

function orderByIds<T extends { id: string }>(items: T[], order: string[]): T[] {
  const rank = new Map(order.map((id, idx) => [id, idx]));
  return [...items].sort(
    (a, b) => (rank.get(a.id) ?? 999) - (rank.get(b.id) ?? 999),
  );
}

function computeBlockSpans(
  order: FrontPageBlockId[],
  emphasized: FrontPageBlockId[],
): Record<FrontPageBlockId, string> {
  const spans: Partial<Record<FrontPageBlockId, string>> = {};
  const emphasizedSet = new Set(emphasized);
  const fullWidthSet = new Set<FrontPageBlockId>([
    'featured-projects',
    'more-from-newsroom',
  ]);

  const pairedBlocks: FrontPageBlockId[] = [];
  for (const id of order) {
    if (fullWidthSet.has(id)) {
      spans[id] = 'lg:col-span-12';
    } else {
      pairedBlocks.push(id);
    }
  }

  for (let i = 0; i < pairedBlocks.length; i += 2) {
    const first = pairedBlocks[i];
    const second = pairedBlocks[i + 1];

    if (!second) {
      spans[first] = 'lg:col-span-12';
      break;
    }

    const firstEmph = emphasizedSet.has(first);
    const secondEmph = emphasizedSet.has(second);

    if (firstEmph && !secondEmph) {
      spans[first] = 'lg:col-span-7';
      spans[second] = 'lg:col-span-5';
    } else if (!firstEmph && secondEmph) {
      spans[first] = 'lg:col-span-5';
      spans[second] = 'lg:col-span-7';
    } else {
      // Alternate subtle 7/5 and 5/7 asymmetry even when equal weight
      const pairIndex = i / 2;
      spans[first] = pairIndex % 2 === 0 ? 'lg:col-span-7' : 'lg:col-span-5';
      spans[second] = pairIndex % 2 === 0 ? 'lg:col-span-5' : 'lg:col-span-7';
    }
  }

  return spans as Record<FrontPageBlockId, string>;
}

export default function FrontPage() {
  const navigate = useNavigate();
  const { currentEdition } = useEdition();
  const { shouldAnimate } = useMotionControl();
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, MOTION_CONFIG.interactive.parallaxRangePx],
  );

  const featuredProjects = orderByIds(
    PROJECTS.filter((p) => p.tier === 'featured'),
    currentEdition.featuredProjectOrder,
  );
  const leadProject: ProjectItem = featuredProjects[0] ?? PROJECTS[0];
  const moreInTechProjects = featuredProjects.slice(1);
  const newsroomProjects = orderByIds(
    PROJECTS.filter((p) => p.tier === 'newsroom'),
    currentEdition.newsroomOrder,
  );

  const sihAchievements = ACHIEVEMENTS.filter(
    (item) => item.id === 'sih-2026' || item.id === 'sih-2025',
  );
  const clippingHighlights = ACHIEVEMENTS.filter((item) => item.surfaceAsClipping);

  const blockSpans = computeBlockSpans(
    currentEdition.frontPageOrder,
    currentEdition.emphasizedBlocks,
  );

  const isEmphasized = (id: FrontPageBlockId) =>
    currentEdition.emphasizedBlocks.includes(id);

  const renderSpotlightBadge = (id: FrontPageBlockId) =>
    isEmphasized(id) ? (
      <Chip tone="sage" className="ml-auto">
        {FRONT_PAGE_COPY.spotlightBadge}
      </Chip>
    ) : null;

  const blockRenderers: Record<FrontPageBlockId, () => ReactNode> = {
    'featured-projects': () => (
      <section
        aria-labelledby="front-featured-tech"
        className="grid grid-cols-1 gap-8 border-t border-rule pt-7 lg:grid-cols-12"
      >
        {/* Prominent Technology Lead Box (8 cols) */}
        <article className="lg:col-span-8 flex flex-col justify-between rounded-sm border-2 border-rule-strong bg-paper-card p-5 shadow-sheet sm:p-7">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Kicker tone="sage">{FRONT_PAGE_COPY.featuredTechKicker}</Kicker>
              <Chip tone="olive">{FRONT_PAGE_COPY.featuredProjectBoxLabel}</Chip>
              {renderSpotlightBadge('featured-projects')}
            </div>

            <PrintedReveal className="mt-2">
              <Heading as="h2" id="front-featured-tech" variant="headline">
                <UnderlineLink to={`/technology/${leadProject.id}`}>
                  {leadProject.headline}
                </UnderlineLink>
              </Heading>
            </PrintedReveal>

            <div className="mt-5 grid gap-5 md:grid-cols-12 md:items-center">
              <div className="md:col-span-5 rounded-sm border border-rule bg-paper-alt/45 p-3">
                <LazyIllustration minHeight="10rem">
                  <IllustrationReveal>
                    <TiltFrame>
                      <ProjectArt
                        projectId={leadProject.id}
                        title={leadProject.title}
                        className="mx-auto h-40 w-full transition-transform duration-200 hover:scale-[1.02] motion-reduce:hover:scale-100"
                      />
                    </TiltFrame>
                  </IllustrationReveal>
                </LazyIllustration>
              </div>

              <div className="md:col-span-7 space-y-3">
                <p className="editorial-measure font-serif text-ink">
                  <EditorialText field={leadProject.intro} />
                </p>

                <ul className="flex flex-wrap gap-1.5" aria-label={leadProject.title}>
                  {leadProject.tech.slice(0, 7).map((item, idx) => (
                    <li key={`${leadProject.id}-tech-${idx}`}>
                      <Chip tone={idx % 2 === 0 ? 'default' : 'sage'}>
                        {item.text}
                      </Chip>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-rule pt-4 text-sm">
            <UnderlineLink to={`/technology/${leadProject.id}`}>
              {FRONT_PAGE_COPY.featuredProjectReadMore}
            </UnderlineLink>
            {leadProject.github.status === 'verified' ? (
              <UnderlineLink href={leadProject.github.text} external>
                {FRONT_PAGE_COPY.featuredProjectRepoLabel}
              </UnderlineLink>
            ) : null}
          </div>
        </article>

        {/* "More in Technology" column (4 cols) */}
        <aside
          aria-labelledby="more-in-tech-heading"
          className="lg:col-span-4 lg:border-l lg:border-rule lg:pl-7 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-rule-strong pb-2">
              <Kicker tone="brown" className="text-sm">
                <span id="more-in-tech-heading">
                  {FRONT_PAGE_COPY.moreInTechHeading}
                </span>
              </Kicker>
              <Doodles kind="arrow" className="h-7 w-10 opacity-75" />
            </div>

            <ul className="divide-y divide-rule">
              {moreInTechProjects.map((project) => (
                <li key={project.id} className="py-4">
                  <Kicker className="mb-1">{project.kicker}</Kicker>
                  <PrintedReveal>
                    <h3 className="font-serif text-lg font-bold leading-snug text-ink">
                      <UnderlineLink to={`/technology/${project.id}`}>
                        {project.headline}
                      </UnderlineLink>
                    </h3>
                  </PrintedReveal>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-ink-soft">
                    <EditorialText field={project.intro} />
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-3 border-t border-rule">
            <UnderlineLink to="/technology" className="text-sm">
              {FRONT_PAGE_COPY.moreInTechCta}
            </UnderlineLink>
          </div>
        </aside>
      </section>
    ),

    'more-from-newsroom': () => (
      <section
        aria-labelledby="front-newsroom-briefs"
        className="border-t border-rule pt-6"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <PrintedReveal>
            <Heading as="h2" id="front-newsroom-briefs" variant="subhead">
              {FRONT_PAGE_COPY.newsroomBriefsHeading}
            </Heading>
          </PrintedReveal>
          {renderSpotlightBadge('more-from-newsroom')}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {newsroomProjects.map((project) => (
            <article
              key={project.id}
              className={`flex flex-col justify-between rounded-sm border p-4 transition-colors ${
                isEmphasized('more-from-newsroom')
                  ? 'border-deep-sage/50 bg-paper-alt/60'
                  : 'border-rule bg-paper-card'
              }`}
            >
              <div>
                <div className="mb-3 rounded-sm border border-rule/80 bg-paper-alt/40 p-2">
                  <LazyIllustration minHeight="6rem">
                    <ProjectArt
                      projectId={project.id}
                      title={project.title}
                      className="mx-auto h-24 w-full"
                    />
                  </LazyIllustration>
                </div>
                <Kicker className="mb-1">{project.kicker}</Kicker>
                <h3 className="font-serif text-base font-bold leading-snug text-ink">
                  <UnderlineLink to={`/technology/${project.id}`}>
                    {project.headline}
                  </UnderlineLink>
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-ink-soft">
                  <EditorialText field={project.intro} />
                </p>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5 pt-2">
                {project.tech.slice(0, 3).map((t, i) => (
                  <Chip key={`${project.id}-brief-${i}`}>{t.text}</Chip>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    ),

    'cover-story': () => (
      <article
        aria-labelledby="front-cover-story"
        className={`h-full rounded-sm border p-5 sm:p-6 ${
          isEmphasized('cover-story')
            ? 'border-deep-sage/60 bg-paper-alt/65 shadow-sheet'
            : 'border-rule bg-paper-card'
        }`}
      >
        <div className="flex flex-wrap items-center gap-2">
          <Kicker tone="sage">{FRONT_PAGE_COPY.coverStoryKicker}</Kicker>
          {renderSpotlightBadge('cover-story')}
        </div>

        <PrintedReveal className="mt-2">
          <Heading as="h2" id="front-cover-story" variant="subhead">
            <UnderlineLink to="/cover-story">
              {FRONT_PAGE_COPY.coverStoryTitle}
            </UnderlineLink>
          </Heading>
        </PrintedReveal>

        <div className="mt-4">
          <DropCap>{ABOUT.shortBio}</DropCap>
        </div>

        <p className="mt-3 font-sans text-sm font-medium text-ink-soft">
          {ABOUT.educationSummary}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-3">
          <UnderlineLink to="/cover-story" className="text-sm">
            {FRONT_PAGE_COPY.coverStoryCta}
          </UnderlineLink>
          <Doodles kind="scribble" className="h-6 w-16 opacity-80" />
        </div>
      </article>
    ),

    'achievements-clippings': () => (
      <section
        aria-labelledby="front-achievements"
        className="h-full flex flex-col justify-between"
      >
        <Clipping
          kicker={FRONT_PAGE_COPY.achievementHighlightKicker}
          title={FRONT_PAGE_COPY.achievementHighlightTitle}
          headingAs="h2"
          tilt="left"
          className="h-full"
        >
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Stamp
                label={FRONT_PAGE_COPY.achievementStampLabel}
                sublabel={FRONT_PAGE_COPY.achievementStampSub}
                shape="rectangular"
                tone="rose"
              />
              {renderSpotlightBadge('achievements-clippings')}
            </div>

            <ul className="space-y-1.5 font-sans text-sm text-ink">
              {sihAchievements.map((item) => (
                <li key={item.id}>
                  <span className="font-semibold">{item.title}</span> — {item.org}
                  {item.year ? (
                    <>
                      {' '}
                      (<EditorialText field={item.year} />)
                    </>
                  ) : null}
                </li>
              ))}
              {clippingHighlights.slice(0, 2).map((clip) => (
                <li key={clip.id} className="text-ink-soft">
                  <span className="font-medium text-ink">{clip.title}</span> —{' '}
                  {clip.org}
                  {clip.year ? (
                    <>
                      {' '}
                      (<EditorialText field={clip.year} />)
                    </>
                  ) : null}
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <UnderlineLink to="/achievements" className="text-sm">
                {FRONT_PAGE_COPY.achievementHighlightCta}
              </UnderlineLink>
            </div>
          </div>
        </Clipping>
      </section>
    ),

    'sunday-column': () => (
      <article
        aria-labelledby="front-sunday-column"
        className={`h-full flex flex-col justify-between rounded-sm border p-5 sm:p-6 ${
          isEmphasized('sunday-column')
            ? 'border-rose/70 bg-paper-alt/65 shadow-sheet'
            : 'border-rule bg-paper-card'
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Kicker tone="rose">{FRONT_PAGE_COPY.sundayTeaserKicker}</Kicker>
            {renderSpotlightBadge('sunday-column')}
          </div>

          <div className="mt-2 flex items-start justify-between gap-4">
            <PrintedReveal>
              <Heading as="h2" id="front-sunday-column" variant="subhead">
                <UnderlineLink to="/sunday-column">
                  {SUNDAY_COLUMN.title}
                </UnderlineLink>
              </Heading>
            </PrintedReveal>
            <Botanicals
              variant="flower"
              className="h-14 w-12 shrink-0 opacity-85"
            />
          </div>

          <p className="mt-1 font-serif text-sm text-ink-soft">
            {SUNDAY_COLUMN.subtitle}
          </p>

          <PullQuote attribution={PROFILE.name}>{PROFILE.tagline}</PullQuote>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-3">
          <UnderlineLink to="/sunday-column" className="text-sm">
            {FRONT_PAGE_COPY.sundayTeaserCta}
          </UnderlineLink>
          <Doodles kind="coffee" className="h-8 w-10 opacity-85" />
        </div>
      </article>
    ),

    'skills-desk': () => (
      <article
        aria-labelledby="front-skills-preview"
        className={`h-full flex flex-col justify-between rounded-sm border p-5 sm:p-6 ${
          isEmphasized('skills-desk')
            ? 'border-deep-sage/60 bg-paper-alt/65 shadow-sheet'
            : 'border-rule bg-paper-card'
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Kicker tone="sage">{FRONT_PAGE_COPY.skillsPreviewKicker}</Kicker>
            {renderSpotlightBadge('skills-desk')}
          </div>

          <div className="mt-2 flex items-center justify-between gap-4">
            <PrintedReveal>
              <Heading as="h2" id="front-skills-preview" variant="subhead">
                <UnderlineLink to="/skills">
                  {FRONT_PAGE_COPY.skillsPreviewTitle}
                </UnderlineLink>
              </Heading>
            </PrintedReveal>
            <div className="flex shrink-0 items-center gap-1">
              <SkillArt kind="computer" className="h-10 w-10" />
              <SkillArt kind="flask" className="h-10 w-10" />
            </div>
          </div>

          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {SKILL_DESKS.map((desk) => (
              <li
                key={desk.id}
                className="rounded-sm border border-rule/80 bg-paper/60 p-2.5"
              >
                <p className="font-sans text-xs font-bold uppercase tracking-wider text-ink">
                  {desk.title}
                </p>
                <p className="mt-1 font-sans text-xs text-ink-soft">
                  {desk.skills.map((s) => s.name).join(' · ')}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 border-t border-rule pt-3">
          <UnderlineLink to="/skills" className="text-sm">
            {FRONT_PAGE_COPY.skillsPreviewCta}
          </UnderlineLink>
        </div>
      </article>
    ),

    'journey-line': () => (
      <article
        aria-labelledby="front-journey-preview"
        className={`h-full flex flex-col justify-between rounded-sm border p-5 sm:p-6 ${
          isEmphasized('journey-line')
            ? 'border-deep-sage/60 bg-paper-alt/65 shadow-sheet'
            : 'border-rule bg-paper-card'
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Kicker tone="brown">{FRONT_PAGE_COPY.journeyPreviewKicker}</Kicker>
            {renderSpotlightBadge('journey-line')}
          </div>

          <PrintedReveal className="mt-2">
            <Heading as="h2" id="front-journey-preview" variant="subhead">
              <UnderlineLink to="/journey">
                {FRONT_PAGE_COPY.journeyPreviewTitle}
              </UnderlineLink>
            </Heading>
          </PrintedReveal>

          <ol className="mt-4 space-y-2.5 border-l-2 border-deep-sage/50 pl-4">
            {JOURNEY_STATIONS.slice(2, 5).map((station) => (
              <li key={station.id} className="font-sans text-sm">
                <span className="font-bold text-ink">{station.period}</span>{' '}
                <span className="text-ink-soft">— {station.title}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-4 border-t border-rule pt-3">
          <UnderlineLink to="/journey" className="text-sm">
            {FRONT_PAGE_COPY.journeyPreviewCta}
          </UnderlineLink>
        </div>
      </article>
    ),

    classifieds: () => (
      <article
        aria-labelledby="front-classifieds-preview"
        className="h-full flex flex-col justify-between rounded-sm border-2 border-dashed border-rule-strong bg-paper-alt/55 p-5 sm:p-6"
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Kicker>{FRONT_PAGE_COPY.classifiedsPreviewKicker}</Kicker>
            <Doodles kind="paper-plane" className="h-7 w-10 opacity-80" />
          </div>

          <PrintedReveal className="mt-2">
            <Heading as="h2" id="front-classifieds-preview" variant="subhead">
              <UnderlineLink to="/classifieds">
                {FRONT_PAGE_COPY.classifiedsPreviewTitle}
              </UnderlineLink>
            </Heading>
          </PrintedReveal>

          <ul className="mt-4 space-y-2 font-sans text-sm">
            {CLASSIFIEDS.slice(0, 3).map((notice) => (
              <li key={notice.id} className="flex flex-wrap items-baseline gap-2">
                <span className="font-semibold text-ink">{notice.heading}:</span>
                {notice.href ? (
                  <UnderlineLink
                    href={notice.href}
                    external={notice.href.startsWith('http')}
                    className="text-xs sm:text-sm break-all"
                  >
                    {notice.body.text}
                  </UnderlineLink>
                ) : (
                  <span className="text-ink-soft">
                    <EditorialText field={notice.body} />
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 border-t border-rule pt-3">
          <UnderlineLink to="/classifieds" className="text-sm">
            {FRONT_PAGE_COPY.classifiedsPreviewCta}
          </UnderlineLink>
        </div>
      </article>
    ),
  };

  return (
    <div className="space-y-8">
      {/* Active Edition Context Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-sm border border-rule bg-paper-alt/50 px-4 py-2 font-sans text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold uppercase tracking-[0.12em] text-[color:var(--color-accent-sage-ink)]">
            {FRONT_PAGE_COPY.editionBadgePrefix}: {currentEdition.label}
          </span>
          <span aria-hidden="true" className="text-rule-strong">
            ·
          </span>
          <span className="text-ink-soft">{currentEdition.editorialNote}</span>
        </div>
      </div>

      {/* Above-the-Fold 12-Column Asymmetrical Lead Hero */}
      <section
        ref={heroRef}
        aria-labelledby="page-heading"
        className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
      >
        <div className="lg:col-span-8 space-y-4">
          <Kicker tone="sage">{FRONT_PAGE_COPY.heroKicker}</Kicker>

          <Heading
            as="h1"
            id="page-heading"
            tabIndex={-1}
            variant="masthead"
            className="text-3xl sm:text-5xl lg:text-[3.25rem]"
          >
            {PROFILE.frontPageHeadline}
          </Heading>

          <p className="font-sans text-sm font-semibold uppercase tracking-[0.1em] text-brown">
            {PROFILE.name} · {PROFILE.role}
          </p>

          <Heading as="p" variant="deck">
            {PROFILE.intro}
          </Heading>

          <Byline
            author={PROFILE.name}
            location={ISSUE_INFO.locationLabel}
            date={ISSUE_INFO.publicationDate}
          />

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button variant="primary" onClick={() => navigate('/technology')}>
              {FRONT_PAGE_COPY.heroCtaProjects}
            </Button>
            <UnderlineLink to="/cover-story">
              {FRONT_PAGE_COPY.heroCtaAbout}
            </UnderlineLink>
            <UnderlineLink to="/classifieds">
              {FRONT_PAGE_COPY.heroCtaContact}
            </UnderlineLink>
            <UnderlineLink href={PROFILE.github} external>
              {FRONT_PAGE_COPY.heroCtaGithub}
            </UnderlineLink>
          </div>
        </div>

        <motion.figure
          style={shouldAnimate && isDesktop ? { y: heroParallaxY } : undefined}
          className="relative lg:col-span-4 rounded-sm border border-rule bg-paper-card p-5 shadow-sheet"
        >
          <Botanicals
            variant="corner"
            flip
            className="pointer-events-none absolute right-1 top-1 h-16 w-16 opacity-75"
          />
          <div className="flex items-start justify-between">
            <Stamp
              label={FRONT_PAGE_COPY.heroStampLabel}
              sublabel={FRONT_PAGE_COPY.heroStampSublabel}
              shape="circular"
              tone="sage"
            />
            <Doodles kind="stars" className="h-10 w-12 opacity-75" />
          </div>

          <TiltFrame>
            <Character
              pose="waving"
              lookAtCursor
              title={`${PROFILE.name} waving`}
              className="mx-auto -mt-3 h-56 w-full max-w-[230px]"
            />
          </TiltFrame>

          <Caption align="center" className="mt-1">
            {FRONT_PAGE_COPY.heroAnnotation}
          </Caption>
        </motion.figure>
      </section>

      <Rule variant="ornamental" />

      {/* Edition-Ordered 12-Column Broadsheet Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {currentEdition.frontPageOrder.map((blockId) => (
          <div key={blockId} className={blockSpans[blockId]}>
            {blockRenderers[blockId]()}
          </div>
        ))}
      </div>
    </div>
  );
}
