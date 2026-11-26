/**
 * Design tokens — the single source of truth for the look of the app.
 * Change a value here and every component follows.
 */

// Brand colour presets users can switch between in Settings.
export const colorPresets = {
  indigo: { main: '#4F6BED', light: '#7B91F2', dark: '#3A52C4' },
  violet: { main: '#7C4DFF', light: '#A07EFF', dark: '#5E35D6' },
  teal: { main: '#00897B', light: '#4DB6AC', dark: '#00695C' },
  blue: { main: '#1976D2', light: '#4B9BE8', dark: '#115293' },
  rose: { main: '#E5487A', light: '#EE7AA0', dark: '#C02E5F' },
  amber: { main: '#F59E0B', light: '#F8BB4C', dark: '#C27C06' },
};

export const semantic = {
  success: { main: '#22A06B', light: '#4FC08E', dark: '#17784F' },
  warning: { main: '#F5A524', light: '#F8BF5E', dark: '#C78213' },
  error: { main: '#E5484D', light: '#ED7478', dark: '#BE3237' },
  info: { main: '#0EA5E9', light: '#4CC0F0', dark: '#0B82B8' },
};

export const neutral = {
  light: {
    background: '#F5F7FB',
    paper: '#FFFFFF',
    textPrimary: '#111827',
    textSecondary: '#5B6474',
    divider: 'rgba(17, 24, 39, 0.08)',
  },
  dark: {
    background: '#0B1020',
    paper: '#121829',
    textPrimary: '#E8ECF4',
    textSecondary: '#97A0B3',
    divider: 'rgba(232, 236, 244, 0.08)',
  },
};

export const fontFamily = ['Roboto', 'system-ui', '-apple-system', 'Segoe UI', 'Helvetica', 'Arial', 'sans-serif'].join(',');

export const layout = {
  drawerWidth: 264,
  drawerCollapsedWidth: 80,
  headerHeight: 68,
};
