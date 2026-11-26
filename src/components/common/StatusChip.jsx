import Chip from '@mui/material/Chip';
import { alpha } from '@mui/material/styles';

// Map any status string to a palette colour. Extend as your domain grows.
const STATUS_COLORS = {
  active: 'success',
  completed: 'success',
  paid: 'success',
  delivered: 'success',
  'in stock': 'success',
  pending: 'warning',
  processing: 'info',
  shipped: 'info',
  invited: 'info',
  'low stock': 'warning',
  inactive: 'error',
  cancelled: 'error',
  refunded: 'error',
  'out of stock': 'error',
  suspended: 'error',
};

/** Soft-tinted status pill with a leading dot. */
export default function StatusChip({ status, color, size = 'small' }) {
  const c = color ?? STATUS_COLORS[String(status).toLowerCase()] ?? 'primary';
  return (
    <Chip
      size={size}
      label={status}
      sx={(t) => ({
        color: t.palette[c].main,
        bgcolor: alpha(t.palette[c].main, 0.12),
        textTransform: 'capitalize',
        '&::before': {
          content: '""',
          width: 6,
          height: 6,
          borderRadius: '50%',
          bgcolor: t.palette[c].main,
          ml: 1,
        },
        '& .MuiChip-label': { pl: 0.75 },
      })}
    />
  );
}
