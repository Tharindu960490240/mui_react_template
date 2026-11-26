import { createTheme, alpha } from '@mui/material/styles';
import { colorPresets, semantic, neutral, fontFamily } from './tokens';
import componentOverrides from './components';

/**
 * Builds the MUI theme from a few user-facing settings.
 * @param {{ mode: 'light'|'dark', preset: keyof colorPresets, radius: number }} options
 */
export function createAppTheme({ mode = 'light', preset = 'indigo', radius = 12 } = {}) {
  const n = neutral[mode];
  const primary = colorPresets[preset] ?? colorPresets.indigo;

  let theme = createTheme({
    palette: {
      mode,
      primary: { ...primary, contrastText: '#fff' },
      secondary: { main: '#7C4DFF', light: '#A07EFF', dark: '#5E35D6', contrastText: '#fff' },
      ...semantic,
      background: { default: n.background, paper: n.paper },
      text: { primary: n.textPrimary, secondary: n.textSecondary },
      divider: n.divider,
      action: {
        hover: alpha(primary.main, mode === 'light' ? 0.06 : 0.12),
        selected: alpha(primary.main, mode === 'light' ? 0.1 : 0.2),
      },
    },
    shape: { borderRadius: radius },
    typography: {
      fontFamily,
      h1: { fontWeight: 700, fontSize: '2.5rem', letterSpacing: '-0.02em' },
      h2: { fontWeight: 700, fontSize: '2rem', letterSpacing: '-0.02em' },
      h3: { fontWeight: 700, fontSize: '1.75rem', letterSpacing: '-0.01em' },
      h4: { fontWeight: 700, fontSize: '1.5rem', letterSpacing: '-0.01em' },
      h5: { fontWeight: 600, fontSize: '1.25rem' },
      h6: { fontWeight: 600, fontSize: '1.0625rem' },
      subtitle1: { fontWeight: 500 },
      subtitle2: { fontWeight: 500, fontSize: '0.875rem' },
      body2: { fontSize: '0.875rem' },
      overline: { fontWeight: 700, letterSpacing: '0.08em', fontSize: '0.6875rem' },
      button: { textTransform: 'none', fontWeight: 600 },
    },
  });

  // Soft, modern shadows (Material elevation, but lighter).
  const shadowColor = mode === 'light' ? '17, 24, 39' : '0, 0, 0';
  const custom = {
    card: `0 1px 2px rgba(${shadowColor}, ${mode === 'light' ? 0.04 : 0.3}), 0 4px 16px rgba(${shadowColor}, ${mode === 'light' ? 0.05 : 0.25})`,
    dropdown: `0 8px 32px rgba(${shadowColor}, ${mode === 'light' ? 0.12 : 0.5})`,
  };

  theme = createTheme(theme, {
    customShadows: custom,
    components: componentOverrides(theme, custom),
  });

  return theme;
}
