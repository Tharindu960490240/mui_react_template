import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import PasswordField from './PasswordField';
import PasswordStrength from './PasswordStrength';
import { checkPassword } from '@/utils/password';
import { useNotify } from '@/context/NotificationContext';
import { useLoader } from '@/context/LoaderContext';

const fakeApi = () => new Promise((r) => setTimeout(r, 1400));

/** Complete change-password flow: current / new / confirm + strength checklist. */
export default function ChangePasswordForm({ onSuccess }) {
  const notify = useNotify();
  const { withLoader } = useLoader();
  const [values, setValues] = useState({ current: '', next: '', confirm: '' });
  const [touched, setTouched] = useState({});

  const strength = checkPassword(values.next);
  const errors = {
    current: !values.current ? 'Enter your current password' : '',
    next: !strength.isValid
      ? 'Your new password does not meet all the rules'
      : values.next === values.current
        ? 'Choose a password different from your current one'
        : '',
    confirm: values.confirm !== values.next ? 'Passwords do not match' : !values.confirm ? 'Confirm your new password' : '',
  };
  const hasErrors = Object.values(errors).some(Boolean);

  const field = (name) => ({
    name,
    value: values[name],
    onChange: (e) => setValues((v) => ({ ...v, [name]: e.target.value })),
    onBlur: () => setTouched((t) => ({ ...t, [name]: true })),
    error: Boolean(touched[name] && errors[name]),
    helperText: touched[name] && errors[name] ? errors[name] : ' ',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ current: true, next: true, confirm: true });
    if (hasErrors) {
      notify('Please fix the highlighted fields.', 'warning');
      return;
    }
    await withLoader(fakeApi(), 'Updating password');
    notify('Your password has been changed.', 'success', { title: 'Password updated' });
    setValues({ current: '', next: '', confirm: '' });
    setTouched({});
    onSuccess?.();
  };

  return (
    <Box component="form" noValidate onSubmit={handleSubmit}>
      <Stack spacing={0.5}>
        <PasswordField label="Current password" autoComplete="current-password" {...field('current')} />
        <PasswordField label="New password" autoComplete="new-password" {...field('next')} />
        <PasswordField label="Confirm new password" autoComplete="new-password" {...field('confirm')} />
      </Stack>

      <PasswordStrength value={values.next} />

      <Typography variant="body2" color="text.secondary" sx={{ mt: 2.5 }}>
        You will stay signed in on this device. Any other device will be signed out.
      </Typography>

      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
        <Button type="submit" variant="contained" size="large" sx={{ minWidth: 200 }}>
          Change password
        </Button>
      </Box>
    </Box>
  );
}
