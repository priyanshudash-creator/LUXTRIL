import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'luxtril_mode';

function readInitialMode() {
  if (typeof window === 'undefined') return 'night';
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'day' ? 'day' : 'night';
  } catch {
    return 'night';
  }
}

const ThemeContext = createContext({
  mode: 'night',
  isDay: false,
  setMode: () => {},
  toggleMode: () => {},
});

export function ThemeProvider({ children }) {
  const [mode, setModeState] = useState(readInitialMode);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.mode = mode;
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // ignore storage errors in private browsing
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', mode === 'day' ? '#ffffff' : '#050505');
    }
  }, [mode]);

  const value = useMemo(
    () => ({
      mode,
      isDay: mode === 'day',
      setMode: (next) => {
        if (next === 'day' || next === 'night') setModeState(next);
      },
      toggleMode: () => {
        setModeState((prev) => (prev === 'day' ? 'night' : 'day'));
      },
    }),
    [mode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
