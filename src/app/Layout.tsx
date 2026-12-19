import {
  createContext,
  lazy,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { AnimatePresence } from 'framer-motion';
import { useLocation, useOutlet, useSearchParams } from 'react-router-dom';
import { PageTransition } from './PageTransition';

const AmbientLayer = lazy(() =>
  import('@/components/illustrations/AmbientLayer').then((m) => ({
    default: m.AmbientLayer,
  })),
);
import { IntroReveal } from '@/components/newspaper/IntroReveal';
import { Masthead } from '@/components/newspaper/Masthead';
import { MobileBottomBar } from '@/components/newspaper/MobileBottomBar';
import { PrintableEdition } from '@/components/newspaper/PrintableEdition';
import { Rule } from '@/components/newspaper/Rule';
import { SectionNav } from '@/components/newspaper/SectionNav';
import { Ticker } from '@/components/newspaper/Ticker';
import { EditionSelector } from '@/components/ui/EditionSelector';
import { MotionToggle } from '@/components/ui/MotionToggle';
import { PrintButton } from '@/components/ui/PrintButton';
import { SearchModal } from '@/components/ui/SearchModal';
import { SecretEditionEgg } from '@/components/ui/SecretEditionEgg';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { ISSUE_INFO, PROFILE, TICKER_ITEMS, UI_COPY } from '@/data/content';
import { DEFAULT_EDITION, EDITIONS, getEditionConfig } from '@/data/editions';
import type { EditionConfig, EditionId } from '@/data/types';
import { MotionProvider } from '@/hooks/useMotionControl';
import { useTheme } from '@/hooks/useTheme';

const EDITION_STORAGE_KEY = 'nitya-times-edition';
const VALID_EDITIONS = new Set<string>(EDITIONS.map((e) => e.id));

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  );
}

interface EditionContextValue {
  editionId: EditionId;
  setEditionId: (id: EditionId) => void;
  currentEdition: EditionConfig;
}

const EditionContext = createContext<EditionContextValue>({
  editionId: DEFAULT_EDITION.id,
  setEditionId: () => undefined,
  currentEdition: DEFAULT_EDITION,
});

export function useEdition() {
  return useContext(EditionContext);
}

export function Layout() {
  const { theme, toggleTheme } = useTheme();
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const outlet = useOutlet();

  const [editionId, setEditionIdState] = useState<EditionId>(() => {
    if (typeof window !== 'undefined') {
      const topParam = new URLSearchParams(window.location.search).get('edition');
      if (topParam && VALID_EDITIONS.has(topParam)) {
        return topParam as EditionId;
      }
      const hashParam = searchParams.get('edition');
      if (hashParam && VALID_EDITIONS.has(hashParam)) {
        return hashParam as EditionId;
      }
      const stored = window.localStorage.getItem(EDITION_STORAGE_KEY);
      if (stored && VALID_EDITIONS.has(stored)) {
        return stored as EditionId;
      }
    }
    return DEFAULT_EDITION.id;
  });

  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [secretEggOpen, setSecretEggOpen] = useState(false);
  const [ambientReady, setAmbientReady] = useState(false);
  const searchBtnRef = useRef<HTMLButtonElement>(null);
  const keyBufferRef = useRef('');

  useEffect(() => {
    const timer = window.setTimeout(() => setAmbientReady(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  // Sync ?edition= param if changed externally in hash URL
  useEffect(() => {
    const param = searchParams.get('edition');
    if (param && VALID_EDITIONS.has(param) && param !== editionId) {
      setEditionIdState(param as EditionId);
      window.localStorage.setItem(EDITION_STORAGE_KEY, param);
    }
  }, [searchParams, editionId]);

  const setEditionId = useCallback(
    (nextId: EditionId) => {
      setEditionIdState(nextId);
      window.localStorage.setItem(EDITION_STORAGE_KEY, nextId);
      const nextParams = new URLSearchParams(searchParams);
      nextParams.set('edition', nextId);
      setSearchParams(nextParams, { replace: true });
    },
    [searchParams, setSearchParams],
  );

  // Global "/" shortcut for search + secret typed word ("nitya") easter egg
  useEffect(() => {
    const handleGlobalKey = (event: KeyboardEvent) => {
      if (isEditableTarget(event.target) || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      if (event.key === '/' && !searchOpen) {
        event.preventDefault();
        setSearchOpen(true);
        return;
      }

      if (event.key.length === 1 && !searchOpen) {
        keyBufferRef.current = (keyBufferRef.current + event.key.toLowerCase()).slice(-10);
        if (keyBufferRef.current.endsWith('nitya')) {
          setSecretEggOpen(true);
          keyBufferRef.current = '';
        }
      }
    };

    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [searchOpen]);

  const handleCloseSearch = useCallback(() => {
    setSearchOpen(false);
    window.requestAnimationFrame(() => {
      searchBtnRef.current?.focus();
    });
  }, []);

  const currentEdition = getEditionConfig(editionId);

  return (
    <MotionProvider>
      <EditionContext.Provider value={{ editionId, setEditionId, currentEdition }}>
        <div className="paper-surface min-h-screen flex flex-col overflow-x-clip">
          <div className="print:hidden flex flex-1 flex-col">
            {ambientReady ? (
              <Suspense fallback={null}>
                <AmbientLayer />
              </Suspense>
            ) : null}

            <a
              href="#main-content"
              className="focus-ink sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:border focus:border-rule-strong focus:bg-paper-card focus:px-3 focus:py-1.5 focus:font-sans focus:text-xs focus:font-semibold focus:text-ink"
            >
              {UI_COPY.skipToContent}
            </a>

            <IntroReveal>
              {(animateMasthead) => (
                <>
                  <Masthead
                    edition={currentEdition}
                    animatePrint={animateMasthead}
                    onSecretTrigger={() => setSecretEggOpen((prev) => !prev)}
                    mobileMenuOpen={mobileMenuOpen}
                    onOpenMobileMenu={() => setMobileMenuOpen(true)}
                    onOpenSearch={() => setSearchOpen(true)}
                    actions={
                      <>
                        <EditionSelector value={editionId} onChange={setEditionId} />
                        <ThemeToggle theme={theme} onToggle={toggleTheme} />
                        <MotionToggle />
                        <button
                          ref={searchBtnRef}
                          type="button"
                          onClick={() => setSearchOpen(true)}
                          title={`${UI_COPY.searchButtonLabel} (/)`}
                          className="focus-ink inline-flex items-center gap-1.5 rounded-sm border border-rule bg-paper-card px-2.5 py-1 font-sans text-xs font-medium text-ink hover:bg-paper-alt transition-colors"
                        >
                          <svg
                            viewBox="0 0 16 16"
                            fill="none"
                            aria-hidden="true"
                            className="h-3.5 w-3.5"
                          >
                            <circle
                              cx="7"
                              cy="7"
                              r="4.75"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            />
                            <path
                              d="M10.5 10.5 L14 14"
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                            />
                          </svg>
                          <span>{UI_COPY.searchButtonLabel}</span>
                        </button>
                        <PrintButton />
                      </>
                    }
                  />

                  <SectionNav
                    mobileOpen={mobileMenuOpen}
                    onCloseMobile={() => setMobileMenuOpen(false)}
                    mobileControls={
                      <>
                        <EditionSelector value={editionId} onChange={setEditionId} />
                        <ThemeToggle theme={theme} onToggle={toggleTheme} />
                        <MotionToggle />
                        <PrintButton />
                      </>
                    }
                  />
                  <Ticker items={TICKER_ITEMS} />

                  <main
                    id="main-content"
                    className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
                  >
                    <AnimatePresence initial={false} mode="wait">
                      <PageTransition key={location.pathname}>
                        <Suspense
                          fallback={
                            <p
                              role="status"
                              className="py-10 text-center font-serif italic text-ink-soft"
                            >
                              {UI_COPY.loadingPage}
                            </p>
                          }
                        >
                          {outlet}
                        </Suspense>
                      </PageTransition>
                    </AnimatePresence>
                  </main>

                  <footer className="mx-auto w-full max-w-6xl px-4 pb-24 pt-4 md:pb-8 sm:px-6 lg:px-8">
                    <Rule variant="double" />
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 font-sans text-xs text-ink-soft">
                      <p>
                        <span className="font-semibold text-ink">
                          {ISSUE_INFO.newspaperName}
                        </span>{' '}
                        · {ISSUE_INFO.establishedLabel} · {PROFILE.name}
                      </p>
                      <p>{UI_COPY.footerColophon}</p>
                    </div>
                  </footer>

                  <MobileBottomBar />
                </>
              )}
            </IntroReveal>

            <SearchModal isOpen={searchOpen} onClose={handleCloseSearch} />
            <SecretEditionEgg
              isOpen={secretEggOpen}
              onClose={() => setSecretEggOpen(false)}
            />
          </div>

          <PrintableEdition edition={currentEdition} />
        </div>
      </EditionContext.Provider>
    </MotionProvider>
  );
}
