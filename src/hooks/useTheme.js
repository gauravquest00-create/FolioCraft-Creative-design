'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { THEME_CONFIG } from '@/data/theme';

const ThemeContext = createContext({
  theme: THEME_CONFIG.defaultTheme,
  mounted: false,
  toggleTheme: () => {},
  setTheme: () => {},
});

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(THEME_CONFIG.defaultTheme);
  const [mounted, setMounted] = useState(false);

  // Sync initial client state from localStorage or the pre-hydration DOM attribute.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(THEME_CONFIG.storageKey);
      const domTheme = document.documentElement.getAttribute('data-theme');
      const initial =
        saved && THEME_CONFIG.supportedThemes.includes(saved)
          ? saved
          : domTheme && THEME_CONFIG.supportedThemes.includes(domTheme)
          ? domTheme
          : THEME_CONFIG.defaultTheme;

      setThemeState(initial);
      document.documentElement.setAttribute('data-theme', initial);
    } catch {
      document.documentElement.setAttribute('data-theme', THEME_CONFIG.defaultTheme);
    } finally {
      setMounted(true);
    }
  }, []);

  const setTheme = useCallback((nextTheme) => {
    if (!THEME_CONFIG.supportedThemes.includes(nextTheme)) return;
    setThemeState(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    try {
      window.localStorage.setItem(THEME_CONFIG.storageKey, nextTheme);
    } catch {
      // Ignore storage quota or private-mode restrictions.
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((current) => {
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        window.localStorage.setItem(THEME_CONFIG.storageKey, next);
      } catch {
        // Ignore storage errors.
      }
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, mounted, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
