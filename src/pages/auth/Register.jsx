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
import Collapse from '@mui/material/Collapse';
import PasswordField from '@/components/common/PasswordField';
import PasswordStrength from '@/components/common/PasswordStrength';
import { checkPassword } from '@/utils/password';
import { useLoader } from '@/context/LoaderContext';
import { useNotify } from '@/context/NotificationContext';
import { SocialButtons } from './Login';

export default function Register() {
  const navigate = useNavigate();
  const { withLoader } = useLoader();
  const notify = useNotify();
  const [values, setValues] = useState({ name: '', email: '', password: '', terms: false });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(false);

  const strength = checkPassword(values.password);
  const errors = {
    name: !values.name.trim() ? 'Enter your name' : '',
    email: !/^\S+@\S+\.\S+$/.test(values.email) ? 'Enter a valid email' : '',
    password: !strength.isValid ? 'Password does not meet all the rules' : '',
    terms: !values.terms ? 'You must accept the terms' : '',
  };
  const show = (k) => ({ error: submitted && Boolean(errors[k]), helperText: submitted ? errors[k] : '' });
  const set = (k) => (e) => setValues({ ...values, [k]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.values(errors).some(Boolean)) {
      notify('Please fix the highlighted fields.', 'warning');
      return;
    }
    await withLoader(new Promise((r) => setTimeout(r, 1200)), 'Creating account');
    notify('Your account is ready.', 'success', { title: 'Welcome to Nimbus!' });
    navigate('/dashboard');
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Typography variant="h4" sx={{ mb: 1 }}>
        Create your account
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Already have one?{' '}
        <Link component={RouterLink} to="/auth/login" underline="hover" sx={{ fontWeight: 600 }}>
          Sign in
        </Link>
      </Typography>

      <SocialButtons />
      <Divider sx={{ my: 3, color: 'text.secondary', fontSize: 13 }}>or sign up with email</Divider>

      <Stack spacing={2.5}>
        <TextField fullWidth label="Full name" autoComplete="name" value={values.name} onChange={set('name')} {...show('name')} />
        <TextField fullWidth label="Work email" type="email" autoComplete="email" value={values.email} onChange={set('email')} {...show('email')} />
        <PasswordField
          label="Password"
          autoComplete="new-password"
          value={values.password}
          onChange={set('password')}
          onFocus={() => setFocused(true)}
          {...show('password')}
        />
      </Stack>

      <Collapse in={focused || values.password.length > 0 || (submitted && !strength.isValid)}>
        <Box sx={{ mt: 2 }}>
          <PasswordStrength value={values.password} compact />
        </Box>
      </Collapse>

      <FormControlLabel
        sx={{ mt: 2, alignItems: 'flex-start' }}
        control={<Checkbox size="small" checked={values.terms} onChange={(e) => setValues({ ...values, terms: e.target.checked })} sx={{ mt: -0.75 }} />}
        label={
          <Typography variant="body2" color={submitted && errors.terms ? 'error' : 'text.secondary'}>
            I agree to the <Link href="#">Terms of Service</Link> and <Link href="#">Privacy Policy</Link>
          </Typography>
        }
      />
      <Button fullWidth type="submit" variant="contained" size="large" sx={{ mt: 2.5 }}>
        Create account
      </Button>
    </Box>
  );
}
