import { useMemo, useState } from 'react';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import Pagination from '@mui/material/Pagination';
import AddRounded from '@mui/icons-material/AddRounded';
import GridViewRounded from '@mui/icons-material/GridViewRounded';
import ViewListRounded from '@mui/icons-material/ViewListRounded';
import PageHeader from '@/components/common/PageHeader';
import { SearchField, EmptyState } from '@/components/common/misc';
import StatusChip from '@/components/common/StatusChip';
import DataTable from '@/components/data/DataTable';
import ProductCard from './ProductCard';
import { products } from '@/data/mock';
import { useNotify } from '@/context/NotificationContext';
import { formatCurrency } from '@/utils/format';

const PER_PAGE = 8;

export default function Products() {
  const notify = useNotify();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('popular');
  const [view, setView] = useState('grid');
  const [page, setPage] = useState(1);
  const [favourites, setFavourites] = useState([2, 5]);

  const categories = ['All', ...new Set(products.map((p) => p.category))];

  const list = useMemo(() => {
    const filtered = products.filter(
      (p) => (category === 'All' || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase()),
    );
    const sorters = {
      popular: (a, b) => b.sales - a.sales,
      priceAsc: (a, b) => a.price - b.price,
      priceDesc: (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating,
    };
    return filtered.sort(sorters[sort]);
  }, [query, category, sort]);

  const pages = Math.ceil(list.length / PER_PAGE);
  const visible = list.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const toggleFav = (id) => setFavourites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  return (
    <>
      <PageHeader
        title="Products"
        subtitle={`${products.length} products across ${categories.length - 1} categories`}
        breadcrumbs={[{ label: 'Home', to: '/dashboard' }, { label: 'Products' }]}
        actions={
          <Button variant="contained" startIcon={<AddRounded />} onClick={() => notify('Product form coming soon — wire it to your API.', 'info')}>
            Add product
          </Button>
        }
      />

      <Card sx={{ p: 2.5, mb: 3 }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center' }}>
          <SearchField placeholder="Search products" value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} />
          <TextField select size="small" label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)} sx={{ minWidth: 180 }}>
            <MenuItem value="popular">Most popular</MenuItem>
            <MenuItem value="rating">Top rated</MenuItem>
            <MenuItem value="priceAsc">Price: low to high</MenuItem>
            <MenuItem value="priceDesc">Price: high to low</MenuItem>
          </TextField>
          <Box sx={{ flex: 1 }} />
          <ToggleButtonGroup size="small" exclusive value={view} onChange={(_, v) => v && setView(v)}>
            <ToggleButton value="grid" aria-label="Grid view">
              <GridViewRounded fontSize="small" />
            </ToggleButton>
            <ToggleButton value="list" aria-label="List view">
              <ViewListRounded fontSize="small" />
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 2 }}>
          {categories.map((c) => (
            <Chip
              key={c}
              label={c}
              clickable
              color={category === c ? 'primary' : 'default'}
              variant={category === c ? 'filled' : 'outlined'}
              onClick={() => { setCategory(c); setPage(1); }}
            />
          ))}
        </Box>
      </Card>

      {list.length === 0 && (
        <Card>
          <EmptyState title="No products match" description="Try another search term or category." action={<Button onClick={() => { setQuery(''); setCategory('All'); }}>Clear filters</Button>} />
        </Card>
      )}

      {list.length > 0 && view === 'grid' && (
        <>
          <Grid container spacing={3}>
            {visible.map((p) => (
              <Grid key={p.id} size={{ xs: 12, sm: 6, md: 4, xl: 3 }}>
                <ProductCard
                  product={p}
                  favourite={favourites.includes(p.id)}
                  onFavourite={() => toggleFav(p.id)}
                  onAdd={() => notify(`${p.name} added to cart`, 'success', { title: 'Added to cart' })}
                />
              </Grid>
            ))}
          </Grid>
          {pages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Pagination count={pages} page={page} onChange={(_, p) => setPage(p)} color="primary" shape="rounded" />
            </Box>
          )}
        </>
      )}

      {list.length > 0 && view === 'list' && (
        <Card>
          <DataTable
            rows={list}
            columns={[
              { field: 'name', headerName: 'Product', render: (p) => (
                <Box>
                  <Typography variant="subtitle2">{p.name}</Typography>
                  <Typography variant="caption" color="text.secondary">{p.sku}</Typography>
                </Box>
              ) },
              { field: 'category', headerName: 'Category' },
              { field: 'price', headerName: 'Price', align: 'right', render: (p) => formatCurrency(p.price) },
              { field: 'stock', headerName: 'Stock', align: 'right' },
              { field: 'sales', headerName: 'Sold', align: 'right', hide: 'md' },
              { field: 'status', headerName: 'Status', render: (p) => <StatusChip status={p.status} /> },
            ]}
          />
        </Card>
      )}
    </>
  );
}
