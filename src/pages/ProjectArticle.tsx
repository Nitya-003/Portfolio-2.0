import { useEffect, useState } from 'react';
import { Botanicals, ProjectArt, WorkflowDiagram } from '@/components/illustrations';
import {
  Button,
  Byline,
  Caption,
  Chip,
  Clipping,
  DropCap,
  EditorialText,
  Heading,
  Kicker,
  PrintedReveal,
  Rule,
  TodoBadge,
  UnderlineLink,
} from '@/components/newspaper';
import { ReadingProgress } from '@/components/ui/ReadingProgress';
import {
  ISSUE_INFO,
  PROFILE,
  PROJECTS,
  TECHNOLOGY_COPY,
  UI_COPY,
} from '@/data/content';
import type { ProjectScreenshot, TextField } from '@/data/types';
import { useParams } from 'react-router-dom';

function groupTechStack(items: TextField[]) {
  const groups = {
    frontend: [] as string[],
    backend: [] as string[],
    aiMl: [] as string[],
    dataSecurityInfra: [] as string[],
  };

  for (const item of items) {
    if (item.status !== 'verified') continue;
    const lower = item.text.toLowerCase();
    if (
      (lower.includes('react') ||
        (lower.includes('next') && !lower.includes('api route')) ||
        lower.includes('vite') ||
        lower.includes('tailwind') ||
        lower.includes('radix') ||
        lower.includes('lucide') ||
        lower.includes('framer') ||
        lower.includes('typescript'))
    ) {
      groups.frontend.push(item.text);
    } else if (
      lower.includes('openai') ||
      lower.includes('gemini') ||
      lower.includes('claude') ||
      lower.includes('ollama') ||
      lower.includes('scikit') ||
      lower.includes('numpy') ||
      lower.includes('pandas') ||
      lower.includes('scipy') ||
      lower.includes('joblib') ||
      lower.includes('networkx') ||
      lower.includes('ai sdk')
    ) {
      groups.aiMl.push(item.text);
    } else if (
      lower.includes('sqlite') ||
      lower.includes('sqlalchemy') ||
      lower.includes('prisma') ||
      lower.includes('mongo') ||
      lower.includes('redis') ||
      lower.includes('jwt') ||
      lower.includes('bcrypt') ||
      lower.includes('aes') ||
      lower.includes('helmet') ||
      lower.includes('rate-limit') ||
      lower.includes('docker') ||
      lower.includes('aws') ||
      lower.includes('terraform') ||
      lower.includes('github actions') ||
      lower.includes('solidity') ||
      lower.includes('hardhat') ||
      lower.includes('openzeppelin') ||
      lower.includes('ethers')
    ) {
      groups.dataSecurityInfra.push(item.text);
    } else {
      groups.backend.push(item.text);
    }
  }

  return [
    {
      id: 'frontend',
      label: TECHNOLOGY_COPY.article.techGroups.frontend,
      items: groups.frontend,
    },
    {
      id: 'backend',
      label: TECHNOLOGY_COPY.article.techGroups.backend,
      items: groups.backend,
    },
    {
      id: 'aiMl',
      label: TECHNOLOGY_COPY.article.techGroups.aiMl,
      items: groups.aiMl,
    },
    {
      id: 'dataSecurityInfra',
      label: TECHNOLOGY_COPY.article.techGroups.dataSecurityInfra,
      items: groups.dataSecurityInfra,
    },
  ].filter((g) => g.items.length > 0);
}

interface ScreenshotFrameProps {
  projectId: string;
  screenshot: ProjectScreenshot;
}

function ScreenshotFrame({ projectId, screenshot }: ScreenshotFrameProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const rawPath =
    screenshot.imagePath ?? `projects/${projectId}/${screenshot.id}.png`;
  const candidateSrc = rawPath.startsWith('http')
    ? rawPath
    : `${import.meta.env.BASE_URL}${rawPath.replace(/^\/+/, '')}`;

  return (
    <Clipping tilt="none" className="h-full">
      {!imgFailed && screenshot.imagePath ? (
        <img
          src={candidateSrc}
          alt={screenshot.alt}
          onError={() => setImgFailed(true)}
          className="mb-3 w-full rounded-sm border border-rule object-cover"
        />
      ) : (
        <div className="mb-3 flex min-h-[160px] flex-col items-center justify-center gap-2 rounded-sm border border-dashed border-rule-strong bg-paper/75 p-5 text-center">
          <Botanicals variant="sprig" className="h-12 w-12 opacity-60" />
          <TodoBadge label={screenshot.caption.todoLabel} />
          <p className="font-sans text-xs text-ink-soft">
            {TECHNOLOGY_COPY.article.screenshotDropHintPrefix}
            {projectId}/
          </p>
        </div>
      )}
      <Caption align="center">
        <EditorialText field={screenshot.caption} />
      </Caption>
    </Clipping>
  );
}

export default function ProjectArticle() {
  const { projectId } = useParams<{ projectId: string }>();
  const [copied, setCopied] = useState(false);

  const projectIndex = PROJECTS.findIndex((p) => p.id === projectId);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : undefined;

  useEffect(() => {
    document.title = project
      ? `${project.title} — Technology — The Nitya Times`
      : `${UI_COPY.articleNotFoundTitle} — The Nitya Times`;
    setCopied(false);
  }, [project]);

  if (!project) {
    return (
      <section aria-labelledby="page-heading" className="space-y-4 py-8">
        <Heading as="h1" id="page-heading" tabIndex={-1} variant="headline">
          {UI_COPY.articleNotFoundTitle}
        </Heading>
        <p className="font-serif text-ink-soft">{projectId}</p>
        <UnderlineLink to="/technology">
          {UI_COPY.backToTechnologyLabel}
        </UnderlineLink>
      </section>
    );
  }

  const prevProject =
    PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  const groupedTech = groupTechStack(project.tech);
  const techHasTodo =
    groupedTech.length === 0 && project.tech.some((t) => t.status === 'todo');

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article aria-labelledby="page-heading" className="space-y-8">
      <ReadingProgress />

      {/* Back link + Share action */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <UnderlineLink to="/technology" className="text-sm">
          {UI_COPY.backToTechnologyLabel}
        </UnderlineLink>

        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm" onClick={handleCopyLink}>
            {copied
              ? TECHNOLOGY_COPY.article.copiedLabel
              : TECHNOLOGY_COPY.article.shareLabel}
          </Button>
          <span className="sr-only" aria-live="polite">
            {copied ? TECHNOLOGY_COPY.article.copiedLabel : ''}
          </span>
        </div>
      </div>

      {/* Article Masthead & Hero Illustration */}
      <header className="grid grid-cols-1 gap-8 border-b border-rule pb-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 space-y-4">
          <Kicker tone="sage">{project.kicker}</Kicker>

          <Heading
            as="h1"
            id="page-heading"
            tabIndex={-1}
            variant="masthead"
            className="text-3xl sm:text-5xl"
          >
            {project.headline}
          </Heading>

          <Byline
            author={PROFILE.name}
            location={ISSUE_INFO.locationLabel}
            date={ISSUE_INFO.publicationDate}
            readTime={TECHNOLOGY_COPY.article.readTime}
          />

          <div className="pt-1">
            {project.intro.status === 'verified' ? (
              <DropCap>{project.intro.text}</DropCap>
            ) : (
              <div className="rounded-sm border border-rule bg-paper-alt/45 p-4">
                <EditorialText field={project.intro} />
              </div>
            )}
          </div>

          {project.dataNote ? (
            <p className="rounded-sm border-l-2 border-brown bg-paper-alt/50 px-4 py-2 font-sans text-sm text-ink-soft">
              <strong className="text-ink">
                {TECHNOLOGY_COPY.article.dataNoteLabel}:{' '}
              </strong>
              {project.dataNote}
            </p>
          ) : null}

          {/* Project External Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            {project.github.status === 'verified' ? (
              <a
                href={project.github.text}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ink inline-flex items-center justify-center rounded-sm border border-ink bg-ink px-4 py-2 font-sans text-sm font-semibold text-paper transition-colors hover:bg-ink-soft hover:border-ink-soft"
              >
                {TECHNOLOGY_COPY.article.viewOnGithub}
              </a>
            ) : (
              <TodoBadge label={project.github.todoLabel} />
            )}

            {project.live && project.live.status === 'verified' ? (
              <a
                href={project.live.text}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ink inline-flex items-center justify-center rounded-sm border border-rule-strong bg-paper-alt px-4 py-2 font-sans text-sm font-semibold text-ink transition-colors hover:bg-paper-tint"
              >
                {TECHNOLOGY_COPY.article.liveDemo}
              </a>
            ) : null}
          </div>
        </div>

        <figure className="lg:col-span-5 rounded-sm border border-rule bg-paper-card p-5 shadow-sheet">
          <ProjectArt
            projectId={project.id}
            title={project.title}
            className="mx-auto h-52 w-full"
          />
          <Caption align="center">{project.artKeyword}</Caption>
        </figure>
      </header>

      {/* Problem & Objectives */}
      <section className="grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-5 space-y-3">
          <PrintedReveal>
            <Heading as="h2" variant="subhead">
              {TECHNOLOGY_COPY.article.problemHeading}
            </Heading>
          </PrintedReveal>
          <div className="font-serif text-ink">
            <EditorialText field={project.problem} />
          </div>
        </div>

        <div className="md:col-span-7 md:border-l md:border-rule md:pl-8 space-y-3">
          <PrintedReveal>
            <Heading as="h2" variant="subhead">
              {TECHNOLOGY_COPY.article.objectivesHeading}
            </Heading>
          </PrintedReveal>
          <ul className="space-y-2 list-disc pl-5 font-serif text-ink">
            {project.objectives.map((obj, idx) => (
              <li key={idx}>
                <EditorialText field={obj} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Rule variant="thin" />

      {/* Key Features & Safety / ML Highlights */}
      <section className="space-y-4">
        <PrintedReveal>
          <Heading as="h2" variant="subhead">
            {TECHNOLOGY_COPY.article.featuresHeading}
          </Heading>
        </PrintedReveal>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {project.features.map((feature, idx) => (
            <div
              key={idx}
              className="rounded-sm border border-rule bg-paper-card px-4 py-3 font-sans text-sm text-ink"
            >
              <EditorialText field={feature} />
            </div>
          ))}
        </div>

        {project.safetyHighlights && project.safetyHighlights.length > 0 ? (
          <div className="rounded-sm border border-deep-sage/50 bg-paper-alt/50 p-4">
            <Kicker tone="sage" className="mb-2">
              {TECHNOLOGY_COPY.article.safetyHighlightsLabel}
            </Kicker>
            <div className="flex flex-wrap gap-2">
              {project.safetyHighlights.map((item) => (
                <Chip key={item} tone="sage">
                  {item}
                </Chip>
              ))}
            </div>
          </div>
        ) : null}

        {project.mlHighlights && project.mlHighlights.length > 0 ? (
          <div className="rounded-sm border border-brown/50 bg-paper-alt/50 p-4">
            <Kicker tone="brown" className="mb-2">
              {TECHNOLOGY_COPY.article.mlHighlightsLabel}
            </Kicker>
            <ul className="space-y-1 list-disc pl-5 font-sans text-sm text-ink">
              {project.mlHighlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      <Rule variant="thin" />

      {/* Technology Stack (Grouped Chips) */}
      <section className="space-y-4">
        <PrintedReveal>
          <Heading as="h2" variant="subhead">
            {TECHNOLOGY_COPY.article.techStackHeading}
          </Heading>
        </PrintedReveal>

        {techHasTodo ? (
          <div className="rounded-sm border border-rule bg-paper-alt/40 p-4">
            <TodoBadge label={project.tech[0]?.todoLabel} />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {groupedTech.map((group) => (
              <div
                key={group.id}
                className="rounded-sm border border-rule bg-paper-card p-4"
              >
                <Kicker className="mb-2.5">{group.label}</Kicker>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((tech) => (
                    <Chip key={tech} tone="default">
                      {tech}
                    </Chip>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <Rule variant="ornamental" />

      {/* Architecture & SVG Workflow Diagram */}
      <section className="space-y-4">
        <PrintedReveal>
          <Heading as="h2" variant="subhead">
            {TECHNOLOGY_COPY.article.architectureHeading}
          </Heading>
        </PrintedReveal>

        {project.architecture.overview ? (
          <p className="editorial-measure font-serif text-ink">
            <EditorialText field={project.architecture.overview} />
          </p>
        ) : null}

        <figure>
          <WorkflowDiagram
            steps={project.architecture.workflowSteps}
            title={`${project.title} — ${TECHNOLOGY_COPY.article.architectureHeading}`}
          />
          <Caption align="center">
            {TECHNOLOGY_COPY.article.workflowCaption}
          </Caption>
        </figure>
      </section>

      {/* Screenshots (rendered when assets exist) */}
      {project.screenshots.length > 0 ? (
        <>
          <Rule variant="thin" />
          <section className="space-y-4">
            <PrintedReveal>
              <Heading as="h2" variant="subhead">
                {TECHNOLOGY_COPY.article.screenshotsHeading}
              </Heading>
            </PrintedReveal>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.screenshots.map((shot) => (
                <ScreenshotFrame
                  key={shot.id}
                  projectId={project.id}
                  screenshot={shot}
                />
              ))}
            </div>
          </section>
        </>
      ) : null}

      {/* Development Challenges & Solutions (rendered when provided) */}
      {project.challenges.length > 0 ? (
        <>
          <Rule variant="thin" />
          <section className="space-y-4">
            <PrintedReveal>
              <Heading as="h2" variant="subhead">
                {TECHNOLOGY_COPY.article.challengesHeading}
              </Heading>
            </PrintedReveal>

            <div className="space-y-4">
              {project.challenges.map((entry, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 gap-4 rounded-sm border border-rule bg-paper-card p-5 md:grid-cols-2"
                >
                  <div>
                    <Kicker tone="rose" className="mb-1.5">
                      {TECHNOLOGY_COPY.article.challengeLabel}
                    </Kicker>
                    <div className="font-serif text-sm text-ink">
                      <EditorialText field={entry.challenge} />
                    </div>
                  </div>
                  <div className="md:border-l md:border-rule md:pl-5">
                    <Kicker tone="sage" className="mb-1.5">
                      {TECHNOLOGY_COPY.article.solutionLabel}
                    </Kicker>
                    <div className="font-serif text-sm text-ink">
                      <EditorialText field={entry.solution} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      ) : null}

      <Rule variant="double" />

      {/* Previous / Next Story Navigation */}
      <nav
        aria-label={TECHNOLOGY_COPY.article.paginationLabel}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        <div className="rounded-sm border border-rule bg-paper-card p-4">
          <Kicker className="mb-1">
            {TECHNOLOGY_COPY.article.previousStoryLabel}
          </Kicker>
          <UnderlineLink
            to={`/technology/${prevProject.id}`}
            className="min-h-[48px] md:min-h-0"
          >
            {prevProject.headline}
          </UnderlineLink>
        </div>

        <div className="rounded-sm border border-rule bg-paper-card p-4 sm:text-right">
          <Kicker className="mb-1">
            {TECHNOLOGY_COPY.article.nextStoryLabel}
          </Kicker>
          <UnderlineLink
            to={`/technology/${nextProject.id}`}
            className="min-h-[48px] md:min-h-0"
          >
            {nextProject.headline}
          </UnderlineLink>
        </div>
      </nav>
    </article>
  );
}
