import {
  Botanicals,
  Character,
  Doodles,
  ProjectArt,
  SkillArt,
  type BotanicalVariant,
  type CharacterPose,
  type DoodleKind,
  type SkillArtKind,
} from '@/components/illustrations';
import {
  Button,
  Byline,
  Caption,
  Chip,
  Clipping,
  Column,
  ColumnGroup,
  DropCap,
  Heading,
  Kicker,
  PullQuote,
  Rule,
  Stamp,
  UnderlineLink,
} from '@/components/newspaper';
import { DESIGN_PREVIEW, ISSUE_INFO, PROFILE, PROJECTS } from '@/data/content';
import type { DesignTokenSwatch } from '@/data/types';

interface ThemeSpecimenProps {
  themeAttr: 'paper' | 'press-room';
  heading: string;
  subhead: string;
  swatches: DesignTokenSwatch[];
}

function ThemeSpecimen({
  themeAttr,
  heading,
  subhead,
  swatches,
}: ThemeSpecimenProps) {
  const sampleProject = PROJECTS[0];

  return (
    <section
      data-theme={themeAttr}
      aria-label={heading}
      className="paper-surface rounded-sm border border-rule p-5 sm:p-8 md:p-10 shadow-sheet"
    >
      <div className="paper-sheet p-5 sm:p-8 md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Kicker tone="sage">{heading}</Kicker>
            <p className="mt-1 font-serif text-sm text-ink-soft">{subhead}</p>
          </div>
          <Stamp
            label={DESIGN_PREVIEW.sampleStampCircular}
            sublabel={DESIGN_PREVIEW.sampleStampCircularSub}
            shape="circular"
            tone="sage"
          />
        </div>

        <Rule variant="double" />

        {/* Swatches */}
        <div className="my-6">
          <Kicker className="mb-3">{DESIGN_PREVIEW.swatchesHeading}</Kicker>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {swatches.map((swatch) => (
              <div
                key={swatch.cssVar}
                className="border border-rule bg-paper-card p-2"
              >
                <div
                  className="h-10 w-full border border-rule/70"
                  style={{ backgroundColor: swatch.hex }}
                  aria-hidden="true"
                />
                <p className="mt-1.5 font-sans text-xs font-semibold text-ink">
                  {swatch.name}
                </p>
                <p className="font-sans text-[11px] text-ink-soft">{swatch.hex}</p>
              </div>
            ))}
          </div>
        </div>

        <Rule variant="ornamental" />

        {/* Typography & Masthead */}
        <div className="my-6 space-y-3">
          <Kicker tone="brown">{DESIGN_PREVIEW.typographyHeading}</Kicker>
          <Heading as="p" variant="masthead">
            {DESIGN_PREVIEW.sampleMasthead}
          </Heading>
          <Kicker>{DESIGN_PREVIEW.sampleKicker}</Kicker>
          <Heading as="h3" variant="headline">
            {DESIGN_PREVIEW.sampleHeadline}
          </Heading>
          <Heading as="p" variant="deck">
            {PROFILE.intro}
          </Heading>
          <Byline
            author={PROFILE.name}
            location={ISSUE_INFO.locationLabel}
            date={ISSUE_INFO.publicationDate}
            readTime={DESIGN_PREVIEW.sampleReadTime}
          />
        </div>

        {/* Rules */}
        <div className="my-6">
          <Kicker className="mb-2">{DESIGN_PREVIEW.rulesHeading}</Kicker>
          <Rule variant="thin" />
          <Rule variant="thick" />
          <Rule variant="double" />
          <Rule variant="ornamental" />
        </div>

        {/* Multi-column flow + DropCap + PullQuote */}
        <div className="my-6">
          <Kicker className="mb-3">{DESIGN_PREVIEW.columnsHeading}</Kicker>
          <ColumnGroup columns={2}>
            <Column>
              <DropCap>{DESIGN_PREVIEW.sampleDropCapLead}</DropCap>
            </Column>
            <Column>
              <p className="editorial-measure font-serif text-ink">
                {DESIGN_PREVIEW.sampleColumnTwo}
              </p>
            </Column>
            <Column spanAll>
              <PullQuote attribution={DESIGN_PREVIEW.sampleQuoteAttribution}>
                {PROFILE.tagline}
              </PullQuote>
            </Column>
          </ColumnGroup>
        </div>

        <Rule variant="thin" />

        {/* Clippings, Stamps & Handwritten Captions */}
        <div className="my-6">
          <Kicker className="mb-4">{DESIGN_PREVIEW.componentsHeading}</Kicker>
          <div className="grid gap-6 md:grid-cols-2 md:items-center">
            <Clipping
              kicker={DESIGN_PREVIEW.sampleClippingKicker}
              title={DESIGN_PREVIEW.sampleClippingTitle}
              tilt="left"
            >
              <p>{DESIGN_PREVIEW.sampleClippingBody}</p>
            </Clipping>

            <figure className="border border-rule bg-paper-alt/40 p-5">
              <div className="flex flex-wrap items-center gap-4">
                <Stamp
                  label={DESIGN_PREVIEW.sampleStampRect}
                  shape="rectangular"
                  tone="rose"
                />
                <Stamp
                  label={sampleProject.title}
                  shape="rectangular"
                  tone="brown"
                />
                <Stamp
                  label={ISSUE_INFO.issueNumber.text}
                  shape="circular"
                  tone="olive"
                />
              </div>
              <Caption>{DESIGN_PREVIEW.sampleCaption}</Caption>
            </figure>
          </div>
        </div>

        <Rule variant="thin" />

        {/* Chips, Buttons, Animated Links, TODO badges */}
        <div className="my-6 space-y-5">
          <Kicker>{DESIGN_PREVIEW.actionsHeading}</Kicker>

          <div className="flex flex-wrap gap-2">
            {sampleProject.tech.slice(0, 5).map((item, idx) => (
              <Chip
                key={item.text}
                tone={idx % 3 === 0 ? 'sage' : idx % 3 === 1 ? 'rose' : 'olive'}
              >
                {item.text}
              </Chip>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">{DESIGN_PREVIEW.sampleButtonPrimary}</Button>
            <Button variant="secondary">{DESIGN_PREVIEW.sampleButtonSecondary}</Button>
            <Button variant="ghost">{DESIGN_PREVIEW.sampleButtonGhost}</Button>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <UnderlineLink to="/">{DESIGN_PREVIEW.sampleLinkInternal}</UnderlineLink>
            <UnderlineLink href={PROFILE.github} external>
              {DESIGN_PREVIEW.sampleLinkExternal}
            </UnderlineLink>
          </div>
        </div>

        <Rule variant="ornamental" />

        {/* ILLUSTRATION SYSTEM GALLERY */}
        <div className="my-8 space-y-8">
          <div>
            <Kicker tone="sage">{DESIGN_PREVIEW.illustrationsHeading}</Kicker>
          </div>

          {/* 1. Character Nitya (8 poses) */}
          <div className="space-y-3">
            <Heading as="h3" variant="subhead">
              {DESIGN_PREVIEW.characterHeading}
            </Heading>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {DESIGN_PREVIEW.characterPoses.map((poseItem) => (
                <figure
                  key={poseItem.id}
                  className="flex flex-col items-center border border-rule bg-paper-card p-3"
                >
                  <Character
                    pose={poseItem.id as CharacterPose}
                    className="h-44 w-full"
                    title={`${PROFILE.name} — ${poseItem.label}`}
                  />
                  <Caption align="center">{poseItem.label}</Caption>
                </figure>
              ))}
            </div>
          </div>

          {/* 2. Botanicals */}
          <div className="space-y-3">
            <Heading as="h3" variant="subhead">
              {DESIGN_PREVIEW.botanicalsHeading}
            </Heading>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
              {DESIGN_PREVIEW.botanicalVariants.map((bot) => (
                <figure
                  key={bot.id}
                  className="flex flex-col items-center justify-between border border-rule bg-paper-card p-3"
                >
                  <Botanicals
                    variant={bot.id as BotanicalVariant}
                    className="h-24 w-full"
                  />
                  <Caption align="center">{bot.label}</Caption>
                </figure>
              ))}
            </div>
          </div>

          {/* 3. Project Art (4 featured + 4 newsroom) */}
          <div className="space-y-3">
            <Heading as="h3" variant="subhead">
              {DESIGN_PREVIEW.projectArtHeading}
            </Heading>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROJECTS.map((project) => (
                <figure
                  key={project.id}
                  className="flex flex-col justify-between border border-rule bg-paper-card p-3"
                >
                  <ProjectArt
                    projectId={project.id}
                    className="h-36 w-full"
                    title={project.title}
                  />
                  <Caption align="center">
                    {project.title} ({project.tier})
                  </Caption>
                </figure>
              ))}
            </div>
          </div>

          {/* 4. Hover-able Skill Art */}
          <div className="space-y-3">
            <Heading as="h3" variant="subhead">
              {DESIGN_PREVIEW.skillArtHeading}
            </Heading>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-9">
              {DESIGN_PREVIEW.skillArtItems.map((skill) => (
                <figure
                  key={skill.id}
                  tabIndex={0}
                  className="focus-ink flex flex-col items-center border border-rule bg-paper-card p-2.5"
                >
                  <SkillArt kind={skill.id as SkillArtKind} className="h-14 w-14" />
                  <Caption align="center" className="text-base">
                    {skill.label}
                  </Caption>
                </figure>
              ))}
            </div>
          </div>

          {/* 5. Doodles */}
          <div className="space-y-3">
            <Heading as="h3" variant="subhead">
              {DESIGN_PREVIEW.doodlesHeading}
            </Heading>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
              {DESIGN_PREVIEW.doodleItems.map((doodle) => (
                <figure
                  key={doodle.id}
                  className="flex flex-col items-center border border-rule bg-paper-card p-2.5"
                >
                  <Doodles kind={doodle.id as DoodleKind} className="h-14 w-20" />
                  <Caption align="center" className="text-base">
                    {doodle.label}
                  </Caption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function DesignSystem() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      <header className="space-y-2 border-b border-rule pb-6">
        <Kicker tone="sage">{DESIGN_PREVIEW.kicker}</Kicker>
        <Heading as="h1" id="page-heading" tabIndex={-1} variant="headline">
          {DESIGN_PREVIEW.headline}
        </Heading>
        <Heading as="p" variant="deck">
          {DESIGN_PREVIEW.deck}
        </Heading>
      </header>

      <ThemeSpecimen
        themeAttr="paper"
        heading={DESIGN_PREVIEW.dayThemeHeading}
        subhead={DESIGN_PREVIEW.dayThemeSubhead}
        swatches={DESIGN_PREVIEW.daySwatches}
      />

      <ThemeSpecimen
        themeAttr="press-room"
        heading={DESIGN_PREVIEW.nightThemeHeading}
        subhead={DESIGN_PREVIEW.nightThemeSubhead}
        swatches={DESIGN_PREVIEW.nightSwatches}
      />
    </div>
  );
}
