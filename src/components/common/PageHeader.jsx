import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import { Link as RouterLink } from 'react-router-dom';

/**
 * Page title + breadcrumbs + optional actions on the right.
 * <PageHeader title="Users" breadcrumbs={[{label:'Home', to:'/'}, {label:'Users'}]} actions={<Button/>} />
 */
export default function PageHeader({ title, subtitle, breadcrumbs = [], actions }) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: { xs: 'flex-start', sm: 'flex-end' },
        justifyContent: 'space-between',
        gap: 2,
        mb: 4,
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        {breadcrumbs.length > 0 && (
          <Breadcrumbs sx={{ mb: 1, '& .MuiBreadcrumbs-li': { fontSize: 13 } }}>
            {breadcrumbs.map((b, i) =>
              b.to && i < breadcrumbs.length - 1 ? (
                <Link key={b.label} component={RouterLink} to={b.to} underline="hover" color="text.secondary">
                  {b.label}
                </Link>
              ) : (
                <Typography key={b.label} variant="body2" color="text.primary" sx={{ fontSize: 13 }}>
                  {b.label}
                </Typography>
              ),
            )}
          </Breadcrumbs>
        )}
        <Typography variant="h4" component="h1">
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>
            {subtitle}
          </Typography>
        )}
      </Box>
      {actions && <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>{actions}</Box>}
    </Box>
  );
}
