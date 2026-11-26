import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import TrendingUpRounded from '@mui/icons-material/TrendingUpRounded';
import TrendingDownRounded from '@mui/icons-material/TrendingDownRounded';
import { SparkLineChart } from '@mui/x-charts/SparkLineChart';

/** KPI tile: icon, value, change vs last period and an optional sparkline. */
export default function StatCard({ title, value, change, icon, color = 'primary', trend = [] }) {
  const theme = useTheme();
  const positive = change >= 0;
  const main = theme.palette[color].main;

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: '14px',
              display: 'grid',
              placeItems: 'center',
              color: main,
              bgcolor: alpha(main, 0.12),
            }}
          >
            {icon}
          </Box>
          {change !== undefined && (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                px: 1,
                py: 0.25,
                borderRadius: '10px',
                fontSize: 12,
                fontWeight: 600,
                color: positive ? 'success.main' : 'error.main',
                bgcolor: alpha(positive ? theme.palette.success.main : theme.palette.error.main, 0.12),
              }}
            >
              {positive ? <TrendingUpRounded sx={{ fontSize: 16 }} /> : <TrendingDownRounded sx={{ fontSize: 16 }} />}
              {positive ? '+' : ''}
              {change}%
            </Box>
          )}
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
          {title}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 2 }}>
          <Typography variant="h4" sx={{ mt: 0.5 }}>
            {value}
          </Typography>
          {trend.length > 0 && (
            <Box sx={{ width: 96, height: 40 }}>
              <SparkLineChart data={trend} height={40} curve="natural" area color={main} />
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
