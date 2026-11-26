import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import AddRounded from '@mui/icons-material/AddRounded';
import MoreVertRounded from '@mui/icons-material/MoreVertRounded';
import EditOutlined from '@mui/icons-material/EditOutlined';
import DeleteOutlineRounded from '@mui/icons-material/DeleteOutlineRounded';
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined';
import PageHeader from '@/components/common/PageHeader';
import StatusChip from '@/components/common/StatusChip';
import UserAvatar from '@/components/common/UserAvatar';
import { SearchField, ConfirmDialog } from '@/components/common/misc';
import DataTable from '@/components/data/DataTable';
import UserFormDialog from './UserFormDialog';
import { api } from '@/services/api';
import useDebounce from '@/hooks/useDebounce';
import { useNotify } from '@/context/NotificationContext';
import { formatDate } from '@/utils/format';

const TABS = ['All', 'Active', 'Invited', 'Inactive', 'Suspended'];

export default function Users() {
  const navigate = useNavigate();
  const notify = useNotify();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('All');
  const [role, setRole] = useState('All');
  const [query, setQuery] = useState('');
  const search = useDebounce(query, 250);
  const [menu, setMenu] = useState({ anchor: null, user: null });
  const [form, setForm] = useState({ open: false, user: null });
  const [toDelete, setToDelete] = useState(null);

  useEffect(() => {
    api.getUsers().then((data) => {
      setUsers(data);
      setLoading(false);
    });
  }, []);

  const filtered = useMemo(
    () =>
      users.filter(
        (u) =>
          (tab === 'All' || u.status === tab) &&
          (role === 'All' || u.role === role) &&
          `${u.name} ${u.email}`.toLowerCase().includes(search.toLowerCase()),
      ),
    [users, tab, role, search],
  );

  const counts = useMemo(
    () => Object.fromEntries(TABS.map((t) => [t, t === 'All' ? users.length : users.filter((u) => u.status === t).length])),
    [users],
  );

  const handleSave = (values) => {
    if (values.id) {
      setUsers((us) => us.map((u) => (u.id === values.id ? values : u)));
      notify(`${values.name} was updated.`);
    } else {
      const id = Math.max(...users.map((u) => u.id)) + 1;
      setUsers((us) => [{ ...values, id, projects: 0, lastActive: new Date().toISOString(), online: false }, ...us]);
      notify(`Invitation sent to ${values.email}.`, 'success', { title: 'User invited' });
    }
    setForm({ open: false, user: null });
  };

  const handleDelete = () => {
    setUsers((us) => us.filter((u) => u.id !== toDelete.id));
    notify(`${toDelete.name} was removed.`, 'info');
    setToDelete(null);
  };

  const columns = [
    { field: 'name', headerName: 'User', render: (u) => <UserAvatar name={u.name} subtitle={u.email} online={u.online} /> },
    { field: 'role', headerName: 'Role' },
    { field: 'team', headerName: 'Team', hide: 'md' },
    { field: 'projects', headerName: 'Projects', align: 'center', hide: 'lg' },
    { field: 'lastActive', headerName: 'Last active', hide: 'md', render: (u) => formatDate(u.lastActive) },
    { field: 'status', headerName: 'Status', render: (u) => <StatusChip status={u.status} /> },
    {
      field: 'actions',
      headerName: '',
      sortable: false,
      align: 'right',
      width: 56,
      render: (u) => (
        <IconButton
          size="small"
          aria-label={`Actions for ${u.name}`}
          onClick={(e) => {
            e.stopPropagation();
            setMenu({ anchor: e.currentTarget, user: u });
          }}
        >
          <MoreVertRounded fontSize="small" />
        </IconButton>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Users"
        subtitle="Manage your team members and their permissions."
        breadcrumbs={[{ label: 'Home', to: '/dashboard' }, { label: 'Management' }, { label: 'Users' }]}
        actions={
          <Button variant="contained" startIcon={<AddRounded />} onClick={() => setForm({ open: true, user: null })}>
            Invite user
          </Button>
        }
      />

      <Card>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="scrollable" sx={{ px: 2, borderBottom: 1, borderColor: 'divider' }}>
          {TABS.map((t) => (
            <Tab
              key={t}
              value={t}
              iconPosition="end"
              label={t}
              icon={<Chip size="small" label={counts[t] ?? 0} color={tab === t ? 'primary' : 'default'} sx={{ height: 22, ml: 0.5 }} />}
            />
          ))}
        </Tabs>

        <Box sx={{ p: 2.5, display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
          <SearchField placeholder="Search by name or email" value={query} onChange={(e) => setQuery(e.target.value)} />
          <TextField select size="small" label="Role" value={role} onChange={(e) => setRole(e.target.value)} sx={{ minWidth: 160 }}>
            {['All', 'Admin', 'Manager', 'Editor', 'Developer', 'Viewer'].map((r) => (
              <MenuItem key={r} value={r}>
                {r}
              </MenuItem>
            ))}
          </TextField>
          <Box sx={{ flex: 1 }} />
          <Typography variant="body2" color="text.secondary">
            {filtered.length} users
          </Typography>
        </Box>

        <DataTable
          selectable
          loading={loading}
          columns={columns}
          rows={filtered}
          initialSort={{ field: 'name', direction: 'asc' }}
          onRowClick={(u) => navigate(`/users/${u.id}`)}
          bulkActions={(ids, clear) => (
            <Button
              color="error"
              size="small"
              startIcon={<DeleteOutlineRounded />}
              onClick={() => {
                setUsers((us) => us.filter((u) => !ids.includes(u.id)));
                notify(`${ids.length} users removed.`, 'info');
                clear();
              }}
            >
              Delete
            </Button>
          )}
        />
      </Card>

      <Menu anchorEl={menu.anchor} open={Boolean(menu.anchor)} onClose={() => setMenu({ anchor: null, user: null })}>
        <MenuItem onClick={() => navigate(`/users/${menu.user.id}`)}>
          <ListItemIcon>
            <VisibilityOutlined fontSize="small" />
          </ListItemIcon>
          View
        </MenuItem>
        <MenuItem
          onClick={() => {
            setForm({ open: true, user: menu.user });
            setMenu({ anchor: null, user: null });
          }}
        >
          <ListItemIcon>
            <EditOutlined fontSize="small" />
          </ListItemIcon>
          Edit
        </MenuItem>
        <MenuItem
          sx={{ color: 'error.main' }}
          onClick={() => {
            setToDelete(menu.user);
            setMenu({ anchor: null, user: null });
          }}
        >
          <ListItemIcon sx={{ color: 'inherit' }}>
            <DeleteOutlineRounded fontSize="small" />
          </ListItemIcon>
          Delete
        </MenuItem>
      </Menu>

      <UserFormDialog open={form.open} user={form.user} onClose={() => setForm({ open: false, user: null })} onSave={handleSave} />
      <ConfirmDialog
        open={Boolean(toDelete)}
        title={`Delete ${toDelete?.name}?`}
        description="This user will lose access immediately. This action cannot be undone."
        onClose={() => setToDelete(null)}
        onConfirm={handleDelete}
      />
    </>
  );
}
