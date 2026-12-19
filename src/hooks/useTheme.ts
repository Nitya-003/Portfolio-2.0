import { useCallback, useEffect, useState } from 'react';
import type { ThemeMode } from '@/data/types';

const STORAGE_KEY = 'nitya-times-theme';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'day';

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === 'day' || stored === 'evening') {
    return stored;
  }

  if (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    return 'evening';
  }

  return 'day';
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'day' ? 'evening' : 'day'));
  }, []);

  return { theme, setTheme, toggleTheme };
}
