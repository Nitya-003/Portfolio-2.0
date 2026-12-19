import {
  ABOUT,
  ACHIEVEMENTS,
  ISSUE_INFO,
  NEWSPAPER_NAME,
  PROFILE,
  PROJECTS,
  SKILL_DESKS,
  UI_COPY,
} from '@/data/content';
import type { EditionConfig } from '@/data/types';

export interface PrintableEditionProps {
  edition: EditionConfig;
}

export function PrintableEdition({ edition }: PrintableEditionProps) {
  const featured = PROJECTS.filter((p) => p.tier === 'featured');
  const newsroom = PROJECTS.filter((p) => p.tier === 'newsroom');

  return (
    <section
      aria-label="Printable newspaper edition"
      className="print-only-sheet hidden print:block mx-auto max-w-4xl bg-white text-black p-2"
    >
      {/* Masthead */}
      <header className="border-y-2 border-black py-3 text-center">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-black">
          {NEWSPAPER_NAME}
        </h1>
        <p className="mt-1 font-serif text-xs italic text-black">
          &ldquo;{PROFILE.tagline}&rdquo;
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-between border-t border-black pt-1.5 font-sans text-[9pt]">
          <span>
            {ISSUE_INFO.issueNumber.text} · {edition.label}
          </span>
          <span>
            {PROFILE.name} — {PROFILE.role}
          </span>
          <span>{ISSUE_INFO.publicationDate}</span>
        </div>
      </header>

      {/* Summary & Education */}
      <div className="print-block mt-3 border-b border-black pb-2 font-serif text-[9.5pt]">
        <p>{PROFILE.intro}</p>
        <p className="mt-1 font-sans text-[9pt] font-semibold">
          {ABOUT.educationSummary}
        </p>
      </div>

      {/* Key Projects */}
      <div className="mt-3 grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <h2 className="border-b border-black pb-0.5 font-sans text-[9.5pt] font-bold uppercase tracking-wider">
            {UI_COPY.printEdition.projectsHeading}
          </h2>
          {featured.map((project) => (
            <div key={project.id} className="print-block">
              <h3 className="font-serif text-[10pt] font-bold">
                {project.headline}
              </h3>
              <p className="font-sans text-[8.5pt]">{project.intro.text}</p>
              {project.tech.some((t) => t.status === 'verified') ? (
                <p className="font-sans text-[8pt]">
                  Stack: {project.tech.map((t) => t.text).slice(0, 8).join(', ')}
                </p>
              ) : null}
              {project.github.status === 'verified' ? (
                <p className="font-sans text-[8pt]">{project.github.text}</p>
              ) : null}
            </div>
          ))}

          <div className="print-block pt-1">
            <h3 className="font-sans text-[8.5pt] font-bold uppercase">
              {UI_COPY.moreFromNewsroomTitle}
            </h3>
            <ul className="list-disc pl-4 font-sans text-[8.5pt]">
              {newsroom.map((p) => (
                <li key={p.id}>
                  <strong>{p.title}</strong>: {p.intro.text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Skills, Achievements & Contact */}
        <div className="space-y-3">
          <div className="print-block">
            <h2 className="border-b border-black pb-0.5 font-sans text-[9.5pt] font-bold uppercase tracking-wider">
              {UI_COPY.printEdition.skillsHeading}
            </h2>
            <ul className="mt-1 space-y-1 font-sans text-[8.5pt]">
              {SKILL_DESKS.map((desk) => (
                <li key={desk.id}>
                  <strong>{desk.title}:</strong>{' '}
                  {desk.skills.map((s) => s.name).join(', ')}
                </li>
              ))}
            </ul>
          </div>

          <div className="print-block">
            <h2 className="border-b border-black pb-0.5 font-sans text-[9.5pt] font-bold uppercase tracking-wider">
              {UI_COPY.printEdition.achievementsHeading}
            </h2>
            <ul className="mt-1 list-disc pl-4 font-sans text-[8.5pt]">
              {ACHIEVEMENTS.slice(0, 9).map((a) => (
                <li key={a.id}>
                  {a.title} — {a.org}
                  {a.year && a.year.status === 'verified' ? ` (${a.year.text})` : ''}
                </li>
              ))}
            </ul>
          </div>

          <div className="print-block border border-black p-2">
            <h2 className="font-sans text-[9pt] font-bold uppercase tracking-wider">
              {UI_COPY.printEdition.contactHeading}
            </h2>
            <p className="mt-1 font-sans text-[8.5pt]">
              Email: {PROFILE.email}
            </p>
            <p className="font-sans text-[8.5pt]">GitHub: {PROFILE.github}</p>
            <p className="font-sans text-[8.5pt]">
              LinkedIn: {PROFILE.linkedin}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
