import { createContext, useContext, useMemo, useState } from 'react';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';

type ThemeMode = 'light' | 'dark';

interface ThemeModeContextValue {
  mode: ThemeMode;
  toggleMode: () => void;
}

const ThemeModeContext = createContext<ThemeModeContextValue | undefined>(undefined);

export function LibraryThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>(() => (localStorage.getItem('library_theme') as ThemeMode) || 'light');

  const theme = useMemo(() => createTheme({
    palette: {
      mode,
      primary: { main: mode === 'light' ? '#245b47' : '#7ed0a6' },
      secondary: { main: mode === 'light' ? '#7a4f1d' : '#e2b66f' },
      background: {
        default: mode === 'light' ? '#f6f7f4' : '#111714',
        paper: mode === 'light' ? '#ffffff' : '#18211d'
      }
    },
    shape: { borderRadius: 8 },
    typography: {
      fontFamily: '"Inter", "Segoe UI", Arial, sans-serif',
      button: { textTransform: 'none', fontWeight: 700 }
    }
  }), [mode]);

  const value = useMemo(() => ({
    mode,
    toggleMode() {
      setMode((current) => {
        const next = current === 'light' ? 'dark' : 'light';
        localStorage.setItem('library_theme', next);
        return next;
      });
    }
  }), [mode]);

  return (
    <ThemeModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
}

export function useThemeMode() {
  const context = useContext(ThemeModeContext);
  if (!context) {
    throw new Error('useThemeMode must be used inside LibraryThemeProvider');
  }
  return context;
}
