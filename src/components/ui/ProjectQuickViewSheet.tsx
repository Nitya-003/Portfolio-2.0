import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ProjectArt } from '@/components/illustrations';
import {
  Button,
  Chip,
  EditorialText,
  Heading,
  Kicker,
  TodoBadge,
} from '@/components/newspaper';
import { TECHNOLOGY_COPY } from '@/data/content';
import type { ProjectItem } from '@/data/types';
import { useMotionControl } from '@/hooks/useMotionControl';

export interface ProjectQuickViewSheetProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectQuickViewSheet({
  project,
  onClose,
}: ProjectQuickViewSheetProps) {
  const navigate = useNavigate();
  const { shouldAnimate } = useMotionControl();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    closeBtnRef.current?.focus();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && sheetRef.current) {
        const focusables = sheetRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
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

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
          className="no-print md:hidden fixed inset-0 z-50 flex items-end bg-black/50 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={sheetRef}
            initial={shouldAnimate ? { y: '100%' } : { opacity: 0 }}
            animate={shouldAnimate ? { y: 0 } : { opacity: 1 }}
            exit={shouldAnimate ? { y: '100%' } : { opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-h-[86vh] overflow-y-auto rounded-t-xl border-t-2 border-rule-strong bg-paper p-5 pb-8 shadow-sheet"
          >
            {/* Sheet handle */}
            <div
              aria-hidden="true"
              className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-rule-strong/50"
            />

            <div className="flex items-start justify-between gap-3 border-b border-rule pb-3">
              <div>
                <Kicker tone="sage">{project.kicker}</Kicker>
                <Heading
                  as="h2"
                  id="quick-view-title"
                  variant="subhead"
                  className="mt-1"
                >
                  {project.headline}
                </Heading>
              </div>
              <Button
                ref={closeBtnRef}
                variant="secondary"
                size="sm"
                onClick={onClose}
                className="min-h-[48px] shrink-0"
              >
                {TECHNOLOGY_COPY.quickViewCloseLabel}
              </Button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="rounded-sm border border-rule bg-paper-card p-3">
                <ProjectArt
                  projectId={project.id}
                  title={project.title}
                  className="mx-auto h-32 w-full"
                />
              </div>

              <p className="font-serif text-base text-ink">
                <EditorialText field={project.intro} />
              </p>

              <div className="flex flex-wrap gap-1.5">
                {project.tech.some((t) => t.status === 'verified') ? (
                  project.tech.slice(0, 6).map((t, i) => (
                    <Chip key={`${project.id}-qv-${i}`} tone="sage">
                      {t.text}
                    </Chip>
                  ))
                ) : (
                  <TodoBadge label={project.tech[0]?.todoLabel} />
                )}
              </div>

              <div className="flex flex-col gap-2.5 border-t border-rule pt-4">
                <Button
                  variant="primary"
                  onClick={() => {
                    onClose();
                    navigate(`/technology/${project.id}`);
                  }}
                  className="min-h-[48px] w-full"
                >
                  {TECHNOLOGY_COPY.readFullStory}
                </Button>

                {project.github.status === 'verified' ? (
                  <a
                    href={project.github.text}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ink inline-flex min-h-[48px] w-full items-center justify-center rounded-sm border border-rule-strong bg-paper-alt px-4 py-2 font-sans text-sm font-semibold text-ink hover:bg-paper-tint"
                  >
                    {TECHNOLOGY_COPY.article.viewOnGithub}
                  </a>
                ) : null}
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
