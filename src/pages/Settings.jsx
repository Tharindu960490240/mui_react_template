import { useState } from 'react';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Switch from '@mui/material/Switch';
import Slider from '@mui/material/Slider';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Tooltip from '@mui/material/Tooltip';
import { alpha } from '@mui/material/styles';
import PersonOutlineRounded from '@mui/icons-material/PersonOutlineRounded';
import PaletteOutlined from '@mui/icons-material/PaletteOutlined';
import LockOutlined from '@mui/icons-material/LockOutlined';
import NotificationsNoneRounded from '@mui/icons-material/NotificationsNoneRounded';
import LightModeOutlined from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined';
import SettingsBrightnessOutlined from '@mui/icons-material/SettingsBrightnessOutlined';
import CheckRounded from '@mui/icons-material/CheckRounded';
import LaptopMacRounded from '@mui/icons-material/LaptopMacRounded';
import PhoneIphoneRounded from '@mui/icons-material/PhoneIphoneRounded';
import PageHeader from '@/components/common/PageHeader';
import UserAvatar from '@/components/common/UserAvatar';
import ChangePasswordForm from '@/components/common/ChangePasswordForm';
import { useSettings } from '@/context/SettingsContext';
import { useNotify } from '@/context/NotificationContext';
import { colorPresets } from '@/theme/tokens';
import { currentUser } from '@/data/mock';

const SECTIONS = [
  { id: 'account', label: 'Account', icon: <PersonOutlineRounded /> },
  { id: 'appearance', label: 'Appearance', icon: <PaletteOutlined /> },
  { id: 'security', label: 'Password & security', icon: <LockOutlined /> },
  { id: 'notifications', label: 'Notifications', icon: <NotificationsNoneRounded /> },
];

function Section({ title, description, children }) {
  return (
    <Card sx={{ p: { xs: 2.5, md: 4 } }}>
      <Typography variant="h5">{title}</Typography>
      {description && (
        <Typography color="text.secondary" sx={{ mt: 0.5 }}>
          {description}
        </Typography>
      )}
      <Divider sx={{ my: 3 }} />
      {children}
    </Card>
  );
}

function AccountSection() {
  const notify = useNotify();
  return (
    <Section title="Account" description="Update your personal information.">
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 4, flexWrap: 'wrap' }}>
        <UserAvatar name={currentUser.name} size={80} />
        <Box>
          <Box sx={{ display: 'flex', gap: 1.5 }}>
            <Button variant="contained" component="label">
              Upload photo
              <input hidden type="file" accept="image/*" />
            </Button>
            <Button color="inherit">Remove</Button>
          </Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
            JPG or PNG, at least 400 × 400 px.
          </Typography>
        </Box>
      </Box>
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField fullWidth label="Full name" defaultValue={currentUser.name} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField fullWidth label="Email" defaultValue={currentUser.email} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField fullWidth label="Phone" defaultValue={currentUser.phone} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField fullWidth label="Location" defaultValue={currentUser.location} />
        </Grid>
        <Grid size={12}>
          <TextField fullWidth multiline minRows={3} label="Bio" defaultValue={currentUser.bio} />
        </Grid>
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1.5, mt: 3 }}>
        <Button color="inherit">Cancel</Button>
        <Button variant="contained" onClick={() => notify('Profile updated.')}>
          Save changes
        </Button>
      </Box>
    </Section>
  );
}

function AppearanceSection() {
  const { mode, preset, radius, update, reset } = useSettings();
  return (
    <Section title="Appearance" description="Personalise the look of the app. Saved in this browser.">
      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1.5 }}>
        Theme mode
      </Typography>
      <ToggleButtonGroup exclusive value={mode} onChange={(_, v) => v && update({ mode: v })} sx={{ mb: 4, flexWrap: 'wrap' }}>
        <ToggleButton value="light" sx={{ px: 3, gap: 1 }}>
          <LightModeOutlined fontSize="small" /> Light
        </ToggleButton>
        <ToggleButton value="dark" sx={{ px: 3, gap: 1 }}>
          <DarkModeOutlined fontSize="small" /> Dark
        </ToggleButton>
        <ToggleButton value="system" sx={{ px: 3, gap: 1 }}>
          <SettingsBrightnessOutlined fontSize="small" /> System
        </ToggleButton>
      </ToggleButtonGroup>

      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1.5 }}>
        Brand colour
      </Typography>
      <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mb: 4 }}>
        {Object.entries(colorPresets).map(([name, c]) => (
          <Tooltip key={name} title={name[0].toUpperCase() + name.slice(1)}>
            <Box
              component="button"
              type="button"
              aria-label={`Use ${name} colour`}
              onClick={() => update({ preset: name })}
              sx={{
                width: 48,
                height: 48,
                borderRadius: '14px',
                cursor: 'pointer',
                border: 3,
                borderColor: preset === name ? alpha(c.main, 0.4) : 'transparent',
                background: `linear-gradient(135deg, ${c.light}, ${c.dark})`,
                display: 'grid',
                placeItems: 'center',
                color: '#fff',
                transition: 'transform .15s',
                '&:hover': { transform: 'scale(1.08)' },
              }}
            >
              {preset === name && <CheckRounded />}
            </Box>
          </Tooltip>
        ))}
      </Box>

      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
        Corner radius · {radius}px
      </Typography>
      <Slider value={radius} min={0} max={20} step={2} marks onChange={(_, v) => update({ radius: v })} sx={{ maxWidth: 360, mb: 3 }} />

      <Box>
        <Button color="inherit" variant="outlined" onClick={reset}>
          Reset to defaults
        </Button>
      </Box>
    </Section>
  );
}

function SecuritySection() {
  const notify = useNotify();
  const [twoFactor, setTwoFactor] = useState(true);
  return (
    <Box sx={{ display: 'grid', gap: 3 }}>
      <Card sx={{ p: { xs: 2.5, md: 4 } }}>
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Typography variant="h4">Change password</Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            Choose a strong password that you do not use anywhere else.
          </Typography>
        </Box>
        <Box sx={{ maxWidth: 600, mx: 'auto' }}>
          <ChangePasswordForm />
        </Box>
      </Card>

      <Section title="Two-factor authentication" description="Add an extra layer of security to your account.">
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Authenticator app</Typography>
            <Typography variant="body2" color="text.secondary">Use an app like Google Authenticator to get codes.</Typography>
          </Box>
          <Switch checked={twoFactor} onChange={(e) => { setTwoFactor(e.target.checked); notify(`Two-factor ${e.target.checked ? 'enabled' : 'disabled'}.`, e.target.checked ? 'success' : 'warning'); }} />
        </Box>
      </Section>

      <Section title="Active sessions" description="Devices currently signed in to your account.">
        <Box sx={{ display: 'grid', gap: 2 }}>
          {[
            { icon: <LaptopMacRounded />, name: 'MacBook Pro · Chrome', where: 'Sydney, AU · This device', current: true },
            { icon: <PhoneIphoneRounded />, name: 'iPhone 17 · Safari', where: 'Sydney, AU · 2 hours ago' },
          ].map((d) => (
            <Box key={d.name} sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2, borderRadius: '14px', border: 1, borderColor: 'divider' }}>
              <Box sx={{ color: 'text.secondary' }}>{d.icon}</Box>
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle2">{d.name}</Typography>
                <Typography variant="caption" color="text.secondary">{d.where}</Typography>
              </Box>
              {d.current ? (
                <Typography variant="caption" color="success.main" sx={{ fontWeight: 600 }}>Active now</Typography>
              ) : (
                <Button size="small" color="error" onClick={() => notify('Device signed out.', 'info')}>Sign out</Button>
              )}
            </Box>
          ))}
        </Box>
      </Section>
    </Box>
  );
}

function NotificationsSection() {
  const notify = useNotify();
  const rows = [
    ['New orders', 'When a customer places an order', true, true],
    ['Weekly report', 'A summary of your analytics every Monday', true, false],
    ['Team mentions', 'When someone mentions you', true, true],
    ['Product updates', 'News about features and improvements', false, false],
  ];
  return (
    <Section title="Notifications" description="Choose how you want to be notified.">
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 72px 72px', alignItems: 'center', rowGap: 2.5 }}>
        <span />
        <Typography variant="overline" color="text.secondary" align="center">Email</Typography>
        <Typography variant="overline" color="text.secondary" align="center">Push</Typography>
        {rows.map(([t, d, e, p]) => (
          <Box key={t} sx={{ display: 'contents' }}>
            <Box>
              <Typography variant="subtitle2">{t}</Typography>
              <Typography variant="body2" color="text.secondary">{d}</Typography>
            </Box>
            <Box sx={{ textAlign: 'center' }}><Switch defaultChecked={e} /></Box>
            <Box sx={{ textAlign: 'center' }}><Switch defaultChecked={p} /></Box>
          </Box>
        ))}
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
        <Button variant="contained" onClick={() => notify('Notification preferences saved.')}>Save preferences</Button>
      </Box>
    </Section>
  );
}

export default function Settings() {
  const [section, setSection] = useState('account');
  const content = {
    account: <AccountSection />,
    appearance: <AppearanceSection />,
    security: <SecuritySection />,
    notifications: <NotificationsSection />,
  };

  return (
    <>
      <PageHeader title="Settings" subtitle="Manage your account and preferences." breadcrumbs={[{ label: 'Home', to: '/dashboard' }, { label: 'Settings' }]} />
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 3 }}>
          <Card sx={{ p: 1.5, position: { md: 'sticky' }, top: { md: 92 } }}>
            <List disablePadding sx={{ display: { xs: 'flex', md: 'block' }, overflowX: 'auto' }}>
              {SECTIONS.map((s) => (
                <ListItemButton
                  key={s.id}
                  selected={section === s.id}
                  onClick={() => setSection(s.id)}
                  sx={{ mb: { md: 0.5 }, flex: 'none', '&.Mui-selected': { color: 'primary.main', '& .MuiListItemIcon-root': { color: 'primary.main' } } }}
                >
                  <ListItemIcon sx={{ minWidth: 40 }}>{s.icon}</ListItemIcon>
                  <ListItemText primary={s.label} slotProps={{ primary: { sx: { fontWeight: section === s.id ? 600 : 400, whiteSpace: { xs: 'nowrap', md: 'normal' } } } }} />
                </ListItemButton>
              ))}
            </List>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 9 }}>{content[section]}</Grid>
      </Grid>
    </>
  );
}
