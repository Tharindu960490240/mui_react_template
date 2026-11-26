import { useState } from 'react';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import VisibilityRounded from '@mui/icons-material/VisibilityRounded';
import TimerRounded from '@mui/icons-material/TimerRounded';
import ExitToAppRounded from '@mui/icons-material/ExitToAppRounded';
import PersonAddAlt1Rounded from '@mui/icons-material/PersonAddAlt1Rounded';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';
import { SectionCard } from '@/components/common/misc';
import { AreaChart, BarsChart, DonutChart, GaugeChart } from '@/components/charts/Charts';
import { months, revenueSeries, weeklyVisitors, topCountries, trafficSources, products } from '@/data/mock';
import { formatNumber, formatCurrency } from '@/utils/format';

export default function Analytics() {
  const [period, setPeriod] = useState('30');

  const categories = Object.entries(
    products.reduce((acc, p) => ({ ...acc, [p.category]: (acc[p.category] ?? 0) + p.sales * p.price }), {}),
  ).sort((a, b) => b[1] - a[1]);

  return (
    <>
      <PageHeader
        title="Analytics"
        subtitle="Understand your audience and how they engage."
        breadcrumbs={[{ label: 'Home', to: '/dashboard' }, { label: 'Analytics' }]}
        actions={
          <TextField select size="small" value={period} onChange={(e) => setPeriod(e.target.value)} sx={{ minWidth: 160 }}>
            <MenuItem value="7">Last 7 days</MenuItem>
            <MenuItem value="30">Last 30 days</MenuItem>
            <MenuItem value="90">Last 90 days</MenuItem>
          </TextField>
        }
      />
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard title="Page views" value="284.6K" change={18.2} icon={<VisibilityRounded />} trend={[10, 14, 12, 18, 20, 19, 25, 28]} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard title="Avg. session" value="4m 32s" change={6.4} icon={<TimerRounded />} color="info" trend={[20, 21, 19, 24, 23, 26, 25, 27]} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard title="Bounce rate" value="38.4%" change={-3.1} icon={<ExitToAppRounded />} color="warning" trend={[45, 44, 42, 43, 40, 41, 39, 38]} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard title="New signups" value="1,942" change={22.7} icon={<PersonAddAlt1Rounded />} color="success" trend={[8, 12, 11, 15, 18, 17, 22, 26]} />
        </Grid>

        <Grid size={{ xs: 12, lg: 8 }}>
          <SectionCard title="Visitors this week" subheader="Compared with last week">
            <BarsChart
              labels={weeklyVisitors.days}
              series={[
                { label: 'This week', data: weeklyVisitors.thisWeek },
                { label: 'Last week', data: weeklyVisitors.lastWeek },
              ]}
            />
          </SectionCard>
        </Grid>
        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <SectionCard title="Quarterly target" subheader="Revenue goal: $1.2M">
            <GaugeChart value={72} label="$864K of $1.2M reached" />
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mt: 3 }}>
              {[
                ['This quarter', '$864K'],
                ['Remaining', '$336K'],
              ].map(([l, v]) => (
                <Box key={l} sx={{ p: 2, borderRadius: '10px', border: 1, borderColor: 'divider', textAlign: 'center' }}>
                  <Typography variant="caption" color="text.secondary">
                    {l}
                  </Typography>
                  <Typography variant="h6">{v}</Typography>
                </Box>
              ))}
            </Box>
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <SectionCard title="Top countries">
            <Box sx={{ display: 'grid', gap: 2.5 }}>
              {topCountries.map((c) => (
                <Box key={c.code}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                    <Box sx={{ fontSize: 11, fontWeight: 700, px: 0.75, py: 0.25, borderRadius: '6px', border: 1, borderColor: 'divider' }}>{c.code}</Box>
                    <Typography variant="body2" sx={{ flex: 1 }}>
                      {c.country}
                    </Typography>
                    <Typography variant="subtitle2">{formatNumber(c.visitors)}</Typography>
                  </Box>
                  <LinearProgress variant="determinate" value={c.share * 3} />
                </Box>
              ))}
            </Box>
          </SectionCard>
        </Grid>
        <Grid size={{ xs: 12, lg: 8 }}>
          <SectionCard title="Revenue by category" subheader="Lifetime sales">
            <BarsChart
              horizontal
              height={300}
              labels={categories.map(([c]) => c)}
              series={[{ label: 'Revenue', data: categories.map(([, v]) => v) }]}
              valueFormatter={(v) => formatCurrency(v)}
            />
          </SectionCard>
        </Grid>
        <Grid size={{ xs: 12, lg: 8 }}>
          <SectionCard title="Yearly performance">
            <AreaChart labels={months} series={[{ label: 'Revenue', data: revenueSeries.revenue }]} height={280} />
          </SectionCard>
        </Grid>
        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <SectionCard title="Acquisition">
            <DonutChart data={trafficSources} centerLabel="All channels" height={200} />
          </SectionCard>
        </Grid>
      </Grid>
    </>
  );
}
