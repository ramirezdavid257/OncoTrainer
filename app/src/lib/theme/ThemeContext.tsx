import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';

export type ThemeMode = 'claro' | 'oscuro' | 'sistema';

interface ThemeContextValue {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const THEME_STORAGE_KEY = 'oncotrainer_theme';

export function ThemeProvider({ children }: { children: React.ReactNode }): React.ReactElement {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'sistema';
    const saved = localStorage.getItem(THEME_STORAGE_KEY) as ThemeMode | null;
    if (saved === 'claro' || saved === 'oscuro' || saved === 'sistema') {
      return saved;
    }
    return 'sistema';
  });

  const [systemIsDark, setSystemIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Escuchar cambios del sistema cuando el modo sea 'sistema'
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setSystemIsDark(e.matches);

    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const isDark = useMemo(() => {
    if (theme === 'oscuro') return true;
    if (theme === 'claro') return false;
    return systemIsDark;
  }, [theme, systemIsDark]);

  // Aplicar atributo data-theme al elemento <html>
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    if (theme === 'oscuro') {
      root.setAttribute('data-theme', 'dark');
    } else if (theme === 'claro') {
      root.setAttribute('data-theme', 'light');
    } else {
      // En modo sistema, removemos data-theme para que actúe prefers-color-scheme en tokens.css
      root.removeAttribute('data-theme');
    }
  }, [theme]);

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, newTheme);
    } catch {
      // Ignorar fallos de almacenamiento en entornos restringidos
    }
  };

  const value = useMemo(() => ({ theme, setTheme, isDark }), [theme, isDark]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    return {
      theme: 'sistema',
      setTheme: () => {},
      isDark: false
    };
  }
  return context;
}
