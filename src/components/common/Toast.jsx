import Snackbar from '@mui/material/Snackbar';
import Slide from '@mui/material/Slide';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import { alpha, keyframes } from '@mui/material/styles';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import ErrorRounded from '@mui/icons-material/ErrorRounded';
import WarningAmberRounded from '@mui/icons-material/WarningAmberRounded';
import InfoRounded from '@mui/icons-material/InfoRounded';
import CloseRounded from '@mui/icons-material/CloseRounded';

export const TOAST_DURATION = 4000;

const VARIANTS = {
  success: { title: 'Success', Icon: CheckCircleRounded },
  error: { title: 'Something went wrong', Icon: ErrorRounded },
  warning: { title: 'Please note', Icon: WarningAmberRounded },
  info: { title: 'Information', Icon: InfoRounded },
};

const shrink = keyframes`from { transform: scaleX(1); } to { transform: scaleX(0); }`;
const SlideLeft = (props) => <Slide {...props} direction="left" />;

/**
 * Modern toast with icon, title, message, close button and a time-left bar.
 * Normally used through useNotify(); can also be rendered directly.
 */
export default function Toast({
  open,
  severity = 'info',
  title,
  message,
  onClose,
  duration = TOAST_DURATION,
  anchorOrigin = { vertical: 'top', horizontal: 'right' },
}) {
  const v = VARIANTS[severity] ?? VARIANTS.info;
  const { Icon } = v;

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') return; // a stray click should not hide the message
    onClose?.(event, reason);
  };

  return (
    <Snackbar
      open={open}
      anchorOrigin={anchorOrigin}
      autoHideDuration={duration}
      onClose={handleClose}
      slots={{ transition: SlideLeft }}
    >
      <Box
        role="alert"
        sx={(t) => {
          const accent = t.palette[severity]?.main ?? t.palette.primary.main;
          return {
            position: 'relative',
            display: 'flex',
            alignItems: 'flex-start',
            gap: 1.5,
            width: 360,
            maxWidth: 'calc(100vw - 32px)',
            p: '14px 12px 16px 14px',
            overflow: 'hidden',
            bgcolor: 'background.paper',
            color: 'text.primary',
            border: 1,
            borderColor: 'divider',
            borderLeft: `4px solid ${accent}`,
            borderRadius: '14px',
            boxShadow: t.customShadows.dropdown,
            '--accent': accent,
            '&:hover .toast-progress': { animationPlayState: 'paused' },
          };
        }}
      >
        <Box
          sx={(t) => ({
            flex: 'none',
            width: 34,
            height: 34,
            display: 'grid',
            placeItems: 'center',
            borderRadius: '50%',
            color: 'var(--accent)',
            bgcolor: alpha(t.palette[severity]?.main ?? t.palette.primary.main, 0.14),
          })}
        >
          <Icon fontSize="small" />
        </Box>

        <Box sx={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 0.25, pt: '1px' }}>
          <Box component="strong" sx={{ fontSize: 14, fontWeight: 700, lineHeight: 1.3 }}>
            {title ?? v.title}
          </Box>
          <Box component="span" sx={{ fontSize: 13, lineHeight: 1.45, opacity: 0.8, overflowWrap: 'anywhere' }}>
            {message}
          </Box>
        </Box>

        <IconButton
          size="small"
          aria-label="Close"
          onClick={(e) => handleClose(e, 'closeButton')}
          sx={{ flex: 'none', opacity: 0.45, '&:hover': { opacity: 1 } }}
        >
          <CloseRounded fontSize="small" />
        </IconButton>

        {/* shrinking bar = time left before the message hides */}
        <Box
          className="toast-progress"
          sx={{
            position: 'absolute',
            left: 0,
            bottom: 0,
            height: 3,
            width: '100%',
            bgcolor: 'var(--accent)',
            opacity: 0.55,
            transformOrigin: 'left',
            animation: `${shrink} ${duration}ms linear forwards`,
            '@media (prefers-reduced-motion: reduce)': { display: 'none' },
          }}
        />
      </Box>
    </Snackbar>
  );
}
