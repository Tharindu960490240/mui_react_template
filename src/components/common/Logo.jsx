import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useId } from 'react';
import { useTheme } from '@mui/material/styles';

/** Brand mark. Swap the SVG for your own logo — everything else uses this component. */
export default function Logo({ size = 36, withText = false }) {
  const theme = useTheme();
  const id = useId();
  const { main } = theme.palette.primary;
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
      <Box component="svg" viewBox="0 0 64 64" sx={{ width: size, height: size, flex: 'none' }}>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={main} />
            <stop offset="1" stopColor={theme.palette.secondary.main} />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill={`url(#${id})`} />
        <path d="M18 44V20l28 24V20" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </Box>
      {withText && (
        <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: '-0.01em' }}>
          Nimbus
        </Typography>
      )}
    </Box>
  );
}
