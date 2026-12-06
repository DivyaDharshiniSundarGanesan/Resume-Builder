import { useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage.js';

/**
 * Manages light/dark theme for the editor UI only (the resume preview always remains white).
 */
export function useTheme() {
  const [theme, setTheme] = useLocalStorage('resume_builder_theme_v1', () => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return { theme, toggleTheme };
}
