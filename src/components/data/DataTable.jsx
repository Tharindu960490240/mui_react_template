import { useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TablePagination from '@mui/material/TablePagination';
import TableSortLabel from '@mui/material/TableSortLabel';
import Checkbox from '@mui/material/Checkbox';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import Toolbar from '@mui/material/Toolbar';
import { alpha } from '@mui/material/styles';
import { EmptyState } from '@/components/common/misc';

function compare(a, b, field) {
  const x = a[field];
  const y = b[field];
  if (typeof x === 'number' && typeof y === 'number') return x - y;
  return String(x).localeCompare(String(y));
}

/**
 * Reusable table: sorting, pagination, row selection, loading skeleton, empty state.
 *
 * columns: [{ field, headerName, render?: (row) => node, sortable?: bool, align?, width?, hide?: 'sm'|'md' }]
 * Filtering lives in the page (pass already-filtered rows) so the table stays generic.
 */
export default function DataTable({
  columns,
  rows = [],
  loading = false,
  selectable = false,
  onRowClick,
  bulkActions,
  initialSort = { field: null, direction: 'asc' },
  rowsPerPageOptions = [5, 10, 25],
  defaultRowsPerPage = 10,
  getRowId = (r) => r.id,
  emptyTitle = 'No results found',
  emptyDescription = 'Try adjusting your search or filters.',
}) {
  const [sort, setSort] = useState(initialSort);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(defaultRowsPerPage);
  const [selected, setSelected] = useState([]);

  const sorted = useMemo(() => {
    if (!sort.field) return rows;
    const s = [...rows].sort((a, b) => compare(a, b, sort.field));
    return sort.direction === 'desc' ? s.reverse() : s;
  }, [rows, sort]);

  const safePage = Math.min(page, Math.max(0, Math.ceil(sorted.length / rowsPerPage) - 1));
  const visible = sorted.slice(safePage * rowsPerPage, safePage * rowsPerPage + rowsPerPage);

  const toggleSort = (field) =>
    setSort((s) => ({ field, direction: s.field === field && s.direction === 'asc' ? 'desc' : 'asc' }));

  const allIds = rows.map(getRowId);
  const allSelected = allIds.length > 0 && selected.length === allIds.length;
  const toggleAll = () => setSelected(allSelected ? [] : allIds);
  const toggleOne = (id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const hideSx = (hide) => (hide ? { display: { xs: 'none', [hide]: 'table-cell' } } : {});

  return (
    <Box>
      {selectable && selected.length > 0 && (
        <Toolbar
          sx={(t) => ({
            minHeight: '52px !important',
            px: 2,
            gap: 2,
            bgcolor: alpha(t.palette.primary.main, 0.08),
            borderBottom: 1,
            borderColor: 'divider',
          })}
        >
          <Typography variant="subtitle2" color="primary" sx={{ flex: 1 }}>
            {selected.length} selected
          </Typography>
          {bulkActions?.(selected, () => setSelected([]))}
        </Toolbar>
      )}

      <TableContainer>
        <Table sx={{ minWidth: 640 }}>
          <TableHead>
            <TableRow>
              {selectable && (
                <TableCell padding="checkbox">
                  <Checkbox
                    size="small"
                    checked={allSelected}
                    indeterminate={selected.length > 0 && !allSelected}
                    onChange={toggleAll}
                    slotProps={{ input: { 'aria-label': 'Select all rows' } }}
                  />
                </TableCell>
              )}
              {columns.map((col) => (
                <TableCell
                  key={col.field}
                  align={col.align}
                  sx={{ width: col.width, whiteSpace: 'nowrap', ...hideSx(col.hide) }}
                  sortDirection={sort.field === col.field ? sort.direction : false}
                >
                  {col.sortable === false ? (
                    col.headerName
                  ) : (
                    <TableSortLabel
                      active={sort.field === col.field}
                      direction={sort.field === col.field ? sort.direction : 'asc'}
                      onClick={() => toggleSort(col.field)}
                    >
                      {col.headerName}
                    </TableSortLabel>
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {loading &&
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  {selectable && <TableCell padding="checkbox" />}
                  {columns.map((c) => (
                    <TableCell key={c.field} sx={hideSx(c.hide)}>
                      <Skeleton variant="text" width={c.render ? '70%' : '50%'} />
                    </TableCell>
                  ))}
                </TableRow>
              ))}

            {!loading &&
              visible.map((row) => {
                const id = getRowId(row);
                const isSelected = selected.includes(id);
                return (
                  <TableRow
                    key={id}
                    hover
                    selected={isSelected}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    sx={{ cursor: onRowClick ? 'pointer' : 'default' }}
                  >
                    {selectable && (
                      <TableCell padding="checkbox" onClick={(e) => e.stopPropagation()}>
                        <Checkbox size="small" checked={isSelected} onChange={() => toggleOne(id)} />
                      </TableCell>
                    )}
                    {columns.map((col) => (
                      <TableCell key={col.field} align={col.align} sx={hideSx(col.hide)}>
                        {col.render ? col.render(row) : row[col.field]}
                      </TableCell>
                    ))}
                  </TableRow>
                );
              })}

            {!loading && rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={columns.length + (selectable ? 1 : 0)} sx={{ border: 0 }}>
                  <EmptyState title={emptyTitle} description={emptyDescription} />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {rows.length > 0 && (
        <TablePagination
          component="div"
          count={rows.length}
          page={safePage}
          onPageChange={(_, p) => setPage(p)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(Number(e.target.value));
            setPage(0);
          }}
          rowsPerPageOptions={rowsPerPageOptions}
          sx={{ borderTop: 1, borderColor: 'divider' }}
        />
      )}
    </Box>
  );
}
