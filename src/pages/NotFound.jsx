import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { alpha } from '@mui/material/styles';
import HomeRounded from '@mui/icons-material/HomeRounded';
import Logo from '@/components/common/Logo';

export default function NotFound() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', p: 3, textAlign: 'center' }}>
      <Box sx={{ maxWidth: 520 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
          <Logo withText />
        </Box>
        <Typography
          sx={(t) => ({
            fontSize: { xs: 120, md: 180 },
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: '-0.05em',
            background: `linear-gradient(135deg, ${t.palette.primary.main}, ${t.palette.secondary.main})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: `drop-shadow(0 12px 24px ${alpha(t.palette.primary.main, 0.25)})`,
          })}
        >
          404
        </Typography>
        <Typography variant="h4" sx={{ mt: 2, mb: 1 }}>
          Page not found
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          The page you’re looking for doesn’t exist or has been moved.
        </Typography>
        <Button component={RouterLink} to="/dashboard" variant="contained" size="large" startIcon={<HomeRounded />}>
          Back to dashboard
        </Button>
      </Box>
    </Box>
  );
}
