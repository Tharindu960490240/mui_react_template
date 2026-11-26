import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import WarningAmberRounded from '@mui/icons-material/WarningAmberRounded';
import InfoRounded from '@mui/icons-material/InfoRounded';
import ErrorRounded from '@mui/icons-material/ErrorRounded';
import { timeAgo } from '@/utils/format';

const icons = {
  success: CheckCircleRounded,
  warning: WarningAmberRounded,
  info: InfoRounded,
  error: ErrorRounded,
};

export function NotificationIcon({ type, size = 36 }) {
  const Icon = icons[type] ?? InfoRounded;
  return (
    <Box
      sx={(t) => ({
        width: size,
        height: size,
        flex: 'none',
        borderRadius: '50%',
        display: 'grid',
        placeItems: 'center',
        color: `${type}.main`,
        bgcolor: alpha(t.palette[type]?.main ?? t.palette.info.main, 0.12),
      })}
    >
      <Icon sx={{ fontSize: size * 0.55 }} />
    </Box>
  );
}

/** Icon + title + body + time + unread dot. Used by the bell popover and the Notifications page. */
export default function NotificationItem({ item, meta, actions, iconSize = 36 }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, width: '100%', minWidth: 0 }}>
      <NotificationIcon type={item.type} size={iconSize} />
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: item.unread ? 700 : 500 }}>
          {item.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {item.body}
        </Typography>
        {meta}
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1, flex: 'none' }}>
        <Typography variant="caption" color="text.disabled" sx={{ whiteSpace: 'nowrap' }}>
          {timeAgo(item.createdAt)}
        </Typography>
        {item.unread && <Box aria-label="Unread" sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'primary.main' }} />}
        {actions}
      </Box>
    </Box>
  );
}
