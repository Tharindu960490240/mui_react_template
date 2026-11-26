import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import LinearProgress from '@mui/material/LinearProgress';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Timeline from '@mui/material/List';
import { alpha } from '@mui/material/styles';
import AttachMoneyRounded from '@mui/icons-material/AttachMoneyRounded';
import ShoppingBagRounded from '@mui/icons-material/ShoppingBagRounded';
import PeopleAltRounded from '@mui/icons-material/PeopleAltRounded';
import TrendingUpRounded from '@mui/icons-material/TrendingUpRounded';
import FileDownloadOutlined from '@mui/icons-material/FileDownloadOutlined';
import AddRounded from '@mui/icons-material/AddRounded';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';
import StatusChip from '@/components/common/StatusChip';
import UserAvatar from '@/components/common/UserAvatar';
import { SectionCard } from '@/components/common/misc';
import DataTable from '@/components/data/DataTable';
import { AreaChart, DonutChart, GaugeChart } from '@/components/charts/Charts';
import { useNotify } from '@/context/NotificationContext';
import { kpis, months, revenueSeries, trafficSources, orders, products, activities, currentUser, topCountries } from '@/data/mock';
import { formatCurrency, formatNumber, formatDate } from '@/utils/format';

function WelcomeBanner() {
  return (
    <Card
      sx={(t) => ({
        p: { xs: 3, md: 4 },
        height: '100%',
        color: '#fff',
        border: 0,
        position: 'relative',
        overflow: 'hidden',
        background: `linear-gradient(120deg, ${t.palette.primary.dark}, ${t.palette.primary.main} 55%, ${t.palette.secondary.main})`,
      })}
    >
      <Box sx={{ position: 'absolute', right: -60, top: -60, width: 240, height: 240, borderRadius: '50%', bgcolor: alpha('#fff', 0.08) }} />
      <Box sx={{ position: 'absolute', right: 80, bottom: -90, width: 180, height: 180, borderRadius: '50%', bgcolor: alpha('#fff', 0.06) }} />
      <Box sx={{ position: 'relative', maxWidth: 520 }}>
        <Typography variant="overline" sx={{ opacity: 0.8 }}>
          Good evening
        </Typography>
        <Typography variant="h4" sx={{ mt: 0.5, mb: 1 }}>
          Welcome back, {currentUser.name.split(' ')[0]} 👋
        </Typography>
        <Typography sx={{ opacity: 0.88, mb: 3 }}>
          Sales are up <b>12.4%</b> this month. You have 4 orders waiting for review and 2 tasks due tomorrow.
        </Typography>
        <Button variant="contained" endIcon={<ArrowForwardRounded />} sx={{ background: '#fff', color: 'primary.main', '&:hover': { background: alpha('#fff', 0.9) } }}>
          View report
        </Button>
      </Box>
    </Card>
  );
}

function GoalCard() {
  const goals = [
    { label: 'Monthly revenue', value: 82, color: 'primary' },
    { label: 'New customers', value: 64, color: 'secondary' },
    { label: 'Support tickets closed', value: 91, color: 'success' },
  ];
  return (
    <SectionCard title="Monthly goals" subheader="November progress">
      <Box sx={{ display: 'grid', gap: 2.5 }}>
        {goals.map((g) => (
          <Box key={g.label}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2" color="text.secondary">
                {g.label}
              </Typography>
              <Typography variant="subtitle2">{g.value}%</Typography>
            </Box>
            <LinearProgress variant="determinate" value={g.value} color={g.color} />
          </Box>
        ))}
      </Box>
    </SectionCard>
  );
}

export default function Dashboard() {
  const notify = useNotify();
  const navigate = useNavigate();
  const [range, setRange] = useState('year');

  const sliceBy = { quarter: 3, half: 6, year: 12 }[range];
  const labels = months.slice(-sliceBy);

  const orderColumns = [
    { field: 'id', headerName: 'Order', render: (r) => <Typography variant="subtitle2">{r.id}</Typography> },
    { field: 'customer', headerName: 'Customer', render: (r) => <UserAvatar name={r.customer} subtitle={r.email} size={34} /> },
    { field: 'date', headerName: 'Date', hide: 'md', render: (r) => formatDate(r.date) },
    { field: 'total', headerName: 'Amount', align: 'right', render: (r) => <b>{formatCurrency(r.total)}</b> },
    { field: 'status', headerName: 'Status', render: (r) => <StatusChip status={r.status} /> },
  ];

  const topProducts = [...products].sort((a, b) => b.sales - a.sales).slice(0, 5);
  const maxSales = topProducts[0].sales;

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="Here’s what’s happening with your business today."
        actions={
          <>
            <Button variant="outlined" color="inherit" startIcon={<FileDownloadOutlined />} onClick={() => notify('Report exported as CSV', 'info', { title: 'Export started' })}>
              Export
            </Button>
            <Button variant="contained" startIcon={<AddRounded />} onClick={() => navigate('/products')}>
              New product
            </Button>
          </>
        }
      />

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <WelcomeBanner />
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
          <GoalCard />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard title="Total revenue" value={formatCurrency(kpis.revenue.value)} change={kpis.revenue.change} trend={kpis.revenue.trend} icon={<AttachMoneyRounded />} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard title="Orders" value={formatNumber(kpis.orders.value)} change={kpis.orders.change} trend={kpis.orders.trend} icon={<ShoppingBagRounded />} color="secondary" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard title="Customers" value={formatNumber(kpis.customers.value)} change={kpis.customers.change} trend={kpis.customers.trend} icon={<PeopleAltRounded />} color="info" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard title="Conversion rate" value={`${kpis.conversion.value}%`} change={kpis.conversion.change} trend={kpis.conversion.trend} icon={<TrendingUpRounded />} color="warning" />
        </Grid>

        <Grid size={{ xs: 12, lg: 8 }}>
          <SectionCard
            title="Revenue overview"
            subheader="Revenue vs expenses"
            action={
              <ToggleButtonGroup size="small" exclusive value={range} onChange={(_, v) => v && setRange(v)}>
                <ToggleButton value="quarter">3M</ToggleButton>
                <ToggleButton value="half">6M</ToggleButton>
                <ToggleButton value="year">12M</ToggleButton>
              </ToggleButtonGroup>
            }
          >
            <AreaChart
              labels={labels}
              series={[
                { label: 'Revenue', data: revenueSeries.revenue.slice(-sliceBy) },
                { label: 'Expenses', data: revenueSeries.expenses.slice(-sliceBy) },
              ]}
            />
          </SectionCard>
        </Grid>
        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <SectionCard title="Traffic sources" subheader="Share of sessions">
            <DonutChart data={trafficSources} centerLabel="Sessions" />
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, lg: 8 }}>
          <SectionCard
            title="Recent orders"
            action={
              <Button size="small" endIcon={<ArrowForwardRounded />} onClick={() => navigate('/orders')}>
                View all
              </Button>
            }
            contentSx={{ p: 0, pt: 1 }}
          >
            <DataTable columns={orderColumns} rows={orders.slice(0, 6)} defaultRowsPerPage={5} rowsPerPageOptions={[5]} />
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <SectionCard title="Recent activity">
            <Timeline disablePadding>
              {activities.map((a, i) => (
                <Box key={a.id} sx={{ display: 'flex', gap: 2, pb: i === activities.length - 1 ? 0 : 2.5, position: 'relative' }}>
                  {i < activities.length - 1 && (
                    <Box sx={{ position: 'absolute', left: 17, top: 40, bottom: 4, width: 2, bgcolor: 'divider', borderRadius: '6px' }} />
                  )}
                  <UserAvatar name={a.user} size={36} />
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="body2">
                      <b>{a.user}</b> {a.action} <Box component="span" sx={{ color: 'primary.main', fontWeight: 500 }}>{a.target}</Box>
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {a.time}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Timeline>
          </SectionCard>
        </Grid>
        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <SectionCard title="Top products" subheader="By units sold">
            <Box sx={{ display: 'grid', gap: 2.25 }}>
              {topProducts.map((p) => (
                <Box key={p.id} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Box sx={{ width: 40, height: 40, flex: 'none', borderRadius: '10px', bgcolor: alpha(p.color, 0.15), color: p.color, display: 'grid', placeItems: 'center', fontWeight: 700 }}>
                    {p.name[0]}
                  </Box>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
                      <Typography variant="subtitle2" noWrap>
                        {p.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {formatNumber(p.sales)}
                      </Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={(p.sales / maxSales) * 100} sx={{ mt: 0.75, height: 4 }} />
                  </Box>
                </Box>
              ))}
            </Box>
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <SectionCard title="Quarterly target" subheader="Revenue goal: $1.2M">
            <GaugeChart value={72} label="$864K of $1.2M reached" />
          </SectionCard>
        </Grid>
        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <SectionCard title="Sales by country">
            <Box sx={{ display: 'grid', gap: 2.25 }}>
              {topCountries.map((c) => (
                <Box key={c.code}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.75 }}>
                    <Box sx={{ fontSize: 11, fontWeight: 700, px: 0.75, py: 0.25, borderRadius: '6px', border: 1, borderColor: 'divider' }}>{c.code}</Box>
                    <Typography variant="body2" sx={{ flex: 1 }}>{c.country}</Typography>
                    <Typography variant="subtitle2">{c.share}%</Typography>
                  </Box>
                  <LinearProgress variant="determinate" value={c.share * 3} color="secondary" sx={{ height: 4 }} />
                </Box>
              ))}
            </Box>
          </SectionCard>
        </Grid>
      </Grid>
    </>
  );
}
