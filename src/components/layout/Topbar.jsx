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
import { useSettings } from '@/context/SettingsContext';
import { currentUser } from '@/data/mock';
import { useInbox } from '@/context/InboxContext';
import NotificationItem from '@/components/common/NotificationItem';
import UserAvatar from '@/components/common/UserAvatar';
import { layout } from '@/theme/tokens';

const PREVIEW_COUNT = 5;

function NotificationsButton() {
  const navigate = useNavigate();
  const { items, unreadCount, markRead, markAllRead } = useInbox();
  const [anchor, setAnchor] = useState(null);
  const preview = items.slice(0, PREVIEW_COUNT);

  const open = (n) => {
    markRead(n.id);
    if (n.link) {
      setAnchor(null);
      navigate(n.link);
    }
  };

  return (
    <>
      <Tooltip title="Notifications">
        <IconButton onClick={(e) => setAnchor(e.currentTarget)} aria-label={`${unreadCount} unread notifications`}>
          <Badge badgeContent={unreadCount} color="error">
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
        slotProps={{ paper: { sx: { width: 380, maxWidth: 'calc(100vw - 32px)', mt: 1 } } }}
      >
        <Box sx={{ px: 2.5, py: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              Notifications
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {unreadCount ? `You have ${unreadCount} unread` : 'You’re all caught up'}
            </Typography>
          </Box>
          <Button size="small" onClick={markAllRead} disabled={!unreadCount}>
            Mark all read
          </Button>
        </Box>
        <Divider />
        {preview.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ p: 4, textAlign: 'center' }}>
            No notifications
          </Typography>
        ) : (
          <List disablePadding sx={{ maxHeight: 400, overflowY: 'auto' }}>
            {preview.map((n) => (
              <ListItemButton
                key={n.id}
                onClick={() => open(n)}
                sx={(t) => ({
                  py: 1.5,
                  px: 2.5,
                  borderRadius: 0,
                  bgcolor: n.unread ? alpha(t.palette.primary.main, 0.04) : 'transparent',
                })}
              >
                <NotificationItem item={n} />
              </ListItemButton>
            ))}
          </List>
        )}
        <Divider />
        <Box sx={{ p: 1 }}>
          <Button
            fullWidth
            onClick={() => {
              setAnchor(null);
              navigate('/notifications');
            }}
          >
            View all notifications{items.length > PREVIEW_COUNT ? ` (${items.length})` : ''}
          </Button>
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
