import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';
import { useReducedMotion as useSystemReducedMotion } from './useReducedMotion';

const STORAGE_KEY = 'nitya-times-motion-paused';

interface MotionContextValue {
  prefersReducedMotion: boolean;
  userPaused: boolean;
  isTabHidden: boolean;
  shouldAnimate: boolean;
  toggleUserPaused: () => void;
}

const MotionContext = createContext<MotionContextValue>({
  prefersReducedMotion: false,
  userPaused: false,
  isTabHidden: false,
  shouldAnimate: true,
  toggleUserPaused: () => undefined,
});

export function MotionProvider({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useSystemReducedMotion();

  const [userPaused, setUserPaused] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem(STORAGE_KEY) === 'true';
  });

  const [isTabHidden, setIsTabHidden] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.visibilityState === 'hidden';
  });

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabHidden(document.visibilityState === 'hidden');
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () =>
      document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  const shouldAnimate = !prefersReducedMotion && !userPaused && !isTabHidden;

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-motion',
      shouldAnimate ? 'active' : 'paused',
    );
  }, [shouldAnimate]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, String(userPaused));
  }, [userPaused]);

  const toggleUserPaused = useCallback(() => {
    setUserPaused((prev) => !prev);
  }, []);

  const value = useMemo(
    () => ({
      prefersReducedMotion,
      userPaused,
      isTabHidden,
      shouldAnimate,
      toggleUserPaused,
    }),
    [
      prefersReducedMotion,
      userPaused,
      isTabHidden,
      shouldAnimate,
      toggleUserPaused,
    ],
  );

  return createElement(MotionContext.Provider, { value }, children);
}

export function useMotionControl() {
  return useContext(MotionContext);
}

/**
 * Tracks whether an element is visible within the viewport so off-screen
 * animations pause automatically.
 */
export function useInViewMotion(ref: RefObject<Element | null>): boolean {
  const { shouldAnimate } = useMotionControl();
  const [inView, setInView] = useState(true);
  const observerSupported =
    typeof window !== 'undefined' && 'IntersectionObserver' in window;

  useEffect(() => {
    const el = ref.current;
    if (!el || !observerSupported) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: '80px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, observerSupported]);

  return shouldAnimate && inView;
}
