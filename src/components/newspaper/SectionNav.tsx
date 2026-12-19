import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { Botanicals } from '@/components/illustrations';
import { SECTION_ROUTES, UI_COPY } from '@/data/content';

export interface SectionNavProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
  mobileControls?: ReactNode;
}

export function SectionNav({
  mobileOpen = false,
  onCloseMobile,
  mobileControls,
}: SectionNavProps) {
  const [isStickyCompact, setIsStickyCompact] = useState(false);
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsStickyCompact(window.scrollY > 140);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseMobile?.();
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], select, [tabindex]:not([tabindex="-1"])',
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
  }, [mobileOpen, onCloseMobile]);

  const handleKeyDown = (
    event: KeyboardEvent<HTMLAnchorElement>,
    index: number,
  ) => {
    const total = SECTION_ROUTES.length;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      linkRefs.current[(index + 1) % total]?.focus();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      linkRefs.current[(index - 1 + total) % total]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      linkRefs.current[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      linkRefs.current[total - 1]?.focus();
    }
  };

  return (
    <>
      {/* Desktop & Tablet Horizontal Newspaper Nav */}
      <nav
        aria-label={UI_COPY.navAriaLabel}
        className={`no-print hidden md:block sticky top-0 z-30 border-b border-rule bg-paper/95 backdrop-blur-sm transition-all duration-200 ${
          isStickyCompact ? 'shadow-sm' : ''
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <ul
            className={`flex flex-wrap items-center justify-center gap-1.5 lg:gap-2 transition-all duration-200 ${
              isStickyCompact ? 'py-1.5' : 'py-2.5'
            }`}
          >
            {SECTION_ROUTES.map((section, index) => (
              <li key={section.path} className="shrink-0">
                <NavLink
                  ref={(el) => {
                    linkRefs.current[index] = el;
                  }}
                  to={section.path}
                  end={section.path === '/'}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={({ isActive }) =>
                    `focus-ink relative inline-block whitespace-nowrap rounded-sm px-2.5 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.11em] transition-colors lg:text-[13px] ${
                      isActive
                        ? 'text-ink'
                        : 'text-ink-soft hover:text-ink hover:bg-paper-alt/60'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{section.label}</span>
                      {isActive ? (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-2 bottom-0 h-[2px] bg-deep-sage"
                        />
                      ) : null}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Full-Screen "Sections" Menu */}
      {mobileOpen ? (
        <div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label={UI_COPY.mobileMenuTitle}
          className="no-print md:hidden fixed inset-0 z-50 overflow-y-auto bg-paper p-5 pb-12"
        >
          <div className="flex items-center justify-between border-b-2 border-rule-strong pb-3">
            <div className="flex items-center gap-2">
              <Botanicals variant="sprig" className="h-7 w-7 opacity-80" />
              <p className="font-display text-xl font-bold text-ink">
                {UI_COPY.mobileMenuTitle}
              </p>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onCloseMobile}
              className="focus-ink min-h-[48px] min-w-[48px] rounded-sm border border-rule-strong bg-paper-card px-3 font-sans text-xs font-bold uppercase tracking-wider text-ink hover:bg-paper-alt"
            >
              {UI_COPY.closeLabel}
            </button>
          </div>

          <nav aria-label={UI_COPY.navAriaLabel} className="mt-4">
            <ul className="divide-y divide-rule">
              {SECTION_ROUTES.map((section) => (
                <li key={section.path}>
                  <NavLink
                    to={section.path}
                    end={section.path === '/'}
                    onClick={onCloseMobile}
                    className={({ isActive }) =>
                      `focus-ink flex min-h-[54px] flex-col justify-center px-2 py-2.5 transition-colors ${
                        isActive
                          ? 'border-l-4 border-deep-sage bg-paper-alt/65 pl-3'
                          : 'hover:bg-paper-alt/40'
                      }`
                    }
                  >
                    <span className="font-serif text-lg font-bold text-ink">
                      {section.label}
                    </span>
                    <span className="font-sans text-xs text-ink-soft">
                      {section.description}
                    </span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {mobileControls ? (
            <div className="mt-6 space-y-3 border-t-2 border-rule-strong pt-4">
              <div className="flex flex-wrap items-center gap-2">
                {mobileControls}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
