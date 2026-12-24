import { useState } from 'react';
import { Box, Chip, IconButton, TextField, Tooltip, Typography } from '@mui/material';
import { FirstPage, LastPage, NavigateBefore, NavigateNext } from '@mui/icons-material';

interface PaginationProps {
  count: number;
  page: number;
  rowsPerPage: number;
  onPageChange: (p: number) => void;
  onRowsPerPageChange: (rpp: number) => void;
}

export const CustomPagination = ({
  count,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
}: PaginationProps) => {
  const [jumpVal, setJumpVal] = useState('');
  const totalPages = Math.max(1, Math.ceil(count / rowsPerPage));
  const from = count === 0 ? 0 : page * rowsPerPage + 1;
  const to = Math.min((page + 1) * rowsPerPage, count);

  const handleJump = () => {
    const p = parseInt(jumpVal, 10) - 1;
    if (!isNaN(p) && p >= 0 && p < totalPages) onPageChange(p);
    setJumpVal('');
  };

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 1,
        px: 2,
        py: 1.25,
        borderTop: '1px solid var(--color-border)',
        backgroundColor: 'var(--color-bg-elevated)',
      }}
    >
      {/* Range info + rows per page */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Typography variant="body2" sx={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', whiteSpace: 'nowrap' }}>
          {from}–{to} из {count}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          {[10, 25, 50, 100].map((rpp) => (
            <Chip
              key={rpp}
              label={rpp}
              aria-label={`Строк на странице: ${rpp}`}
              aria-pressed={rowsPerPage === rpp}
              size="small"
              onClick={() => { onRowsPerPageChange(rpp); onPageChange(0); }}
              variant={rowsPerPage === rpp ? 'filled' : 'outlined'}
              color={rowsPerPage === rpp ? 'primary' : 'default'}
              sx={{ fontSize: '0.75rem', height: 24, cursor: 'pointer' }}
            />
          ))}
        </Box>
      </Box>

      {/* Navigation controls */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <Tooltip title="Первая страница">
          <span>
            <IconButton size="small" aria-label="Первая страница" disabled={page === 0} onClick={() => onPageChange(0)}>
              <FirstPage fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>
        <Tooltip title="Назад">
          <span>
            <IconButton size="small" aria-label="Предыдущая страница" disabled={page === 0} onClick={() => onPageChange(page - 1)}>
              <NavigateBefore fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>

        {/* Page indicator */}
        <Typography sx={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', px: 1, whiteSpace: 'nowrap' }}>
          {page + 1} / {totalPages}
        </Typography>

        <Tooltip title="Вперёд">
          <span>
            <IconButton size="small" aria-label="Следующая страница" disabled={page >= totalPages - 1} onClick={() => onPageChange(page + 1)}>
              <NavigateNext fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>
        <Tooltip title="Последняя страница">
          <span>
            <IconButton size="small" aria-label="Последняя страница" disabled={page >= totalPages - 1} onClick={() => onPageChange(totalPages - 1)}>
              <LastPage fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>

        {/* Jump to page */}
        {totalPages > 5 && (
          <TextField
            size="small"
            value={jumpVal}
            onChange={(e) => setJumpVal(e.target.value.replace(/\D/g, ''))}
            onKeyDown={(e) => e.key === 'Enter' && handleJump()}
            onBlur={handleJump}
            placeholder="Стр."
            inputProps={{ 'aria-label': 'Перейти на страницу', inputMode: 'numeric' }}
            sx={{
              ml: 0.5,
              width: 60,
              '& .MuiInputBase-input': {
                fontSize: '0.8125rem',
                textAlign: 'center',
                py: 0.5,
                px: 1,
              },
            }}
          />
        )}
      </Box>
    </Box>
  );
};
