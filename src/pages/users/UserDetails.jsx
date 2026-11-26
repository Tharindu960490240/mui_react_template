import { useParams, useNavigate } from 'react-router-dom';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded';
import MailOutlineRounded from '@mui/icons-material/MailOutlineRounded';
import PlaceOutlined from '@mui/icons-material/PlaceOutlined';
import GroupsOutlined from '@mui/icons-material/GroupsOutlined';
import BadgeOutlined from '@mui/icons-material/BadgeOutlined';
import PageHeader from '@/components/common/PageHeader';
import UserAvatar from '@/components/common/UserAvatar';
import StatusChip from '@/components/common/StatusChip';
import { SectionCard, EmptyState } from '@/components/common/misc';
import { BarsChart } from '@/components/charts/Charts';
import { api } from '@/services/api';
import useAsync from '@/hooks/useAsync';
import { formatDate } from '@/utils/format';

export default function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: user, loading } = useAsync(() => api.getUser(id), [id]);

  if (loading) {
    return (
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Skeleton variant="rounded" height={420} />
        </Grid>
        <Grid size={{ xs: 12, md: 8 }}>
          <Skeleton variant="rounded" height={420} />
        </Grid>
      </Grid>
    );
  }

  if (!user) {
    return <EmptyState title="User not found" description="This user may have been removed." action={<Button onClick={() => navigate('/users')}>Back to users</Button>} />;
  }

  const info = [
    [<MailOutlineRounded key="m" />, 'Email', user.email],
    [<BadgeOutlined key="b" />, 'Role', user.role],
    [<GroupsOutlined key="g" />, 'Team', user.team],
    [<PlaceOutlined key="p" />, 'Country', user.country],
  ];

  return (
    <>
      <PageHeader
        title={user.name}
        breadcrumbs={[{ label: 'Home', to: '/dashboard' }, { label: 'Users', to: '/users' }, { label: user.name }]}
        actions={
          <Button startIcon={<ArrowBackRounded />} color="inherit" variant="outlined" onClick={() => navigate('/users')}>
            Back
          </Button>
        }
      />
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ p: 3, textAlign: 'center' }}>
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
              <UserAvatar name={user.name} size={96} online={user.online} />
            </Box>
            <Typography variant="h5">{user.name}</Typography>
            <Typography color="text.secondary" sx={{ mb: 1.5 }}>
              {user.role} · {user.team}
            </Typography>
            <StatusChip status={user.status} />
            <Divider sx={{ my: 3 }} />
            <Stack spacing={2} sx={{ textAlign: 'left' }}>
              {info.map(([icon, label, value]) => (
                <Box key={label} sx={{ display: 'flex', gap: 1.5, alignItems: 'center', color: 'text.secondary' }}>
                  {icon}
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="caption">{label}</Typography>
                    <Typography variant="body2" color="text.primary" noWrap>
                      {value}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Stack>
            <Button fullWidth variant="contained" sx={{ mt: 3 }} startIcon={<MailOutlineRounded />} href={`mailto:${user.email}`}>
              Send message
            </Button>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 8 }}>
          <Stack spacing={3}>
            <Grid container spacing={3}>
              {[
                ['Projects', user.projects],
                ['Tasks done', user.projects * 7],
                ['Last active', formatDate(user.lastActive)],
              ].map(([l, v]) => (
                <Grid key={l} size={{ xs: 12, sm: 4 }}>
                  <Card sx={{ p: 2.5 }}>
                    <Typography variant="body2" color="text.secondary">
                      {l}
                    </Typography>
                    <Typography variant="h5" sx={{ mt: 0.5 }}>
                      {v}
                    </Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>
            <SectionCard title="Contributions" subheader="Tasks completed per month">
              <BarsChart labels={['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov']} series={[{ label: 'Tasks', data: [12, 18, 9, 22, 17, 25].map((v) => v + (user.id % 5)) }]} height={260} valueFormatter={(v) => String(v)} />
            </SectionCard>
          </Stack>
        </Grid>
      </Grid>
    </>
  );
}
