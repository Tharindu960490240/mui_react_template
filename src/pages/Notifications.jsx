import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Checkbox from '@mui/material/Checkbox';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Collapse from '@mui/material/Collapse';
import { TransitionGroup } from 'react-transition-group';
import { alpha } from '@mui/material/styles';
import DoneAllRounded from '@mui/icons-material/DoneAllRounded';
import DeleteOutlineRounded from '@mui/icons-material/DeleteOutlineRounded';
import MarkEmailReadOutlined from '@mui/icons-material/MarkEmailReadOutlined';
import MarkEmailUnreadOutlined from '@mui/icons-material/MarkEmailUnreadOutlined';
import NotificationsOffOutlined from '@mui/icons-material/NotificationsOffOutlined';
import AddAlertOutlined from '@mui/icons-material/AddAlertOutlined';
import SettingsOutlined from '@mui/icons-material/SettingsOutlined';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import PageHeader from '@/components/common/PageHeader';
import { SearchField, EmptyState, ConfirmDialog } from '@/components/common/misc';
import NotificationItem from '@/components/common/NotificationItem';
import { useInbox } from '@/context/InboxContext';
import { useNotify } from '@/context/NotificationContext';
import { dayGroup } from '@/utils/format';

const GROUP_ORDER = ['Today', 'Yesterday', 'This week', 'Older'];

const samples = [
  { title: 'New order received', body: 'Lucas Martin ordered 1 × Nova 27" Monitor', type: 'success', category: 'Orders', link: '/orders' },
  { title: 'Disk usage at 90%', body: 'Storage on api-server-2 is almost full', type: 'error', category: 'System' },
  { title: 'Mia Chen mentioned you', body: '“@Olivia can you review the onboarding flow?”', type: 'info', category: 'Team', link: '/kanban' },
];

export default function Notifications() {
  const navigate = useNavigate();
  const notify = useNotify();
  const { items, unreadCount, markRead, markAllRead, remove, clearAll, add } = useInbox();
  const [tab, setTab] = useState('all');
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState([]);
  const [confirmClear, setConfirmClear] = useState(false);

  const categories = ['All', ...new Set(items.map((n) => n.category))];

  const filtered = useMemo(
    () =>
      items.filter(
        (n) =>
          (tab === 'all' || n.unread) &&
          (category === 'All' || n.category === category) &&
          `${n.title} ${n.body}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [items, tab, category, query],
  );

  const groups = GROUP_ORDER.map((g) => [g, filtered.filter((n) => dayGroup(n.createdAt) === g)]).filter(([, list]) => list.length);

  const visibleIds = filtered.map((n) => n.id);
  const selectedVisible = selected.filter((id) => visibleIds.includes(id));
  const allSelected = visibleIds.length > 0 && selectedVisible.length === visibleIds.length;
  const toggle = (id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const handleOpen = (n) => {
    markRead(n.id);
    if (n.link) navigate(n.link);
  };

  const handleDelete = (ids) => {
    remove(ids);
    setSelected((s) => s.filter((id) => ![].concat(ids).includes(id)));
    notify([].concat(ids).length > 1 ? `${[].concat(ids).length} notifications deleted.` : 'Notification deleted.', 'info');
  };

  const sendTest = () => {
    add(samples[Math.floor(Math.random() * samples.length)]);
    notify('A new notification arrived. Check the bell.', 'info', { title: 'Test notification' });
  };

  return (
    <>
      <PageHeader
        title="Notifications"
        subtitle={unreadCount ? `You have ${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}.` : 'You’re all caught up.'}
        breadcrumbs={[{ label: 'Home', to: '/dashboard' }, { label: 'Notifications' }]}
        actions={
          <>
            <Button variant="outlined" color="inherit" startIcon={<AddAlertOutlined />} onClick={sendTest}>
              Send test
            </Button>
            <Button variant="contained" startIcon={<DoneAllRounded />} onClick={markAllRead} disabled={!unreadCount}>
              Mark all as read
            </Button>
          </>
        }
      />

      <Card>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ px: 2, borderBottom: 1, borderColor: 'divider' }}>
          <Tab value="all" label="All" iconPosition="end" icon={<Chip size="small" label={items.length} sx={{ height: 22, ml: 0.5 }} color={tab === 'all' ? 'primary' : 'default'} />} />
          <Tab value="unread" label="Unread" iconPosition="end" icon={<Chip size="small" label={unreadCount} sx={{ height: 22, ml: 0.5 }} color={tab === 'unread' ? 'primary' : 'default'} />} />
        </Tabs>

        {/* Toolbar: filters, or bulk actions when something is selected */}
        <Box sx={{ p: 2.5, display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', borderBottom: 1, borderColor: 'divider' }}>
          <Checkbox
            checked={allSelected}
            indeterminate={selectedVisible.length > 0 && !allSelected}
            onChange={() => setSelected(allSelected ? [] : visibleIds)}
            disabled={!visibleIds.length}
            slotProps={{ input: { 'aria-label': 'Select all notifications' } }}
            sx={{ ml: -1 }}
          />
          {selectedVisible.length > 0 ? (
            <>
              <Typography variant="subtitle2" color="primary">
                {selectedVisible.length} selected
              </Typography>
              <Button size="small" startIcon={<MarkEmailReadOutlined />} onClick={() => { selectedVisible.forEach((id) => markRead(id, true)); setSelected([]); }}>
                Mark read
              </Button>
              <Button size="small" startIcon={<MarkEmailUnreadOutlined />} onClick={() => { selectedVisible.forEach((id) => markRead(id, false)); setSelected([]); }}>
                Mark unread
              </Button>
              <Button size="small" color="error" startIcon={<DeleteOutlineRounded />} onClick={() => handleDelete(selectedVisible)}>
                Delete
              </Button>
            </>
          ) : (
            <>
              <SearchField placeholder="Search notifications" value={query} onChange={(e) => setQuery(e.target.value)} />
              <TextField select size="small" label="Category" value={category} onChange={(e) => setCategory(e.target.value)} sx={{ minWidth: 160 }}>
                {categories.map((c) => (
                  <MenuItem key={c} value={c}>
                    {c}
                  </MenuItem>
                ))}
              </TextField>
              <Box sx={{ flex: 1 }} />
              <Button color="inherit" startIcon={<SettingsOutlined />} onClick={() => navigate('/settings')}>
                Preferences
              </Button>
              <Button color="error" startIcon={<DeleteOutlineRounded />} onClick={() => setConfirmClear(true)} disabled={!items.length}>
                Clear all
              </Button>
            </>
          )}
        </Box>

        {groups.length === 0 && (
          <EmptyState
            icon={<NotificationsOffOutlined />}
            title={items.length ? 'No matching notifications' : 'No notifications'}
            description={items.length ? 'Try another filter or search term.' : 'When something happens, you’ll see it here.'}
            action={
              items.length ? (
                <Button onClick={() => { setTab('all'); setCategory('All'); setQuery(''); }}>Clear filters</Button>
              ) : (
                <Button variant="contained" startIcon={<AddAlertOutlined />} onClick={sendTest}>Send a test notification</Button>
              )
            }
          />
        )}

        {groups.map(([group, list]) => (
          <Box key={group}>
            <Typography
              variant="overline"
              color="text.secondary"
              component="div"
              sx={(t) => ({ px: 3, py: 1, bgcolor: alpha(t.palette.text.primary, 0.03), borderBottom: 1, borderColor: 'divider' })}
            >
              {group}
            </Typography>
            <TransitionGroup>
              {list.map((n) => (
                <Collapse key={n.id}>
                  <Box
                    sx={(t) => ({
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 1,
                      pl: 1.5,
                      pr: 2,
                      py: 2,
                      borderBottom: 1,
                      borderColor: 'divider',
                      bgcolor: n.unread ? alpha(t.palette.primary.main, 0.04) : 'transparent',
                      transition: 'background-color .2s',
                      '&:hover': { bgcolor: 'action.hover' },
                      '&:hover .row-actions, &:focus-within .row-actions': { opacity: 1 },
                    })}
                  >
                    <Checkbox
                      size="small"
                      checked={selected.includes(n.id)}
                      onChange={() => toggle(n.id)}
                      slotProps={{ input: { 'aria-label': `Select ${n.title}` } }}
                      sx={{ mt: -0.5 }}
                    />
                    {/* the notification itself is the clickable part */}
                    <Box
                      role="button"
                      tabIndex={0}
                      aria-label={`${n.unread ? 'Unread: ' : ''}${n.title}. ${n.body}`}
                      onClick={() => handleOpen(n)}
                      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), handleOpen(n))}
                      sx={(t) => ({
                        flex: 1,
                        minWidth: 0,
                        cursor: 'pointer',
                        borderRadius: '8px',
                        '&:focus-visible': { outline: `2px solid ${t.palette.primary.main}`, outlineOffset: 4 },
                      })}
                    >
                      <NotificationItem
                        item={n}
                        iconSize={40}
                        meta={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                            <Chip size="small" variant="outlined" label={n.category} sx={{ height: 22 }} />
                            {n.link && (
                              <Typography variant="caption" color="primary" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.25, fontWeight: 600 }}>
                                Open <ArrowForwardRounded sx={{ fontSize: 14 }} />
                              </Typography>
                            )}
                          </Box>
                        }
                      />
                    </Box>
                    <Box className="row-actions" sx={{ display: { xs: 'none', sm: 'flex' }, alignSelf: 'center', opacity: { sm: 1, md: 0 }, transition: 'opacity .15s' }}>
                      <Tooltip title={n.unread ? 'Mark as read' : 'Mark as unread'}>
                        <IconButton size="small" aria-label={n.unread ? 'Mark as read' : 'Mark as unread'} onClick={() => markRead(n.id, n.unread)}>
                          {n.unread ? <MarkEmailReadOutlined fontSize="small" /> : <MarkEmailUnreadOutlined fontSize="small" />}
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton size="small" aria-label="Delete notification" onClick={() => handleDelete(n.id)}>
                          <DeleteOutlineRounded fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Box>
                </Collapse>
              ))}
            </TransitionGroup>
          </Box>
        ))}
      </Card>

      <ConfirmDialog
        open={confirmClear}
        title="Clear all notifications?"
        description="This removes every notification from your inbox. This can’t be undone."
        confirmText="Clear all"
        onClose={() => setConfirmClear(false)}
        onConfirm={() => {
          clearAll();
          setSelected([]);
          setConfirmClear(false);
          notify('All notifications cleared.', 'info');
        }}
      />
    </>
  );
}
