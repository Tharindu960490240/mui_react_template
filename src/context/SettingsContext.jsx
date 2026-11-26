import { createContext, useCallback, useContext, useMemo } from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import useLocalStorage from '@/hooks/useLocalStorage';

const defaults = {
  mode: 'system', // 'light' | 'dark' | 'system'
  preset: 'indigo',
  radius: 12,
  sidebarCollapsed: false,
};

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useLocalStorage('app-settings', defaults);
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');

  const resolvedMode = settings.mode === 'system' ? (prefersDark ? 'dark' : 'light') : settings.mode;

  const update = useCallback((patch) => setSettings((s) => ({ ...s, ...patch })), [setSettings]);
  const toggleMode = useCallback(
    () => update({ mode: resolvedMode === 'dark' ? 'light' : 'dark' }),
    [resolvedMode, update],
  );
  const reset = useCallback(() => setSettings(defaults), [setSettings]);

  const value = useMemo(
    () => ({ ...defaults, ...settings, resolvedMode, update, toggleMode, reset }),
    [settings, resolvedMode, update, toggleMode, reset],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside <SettingsProvider>');
  return ctx;
}
