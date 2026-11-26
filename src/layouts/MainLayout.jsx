import { Suspense, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import useMediaQuery from '@mui/material/useMediaQuery';
import Sidebar from '@/components/layout/Sidebar';
import Topbar from '@/components/layout/Topbar';
import PageLoader from '@/components/common/PageLoader';
import ErrorBoundary from '@/components/common/ErrorBoundary';
import { useSettings } from '@/context/SettingsContext';

/** App shell: sidebar + sticky top bar + scrollable content + footer. */
export default function MainLayout() {
  const isDesktop = useMediaQuery((t) => t.breakpoints.up('lg'));
  const { sidebarCollapsed, update } = useSettings();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  const handleMenu = () =>
    isDesktop ? update({ sidebarCollapsed: !sidebarCollapsed }) : setMobileOpen((o) => !o);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar
        isDesktop={isDesktop}
        collapsed={isDesktop && sidebarCollapsed}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />
      <Box sx={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <Topbar onMenuClick={handleMenu} collapsed={sidebarCollapsed} isDesktop={isDesktop} />
        <Box component="main" sx={{ flex: 1, py: { xs: 3, md: 4 } }}>
          <Container maxWidth="xl" key={pathname} sx={{ animation: 'pageIn .35s ease', '@keyframes pageIn': { from: { opacity: 0, transform: 'translateY(8px)' }, to: { opacity: 1, transform: 'none' } } }}>
            <ErrorBoundary resetKey={pathname}>
              <Suspense fallback={<PageLoader />}>
                <Outlet />
              </Suspense>
            </ErrorBoundary>
          </Container>
        </Box>
        <Box component="footer" sx={{ px: { xs: 2, md: 4 }, py: 2.5, borderTop: 1, borderColor: 'divider' }}>
          <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 1 }}>
            <span>© {new Date().getFullYear()} Nimbus. Built with React & Material UI.</span>
            <span>
              <Link href="#" underline="hover" color="inherit">Privacy</Link> ·{' '}
              <Link href="#" underline="hover" color="inherit">Terms</Link> ·{' '}
              <Link href="#" underline="hover" color="inherit">Support</Link>
            </span>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
