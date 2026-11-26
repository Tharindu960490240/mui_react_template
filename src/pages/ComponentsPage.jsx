import { useState } from 'react';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Fab from '@mui/material/Fab';
import Chip from '@mui/material/Chip';
import Badge from '@mui/material/Badge';
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';
import CircularProgress from '@mui/material/CircularProgress';
import Skeleton from '@mui/material/Skeleton';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import AvatarGroup from '@mui/material/AvatarGroup';
import Pagination from '@mui/material/Pagination';
import ButtonGroup from '@mui/material/ButtonGroup';
import ExpandMoreRounded from '@mui/icons-material/ExpandMoreRounded';
import AddRounded from '@mui/icons-material/AddRounded';
import DeleteOutlineRounded from '@mui/icons-material/DeleteOutlineRounded';
import FavoriteRounded from '@mui/icons-material/FavoriteRounded';
import ShareRounded from '@mui/icons-material/ShareRounded';
import MailRounded from '@mui/icons-material/MailRounded';
import SendRounded from '@mui/icons-material/SendRounded';
import EditRounded from '@mui/icons-material/EditRounded';
import PageHeader from '@/components/common/PageHeader';
import { SectionCard, ConfirmDialog, EmptyState } from '@/components/common/misc';
import StatusChip from '@/components/common/StatusChip';
import UserAvatar from '@/components/common/UserAvatar';
import { LoaderMark } from '@/components/common/LoadingSpinner';
import { useNotify } from '@/context/NotificationContext';
import { useLoader } from '@/context/LoaderContext';
import { users } from '@/data/mock';

export default function ComponentsPage() {
  const notify = useNotify();
  const { withLoader } = useLoader();
  const [tab, setTab] = useState(0);
  const [dialog, setDialog] = useState(false);
  const [confirm, setConfirm] = useState(false);

  return (
    <>
      <PageHeader
        title="Components"
        subtitle="A living style guide of the building blocks in this template."
        breadcrumbs={[{ label: 'Home', to: '/dashboard' }, { label: 'UI' }, { label: 'Components' }]}
      />
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <SectionCard title="Buttons">
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 2 }}>
              <Button variant="contained">Contained</Button>
              <Button variant="outlined">Outlined</Button>
              <Button variant="text">Text</Button>
              <Button variant="contained" color="secondary">Secondary</Button>
              <Button variant="contained" color="success">Success</Button>
              <Button variant="contained" color="error" startIcon={<DeleteOutlineRounded />}>Delete</Button>
            </Box>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, alignItems: 'center' }}>
              <Button size="small" variant="contained">Small</Button>
              <Button size="large" variant="contained" endIcon={<SendRounded />}>Large</Button>
              <Button variant="contained" loading>Loading</Button>
              <ButtonGroup variant="outlined">
                <Button>Day</Button>
                <Button>Week</Button>
                <Button>Month</Button>
              </ButtonGroup>
              <Tooltip title="Like"><IconButton color="error"><FavoriteRounded /></IconButton></Tooltip>
              <Tooltip title="Share"><IconButton color="primary"><ShareRounded /></IconButton></Tooltip>
              <Fab size="small" color="primary" aria-label="add"><AddRounded /></Fab>
              <Fab size="small" variant="extended" color="secondary"><EditRounded sx={{ mr: 1 }} fontSize="small" />Edit</Fab>
            </Box>
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }}>
          <SectionCard title="Toasts & loader" subheader="Global feedback — useNotify() and useLoader()">
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 3 }}>
              <Button variant="outlined" color="success" onClick={() => notify('Your changes were saved.', 'success')}>Success toast</Button>
              <Button variant="outlined" color="error" onClick={() => notify('We could not reach the server. Try again.', 'error')}>Error toast</Button>
              <Button variant="outlined" color="warning" onClick={() => notify('Your trial ends in 3 days.', 'warning')}>Warning toast</Button>
              <Button variant="outlined" color="info" onClick={() => notify('A new version is available.', 'info')}>Info toast</Button>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
              <LoaderMark size={64} />
              <CircularProgress />
              <CircularProgress color="secondary" variant="determinate" value={72} />
              <Button variant="contained" onClick={() => withLoader(new Promise((r) => setTimeout(r, 2000)), 'Loading')}>
                Show full-screen loader
              </Button>
            </Box>
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }}>
          <SectionCard title="Alerts">
            <Box sx={{ display: 'grid', gap: 1.5 }}>
              <Alert severity="success"><AlertTitle>Payment received</AlertTitle>Invoice #INV-2041 has been paid.</Alert>
              <Alert severity="info">Scheduled maintenance on Sunday 02:00 AEDT.</Alert>
              <Alert severity="warning" variant="outlined">Your storage is 85% full.</Alert>
              <Alert severity="error" variant="filled" onClose={() => {}}>Build failed on main.</Alert>
            </Box>
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }}>
          <SectionCard title="Chips, badges & avatars">
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
              <Chip label="Default" />
              <Chip label="Primary" color="primary" />
              <Chip label="Outlined" variant="outlined" color="secondary" />
              <Chip label="Deletable" onDelete={() => {}} />
              <StatusChip status="Active" />
              <StatusChip status="Pending" />
              <StatusChip status="Cancelled" />
              <StatusChip status="Processing" />
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
              <Badge badgeContent={4} color="primary"><MailRounded color="action" /></Badge>
              <Badge badgeContent={99} color="error"><MailRounded color="action" /></Badge>
              <Badge variant="dot" color="success"><MailRounded color="action" /></Badge>
              <AvatarGroup max={5}>
                {users.slice(0, 7).map((u) => (
                  <UserAvatar key={u.id} name={u.name} size={36} />
                ))}
              </AvatarGroup>
              <UserAvatar name="Olivia Bennett" subtitle="Online" online />
            </Box>
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }}>
          <SectionCard title="Tabs & accordion">
            <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2, borderBottom: 1, borderColor: 'divider' }}>
              <Tab label="Overview" />
              <Tab label="Details" />
              <Tab label="History" />
            </Tabs>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
              {['A high-level summary goes here.', 'Detailed specifications and settings.', 'A log of everything that changed.'][tab]}
            </Typography>
            {['What is included in the template?', 'Can I change the brand colour?', 'Does it support dark mode?'].map((q, i) => (
              <Accordion key={q} disableGutters elevation={0} sx={{ border: 1, borderColor: 'divider', '&:not(:last-of-type)': { borderBottom: 0 }, '&::before': { display: 'none' } }}>
                <AccordionSummary expandIcon={<ExpandMoreRounded />}>
                  <Typography variant="subtitle2">{q}</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body2" color="text.secondary">
                    {[
                      'Layouts, auth pages, dashboards, tables, forms, charts, toasts, loaders and a full theme system.',
                      'Yes — pick a preset in Settings or edit src/theme/tokens.js.',
                      'Yes, with light, dark and system modes, saved per browser.',
                    ][i]}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }}>
          <SectionCard title="Dialogs, progress & skeletons">
            <Box sx={{ display: 'flex', gap: 1.5, mb: 3, flexWrap: 'wrap' }}>
              <Button variant="outlined" onClick={() => setDialog(true)}>Open dialog</Button>
              <Button variant="outlined" color="error" onClick={() => setConfirm(true)}>Confirm dialog</Button>
            </Box>
            <LinearProgress sx={{ mb: 1.5 }} />
            <LinearProgress variant="determinate" value={64} color="secondary" sx={{ mb: 3 }} />
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <Skeleton variant="circular" width={48} height={48} />
              <Box sx={{ flex: 1 }}>
                <Skeleton width="60%" />
                <Skeleton width="40%" />
              </Box>
            </Box>
            <Skeleton variant="rounded" height={64} sx={{ mt: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
              <Pagination count={8} color="primary" shape="rounded" />
            </Box>
          </SectionCard>
        </Grid>

        <Grid size={12}>
          <SectionCard title="Empty state">
            <EmptyState title="No invoices yet" description="When you create an invoice it will show up here." action={<Button variant="contained" startIcon={<AddRounded />}>Create invoice</Button>} />
          </SectionCard>
        </Grid>
      </Grid>

      <Dialog open={dialog} onClose={() => setDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Share this project</DialogTitle>
        <DialogContent>
          <Typography color="text.secondary">Anyone with the link will be able to view this project. You can change access at any time.</Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button color="inherit" onClick={() => setDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => { setDialog(false); notify('Link copied to clipboard.'); }}>Copy link</Button>
        </DialogActions>
      </Dialog>
      <ConfirmDialog
        open={confirm}
        title="Delete project?"
        description="All files and tasks in this project will be permanently removed."
        onClose={() => setConfirm(false)}
        onConfirm={() => { setConfirm(false); notify('Project deleted.', 'info'); }}
      />
    </>
  );
}
