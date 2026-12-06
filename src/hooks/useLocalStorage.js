import { useEffect, useState } from 'react';

/**
 * Persists React state in localStorage with safe JSON serialization.
 * Accepts an optional `sanitize` function to normalize parsed objects.
 */
export function useLocalStorage(key, initialValue, sanitize) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) {
        return typeof initialValue === 'function' ? initialValue() : initialValue;
      }
      const parsed = JSON.parse(raw);
      return sanitize ? sanitize(parsed) : parsed;
    } catch {
      return typeof initialValue === 'function' ? initialValue() : initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or private-browsing errors gracefully
    }
  }, [key, value]);

  return [value, setValue];
}
