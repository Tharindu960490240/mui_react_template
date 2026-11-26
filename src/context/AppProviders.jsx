import { useMemo } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { SettingsProvider, useSettings } from './SettingsContext';
import { NotificationProvider } from './NotificationContext';
import { LoaderProvider } from './LoaderContext';
import { InboxProvider } from './InboxContext';
import { createAppTheme } from '@/theme';

function ThemedApp({ children }) {
  const { resolvedMode, preset, radius } = useSettings();
  const theme = useMemo(
    () => createAppTheme({ mode: resolvedMode, preset, radius }),
    [resolvedMode, preset, radius],
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      <NotificationProvider>
        <LoaderProvider>
          <InboxProvider>{children}</InboxProvider>
        </LoaderProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
}

/** Wrap every global provider here so main.jsx stays clean. */
export default function AppProviders({ children }) {
  return (
    <SettingsProvider>
      <ThemedApp>{children}</ThemedApp>
    </SettingsProvider>
  );
}
