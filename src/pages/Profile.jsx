import { useState } from 'react';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import LinearProgress from '@mui/material/LinearProgress';
import { alpha } from '@mui/material/styles';
import PlaceOutlined from '@mui/icons-material/PlaceOutlined';
import MailOutlineRounded from '@mui/icons-material/MailOutlineRounded';
import PhoneOutlined from '@mui/icons-material/PhoneOutlined';
import CalendarMonthOutlined from '@mui/icons-material/CalendarMonthOutlined';
import EditOutlined from '@mui/icons-material/EditOutlined';
import FolderOutlined from '@mui/icons-material/FolderOutlined';
import { useNavigate } from 'react-router-dom';
import PageHeader from '@/components/common/PageHeader';
import UserAvatar from '@/components/common/UserAvatar';
import { SectionCard } from '@/components/common/misc';
import { currentUser, activities, users } from '@/data/mock';
import { formatDate } from '@/utils/format';

const projects = [
  { name: 'Nimbus Design System', progress: 78, color: 'primary', members: 6 },
  { name: 'Mobile App Redesign', progress: 45, color: 'secondary', members: 4 },
  { name: 'Marketing Website', progress: 92, color: 'success', members: 3 },
  { name: 'Analytics Dashboard v2', progress: 23, color: 'warning', members: 5 },
];

export default function Profile() {
  const navigate = useNavigate();
  const [tab, setTab] = useState(0);

  return (
    <>
      <PageHeader title="Profile" breadcrumbs={[{ label: 'Home', to: '/dashboard' }, { label: 'Profile' }]} />

      <Card sx={{ mb: 3, overflow: 'hidden' }}>
        <Box
          sx={(t) => ({
            height: 160,
            background: `linear-gradient(120deg, ${t.palette.primary.main}, ${t.palette.secondary.main})`,
            position: 'relative',
            '&::after': { content: '""', position: 'absolute', inset: 0, background: `radial-gradient(circle at 80% 20%, ${alpha('#fff', 0.25)}, transparent 50%)` },
          })}
        />
        <Box sx={{ px: { xs: 2.5, md: 4 }, pb: 0, display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 3, mt: -6 }}>
          <Box sx={{ borderRadius: '50%', border: 4, borderColor: 'background.paper', position: 'relative', zIndex: 1, bgcolor: 'background.paper' }}>
            <UserAvatar name={currentUser.name} size={112} />
          </Box>
          <Box sx={{ flex: 1, minWidth: 200, pb: 1 }}>
            <Typography variant="h4">{currentUser.name}</Typography>
            <Typography color="text.secondary">
              {currentUser.role} · {currentUser.location}
            </Typography>
          </Box>
          <Button variant="contained" startIcon={<EditOutlined />} sx={{ mb: 1.5 }} onClick={() => navigate('/settings')}>
            Edit profile
          </Button>
        </Box>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ px: { xs: 1, md: 3 }, mt: 2 }}>
          <Tab label="Overview" />
          <Tab label="Projects" />
          <Tab label="Team" />
        </Tabs>
      </Card>

      {tab === 0 && (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 4 }}>
            <SectionCard title="About">
              <Typography color="text.secondary" sx={{ mb: 3 }}>
                {currentUser.bio}
              </Typography>
              <Box sx={{ display: 'grid', gap: 2 }}>
                {[
                  [<MailOutlineRounded key="1" />, currentUser.email],
                  [<PhoneOutlined key="2" />, currentUser.phone],
                  [<PlaceOutlined key="3" />, currentUser.location],
                  [<CalendarMonthOutlined key="4" />, `Joined ${formatDate(currentUser.joined)}`],
                ].map(([icon, text]) => (
                  <Box key={text} sx={{ display: 'flex', gap: 1.5, alignItems: 'center', color: 'text.secondary' }}>
                    {icon}
                    <Typography variant="body2" color="text.primary">
                      {text}
                    </Typography>
                  </Box>
                ))}
              </Box>
              <Divider sx={{ my: 3 }} />
              <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
                Skills
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {['UI Design', 'Prototyping', 'Design Systems', 'React', 'User Research', 'Figma'].map((s) => (
                  <Chip key={s} label={s} size="small" variant="outlined" />
                ))}
              </Box>
            </SectionCard>
          </Grid>
          <Grid size={{ xs: 12, md: 8 }}>
            <Grid container spacing={3}>
              {[
                ['Projects', 24],
                ['Tasks done', 312],
                ['Followers', '1.2K'],
              ].map(([l, v]) => (
                <Grid key={l} size={4}>
                  <Card sx={{ p: 2.5, textAlign: 'center' }}>
                    <Typography variant="h4">{v}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {l}
                    </Typography>
                  </Card>
                </Grid>
              ))}
              <Grid size={12}>
                <SectionCard title="Recent activity">
                  <Box sx={{ display: 'grid', gap: 2.5 }}>
                    {activities.map((a) => (
                      <Box key={a.id} sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                        <UserAvatar name={a.user} size={36} />
                        <Typography variant="body2" sx={{ flex: 1 }}>
                          <b>{a.user}</b> {a.action} <Box component="span" sx={{ color: 'primary.main' }}>{a.target}</Box>
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
                          {a.time}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </SectionCard>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      )}

      {tab === 1 && (
        <Grid container spacing={3}>
          {projects.map((p) => (
            <Grid key={p.name} size={{ xs: 12, sm: 6, lg: 3 }}>
              <Card sx={{ p: 3 }}>
                <Box sx={(t) => ({ width: 44, height: 44, borderRadius: '12px', display: 'grid', placeItems: 'center', color: `${p.color}.main`, bgcolor: alpha(t.palette[p.color].main, 0.12), mb: 2 })}>
                  <FolderOutlined />
                </Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  {p.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {p.members} members
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
                  <Typography variant="caption" color="text.secondary">Progress</Typography>
                  <Typography variant="caption">{p.progress}%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={p.progress} color={p.color} />
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {tab === 2 && (
        <Grid container spacing={3}>
          {users.slice(0, 8).map((u) => (
            <Grid key={u.id} size={{ xs: 12, sm: 6, lg: 3 }}>
              <Card sx={{ p: 3, textAlign: 'center' }}>
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1.5 }}>
                  <UserAvatar name={u.name} size={64} online={u.online} />
                </Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  {u.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {u.role} · {u.team}
                </Typography>
                <Button size="small" variant="outlined" onClick={() => navigate(`/users/${u.id}`)}>
                  View profile
                </Button>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </>
  );
}
