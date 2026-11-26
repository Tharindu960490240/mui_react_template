import { useState } from 'react';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import RadioGroup from '@mui/material/RadioGroup';
import Radio from '@mui/material/Radio';
import Switch from '@mui/material/Switch';
import Slider from '@mui/material/Slider';
import Autocomplete from '@mui/material/Autocomplete';
import Chip from '@mui/material/Chip';
import InputAdornment from '@mui/material/InputAdornment';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Typography from '@mui/material/Typography';
import Rating from '@mui/material/Rating';
import Alert from '@mui/material/Alert';
import CloudUploadOutlined from '@mui/icons-material/CloudUploadOutlined';
import { alpha } from '@mui/material/styles';
import PageHeader from '@/components/common/PageHeader';
import { SectionCard } from '@/components/common/misc';
import PasswordField from '@/components/common/PasswordField';
import PasswordStrength from '@/components/common/PasswordStrength';
import { useNotify } from '@/context/NotificationContext';
import { useLoader } from '@/context/LoaderContext';

const skills = ['React', 'TypeScript', 'Node.js', 'GraphQL', 'Figma', 'Python', 'AWS', 'Docker'];
const STEPS = ['Account', 'Company', 'Review'];

function WizardForm() {
  const [active, setActive] = useState(0);
  const [data, setData] = useState({ email: '', company: '', size: '1-10' });
  const notify = useNotify();

  return (
    <SectionCard title="Multi-step form" subheader="Stepper with per-step content">
      <Stepper activeStep={active} sx={{ mb: 4 }}>
        {STEPS.map((s) => (
          <Step key={s}>
            <StepLabel>{s}</StepLabel>
          </Step>
        ))}
      </Stepper>
      <Box sx={{ minHeight: 140 }}>
        {active === 0 && <TextField fullWidth label="Work email" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} />}
        {active === 1 && (
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 7 }}>
              <TextField fullWidth label="Company name" value={data.company} onChange={(e) => setData({ ...data, company: e.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, sm: 5 }}>
              <TextField select fullWidth label="Team size" value={data.size} onChange={(e) => setData({ ...data, size: e.target.value })}>
                {['1-10', '11-50', '51-200', '200+'].map((s) => (
                  <MenuItem key={s} value={s}>
                    {s}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
        )}
        {active === 2 && (
          <Alert severity="info">
            <b>{data.email || 'no email'}</b> at <b>{data.company || 'no company'}</b> ({data.size} people). Looks good?
          </Alert>
        )}
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
        <Button disabled={active === 0} color="inherit" onClick={() => setActive((a) => a - 1)}>
          Back
        </Button>
        <Button
          variant="contained"
          onClick={() => {
            if (active === STEPS.length - 1) {
              notify('Workspace created!', 'success');
              setActive(0);
            } else setActive((a) => a + 1);
          }}
        >
          {active === STEPS.length - 1 ? 'Finish' : 'Continue'}
        </Button>
      </Box>
    </SectionCard>
  );
}

export default function FormsPage() {
  const notify = useNotify();
  const { withLoader } = useLoader();
  const [password, setPassword] = useState('');
  const [budget, setBudget] = useState([2000, 6000]);
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await withLoader(new Promise((r) => setTimeout(r, 1200)), 'Submitting');
    notify('Form submitted successfully.', 'success', { title: 'Thanks!' });
  };

  return (
    <>
      <PageHeader
        title="Forms"
        subtitle="Every input you need, styled consistently."
        breadcrumbs={[{ label: 'Home', to: '/dashboard' }, { label: 'UI' }, { label: 'Forms' }]}
      />
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 7 }}>
          <SectionCard title="Project request" subheader="Text, select, autocomplete, slider, upload">
            <Box component="form" onSubmit={handleSubmit}>
              <Grid container spacing={2.5}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth required label="First name" defaultValue="Olivia" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth required label="Last name" defaultValue="Bennett" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth label="Email" type="email" placeholder="you@company.com" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField select fullWidth label="Project type" defaultValue="web">
                    <MenuItem value="web">Web application</MenuItem>
                    <MenuItem value="mobile">Mobile app</MenuItem>
                    <MenuItem value="design">Design system</MenuItem>
                  </TextField>
                </Grid>
                <Grid size={12}>
                  <Autocomplete
                    multiple
                    options={skills}
                    defaultValue={['React', 'Figma']}
                    renderValue={(value, getItemProps) =>
                      value.map((option, index) => {
                        const { key, ...itemProps } = getItemProps({ index });
                        return <Chip key={key} size="small" label={option} {...itemProps} />;
                      })
                    }
                    renderInput={(params) => <TextField {...params} label="Skills needed" placeholder="Add skill" />}
                  />
                </Grid>
                <Grid size={12}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Budget: ${budget[0].toLocaleString()} – ${budget[1].toLocaleString()}
                  </Typography>
                  <Slider value={budget} onChange={(_, v) => setBudget(v)} min={500} max={10000} step={250} valueLabelDisplay="auto" sx={{ mx: 1, width: 'calc(100% - 16px)' }} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth label="Hourly rate" type="number" defaultValue={85} slotProps={{ input: { startAdornment: <InputAdornment position="start">$</InputAdornment> } }} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth label="Start date" type="date" defaultValue="2026-12-01" slotProps={{ inputLabel: { shrink: true } }} />
                </Grid>
                <Grid size={12}>
                  <TextField fullWidth multiline minRows={4} label="Project details" placeholder="Tell us about your goals…" helperText="Markdown is supported" />
                </Grid>
                <Grid size={12}>
                  <Box
                    component="label"
                    sx={(t) => ({
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 1,
                      p: 4,
                      borderRadius: '14px',
                      border: 2,
                      borderStyle: 'dashed',
                      borderColor: 'divider',
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'all .2s',
                      '&:hover': { borderColor: 'primary.main', bgcolor: alpha(t.palette.primary.main, 0.04) },
                    })}
                  >
                    <CloudUploadOutlined color="primary" sx={{ fontSize: 40 }} />
                    <Typography variant="subtitle2">{file ? file.name : 'Click to upload or drag a file here'}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      PDF, PNG or JPG up to 10 MB
                    </Typography>
                    <input hidden type="file" onChange={(e) => setFile(e.target.files?.[0])} />
                  </Box>
                </Grid>
                <Grid size={12}>
                  <FormControlLabel control={<Checkbox defaultChecked />} label="I agree to the terms and privacy policy" />
                </Grid>
                <Grid size={12} sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end' }}>
                  <Button color="inherit" type="reset">
                    Reset
                  </Button>
                  <Button variant="contained" type="submit">
                    Submit request
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, lg: 5 }}>
          <Box sx={{ display: 'grid', gap: 3 }}>
            <SectionCard title="Password with strength check" subheader="Live rules checklist">
              <PasswordField label="Create password" value={password} onChange={(e) => setPassword(e.target.value)} sx={{ mb: 2 }} autoComplete="new-password" />
              <PasswordStrength value={password} compact />
            </SectionCard>

            <SectionCard title="Choices" subheader="Radio, checkbox, switch, rating">
              <FormControl sx={{ mb: 2 }}>
                <FormLabel>Plan</FormLabel>
                <RadioGroup row defaultValue="pro">
                  <FormControlLabel value="free" control={<Radio />} label="Free" />
                  <FormControlLabel value="pro" control={<Radio />} label="Pro" />
                  <FormControlLabel value="team" control={<Radio />} label="Team" />
                </RadioGroup>
              </FormControl>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <FormControlLabel control={<Switch defaultChecked />} label="Email notifications" />
                <FormControlLabel control={<Switch />} label="SMS alerts" />
                <FormControlLabel control={<Checkbox defaultChecked />} label="Weekly digest" />
              </Box>
              <Box sx={{ mt: 2 }}>
                <FormLabel>How was your experience?</FormLabel>
                <Box>
                  <Rating defaultValue={4} size="large" />
                </Box>
              </Box>
            </SectionCard>
          </Box>
        </Grid>

        <Grid size={12}>
          <WizardForm />
        </Grid>
      </Grid>
    </>
  );
}
