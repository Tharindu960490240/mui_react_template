import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ListSubheader from '@mui/material/ListSubheader';
import Collapse from '@mui/material/Collapse';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { alpha } from '@mui/material/styles';
import ExpandMoreRounded from '@mui/icons-material/ExpandMoreRounded';
import RocketLaunchRounded from '@mui/icons-material/RocketLaunchRounded';
import navigation from '@/config/navigation';
import { layout } from '@/theme/tokens';
import Logo from '@/components/common/Logo';
import { useInbox } from '@/context/InboxContext';

const itemSx = (t) => ({
  minHeight: 44,
  mb: 0.5,
  px: 1.5,
  color: 'text.secondary',
  '& .MuiListItemIcon-root': { minWidth: 40, color: 'inherit' },
  '&:hover': { color: 'text.primary' },
  '&.active': {
    color: 'primary.main',
    bgcolor: alpha(t.palette.primary.main, t.palette.mode === 'dark' ? 0.18 : 0.1),
    '& .MuiListItemText-primary': { fontWeight: 600 },
  },
});

function Badge({ count }) {
  return (
    <Box
      sx={{
        minWidth: 22,
        height: 22,
        px: 0.75,
        borderRadius: 11,
        fontSize: 11,
        fontWeight: 700,
        display: 'grid',
        placeItems: 'center',
        color: 'primary.contrastText',
        bgcolor: 'primary.main',
      }}
    >
      {count}
    </Box>
  );
}

function NavItem({ item, collapsed, onNavigate }) {
  const { pathname } = useLocation();
  const { unreadCount } = useInbox();
  const badge = item.badge === 'unread' ? unreadCount : item.badge;
  const childActive = item.children?.some((c) => pathname.startsWith(c.path));
  const [open, setOpen] = useState(childActive);

  if (item.children) {
    return (
      <>
        <Tooltip title={collapsed ? item.label : ''} placement="right">
          <ListItemButton
            onClick={() => setOpen((o) => !o)}
            sx={[itemSx, childActive && { color: 'text.primary' }, collapsed && { justifyContent: 'center' }]}
          >
            <ListItemIcon sx={collapsed ? { minWidth: '0 !important' } : undefined}>{item.icon}</ListItemIcon>
            {!collapsed && (
              <>
                <ListItemText primary={item.label} />
                <ExpandMoreRounded
                  fontSize="small"
                  sx={{ transition: 'transform .2s', transform: open ? 'rotate(180deg)' : 'none' }}
                />
              </>
            )}
          </ListItemButton>
        </Tooltip>
        <Collapse in={open && !collapsed} unmountOnExit>
          <List disablePadding sx={{ pl: 2.5 }}>
            {item.children.map((child) => (
              <ListItemButton
                key={child.path}
                component={NavLink}
                to={child.path}
                onClick={onNavigate}
                sx={[itemSx, { minHeight: 38, '&.active': { color: 'primary.main', bgcolor: 'transparent' } }]}
              >
                <Box
                  sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'currentColor', mr: 2, ml: 1, opacity: 0.6 }}
                />
                <ListItemText primary={child.label} slotProps={{ primary: { variant: 'body2' } }} />
              </ListItemButton>
            ))}
          </List>
        </Collapse>
      </>
    );
  }

  return (
    <Tooltip title={collapsed ? item.label : ''} placement="right">
      <ListItemButton
        component={NavLink}
        to={item.path}
        onClick={onNavigate}
        sx={[itemSx, collapsed && { justifyContent: 'center' }]}
      >
        <ListItemIcon sx={collapsed ? { minWidth: '0 !important' } : undefined}>{item.icon}</ListItemIcon>
        {!collapsed && <ListItemText primary={item.label} />}
        {!collapsed && badge > 0 && <Badge count={badge} />}
      </ListItemButton>
    </Tooltip>
  );
}

function SidebarContent({ collapsed, onNavigate }) {
  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box
        sx={{
          height: layout.headerHeight,
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'flex-start',
          px: collapsed ? 0 : 3,
          flex: 'none',
        }}
      >
        <Logo size={34} withText={!collapsed} />
      </Box>

      <Box component="nav" sx={{ flex: 1, overflowY: 'auto', px: collapsed ? 1.5 : 2, pb: 2 }}>
        {navigation.map((group) => (
          <List
            key={group.heading}
            disablePadding
            subheader={
              collapsed ? (
                <Box sx={{ height: 1, bgcolor: 'divider', my: 1.5, mx: 1 }} />
              ) : (
                <ListSubheader
                  disableSticky
                  sx={{ bgcolor: 'transparent', px: 1.5, lineHeight: '36px', mt: 1 }}
                >
                  <Typography variant="overline" color="text.disabled">
                    {group.heading}
                  </Typography>
                </ListSubheader>
              )
            }
          >
            {group.items.map((item) => (
              <NavItem key={item.label} item={item} collapsed={collapsed} onNavigate={onNavigate} />
            ))}
          </List>
        ))}
      {!collapsed && (
          <Box sx={{ pt: 2 }}>
            <Box
              sx={(t) => ({
                p: 2.5,
                borderRadius: '14px',
                color: '#fff',
                background: `linear-gradient(135deg, ${t.palette.primary.main}, ${t.palette.secondary.main})`,
                position: 'relative',
                overflow: 'hidden',
              })}
            >
              <RocketLaunchRounded sx={{ position: 'absolute', right: -8, top: -8, fontSize: 80, opacity: 0.15 }} />
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                Upgrade to Pro
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.85, display: 'block', mb: 1.5 }}>
                Unlock advanced reports and team seats.
              </Typography>
              <Button size="small" variant="contained" sx={{ bgcolor: '#fff', color: 'primary.main', '&:hover': { bgcolor: '#fff' }, background: '#fff' }}>
                Upgrade
              </Button>
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
}

/** Permanent (collapsible) sidebar on desktop, slide-in drawer on mobile. */
export default function Sidebar({ collapsed, mobileOpen, onMobileClose, isDesktop }) {
  const width = collapsed ? layout.drawerCollapsedWidth : layout.drawerWidth;
  const paperSx = { borderRight: 1, borderColor: 'divider', bgcolor: 'background.paper', backgroundImage: 'none' };

  if (!isDesktop) {
    return (
      <Drawer
        open={mobileOpen}
        onClose={onMobileClose}
        slotProps={{ paper: { sx: { ...paperSx, width: layout.drawerWidth } } }}
      >
        <SidebarContent collapsed={false} onNavigate={onMobileClose} />
      </Drawer>
    );
  }

  return (
    <Drawer
      variant="permanent"
      sx={{ width, flexShrink: 0, transition: (t) => t.transitions.create('width') }}
      slotProps={{
        paper: {
          sx: { ...paperSx, width, overflowX: 'hidden', transition: (t) => t.transitions.create('width') },
        },
      }}
    >
      <SidebarContent collapsed={collapsed} />
    </Drawer>
  );
}
