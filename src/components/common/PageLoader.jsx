import Box from '@mui/material/Box';
import { LoaderMark } from './LoadingSpinner';

/** Inline loader used while lazy pages load. */
export default function PageLoader() {
  return (
    <Box sx={{ minHeight: '60vh', display: 'grid', placeItems: 'center' }}>
      <LoaderMark size={64} />
    </Box>
  );
}
