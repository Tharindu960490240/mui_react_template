import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Collapse from '@mui/material/Collapse';
import { alpha } from '@mui/material/styles';
import { visuallyHidden } from '@mui/utils';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import RadioButtonUncheckedRounded from '@mui/icons-material/RadioButtonUncheckedRounded';
import { checkPassword } from '@/utils/password';

/**
 * Segmented strength meter + live checklist of password rules.
 * <PasswordStrength value={password} />
 */
export default function PasswordStrength({ value = '', title = 'Your password needs', compact = false }) {
  const { results, score, total, label, color } = checkPassword(value);
  const started = value.length > 0;

  return (
    <Box
      aria-live="polite"
      sx={(t) => ({
        p: compact ? 2 : 2.5,
        borderRadius: '14px',
        border: 1,
        borderColor: 'divider',
        bgcolor: t.palette.mode === 'dark' ? alpha('#fff', 0.04) : alpha(t.palette.primary.main, 0.03),
      })}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', mb: 1.25 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
          {title}
        </Typography>
        <Collapse in={started} orientation="horizontal">
          <Typography variant="caption" sx={{ fontWeight: 700, color: `${color}.main`, whiteSpace: 'nowrap' }}>
            {label}
          </Typography>
        </Collapse>
      </Box>

      {/* segmented bar */}
      <Box
        role="meter"
        aria-label="Password strength"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={score}
        aria-valuetext={started ? label : 'Empty'}
        sx={{ display: 'grid', gridTemplateColumns: `repeat(${total}, 1fr)`, gap: 0.75, mb: 2 }}
      >
        {Array.from({ length: total }).map((_, i) => (
          <Box
            key={i}
            sx={(t) => ({
              height: 6,
              borderRadius: '14px',
              bgcolor: i < score ? t.palette[color].main : alpha(t.palette.text.primary, 0.1),
              transition: 'background-color .3s ease',
            })}
          />
        ))}
      </Box>

      {/* checklist */}
      <Grid container rowSpacing={1} columnSpacing={2}>
        {results.map((r) => (
          <Grid key={r.id} size={{ xs: 12, sm: compact ? 12 : 6 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                color: r.passed ? 'success.main' : 'text.secondary',
                transition: 'color .2s',
              }}
            >
              {r.passed ? (
                <CheckCircleRounded sx={{ fontSize: 20 }} />
              ) : (
                <RadioButtonUncheckedRounded sx={{ fontSize: 20, opacity: 0.7 }} />
              )}
              <Typography variant="body2" sx={{ color: r.passed ? 'text.primary' : 'inherit' }}>
                <Box component="span" sx={visuallyHidden}>
                  {r.passed ? 'Done: ' : 'Missing: '}
                </Box>
                {r.label}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
