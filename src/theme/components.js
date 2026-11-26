import { alpha } from '@mui/material/styles';

/** Global component style overrides. Keep visual decisions here, not inside pages. */
export default function componentOverrides(theme, shadows) {
  const { palette, shape } = theme;
  const isLight = palette.mode === 'light';

  return {
    MuiCssBaseline: {
      styleOverrides: {
        '*, *::before, *::after': { boxSizing: 'border-box' },
        html: { WebkitFontSmoothing: 'antialiased' },
        body: { backgroundColor: palette.background.default },
        '::-webkit-scrollbar': { width: 8, height: 8 },
        '::-webkit-scrollbar-thumb': {
          background: alpha(palette.text.primary, 0.15),
          borderRadius: 8,
        },
        '::-webkit-scrollbar-track': { background: 'transparent' },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { backgroundImage: 'none' } },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: shape.borderRadius * 1.25,
          boxShadow: shadows.card,
          border: `1px solid ${palette.divider}`,
        },
      },
    },
    MuiCardHeader: {
      defaultProps: { slotProps: { title: { variant: 'h6' }, subheader: { variant: 'body2' } } },
      styleOverrides: { root: { padding: '20px 24px 8px' }, action: { alignSelf: 'center', margin: 0 } },
    },
    MuiCardContent: {
      styleOverrides: { root: { padding: 24, '&:last-child': { paddingBottom: 24 } } },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: shape.borderRadius * 0.75, paddingInline: 16 },
        sizeLarge: { paddingBlock: 11, fontSize: '0.95rem' },
        containedPrimary: {
          background: `linear-gradient(135deg, ${palette.primary.main}, ${palette.primary.dark})`,
          '&:hover': { background: palette.primary.dark },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: { root: { borderRadius: shape.borderRadius * 0.75 } },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 500, borderRadius: shape.borderRadius * 0.6 },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: shape.borderRadius * 0.75,
          backgroundColor: isLight ? '#fff' : alpha('#fff', 0.02),
          '& .MuiOutlinedInput-notchedOutline': { borderColor: alpha(palette.text.primary, 0.14) },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: alpha(palette.text.primary, 0.3) },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: { borderBottom: `1px solid ${palette.divider}` },
        head: {
          fontWeight: 600,
          fontSize: '0.75rem',
          textTransform: 'uppercase',
          letterSpacing: '0.04em',
          color: palette.text.secondary,
          backgroundColor: isLight ? '#F9FAFC' : alpha('#fff', 0.02),
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: { '&:last-child td': { borderBottom: 0 } },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: isLight ? '#1F2937' : '#E8ECF4',
          color: isLight ? '#fff' : '#111827',
          fontSize: '0.75rem',
          borderRadius: 8,
          padding: '6px 10px',
        },
      },
    },
    MuiMenu: {
      styleOverrides: { paper: { boxShadow: shadows.dropdown, border: `1px solid ${palette.divider}`, marginTop: 6 } },
    },
    MuiPopover: {
      styleOverrides: { paper: { boxShadow: shadows.dropdown, border: `1px solid ${palette.divider}` } },
    },
    MuiDialog: {
      styleOverrides: { paper: { borderRadius: shape.borderRadius * 1.5, boxShadow: shadows.dropdown } },
    },
    MuiDialogTitle: { styleOverrides: { root: { fontWeight: 600, fontSize: '1.125rem' } } },
    MuiLinearProgress: {
      styleOverrides: { root: { borderRadius: 8, height: 6 }, bar: { borderRadius: 8 } },
    },
    MuiTab: {
      styleOverrides: { root: { textTransform: 'none', fontWeight: 600, minHeight: 48 } },
    },
    MuiAvatar: {
      styleOverrides: { root: { fontWeight: 600, fontSize: '0.95rem' } },
    },
    MuiListItemButton: {
      styleOverrides: { root: { borderRadius: shape.borderRadius * 0.75 } },
    },
    MuiAlert: {
      styleOverrides: { root: { borderRadius: shape.borderRadius } },
    },
    MuiSwitch: {
      styleOverrides: {
        root: { padding: 8 },
        track: { borderRadius: 22 / 2 },
        thumb: { boxShadow: 'none', width: 16, height: 16, margin: 2 },
      },
    },
  };
}
