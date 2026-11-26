import { useMemo, useState } from 'react';
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Drawer from '@mui/material/Drawer';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import CloseRounded from '@mui/icons-material/CloseRounded';
import FileDownloadOutlined from '@mui/icons-material/FileDownloadOutlined';
import PageHeader from '@/components/common/PageHeader';
import StatusChip from '@/components/common/StatusChip';
import UserAvatar from '@/components/common/UserAvatar';
import { SearchField } from '@/components/common/misc';
import DataTable from '@/components/data/DataTable';
import { orders } from '@/data/mock';
import { formatCurrency, formatDate } from '@/utils/format';
import { useNotify } from '@/context/NotificationContext';

const TABS = ['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled', 'Refunded'];
const STEPS = ['Pending', 'Processing', 'Shipped', 'Delivered'];

function OrderDrawer({ order, onClose }) {
  const step = order ? STEPS.indexOf(order.status) : -1;
  return (
    <Drawer anchor="right" open={Boolean(order)} onClose={onClose} slotProps={{ paper: { sx: { width: { xs: '100%', sm: 420 } } } }}>
      {order && (
        <Box sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
            <Box>
              <Typography variant="h6">Order {order.id}</Typography>
              <Typography variant="body2" color="text.secondary">
                Placed {formatDate(order.date)}
              </Typography>
            </Box>
            <IconButton onClick={onClose} aria-label="Close">
              <CloseRounded />
            </IconButton>
          </Box>
          <StatusChip status={order.status} size="medium" />
          {step >= 0 && (
            <Stepper activeStep={step} alternativeLabel sx={{ my: 4 }}>
              {STEPS.map((s) => (
                <Step key={s} completed={STEPS.indexOf(s) <= step}>
                  <StepLabel>{s}</StepLabel>
                </Step>
              ))}
            </Stepper>
          )}
          <Divider sx={{ my: 3 }} />
          <Typography variant="overline" color="text.secondary">
            Customer
          </Typography>
          <Box sx={{ mt: 1.5, mb: 3 }}>
            <UserAvatar name={order.customer} subtitle={order.email} />
          </Box>
          <Typography variant="overline" color="text.secondary">
            Summary
          </Typography>
          <Box sx={{ display: 'grid', gap: 1.5, mt: 1.5 }}>
            {[
              ['Product', order.product],
              ['Quantity', order.qty],
              ['Payment', order.payment],
              ['Subtotal', formatCurrency(order.total)],
              ['Shipping', 'Free'],
            ].map(([l, v]) => (
              <Box key={l} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">
                  {l}
                </Typography>
                <Typography variant="body2">{v}</Typography>
              </Box>
            ))}
            <Divider />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="subtitle1">Total</Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                {formatCurrency(order.total)}
              </Typography>
            </Box>
          </Box>
          <Button fullWidth variant="contained" sx={{ mt: 4 }}>
            Download invoice
          </Button>
        </Box>
      )}
    </Drawer>
  );
}

export default function Orders() {
  const notify = useNotify();
  const [tab, setTab] = useState('All');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(null);

  const rows = useMemo(
    () =>
      orders.filter(
        (o) => (tab === 'All' || o.status === tab) && `${o.id} ${o.customer} ${o.product}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [tab, query],
  );

  const summary = [
    ['Total orders', orders.length, 'primary'],
    ['Pending', orders.filter((o) => o.status === 'Pending' || o.status === 'Processing').length, 'warning'],
    ['Delivered', orders.filter((o) => o.status === 'Delivered').length, 'success'],
    ['Revenue', formatCurrency(orders.reduce((s, o) => s + o.total, 0)), 'info'],
  ];

  return (
    <>
      <PageHeader
        title="Orders"
        subtitle="Track and manage customer orders."
        breadcrumbs={[{ label: 'Home', to: '/dashboard' }, { label: 'Orders' }]}
        actions={
          <Button variant="outlined" color="inherit" startIcon={<FileDownloadOutlined />} onClick={() => notify('Orders exported.', 'success')}>
            Export CSV
          </Button>
        }
      />
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {summary.map(([l, v, c]) => (
          <Grid key={l} size={{ xs: 6, md: 3 }}>
            <Card sx={{ p: 2.5, borderTop: 3, borderTopColor: `${c}.main` }}>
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
      <Card>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="scrollable" sx={{ px: 2, borderBottom: 1, borderColor: 'divider' }}>
          {TABS.map((t) => (
            <Tab key={t} value={t} label={t} />
          ))}
        </Tabs>
        <Box sx={{ p: 2.5 }}>
          <SearchField placeholder="Search orders, customers, products" value={query} onChange={(e) => setQuery(e.target.value)} />
        </Box>
        <DataTable
          rows={rows}
          initialSort={{ field: 'date', direction: 'desc' }}
          onRowClick={setOpen}
          columns={[
            { field: 'id', headerName: 'Order', render: (o) => <Typography variant="subtitle2" color="primary">{o.id}</Typography> },
            { field: 'customer', headerName: 'Customer', render: (o) => <UserAvatar name={o.customer} subtitle={o.email} size={34} /> },
            { field: 'product', headerName: 'Product', hide: 'lg' },
            { field: 'date', headerName: 'Date', hide: 'md', render: (o) => formatDate(o.date) },
            { field: 'total', headerName: 'Total', align: 'right', render: (o) => <b>{formatCurrency(o.total)}</b> },
            { field: 'status', headerName: 'Status', render: (o) => <StatusChip status={o.status} /> },
          ]}
        />
      </Card>
      <OrderDrawer order={open} onClose={() => setOpen(null)} />
    </>
  );
}
