import Avatar from '@mui/material/Avatar';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import { getInitials, stringToColor } from '@/utils/format';

/** Initials avatar (stable colour per name) with optional online dot and name/subtitle. */
export default function UserAvatar({ name, subtitle, size = 40, online, src }) {
  const color = stringToColor(name);
  const avatar = (
    <Avatar
      src={src}
      alt={name}
      sx={{ width: size, height: size, fontSize: size * 0.38, color, bgcolor: alpha(color, 0.15) }}
    >
      {getInitials(name)}
    </Avatar>
  );

  const withBadge =
    online === undefined ? (
      avatar
    ) : (
      <Badge
        overlap="circular"
        variant="dot"
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        sx={{
          '& .MuiBadge-badge': {
            bgcolor: online ? 'success.main' : 'grey.400',
            boxShadow: (t) => `0 0 0 2px ${t.palette.background.paper}`,
            width: 10,
            height: 10,
            borderRadius: '50%',
          },
        }}
      >
        {avatar}
      </Badge>
    );

  if (!subtitle) return withBadge;

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
      {withBadge}
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="subtitle2" noWrap>
          {name}
        </Typography>
        <Typography variant="caption" color="text.secondary" noWrap component="div">
          {subtitle}
        </Typography>
      </Box>
    </Box>
  );
}
