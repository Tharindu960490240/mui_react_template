import { Outlet } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { alpha } from '@mui/material/styles';
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlined from '@mui/icons-material/LightModeOutlined';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import Logo from '@/components/common/Logo';
import UserAvatar from '@/components/common/UserAvatar';
import { useSettings } from '@/context/SettingsContext';

/** Split-screen layout for sign in / sign up / reset pages. */
export default function AuthLayout() {
  const { resolvedMode, toggleMode } = useSettings();

  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
      {/* Brand panel */}
      <Box
        sx={(t) => ({
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          justifyContent: 'space-between',
          p: 6,
          color: '#fff',
          position: 'relative',
          overflow: 'hidden',
          background: `linear-gradient(145deg, ${t.palette.primary.dark} 0%, ${t.palette.primary.main} 50%, ${t.palette.secondary.main} 100%)`,
          '&::before, &::after': {
            content: '""',
            position: 'absolute',
            borderRadius: '50%',
            background: alpha('#fff', 0.08),
          },
          '&::before': { width: 420, height: 420, top: -120, right: -140 },
          '&::after': { width: 300, height: 300, bottom: -100, left: -80 },
        })}
      >
        <Box sx={{ position: 'relative', '& h6': { color: '#fff' } }}>
          <Logo withText />
        </Box>
        <Box sx={{ position: 'relative', maxWidth: 460 }}>
          <Typography variant="h3" sx={{ mb: 2, lineHeight: 1.2 }}>
            Everything your team needs, in one calm place.
          </Typography>
          <Stack spacing={1.25} sx={{ mb: 4 }}>
            {['Real-time analytics & reports', 'Role-based team management', 'Beautiful light & dark themes'].map((f) => (
              <Box key={f} sx={{ display: 'flex', alignItems: 'center', gap: 1.25, opacity: 0.92 }}>
                <CheckCircleRounded fontSize="small" /> {f}
              </Box>
            ))}
          </Stack>
          <Box sx={{ p: 2.5, borderRadius: '14px', bgcolor: alpha('#fff', 0.12), backdropFilter: 'blur(8px)', border: `1px solid ${alpha('#fff', 0.2)}` }}>
            <Typography variant="body2" sx={{ mb: 2, opacity: 0.95 }}>
              “We replaced three tools with Nimbus. Our team ships faster and the dashboard is a joy to use.”
            </Typography>
            <Box sx={{ '& .MuiTypography-root': { color: '#fff !important' } }}>
              <UserAvatar name="Sofia Rossi" subtitle="Head of Product, Lumen" />
            </Box>
          </Box>
        </Box>
        <Typography variant="caption" sx={{ position: 'relative', opacity: 0.7 }}>
          © {new Date().getFullYear()} Nimbus Inc.
        </Typography>
      </Box>

      {/* Form panel */}
      <Box sx={{ display: 'flex', flexDirection: 'column', bgcolor: 'background.paper' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 3 }}>
          <Box sx={{ display: { md: 'none' } }}>
            <Logo withText />
          </Box>
          <Box sx={{ flex: 1 }} />
          <Tooltip title="Toggle theme">
            <IconButton onClick={toggleMode}>{resolvedMode === 'dark' ? <LightModeOutlined /> : <DarkModeOutlined />}</IconButton>
          </Tooltip>
        </Box>
        <Box sx={{ flex: 1, display: 'grid', placeItems: 'center', px: 3, pb: 6 }}>
          <Box sx={{ width: '100%', maxWidth: 440 }}>
            <Outlet />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
