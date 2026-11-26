import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import GoogleIcon from '@mui/icons-material/Google';
import GitHubIcon from '@mui/icons-material/GitHub';
import PasswordField from '@/components/common/PasswordField';
import { api } from '@/services/api';
import { useLoader } from '@/context/LoaderContext';
import { useNotify } from '@/context/NotificationContext';

export function SocialButtons() {
  return (
    <Stack direction="row" spacing={1.5}>
      <Button fullWidth variant="outlined" color="inherit" startIcon={<GoogleIcon />} sx={{ py: 1.1, borderColor: 'divider' }}>
        Google
      </Button>
      <Button fullWidth variant="outlined" color="inherit" startIcon={<GitHubIcon />} sx={{ py: 1.1, borderColor: 'divider' }}>
        GitHub
      </Button>
    </Stack>
  );
}

export default function Login() {
  const navigate = useNavigate();
  const { withLoader } = useLoader();
  const notify = useNotify();
  const [values, setValues] = useState({ email: 'olivia.bennett@nimbus.io', password: 'Demo@1234' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!values.email || !values.password) {
      setError('Enter your email and password.');
      return;
    }
    setError('');
    await withLoader(api.login(values), 'Signing in');
    notify('Welcome back, Olivia!', 'success', { title: 'Signed in' });
    navigate('/dashboard');
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Typography variant="h4" sx={{ mb: 1 }}>
        Sign in
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Don’t have an account?{' '}
        <Link component={RouterLink} to="/auth/register" underline="hover" sx={{ fontWeight: 600 }}>
          Create one
        </Link>
      </Typography>

      <SocialButtons />
      <Divider sx={{ my: 3, color: 'text.secondary', fontSize: 13 }}>or continue with email</Divider>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Stack spacing={2.5}>
        <TextField fullWidth label="Email" type="email" autoComplete="email" value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} />
        <PasswordField label="Password" autoComplete="current-password" value={values.password} onChange={(e) => setValues({ ...values, password: e.target.value })} />
      </Stack>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 2 }}>
        <FormControlLabel control={<Checkbox defaultChecked size="small" />} label={<Typography variant="body2">Remember me</Typography>} />
        <Link component={RouterLink} to="/auth/forgot-password" variant="body2" underline="hover">
          Forgot password?
        </Link>
      </Box>
      <Button fullWidth type="submit" variant="contained" size="large">
        Sign in
      </Button>
    </Box>
  );
}
