import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Badge from '@mui/material/Badge';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import Popover from '@mui/material/Popover';
import Button from '@mui/material/Button';
import InputBase from '@mui/material/InputBase';
import { alpha } from '@mui/material/styles';
import MenuRounded from '@mui/icons-material/MenuRounded';
import MenuOpenRounded from '@mui/icons-material/MenuOpenRounded';
import SearchRounded from '@mui/icons-material/SearchRounded';
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlined from '@mui/icons-material/LightModeOutlined';
import NotificationsNoneRounded from '@mui/icons-material/NotificationsNoneRounded';
import PersonOutlineRounded from '@mui/icons-material/PersonOutlineRounded';
import SettingsOutlined from '@mui/icons-material/SettingsOutlined';
import LogoutRounded from '@mui/icons-material/LogoutRounded';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import WarningAmberRounded from '@mui/icons-material/WarningAmberRounded';
import InfoRounded from '@mui/icons-material/InfoRounded';
import ErrorRounded from '@mui/icons-material/ErrorRounded';
import { useSettings } from '@/context/SettingsContext';
import { currentUser, notifications as initialNotifications } from '@/data/mock';
import UserAvatar from '@/components/common/UserAvatar';
import { layout } from '@/theme/tokens';

const typeIcon = {
  success: <CheckCircleRounded fontSize="small" />,
  warning: <WarningAmberRounded fontSize="small" />,
  info: <InfoRounded fontSize="small" />,
  error: <ErrorRounded fontSize="small" />,
};

function NotificationsButton() {
  const [anchor, setAnchor] = useState(null);
  const [items, setItems] = useState(initialNotifications);
  const unread = items.filter((n) => n.unread).length;

  return (
    <>
      <Tooltip title="Notifications">
        <IconButton onClick={(e) => setAnchor(e.currentTarget)} aria-label={`${unread} unread notifications`}>
          <Badge badgeContent={unread} color="error">
            <NotificationsNoneRounded />
          </Badge>
        </IconButton>
      </Tooltip>
      <Popover
        open={Boolean(anchor)}
        anchorEl={anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { sx: { width: 360, maxWidth: 'calc(100vw - 32px)', mt: 1 } } }}
      >
        <Box sx={{ px: 2.5, py: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              Notifications
            </Typography>
            <Typography variant="caption" color="text.secondary">
              You have {unread} unread messages
            </Typography>
          </Box>
          <Button size="small" onClick={() => setItems((n) => n.map((x) => ({ ...x, unread: false })))}>
            Mark all read
          </Button>
        </Box>
        <Divider />
        <List disablePadding sx={{ maxHeight: 400, overflowY: 'auto' }}>
        {items.map((n) => (
          <ListItemButton
            key={n.id}
            onClick={() => setItems((all) => all.map((x) => (x.id === n.id ? { ...x, unread: false } : x)))}
            sx={(t) => ({
              alignItems: 'flex-start',
              borderRadius: 0,
              gap: 1.5,
              py: 1.5,
              px: 2.5,
              whiteSpace: 'normal',
              bgcolor: n.unread ? alpha(t.palette.primary.main, 0.04) : 'transparent',
            })}
          >
            <Box
              sx={(t) => ({
                width: 36,
                height: 36,
                flex: 'none',
                borderRadius: '50%',
                display: 'grid',
                placeItems: 'center',
                color: `${n.type}.main`,
                bgcolor: alpha(t.palette[n.type].main, 0.12),
              })}
            >
              {typeIcon[n.type]}
            </Box>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="subtitle2">{n.title}</Typography>
              <Typography variant="body2" color="text.secondary">
                {n.body}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1 }}>
              <Typography variant="caption" color="text.disabled">
                {n.time}
              </Typography>
              {n.unread && <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'primary.main' }} />}
            </Box>
          </ListItemButton>
        ))}
        </List>
        <Divider />
        <Box sx={{ p: 1 }}>
          <Button fullWidth>View all notifications</Button>
        </Box>
      </Popover>
    </>
  );
}

function ProfileMenu() {
  const navigate = useNavigate();
  const [anchor, setAnchor] = useState(null);
  const go = (path) => {
    setAnchor(null);
    navigate(path);
  };

  return (
    <>
      <IconButton onClick={(e) => setAnchor(e.currentTarget)} sx={{ p: 0.5, ml: 0.5 }} aria-label="Account menu">
        <UserAvatar name={currentUser.name} size={36} online />
      </IconButton>
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { sx: { width: 240 } } }}
      >
        <Box sx={{ px: 2, py: 1.5 }}>
          <UserAvatar name={currentUser.name} subtitle={currentUser.email} />
        </Box>
        <Divider />
        <MenuItem onClick={() => go('/profile')}>
          <ListItemIcon>
            <PersonOutlineRounded fontSize="small" />
          </ListItemIcon>
          My profile
        </MenuItem>
        <MenuItem onClick={() => go('/settings')}>
          <ListItemIcon>
            <SettingsOutlined fontSize="small" />
          </ListItemIcon>
          Settings
        </MenuItem>
        <Divider />
        <MenuItem onClick={() => go('/auth/login')} sx={{ color: 'error.main' }}>
          <ListItemIcon sx={{ color: 'inherit' }}>
            <LogoutRounded fontSize="small" />
          </ListItemIcon>
          Sign out
        </MenuItem>
      </Menu>
    </>
  );
}

export default function Topbar({ onMenuClick, collapsed, isDesktop }) {
  const { resolvedMode, toggleMode } = useSettings();

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={(t) => ({
        bgcolor: alpha(t.palette.background.default, 0.8),
        backdropFilter: 'blur(12px)',
        borderBottom: 1,
        borderColor: 'divider',
      })}
    >
      <Toolbar sx={{ height: layout.headerHeight, gap: 1, px: { xs: 2, md: 3 } }}>
        <Tooltip title={isDesktop ? (collapsed ? 'Expand sidebar' : 'Collapse sidebar') : 'Open menu'}>
          <IconButton onClick={onMenuClick} edge="start" aria-label="Toggle navigation">
            {isDesktop && !collapsed ? <MenuOpenRounded /> : <MenuRounded />}
          </IconButton>
        </Tooltip>

        <Box
          sx={(t) => ({
            display: { xs: 'none', sm: 'flex' },
            alignItems: 'center',
            gap: 1,
            px: 1.5,
            height: 40,
            width: 320,
            borderRadius: '12px',
            bgcolor: alpha(t.palette.text.primary, 0.04),
            border: 1,
            borderColor: 'divider',
            color: 'text.secondary',
          })}
        >
          <SearchRounded fontSize="small" />
          <InputBase placeholder="Search anything…" sx={{ flex: 1, fontSize: 14 }} slotProps={{ input: { 'aria-label': 'Search' } }} />
          <Box
            component="kbd"
            sx={{ fontSize: 11, px: 0.75, py: 0.25, borderRadius: '6px', border: 1, borderColor: 'divider', fontFamily: 'inherit' }}
          >
            ⌘K
          </Box>
        </Box>

        <Box sx={{ flex: 1 }} />

        <Tooltip title={resolvedMode === 'dark' ? 'Light mode' : 'Dark mode'}>
          <IconButton onClick={toggleMode} aria-label="Toggle colour mode">
            {resolvedMode === 'dark' ? <LightModeOutlined /> : <DarkModeOutlined />}
          </IconButton>
        </Tooltip>
        <NotificationsButton />
        <ProfileMenu />
      </Toolbar>
    </AppBar>
  );
}
