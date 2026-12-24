import React, { useState, useEffect, useMemo } from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
  Button,
  Chip,
  Skeleton,
  TextField,
  IconButton,
  TableSortLabel,
} from '@mui/material';
import { Refresh, KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import { format, parseISO, startOfMonth, endOfMonth, subMonths } from 'date-fns';
import { normsAPI } from '../services/api';
import { PageHeader } from '../components/ui/PageHeader';
import { CustomPagination } from '../components/admin/CustomPagination';
import { CoinBadge } from '../components/CurrencyDisplay';

// ── Types ──────────────────────────────────────────────────────────────────────

interface NormsEmployee {
  user_id: number;
  employee_id: string;
  fio: string;
  work_days: number;
  total_aei: number;
  aei_amount: number;
  total_prod: number;
  picking_amount: number;
  total_packing: number;
  packing_amount: number;
  total_amount: number;
}

interface EmployeeDetail {
  aei: {
    wcr_code: string;
    description: string;
    norm_type: string;
    total_aei: number;
    total_amount: number;
    operations_count: number;
    first_date: string;
    last_date: string;
  }[];
  picking: {
    wcr_code: string;
    description: string;
    participant_area: string;
    picking_type: string;
    rate: number | null;
    total_prod: number;
    total_amount: number;
    operations_count: number;
    first_date: string;
    last_date: string;
  }[];
}

// ── Helpers ────────────────────────────────────────────────────────────────────

const prevMonth = subMonths(new Date(), 1);
const MARCH_START = format(startOfMonth(prevMonth), 'yyyy-MM-dd');
const MARCH_END   = format(endOfMonth(prevMonth),   'yyyy-MM-dd');

const PICKING_TYPE_COLORS: Record<string, string> = {
  'Коробочная комплектация': 'var(--color-info)',
  'Штучная комплектация':    'var(--color-success)',
  'Упаковка':                'var(--color-gold)',
  'Штучн.компл.однострочн':  'var(--color-violet)',
};

const fmt = (n: number) => n.toLocaleString('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtInt = (n: number) => n.toLocaleString('ru-RU');

/** Сумма с монеткой «К» перед числом. */
const Money = ({ v }: { v: number }) => (
  <Box component="span" sx={{ display: 'inline-flex', alignItems: 'baseline' }}>
    <CoinBadge />
    {fmt(v)}
  </Box>
);

// ── Sub-components ─────────────────────────────────────────────────────────────

const HeaderCell = ({ children, sx = {}, sortDirection = false }: { children: React.ReactNode; sx?: object; sortDirection?: 'asc' | 'desc' | false }) => (
  <TableCell
    sortDirection={sortDirection}
    sx={{
      fontWeight: 600,
      fontSize: '0.75rem',
      color: 'var(--color-text-secondary)',
      backgroundColor: 'var(--color-bg-surface)',
      borderBottom: '1px solid var(--color-border)',
      whiteSpace: 'nowrap',
      py: 1.5,
      ...sx,
    }}
  >
    {children}
  </TableCell>
);

const SkeletonRows = ({ cols }: { cols: number }) => (
  <>
    {Array.from({ length: 8 }).map((_, i) => (
      <TableRow key={i}>
        {Array.from({ length: cols }).map((__, j) => (
          <TableCell key={j}>
            <Skeleton variant="text" />
          </TableCell>
        ))}
      </TableRow>
    ))}
  </>
);

const ExpandedEmployeeDetail = ({
  userId,
  startDate,
  endDate,
}: {
  userId: number;
  startDate: string;
  endDate: string;
}) => {
  const [detail, setDetail] = useState<EmployeeDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    normsAPI.getEmployeeDetail(userId, startDate, endDate)
      .then((r) => { if (!cancelled) setDetail(r.data); })
      .catch(() => { if (!cancelled) setError('Ошибка загрузки детализации'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [userId, startDate, endDate]);

  if (loading) return (
    <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
      {[1,2,3].map((i) => <Skeleton key={i} height={28} />)}
    </Box>
  );
  if (error) return <Alert severity="error" sx={{ m: 2 }}>{error}</Alert>;
  if (!detail || (detail.aei.length === 0 && detail.picking.length === 0)) {
    return <Box sx={{ p: 2, textAlign: 'center', color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>Нет данных за период</Box>;
  }

  return (
    <Box sx={{ px: 2.5, pb: 2, pt: 1 }}>
      {/* АЕИ-операции */}
      {detail.aei.length > 0 && (
        <Box sx={{ mb: 2 }}>
          <Typography sx={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-secondary)', mb: 1 }}>
            АЕИ-операции (блок 1)
          </Typography>
          {detail.aei.map((row) => (
            <Box
              key={row.wcr_code}
              sx={{
                display: 'flex', alignItems: 'center', gap: 1.5,
                px: 1.5, py: 0.75, mb: 0.5,
                borderRadius: 1.5,
                backgroundColor: 'var(--color-bg-elevated)',
                border: '1px solid var(--color-border)',
              }}
            >
              <Typography sx={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.78rem', minWidth: 90, color: 'var(--color-text-primary)' }}>
                {row.wcr_code}
              </Typography>
              <Typography sx={{ fontSize: '0.8rem', flex: 1, color: 'var(--color-text-primary)' }}>
                {row.description}
              </Typography>
              <Chip label={row.norm_type} size="small" sx={{ fontSize: '0.75rem', height: 18 }} />
              <Typography sx={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', minWidth: 70, textAlign: 'right' }}>
                {fmtInt(row.total_aei)} АЕИ
              </Typography>
              <Typography sx={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.8rem', minWidth: 90, textAlign: 'right', color: 'var(--color-success)' }}>
                <Money v={row.total_amount} />
              </Typography>
            </Box>
          ))}
        </Box>
      )}

      {/* Picking-операции */}
      {detail.picking.length > 0 && (
        <Box>
          <Typography sx={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-secondary)', mb: 1 }}>
            Комплектация (блок 2, АЕИ × ставка норм)
          </Typography>
          {detail.picking.map((row) => (
            <Box
              key={row.wcr_code}
              sx={{
                display: 'flex', alignItems: 'center', gap: 1.5,
                px: 1.5, py: 0.75, mb: 0.5,
                borderRadius: 1.5,
                backgroundColor: 'var(--color-bg-elevated)',
                border: '1px solid var(--color-info-muted)',
              }}
            >
              <Typography sx={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.78rem', minWidth: 90, color: 'var(--color-text-primary)' }}>
                {row.wcr_code}
              </Typography>
              <Typography sx={{ fontSize: '0.8rem', flex: 1 }}>
                {row.description}
              </Typography>
              <Chip
                label={row.participant_area}
                size="small"
                sx={{ fontSize: '0.75rem', height: 18, fontWeight: 700,
                  backgroundColor: 'var(--color-bg-surface)',
                  color: PICKING_TYPE_COLORS[row.picking_type] ?? 'var(--color-text-secondary)',
                }}
              />
              <Typography sx={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', minWidth: 80, textAlign: 'right' }}>
                {fmtInt(row.total_prod)} АЕИ
              </Typography>
              <Typography sx={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.8rem', minWidth: 90, textAlign: 'right', color: 'var(--color-info)' }}>
                <Money v={row.total_amount} />
              </Typography>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};

// ── NormsPage ──────────────────────────────────────────────────────────────────

const NormsPage = () => {
  const [employees, setEmployees] = useState<NormsEmployee[]>([]);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState<string | null>(null);
  const [startDate, setStartDate] = useState(MARCH_START);
  const [endDate, setEndDate]     = useState(MARCH_END);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  // Период, за который загружена таблица (поля дат могут уже отличаться)
  const [applied, setApplied]     = useState({ from: MARCH_START, to: MARCH_END });
  const [search, setSearch]       = useState('');
  const [page, setPage]           = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [sortBy, setSortBy]       = useState<keyof NormsEmployee>('total_amount');
  const [sortDir, setSortDir]     = useState<'asc' | 'desc'>('desc');

  const load = (s?: string, e?: string) => {
    const from = s ?? startDate;
    const to   = e ?? endDate;
    setLoading(true);
    setError(null);
    setExpandedId(null);
    normsAPI.getEmployees(from, to)
      .then((r) => { setEmployees(r.data); setApplied({ from, to }); setPage(0); })
      .catch(() => setError('Ошибка загрузки данных сотрудников'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);

  const filtered = useMemo(() => {
    if (!search) return employees;
    const q = search.toLowerCase();
    return employees.filter((e) =>
      e.fio.toLowerCase().includes(q) || e.employee_id.includes(q),
    );
  }, [employees, search]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      const av = a[sortBy] as number | string;
      const bv = b[sortBy] as number | string;
      if (typeof av === 'string') {
        const r = av.localeCompare(bv as string, 'ru');
        return sortDir === 'asc' ? r : -r;
      }
      return sortDir === 'asc' ? (av as number) - (bv as number) : (bv as number) - (av as number);
    });
  }, [filtered, sortBy, sortDir]);

  const handleSort = (col: keyof NormsEmployee) => {
    setPage(0);
    if (sortBy === col) { setSortDir((d) => d === 'asc' ? 'desc' : 'asc'); }
    else { setSortBy(col); setSortDir(col === 'fio' ? 'asc' : 'desc'); }
  };

  const sortHead = (col: keyof NormsEmployee, label: string, sx: object = { textAlign: 'right' }) => (
    <HeaderCell sx={sx} sortDirection={sortBy === col ? sortDir : false}>
      <TableSortLabel
        active={sortBy === col}
        direction={sortBy === col ? sortDir : col === 'fio' ? 'asc' : 'desc'}
        onClick={() => handleSort(col)}
      >
        {label}
      </TableSortLabel>
    </HeaderCell>
  );

  // Summary totals
  const totals = useMemo(() => ({
    employees: filtered.length,
    aei_amount:     filtered.reduce((s, e) => s + e.aei_amount, 0),
    picking_amount: filtered.reduce((s, e) => s + e.picking_amount, 0),
    packing_amount: filtered.reduce((s, e) => s + (e.packing_amount || 0), 0),
    total_amount:   filtered.reduce((s, e) => s + e.total_amount, 0),
  }), [filtered]);

  // Операции без типа сервер включает только в «Итого»: показываем их, чтобы состав сходился с суммой
  const untyped = totals.total_amount - totals.aei_amount - totals.picking_amount - totals.packing_amount;
  const parts = [
    { label: 'АЕИ', value: totals.aei_amount, color: 'var(--color-success)' },
    { label: 'Комплектация', value: totals.picking_amount, color: 'var(--color-info)' },
    { label: 'Упаковка', value: totals.packing_amount, color: 'var(--color-violet)' },
    ...(untyped >= 0.01 ? [{ label: 'Тип не указан', value: untyped, color: 'var(--color-text-secondary)' }] : []),
  ].map((p) => ({ ...p, share: totals.total_amount > 0 ? (p.value / totals.total_amount) * 100 : 0 }));
  const fmtDate = (d: string) => format(parseISO(d), 'dd.MM.yyyy');

  return (
    <Box sx={{ pb: { xs: '56px', md: 0 } }}>
      <PageHeader
        title="Сборщики"
      />

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

      {/* Summary */}
      {!loading && employees.length > 0 && (
        <Box sx={{ mb: 3, p: { xs: 2, md: 3 }, display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 5fr) minmax(0, 6fr)' }, gap: { xs: 2, md: 3 }, alignItems: 'center', backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 2 }}>
          <Box>
            <Typography sx={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
              Итого за {fmtDate(applied.from)} – {fmtDate(applied.to)}
            </Typography>
            <Typography component="div" sx={{ my: 0.5, fontSize: { xs: '1.625rem', sm: '2rem' }, fontWeight: 700, color: 'var(--color-gold)', fontFamily: 'var(--font-mono)', lineHeight: 1.3 }}>
              <Money v={totals.total_amount} />
            </Typography>
            <Typography sx={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
              Сотрудников: {totals.employees}
            </Typography>
          </Box>
          <Box>
            <Box aria-hidden sx={{ display: 'flex', gap: '2px', height: 10, mb: 1 }}>
              {parts.filter((p) => p.value > 0).map((p) => (
                <Box key={p.label} sx={{ flex: `${p.share} 0 0`, backgroundColor: p.color }} />
              ))}
            </Box>
            {parts.map((p) => (
              <Box key={p.label} sx={{ display: 'flex', alignItems: 'center', gap: 1, py: 0.5, fontSize: '0.875rem' }}>
                <Box aria-hidden sx={{ width: 10, height: 10, borderRadius: '2px', flexShrink: 0, backgroundColor: p.color }} />
                <Box component="span" sx={{ flex: 1 }}>{p.label}</Box>
                <Box component="span" sx={{ fontFamily: 'var(--font-mono)', fontWeight: 600, whiteSpace: 'nowrap' }}><Money v={p.value} /></Box>
                <Box component="span" sx={{ width: 40, textAlign: 'right', color: 'var(--color-text-secondary)' }}>{Math.round(p.share)}%</Box>
              </Box>
            ))}
          </Box>
        </Box>
      )}

      {/* Controls */}
      <Box
        sx={{
          display: 'flex',
          gap: 1.5,
          alignItems: { xs: 'stretch', sm: 'center' },
          flexDirection: { xs: 'column', sm: 'row' },
          flexWrap: 'wrap',
          mb: 2,
          p: 2,
          backgroundColor: 'var(--color-bg-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 2,
          boxShadow: '0 2px 10px rgba(15,17,40,0.04)',
        }}
      >
        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', flexWrap: 'wrap' }}>
          <TextField label="С" type="date" size="small" value={startDate}
            onChange={(e) => setStartDate(e.target.value)} InputLabelProps={{ shrink: true }} sx={{ width: { xs: '100%', sm: 150 } }} />
          <TextField label="По" type="date" size="small" value={endDate}
            onChange={(e) => setEndDate(e.target.value)} InputLabelProps={{ shrink: true }} sx={{ width: { xs: '100%', sm: 150 } }} />
        </Box>
        <Box sx={{ display: 'flex', gap: 1, ml: { xs: 0, sm: 'auto' } }}>
          <Button variant="contained" size="small" startIcon={<Refresh />} onClick={() => load()} disabled={loading}>
            Обновить
          </Button>
        </Box>
      </Box>

      {/* Search bar */}
      <Box sx={{ mb: 2 }}>
        <TextField
          fullWidth
          size="small"
          placeholder="Поиск по имени или ШК сотрудника..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(0); }}
          inputProps={{ 'aria-label': 'Поиск по имени или ШК сотрудника' }}
          sx={{
            '& .MuiInputBase-input::placeholder': { color: 'var(--color-text-muted)' },
            '& .MuiOutlinedInput-root': { backgroundColor: 'var(--color-bg-surface)' },
          }}
        />
        {search && !loading && (
          <Typography variant="caption" sx={{ mt: 0.75, display: 'block', color: 'var(--color-text-secondary)' }}>
            Найдено: {filtered.length} из {employees.length} сотрудников
          </Typography>
        )}
      </Box>

      <Box
        sx={{
          backgroundColor: 'var(--color-bg-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 2,
          overflow: 'hidden',
        }}
      >
        <Box sx={{ px: 3, pt: 2.5, pb: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1.5 }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600, color: 'var(--color-text-primary)', fontSize: '1rem' }}>
              Баланс по нормативам (АЕИ и комплектация)
            </Typography>
            {!loading && (
              <Typography variant="caption" sx={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-mono)' }}>
                Сотрудников: {filtered.length}
              </Typography>
            )}
          </Box>
          <Typography variant="caption" sx={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)' }}>
            {applied.from} — {applied.to}
          </Typography>
        </Box>

        <TableContainer sx={{ maxHeight: 'calc(100vh - 320px)' }}>
          <Table stickyHeader size="small" sx={{ '& .MuiTableCell-root.MuiTableCell-root': { px: 0.5, whiteSpace: 'nowrap' } }}>
            <TableHead>
              <TableRow>
                <HeaderCell sx={{ width: 40, p: '12px 8px' }}>{''}</HeaderCell>
                {sortHead('fio', 'Сотрудник', {})}
                {sortHead('work_days', 'Дней')}
                {sortHead('total_aei', 'АЕИ')}
                {sortHead('aei_amount', 'Сумма АЕИ')}
                {sortHead('total_prod', 'АЕИ компл.')}
                {sortHead('picking_amount', 'Сумма компл.')}
                {sortHead('total_packing', 'АЕИ упак.')}
                {sortHead('packing_amount', 'Сумма упак.')}
                {sortHead('total_amount', 'Итого', { textAlign: 'right', color: 'var(--color-gold)' })}
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <SkeletonRows cols={10} />
              ) : sorted.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={10} sx={{ textAlign: 'center', py: 4, color: 'var(--color-text-secondary)' }}>
                    {employees.length === 0 ? 'Нажмите «Обновить» для получения данных' : 'Ничего не найдено'}
                  </TableCell>
                </TableRow>
              ) : (
                sorted.slice(page * rowsPerPage, (page + 1) * rowsPerPage).map((emp) => (
                  <React.Fragment key={emp.user_id}>
                    <TableRow
                      onClick={() => setExpandedId(expandedId === emp.user_id ? null : emp.user_id)}
                      sx={{
                        cursor: 'pointer',
                        '&:hover': { backgroundColor: 'var(--color-red-muted)' },
                        ...(expandedId === emp.user_id && {
                          backgroundColor: 'var(--color-red-muted)',
                          '& .MuiTableCell-root': { borderBottom: 'none' },
                        }),
                      }}
                    >
                      <TableCell sx={{ textAlign: 'center', py: 0.5 }}>
                        <IconButton
                          size="small"
                          aria-expanded={expandedId === emp.user_id}
                          aria-label={`Операции сотрудника ${emp.fio}`}
                          sx={{ color: 'var(--color-text-secondary)', p: 0.25 }}
                          onClick={(e) => { e.stopPropagation(); setExpandedId(expandedId === emp.user_id ? null : emp.user_id); }}
                        >
                          {expandedId === emp.user_id ? <KeyboardArrowUp fontSize="small" /> : <KeyboardArrowDown fontSize="small" />}
                        </IconButton>
                      </TableCell>
                      <TableCell>
                        <Typography sx={{ fontSize: '0.85rem', fontWeight: 600, whiteSpace: 'normal', minWidth: 140, color: 'var(--color-text-primary)' }}>
                          {emp.fio}
                        </Typography>
                        <Typography sx={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-mono)' }}>
                          ШК: {emp.employee_id}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>{emp.work_days}</TableCell>
                      <TableCell sx={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>
                        {emp.total_aei > 0 ? fmtInt(emp.total_aei) : '—'}
                      </TableCell>
                      <TableCell sx={{ textAlign: 'right', fontFamily: 'var(--font-mono)', color: 'var(--color-success)', fontWeight: emp.aei_amount > 0 ? 700 : 400 }}>
                        {emp.aei_amount > 0 ? <Money v={emp.aei_amount} /> : '—'}
                      </TableCell>
                      <TableCell sx={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>
                        {emp.total_prod > 0 ? fmtInt(emp.total_prod) : '—'}
                      </TableCell>
                      <TableCell sx={{ textAlign: 'right', fontFamily: 'var(--font-mono)', color: 'var(--color-info)', fontWeight: emp.picking_amount > 0 ? 700 : 400 }}>
                        {emp.picking_amount > 0 ? <Money v={emp.picking_amount} /> : '—'}
                      </TableCell>
                      <TableCell sx={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>
                        {emp.total_packing > 0 ? fmtInt(emp.total_packing) : '—'}
                      </TableCell>
                      <TableCell sx={{ textAlign: 'right', fontFamily: 'var(--font-mono)', color: 'var(--color-violet)', fontWeight: emp.packing_amount > 0 ? 700 : 400 }}>
                        {emp.packing_amount > 0 ? <Money v={emp.packing_amount} /> : '—'}
                      </TableCell>
                      <TableCell sx={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                        <Money v={emp.total_amount} />
                      </TableCell>
                    </TableRow>
                    {expandedId === emp.user_id && (
                      <TableRow>
                        <TableCell colSpan={10} sx={{ p: 0, border: 'none' }}>
                          <Box sx={{
                            backgroundColor: 'var(--color-red-muted)',
                            borderBottom: '2px solid var(--color-red-subtle)',
                            borderLeft: '3px solid var(--color-red)',
                            pb: 1
                          }}>
                            <Box sx={{ px: 2.5, pt: 2, pb: 0.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                              <Typography sx={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-text-muted)' }}>
                                Операции · {emp.fio}
                              </Typography>
                            </Box>
                            <ExpandedEmployeeDetail
                              userId={emp.user_id}
                              startDate={applied.from}
                              endDate={applied.to}
                            />
                          </Box>
                        </TableCell>
                      </TableRow>
                    )}
                  </React.Fragment>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
        {!loading && sorted.length > 0 && (
          <CustomPagination
            count={sorted.length}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={setPage}
            onRowsPerPageChange={setRowsPerPage}
          />
        )}
      </Box>
    </Box>
  );
};

export default NormsPage;
