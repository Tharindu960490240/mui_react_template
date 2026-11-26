/* Themed chart wrappers around @mui/x-charts. Pass data in, get a consistent look out. */
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useTheme, alpha } from '@mui/material/styles';
import { LineChart } from '@mui/x-charts/LineChart';
import { BarChart } from '@mui/x-charts/BarChart';
import { PieChart } from '@mui/x-charts/PieChart';
import { Gauge, gaugeClasses } from '@mui/x-charts/Gauge';
import { formatCompact } from '@/utils/format';

/** Chart colour sequence derived from the active theme. */
export function useChartColors() {
  const t = useTheme();
  return [t.palette.primary.main, t.palette.secondary.main, t.palette.info.main, t.palette.success.main, t.palette.warning.main, t.palette.error.main];
}

const gridSx = (t) => ({
  '& .MuiChartsAxis-line, & .MuiChartsAxis-tick': { stroke: 'transparent !important' },
  '& .MuiChartsAxis-tickLabel': { fill: `${t.palette.text.secondary} !important`, fontSize: '12px !important' },
  '& .MuiChartsGrid-line': { stroke: t.palette.divider, strokeDasharray: '4 4' },
});

/** Smooth area line chart. series: [{ label, data }] */
export function AreaChart({ labels, series, height = 320, valueFormatter = formatCompact }) {
  const colors = useChartColors();
  return (
    <LineChart
      height={height}
      xAxis={[{ scaleType: 'point', data: labels }]}
      yAxis={[{ valueFormatter, width: 48 }]}
      series={series.map((s, i) => ({
        ...s,
        curve: 'natural',
        area: true,
        showMark: false,
        color: colors[i],
        valueFormatter: (v) => (v == null ? '' : valueFormatter(v)),
      }))}
      grid={{ horizontal: true }}
      margin={{ left: 8, right: 16, top: 16, bottom: 8 }}
      sx={(th) => ({
        ...gridSx(th),
        '& .MuiAreaElement-root, & .MuiLineChart-area': { fillOpacity: 0.14 },
        '& .MuiLineElement-root, & .MuiLineChart-line': { strokeWidth: 2.5 },
      })}
      slotProps={{ legend: { position: { vertical: 'top', horizontal: 'end' } } }}
    />
  );
}

/** Grouped / stacked bar chart. series: [{ label, data, stack? }] */
export function BarsChart({ labels, series, height = 300, horizontal = false, valueFormatter = formatCompact }) {
  const colors = useChartColors();
  const band = [{ scaleType: 'band', data: labels, categoryGapRatio: 0.45, barGapRatio: 0.2 }];
  const value = [{ valueFormatter, width: horizontal ? 90 : 48 }];
  return (
    <BarChart
      height={height}
      layout={horizontal ? 'horizontal' : 'vertical'}
      xAxis={horizontal ? value : band}
      yAxis={horizontal ? band : value}
      series={series.map((s, i) => ({ ...s, color: colors[i], valueFormatter: (v) => (v == null ? '' : valueFormatter(v)) }))}
      borderRadius={6}
      grid={horizontal ? { vertical: true } : { horizontal: true }}
      margin={{ left: 8, right: 16, top: 16, bottom: 8 }}
      sx={gridSx}
      slotProps={{ legend: { position: { vertical: 'top', horizontal: 'end' } } }}
    />
  );
}

/** Donut with a centred total and a custom legend underneath. data: [{ id, label, value }] */
export function DonutChart({ data, height = 220, centerLabel = 'Total', unit = '%' }) {
  const colors = useChartColors();
  const total = data.reduce((s, d) => s + d.value, 0);
  return (
    <Box>
      <Box sx={{ position: 'relative', height }}>
        <PieChart
          height={height}
          series={[
            {
              data: data.map((d, i) => ({ ...d, color: colors[i % colors.length] })),
              innerRadius: '68%',
              outerRadius: '100%',
              paddingAngle: 2,
              cornerRadius: 6,
              highlightScope: { fade: 'global', highlight: 'item' },
              valueFormatter: (v) => `${v.value}${unit}`,
            },
          ]}
          margin={{ top: 0, bottom: 0, left: 0, right: 0 }}
          hideLegend
        />
        <Box sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', pointerEvents: 'none' }}>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h4">{unit === '%' ? `${total}%` : formatCompact(total)}</Typography>
            <Typography variant="caption" color="text.secondary">
              {centerLabel}
            </Typography>
          </Box>
        </Box>
      </Box>
      <Box sx={{ mt: 3, display: 'grid', gap: 1.25 }}>
        {data.map((d, i) => (
          <Box key={d.id} sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
            <Box sx={{ width: 10, height: 10, borderRadius: '3px', bgcolor: colors[i % colors.length] }} />
            <Typography variant="body2" sx={{ flex: 1 }} color="text.secondary">
              {d.label}
            </Typography>
            <Typography variant="subtitle2">
              {d.value}
              {unit}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

/** Radial progress gauge. */
export function GaugeChart({ value, height = 180, label }) {
  const t = useTheme();
  return (
    <Box sx={{ textAlign: 'center' }}>
      <Gauge
        value={value}
        height={height}
        startAngle={-110}
        endAngle={110}
        innerRadius="78%"
        outerRadius="100%"
        cornerRadius="50%"
        text={({ value: v }) => `${v}%`}
        sx={{
          [`& .${gaugeClasses.valueText}`]: { fontSize: 32, fontWeight: 700 },
          [`& .${gaugeClasses.valueArc}`]: { fill: t.palette.primary.main },
          [`& .${gaugeClasses.referenceArc}`]: { fill: alpha(t.palette.text.primary, 0.08) },
        }}
      />
      {label && (
        <Typography variant="body2" color="text.secondary" sx={{ mt: -1 }}>
          {label}
        </Typography>
      )}
    </Box>
  );
}
