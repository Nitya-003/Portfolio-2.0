import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Botanicals, Character, LazyIllustration, ProjectArt } from '@/components/illustrations';
import { ProjectQuickViewSheet } from '@/components/ui/ProjectQuickViewSheet';
import { ReadingProgress } from '@/components/ui/ReadingProgress';
import { TiltFrame } from '@/components/ui/TiltFrame';
import type { ProjectItem } from '@/data/types';
import {
  Button,
  Caption,
  Chip,
  DropCap,
  EditorialText,
  Heading,
  IllustrationReveal,
  Kicker,
  PrintedReveal,
  Rule,
  TodoBadge,
  UnderlineLink,
} from '@/components/newspaper';
import { PROJECTS, TECHNOLOGY_COPY } from '@/data/content';

export default function Technology() {
  const navigate = useNavigate();
  const [quickViewProject, setQuickViewProject] = useState<ProjectItem | null>(
    null,
  );
  const mainProjects = PROJECTS.filter((p) => p.tier === 'featured');
  const newsroomProjects = PROJECTS.filter((p) => p.tier === 'newsroom');

  return (
    <div className="space-y-10">
      <ReadingProgress />
      {/* Section Masthead */}
      <header className="grid grid-cols-1 gap-6 border-b border-rule pb-8 md:grid-cols-12 md:items-center">
        <div className="md:col-span-9 space-y-3">
          <Kicker tone="sage">{TECHNOLOGY_COPY.kicker}</Kicker>
          <Heading
            as="h1"
            id="page-heading"
            tabIndex={-1}
            variant="masthead"
            className="text-3xl sm:text-5xl"
          >
            {TECHNOLOGY_COPY.headline}
          </Heading>
          <Heading as="p" variant="deck">
            {TECHNOLOGY_COPY.deck}
          </Heading>
        </div>

        <div className="hidden md:flex md:col-span-3 justify-end">
          <Character
            pose="beside-laptop"
            className="h-40 w-40"
          />
        </div>
      </header>

      {/* Main Four Technology Newspaper Articles (Staggered Editorial Layout, NOT Cards) */}
      <section aria-label={TECHNOLOGY_COPY.kicker} className="space-y-10">
        {mainProjects.map((project, index) => {
          const isLead = index === 0;
          const imageOnRight = index % 2 === 1;
          const hasVerifiedTech = project.tech.some((t) => t.status === 'verified');

          return (
            <div key={project.id}>
              <article
                aria-labelledby={`proj-head-${project.id}`}
                className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center"
              >
                {/* Illustration Column */}
                <figure
                  className={`${
                    isLead ? 'md:col-span-5' : 'md:col-span-4'
                  } ${imageOnRight ? 'md:order-2' : 'md:order-1'}`}
                >
                  <div className="border-y border-rule bg-paper-alt/35 py-3 px-2">
                    <IllustrationReveal>
                      <TiltFrame>
                        <ProjectArt
                          projectId={project.id}
                          title={project.title}
                          className={`mx-auto w-full transition-transform duration-200 hover:scale-[1.02] motion-reduce:hover:scale-100 ${isLead ? 'h-48' : 'h-36'}`}
                        />
                      </TiltFrame>
                    </IllustrationReveal>
                  </div>
                  <Caption align="center">{project.artKeyword}</Caption>
                </figure>

                {/* Editorial Copy Column */}
                <div
                  className={`${
                    isLead ? 'md:col-span-7' : 'md:col-span-8'
                  } ${imageOnRight ? 'md:order-1' : 'md:order-2'} space-y-3`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <Kicker tone={isLead ? 'sage' : 'brown'}>
                      {project.kicker}
                    </Kicker>
                    {isLead ? (
                      <Chip tone="olive">{TECHNOLOGY_COPY.leadBadge}</Chip>
                    ) : null}
                  </div>

                  <PrintedReveal>
                    <Heading
                      as="h2"
                      id={`proj-head-${project.id}`}
                      variant={isLead ? 'headline' : 'subhead'}
                    >
                      <UnderlineLink to={`/technology/${project.id}`}>
                        {project.headline}
                      </UnderlineLink>
                    </Heading>
                  </PrintedReveal>

                  {isLead && project.intro.status === 'verified' ? (
                    <DropCap>{project.intro.text}</DropCap>
                  ) : (
                    <p className="editorial-measure font-serif text-ink">
                      <EditorialText field={project.intro} />
                    </p>
                  )}

                  {project.dataNote ? (
                    <p className="font-sans text-xs italic text-ink-soft">
                      {project.dataNote}
                    </p>
                  ) : null}

                  {/* Tech Chips or visible TODO placeholder */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {hasVerifiedTech ? (
                      project.tech.slice(0, isLead ? 8 : 6).map((t, tIdx) => (
                        <Chip
                          key={`${project.id}-t-${tIdx}`}
                          tone={tIdx % 2 === 0 ? 'default' : 'sage'}
                        >
                          {t.text}
                        </Chip>
                      ))
                    ) : (
                      <TodoBadge label={project.tech[0]?.todoLabel} />
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Button
                      variant={isLead ? 'primary' : 'secondary'}
                      size="sm"
                      onClick={() => navigate(`/technology/${project.id}`)}
                    >
                      {TECHNOLOGY_COPY.readFullStory}
                    </Button>

                    <Button
                      variant="secondary"
                      size="sm"
                      className="md:hidden"
                      onClick={() => setQuickViewProject(project)}
                    >
                      {TECHNOLOGY_COPY.quickViewLabel}
                    </Button>

                    {project.github.status === 'verified' ? (
                      <UnderlineLink
                        href={project.github.text}
                        external
                        className="text-sm"
                      >
                        {TECHNOLOGY_COPY.article.viewOnGithub}
                      </UnderlineLink>
                    ) : (
                      <TodoBadge label={project.github.todoLabel} />
                    )}
                  </div>
                </div>
              </article>

              {index < mainProjects.length - 1 ? (
                <Rule
                  variant={index === 0 ? 'ornamental' : 'thin'}
                  className="mt-10"
                />
              ) : null}
            </div>
          );
        })}
      </section>

      <Rule variant="double" />

      {/* More from the Newsroom Strip */}
      <section aria-labelledby="newsroom-strip-heading" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Kicker tone="brown">
              {TECHNOLOGY_COPY.moreFromNewsroomKicker}
            </Kicker>
            <PrintedReveal>
              <Heading as="h2" id="newsroom-strip-heading" variant="headline">
                {TECHNOLOGY_COPY.moreFromNewsroomHeading}
              </Heading>
            </PrintedReveal>
          </div>
          <Botanicals variant="vine" className="h-10 w-36 opacity-75" />
        </div>

        <div className="grid grid-cols-1 gap-8 border-t border-rule pt-6 sm:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-rule">
          {newsroomProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between space-y-4 lg:px-5 first:lg:pl-0 last:lg:pr-0"
            >
              <div className="space-y-2.5">
                <div className="border-b border-rule pb-2">
                  <LazyIllustration minHeight="6rem">
                    <ProjectArt
                      projectId={project.id}
                      title={project.title}
                      className="mx-auto h-24 w-full"
                    />
                  </LazyIllustration>
                </div>
                <Kicker>{project.kicker}</Kicker>
                <h3 className="font-serif text-lg font-bold leading-snug text-ink">
                  <UnderlineLink to={`/technology/${project.id}`}>
                    {project.headline}
                  </UnderlineLink>
                </h3>
                <p className="font-sans text-sm leading-relaxed text-ink-soft">
                  <EditorialText field={project.intro} />
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 4).map((t, idx) => (
                    <Chip key={`${project.id}-nr-${idx}`}>{t.text}</Chip>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <UnderlineLink
                    to={`/technology/${project.id}`}
                    className="text-xs font-bold uppercase tracking-wider"
                  >
                    {TECHNOLOGY_COPY.readFullStory}
                  </UnderlineLink>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="md:hidden"
                    onClick={() => setQuickViewProject(project)}
                  >
                    {TECHNOLOGY_COPY.quickViewLabel}
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ProjectQuickViewSheet
        project={quickViewProject}
        onClose={() => setQuickViewProject(null)}
      />
    </div>
  );
}
