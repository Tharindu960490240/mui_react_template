import { useEffect, useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import CloseRounded from '@mui/icons-material/CloseRounded';

const empty = { name: '', email: '', role: 'Viewer', team: 'Design', status: 'Active', country: 'Australia' };
const roles = ['Admin', 'Manager', 'Editor', 'Developer', 'Viewer'];
const teams = ['Design', 'Engineering', 'Marketing', 'Sales', 'Support', 'Finance'];

/** Create / edit user dialog with simple validation. */
export default function UserFormDialog({ open, user, onClose, onSave }) {
  const [values, setValues] = useState(empty);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setValues(user ?? empty);
      setSubmitted(false);
    }
  }, [open, user]);

  const errors = {
    name: !values.name.trim() ? 'Name is required' : '',
    email: !/^\S+@\S+\.\S+$/.test(values.email) ? 'Enter a valid email' : '',
  };
  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));
  const err = (k) => ({ error: submitted && Boolean(errors[k]), helperText: submitted ? errors[k] : '' });

  const handleSave = () => {
    setSubmitted(true);
    if (Object.values(errors).some(Boolean)) return;
    onSave(values);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ pr: 7 }}>
        {user ? 'Edit user' : 'Invite new user'}
        <IconButton onClick={onClose} sx={{ position: 'absolute', right: 12, top: 12 }} aria-label="Close">
          <CloseRounded />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Grid container spacing={2.5} sx={{ pt: 1 }}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField fullWidth label="Full name" value={values.name} onChange={set('name')} {...err('name')} autoFocus />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField fullWidth label="Email" type="email" value={values.email} onChange={set('email')} {...err('email')} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField select fullWidth label="Role" value={values.role} onChange={set('role')}>
              {roles.map((r) => (
                <MenuItem key={r} value={r}>
                  {r}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField select fullWidth label="Team" value={values.team} onChange={set('team')}>
              {teams.map((r) => (
                <MenuItem key={r} value={r}>
                  {r}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField select fullWidth label="Status" value={values.status} onChange={set('status')}>
              {['Active', 'Invited', 'Inactive', 'Suspended'].map((r) => (
                <MenuItem key={r} value={r}>
                  {r}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField fullWidth label="Country" value={values.country} onChange={set('country')} />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button color="inherit" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="contained" onClick={handleSave}>
          {user ? 'Save changes' : 'Send invite'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
