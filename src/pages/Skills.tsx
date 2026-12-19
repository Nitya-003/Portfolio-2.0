import { useState, type ReactNode } from 'react';
import { SkillArt } from '@/components/illustrations';
import {
  Button,
  Clipping,
  Heading,
  Kicker,
  PrintedReveal,
  Rule,
  UnderlineLink,
} from '@/components/newspaper';
import { PROJECTS, SKILL_DESKS, SKILLS_COPY } from '@/data/content';
import type { SkillEntry } from '@/data/types';

const SHOW_CONFIRM_DEV_MARKER = import.meta.env.VITE_SHOW_TODO === 'true';

function renderDeskCluster(deskId: string): ReactNode {
  switch (deskId) {
    case 'programming-desk':
      return (
        <div className="flex items-center gap-1.5">
          <SkillArt kind="computer" className="h-11 w-11" />
          <SkillArt kind="notebook" className="h-11 w-11" />
        </div>
      );
    case 'web-development-desk':
      return (
        <div className="flex items-center gap-1.5">
          <SkillArt kind="computer" className="h-11 w-11" />
          <SkillArt kind="pencils" className="h-11 w-11" />
        </div>
      );
    case 'ai-ml-desk':
      return (
        <div className="flex items-center gap-1.5">
          <SkillArt kind="flask" className="h-11 w-11" />
          <SkillArt kind="lightbulb" className="h-11 w-11" />
        </div>
      );
    case 'database-desk':
      return (
        <div className="flex items-center gap-1.5">
          <SkillArt kind="database" className="h-11 w-11" />
          <SkillArt kind="gears" className="h-11 w-11" />
        </div>
      );
    case 'developer-toolkit':
      return (
        <div className="flex items-center gap-1.5">
          <SkillArt kind="toolbox" className="h-11 w-11" />
          <SkillArt kind="gears" className="h-11 w-11" />
        </div>
      );
    case 'computer-science':
    default:
      return (
        <div className="flex items-center gap-1.5">
          <SkillArt kind="books" className="h-11 w-11" />
          <SkillArt kind="notebook" className="h-11 w-11" />
        </div>
      );
  }
}

interface SkillArticleEntryProps {
  deskId: string;
  skill: SkillEntry;
  forceExpanded: boolean;
}

function SkillArticleEntry({
  deskId,
  skill,
  forceExpanded,
}: SkillArticleEntryProps) {
  const [pinned, setPinned] = useState(false);
  const [hoveredOrFocused, setHoveredOrFocused] = useState(false);

  const isRevealed = forceExpanded || pinned || hoveredOrFocused;
  const linkedProjects = (skill.projectIds ?? [])
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const panelId = `skill-clip-${deskId}-${skill.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')}`;

  return (
    <li
      onMouseEnter={() => setHoveredOrFocused(true)}
      onMouseLeave={() => setHoveredOrFocused(false)}
      onFocus={() => setHoveredOrFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setHoveredOrFocused(false);
        }
      }}
      className="py-2.5"
    >
      <button
        type="button"
        aria-expanded={isRevealed}
        aria-controls={panelId}
        onClick={() => setPinned((prev) => !prev)}
        className="focus-ink group flex min-h-[48px] md:min-h-0 w-full items-center justify-between gap-2 text-left rounded-sm px-2 py-2 md:px-1.5 md:py-1 hover:bg-paper-alt/55 transition-colors"
      >
        <span className="font-serif text-base font-semibold text-ink group-hover:text-[color:var(--color-accent-sage-ink)]">
          {skill.name}
        </span>

        <span className="flex items-center gap-2 shrink-0">
          {SHOW_CONFIRM_DEV_MARKER && skill.status === 'confirm' ? (
            <span
              title={skill.todoLabel}
              className="rounded-sm border border-dashed border-rose bg-rose/15 px-1.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-[color:var(--color-accent-rose-ink)]"
            >
              {SKILLS_COPY.confirmMarkerLabel}
            </span>
          ) : null}
          <span
            aria-hidden="true"
            className="font-sans text-xs text-ink-soft"
          >
            {isRevealed ? '−' : '+'}
          </span>
        </span>
      </button>

      {isRevealed ? (
        <div id={panelId} className="mt-2.5 px-1">
          <Clipping tilt="none">
            <p className="font-serif text-sm text-ink">
              {skill.description.text}
            </p>

            {skill.usageNote && skill.usageNote.status === 'verified' ? (
              <div className="mt-2.5 border-t border-rule pt-2 font-sans text-xs">
                <p className="font-bold uppercase tracking-wider text-ink-soft">
                  {SKILLS_COPY.usageLabel}
                </p>
                <p className="mt-0.5 text-ink">{skill.usageNote.text}</p>
              </div>
            ) : null}

            {linkedProjects.length > 0 ? (
              <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-rule pt-2 font-sans text-xs">
                <span className="font-semibold text-ink-soft">
                  {SKILLS_COPY.relatedProjectsLabel}:
                </span>
                {linkedProjects.map((proj) => (
                  <UnderlineLink
                    key={proj.id}
                    to={`/technology/${proj.id}`}
                    className="text-xs"
                  >
                    {proj.title}
                  </UnderlineLink>
                ))}
              </div>
            ) : null}
          </Clipping>
        </div>
      ) : null}
    </li>
  );
}

export default function Skills() {
  const [expandAll, setExpandAll] = useState(false);

  return (
    <div className="space-y-8">
      {/* Section Header */}
      <header className="space-y-4 border-b border-rule pb-6">
        <Kicker tone="sage">{SKILLS_COPY.kicker}</Kicker>

        <Heading
          as="h1"
          id="page-heading"
          tabIndex={-1}
          variant="masthead"
          className="text-3xl sm:text-5xl"
        >
          {SKILLS_COPY.headline}
        </Heading>

        <Heading as="p" variant="deck">
          {SKILLS_COPY.deck}
        </Heading>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="font-hand text-xl text-ink-soft">
            {SKILLS_COPY.interactionHint}
          </p>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => setExpandAll((prev) => !prev)}
            aria-pressed={expandAll}
          >
            {expandAll
              ? SKILLS_COPY.hideAllNotesLabel
              : SKILLS_COPY.showAllNotesLabel}
          </Button>
        </div>
      </header>

      {/* Six Newspaper Desks in Editorial Columns */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_DESKS.map((desk) => (
          <section
            key={desk.id}
            aria-labelledby={`desk-${desk.id}`}
            className="flex flex-col border-t-2 border-rule-strong bg-paper-card/70 p-5 border-x border-b border-rule"
          >
            <div className="flex items-start justify-between gap-3 pb-3">
              <div>
                <Kicker tone="brown">{desk.deskCode}</Kicker>
                <PrintedReveal>
                  <Heading
                    as="h2"
                    id={`desk-${desk.id}`}
                    variant="subhead"
                    className="mt-1"
                  >
                    {desk.title}
                  </Heading>
                </PrintedReveal>
              </div>
              {renderDeskCluster(desk.id)}
            </div>

            <Rule variant="thin" className="my-2" />

            <ul
              aria-label={desk.title}
              className="divide-y divide-rule/80"
            >
              {desk.skills.map((skill) => (
                <SkillArticleEntry
                  key={`${desk.id}-${skill.name}`}
                  deskId={desk.id}
                  skill={skill}
                  forceExpanded={expandAll}
                />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
