import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Rating from '@mui/material/Rating';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import { alpha } from '@mui/material/styles';
import FavoriteBorderRounded from '@mui/icons-material/FavoriteBorderRounded';
import FavoriteRounded from '@mui/icons-material/FavoriteRounded';
import AddShoppingCartRounded from '@mui/icons-material/AddShoppingCartRounded';
import HeadphonesRounded from '@mui/icons-material/HeadphonesRounded';
import WatchRounded from '@mui/icons-material/WatchRounded';
import ChairRounded from '@mui/icons-material/ChairRounded';
import KeyboardRounded from '@mui/icons-material/KeyboardRounded';
import HomeRounded from '@mui/icons-material/HomeRounded';
import BackpackRounded from '@mui/icons-material/BackpackRounded';
import StatusChip from '@/components/common/StatusChip';
import { formatCurrency } from '@/utils/format';

const categoryIcon = {
  Audio: HeadphonesRounded,
  Wearables: WatchRounded,
  Furniture: ChairRounded,
  Computing: KeyboardRounded,
  Home: HomeRounded,
  Accessories: BackpackRounded,
};

/** Product tile. Uses an icon illustration so the template has no image dependencies. */
export default function ProductCard({ product, favourite, onFavourite, onAdd }) {
  const Icon = categoryIcon[product.category] ?? BackpackRounded;
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform .2s ease, box-shadow .2s ease',
        '&:hover': { transform: 'translateY(-4px)', boxShadow: (t) => t.customShadows.dropdown },
      }}
    >
      <Box
        sx={{
          position: 'relative',
          height: 180,
          display: 'grid',
          placeItems: 'center',
          background: `radial-gradient(circle at 30% 20%, ${alpha(product.color, 0.28)}, ${alpha(product.color, 0.08)} 70%)`,
        }}
      >
        <Icon sx={{ fontSize: 84, color: product.color, filter: `drop-shadow(0 8px 16px ${alpha(product.color, 0.35)})` }} />
        <Box sx={{ position: 'absolute', top: 12, left: 12 }}>
          <StatusChip status={product.status} />
        </Box>
        <Tooltip title={favourite ? 'Remove from wishlist' : 'Add to wishlist'}>
          <IconButton
            onClick={onFavourite}
            sx={{ position: 'absolute', top: 8, right: 8, bgcolor: 'background.paper', '&:hover': { bgcolor: 'background.paper' } }}
            size="small"
          >
            {favourite ? <FavoriteRounded fontSize="small" color="error" /> : <FavoriteBorderRounded fontSize="small" />}
          </IconButton>
        </Tooltip>
      </Box>
      <Box sx={{ p: 2.5, display: 'flex', flexDirection: 'column', flex: 1 }}>
        <Typography variant="caption" color="text.secondary">
          {product.category} · {product.sku}
        </Typography>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mt: 0.25 }} noWrap>
          {product.name}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mt: 0.5 }}>
          <Rating value={product.rating} precision={0.1} size="small" readOnly />
          <Typography variant="caption" color="text.secondary">
            ({product.reviews})
          </Typography>
        </Box>
        <Box sx={{ flex: 1 }} />
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 2 }}>
          <Typography variant="h6">{formatCurrency(product.price)}</Typography>
          <Button size="small" variant="contained" startIcon={<AddShoppingCartRounded />} disabled={product.stock === 0} onClick={onAdd}>
            Add
          </Button>
        </Box>
      </Box>
    </Card>
  );
}
