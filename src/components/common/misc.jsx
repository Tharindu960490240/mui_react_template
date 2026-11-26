/* Small shared building blocks. */
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import { alpha } from '@mui/material/styles';
import SearchRounded from '@mui/icons-material/SearchRounded';
import InboxRounded from '@mui/icons-material/InboxRounded';
import WarningAmberRounded from '@mui/icons-material/WarningAmberRounded';

/** Card with a header (title / subtitle / action) and padded body. */
export function SectionCard({ title, subheader, action, children, sx, contentSx }) {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', ...sx }}>
      {title && <CardHeader title={title} subheader={subheader} action={action} />}
      <Box sx={{ p: 3, pt: title ? 2 : 3, flex: 1, ...contentSx }}>{children}</Box>
    </Card>
  );
}

/** Search input with leading icon. */
export function SearchField({ placeholder = 'Search…', sx, ...props }) {
  return (
    <TextField
      size="small"
      placeholder={placeholder}
      sx={{ minWidth: { xs: '100%', sm: 260 }, ...sx }}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchRounded fontSize="small" />
            </InputAdornment>
          ),
        },
      }}
      {...props}
    />
  );
}

/** Friendly placeholder when a list has no items. */
export function EmptyState({ title = 'Nothing here yet', description, action, icon = <InboxRounded /> }) {
  return (
    <Box sx={{ textAlign: 'center', py: 8, px: 2 }}>
      <Box
        sx={(t) => ({
          width: 72,
          height: 72,
          mx: 'auto',
          mb: 2,
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          color: 'primary.main',
          bgcolor: alpha(t.palette.primary.main, 0.1),
          '& svg': { fontSize: 34 },
        })}
      >
        {icon}
      </Box>
      <Typography variant="h6">{title}</Typography>
      {description && (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, maxWidth: 360, mx: 'auto' }}>
          {description}
        </Typography>
      )}
      {action && <Box sx={{ mt: 3 }}>{action}</Box>}
    </Box>
  );
}

/** Confirmation dialog for destructive actions. */
export function ConfirmDialog({
  open,
  title = 'Are you sure?',
  description,
  confirmText = 'Delete',
  color = 'error',
  onConfirm,
  onClose,
}) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <Box sx={{ px: 3, pt: 3 }}>
        <Box
          sx={(t) => ({
            width: 48,
            height: 48,
            borderRadius: '50%',
            display: 'grid',
            placeItems: 'center',
            color: `${color}.main`,
            bgcolor: alpha(t.palette[color].main, 0.12),
          })}
        >
          <WarningAmberRounded />
        </Box>
      </Box>
      <DialogTitle>{title}</DialogTitle>
      {description && (
        <DialogContent>
          <DialogContentText>{description}</DialogContentText>
        </DialogContent>
      )}
      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button onClick={onConfirm} variant="contained" color={color}>
          {confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
