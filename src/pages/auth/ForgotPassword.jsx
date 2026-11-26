import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { alpha } from '@mui/material/styles';
import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded';
import MarkEmailReadOutlined from '@mui/icons-material/MarkEmailReadOutlined';
import LockResetRounded from '@mui/icons-material/LockResetRounded';
import { useLoader } from '@/context/LoaderContext';

export default function ForgotPassword() {
  const { withLoader } = useLoader();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid email address');
    setError('');
    await withLoader(new Promise((r) => setTimeout(r, 1000)), 'Sending link');
    setSent(true);
  };

  const iconBox = (icon) => (
    <Box sx={(t) => ({ width: 64, height: 64, borderRadius: '16px', display: 'grid', placeItems: 'center', color: 'primary.main', bgcolor: alpha(t.palette.primary.main, 0.12), mb: 3, '& svg': { fontSize: 32 } })}>
      {icon}
    </Box>
  );

  if (sent) {
    return (
      <Box>
        {iconBox(<MarkEmailReadOutlined />)}
        <Typography variant="h4" sx={{ mb: 1 }}>Check your email</Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          We sent a password reset link to <b>{email}</b>. The link expires in 30 minutes.
        </Typography>
        <Button fullWidth variant="contained" size="large" href="mailto:">Open email app</Button>
        <Button fullWidth sx={{ mt: 1.5 }} onClick={() => setSent(false)}>Didn’t get it? Resend</Button>
      </Box>
    );
  }

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      {iconBox(<LockResetRounded />)}
      <Typography variant="h4" sx={{ mb: 1 }}>Forgot your password?</Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Enter the email linked to your account and we’ll send you a reset link.
      </Typography>
      <TextField fullWidth label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={Boolean(error)} helperText={error} sx={{ mb: 3 }} />
      <Button fullWidth type="submit" variant="contained" size="large">Send reset link</Button>
      <Button fullWidth component={RouterLink} to="/auth/login" startIcon={<ArrowBackRounded />} sx={{ mt: 1.5 }} color="inherit">
        Back to sign in
      </Button>
    </Box>
  );
}
