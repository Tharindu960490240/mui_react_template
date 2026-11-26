import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import { alpha, keyframes } from '@mui/material/styles';
import Logo from './Logo';

const spin = keyframes`to { transform: rotate(360deg); }`;
const pulse = keyframes`0%,100% { transform: scale(.9); opacity: .7; } 50% { transform: scale(1.08); opacity: 1; }`;
const breathe = keyframes`0%,100% { transform: scale(1); } 50% { transform: scale(1.1); }`;
const dot = keyframes`0%,80%,100% { transform: translateY(0); opacity: .35; } 40% { transform: translateY(-4px); opacity: 1; }`;

const ringMask = 'radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px))';

/** Just the animated mark — reuse it inline (buttons, cards, page loaders). */
export function LoaderMark({ size = 76 }) {
  return (
    <Box sx={{ position: 'relative', width: size, height: size, display: 'grid', placeItems: 'center' }}>
      <Box
        sx={(t) => ({
          position: 'absolute',
          inset: size * 0.1,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${alpha(t.palette.primary.main, 0.28)} 0%, ${alpha(
            t.palette.secondary.main,
            0.12,
          )} 60%, transparent 72%)`,
          animation: `${pulse} 1.8s ease-in-out infinite`,
        })}
      />
      {[
        { inset: 0, duration: '1.1s', opacity: 1, dir: 'normal' },
        { inset: size * 0.09, duration: '2.2s', opacity: 0.35, dir: 'reverse' },
      ].map((r) => (
        <Box
          key={r.duration}
          sx={(t) => ({
            position: 'absolute',
            inset: r.inset,
            borderRadius: '50%',
            opacity: r.opacity,
            background: `conic-gradient(from 0deg, transparent 0 25%, ${t.palette.primary.main} 60%, ${t.palette.secondary.main} 100%)`,
            WebkitMask: ringMask,
            mask: ringMask,
            animation: `${spin} ${r.duration} cubic-bezier(0.5, 0.1, 0.5, 0.9) infinite ${r.dir}`,
            '@media (prefers-reduced-motion: reduce)': { animationDuration: '3s' },
          })}
        />
      ))}
      <Box sx={{ position: 'relative', animation: `${breathe} 1.8s ease-in-out infinite` }}>
        <Logo size={size * 0.42} />
      </Box>
    </Box>
  );
}

/**
 * Full-screen blocking loader. <LoadingSpinner open={loading} label="Saving" />
 * Or globally: const { show, hide } = useLoader();
 */
export default function LoadingSpinner({ open, label = 'Loading' }) {
  return (
    <Modal
      open={open}
      closeAfterTransition
      disableAutoFocus
      disableEnforceFocus
      disableRestoreFocus
      slotProps={{
        backdrop: {
          sx: (t) => ({ backdropFilter: 'blur(8px)', bgcolor: alpha(t.palette.mode === 'dark' ? '#000' : '#0F1238', 0.45) }),
        },
      }}
    >
      <Fade in={open}>
        <Box
          role="status"
          aria-live="polite"
          sx={(t) => ({
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            minWidth: 190,
            p: '28px 36px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2.25,
            borderRadius: '20px',
            bgcolor: 'background.paper',
            border: 1,
            borderColor: 'divider',
            boxShadow: t.customShadows.dropdown,
            outline: 'none',
          })}
        >
          <LoaderMark />
          <Box
            component="p"
            sx={{ m: 0, display: 'flex', alignItems: 'baseline', gap: '2px', fontSize: 14, fontWeight: 600, letterSpacing: 0.3 }}
          >
            {label}
            <Box component="span" aria-hidden sx={{ display: 'inline-flex', gap: '3px', ml: '2px' }}>
              {[0, 0.15, 0.3].map((d) => (
                <Box
                  key={d}
                  component="i"
                  sx={{
                    width: 4,
                    height: 4,
                    borderRadius: '50%',
                    bgcolor: 'primary.main',
                    animation: `${dot} 1.2s ease-in-out ${d}s infinite`,
                    '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
                  }}
                />
              ))}
            </Box>
          </Box>
        </Box>
      </Fade>
    </Modal>
  );
}
