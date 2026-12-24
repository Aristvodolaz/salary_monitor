import { createTheme, alpha } from '@mui/material/styles';

// ── Brand Tokens (same in both themes) ────────────────────────────────────────
const BRAND_TOKENS = {
  red:         '#E31E24',
  redDim:      '#B71C1C',
  // gold differs per theme (darker on light bg for WCAG contrast)
  success: '#10B981',
  error:   '#EF4444',
  fontDisplay: '"Onest Variable", "Onest", "Segoe UI", Arial, sans-serif',
  fontMono:    '"JetBrains Mono Variable", "JetBrains Mono", "Fira Code", monospace',
};

// ── Dark Mode Tokens ───────────────────────────────────────────────────────────
const DARK_TOKENS = {
  bgBase:        '#0A0D14',
  bgSurface:     '#121520',
  bgElevated:    '#1A1F2E',
  bgHover:       '#1F2538',
  border:        '#252A3D',
  borderHover:   '#343B58',
  textPrimary:   '#EEF0F8',
  textSecondary: '#A3A9C6',
  textMuted:     '#8F95B5',
  textDisabled:  '#2A2F45',
  gold:          '#F59E0B',
  goldDim:       '#B45309',
  // Цвета для текста: контраст не ниже 4.5:1 на всех фонах темы
  redText:       '#FF6B6E',
  errorText:     '#F87171',
  successText:   '#34D399',
  infoText:      '#60A5FA',
  violetText:    '#A78BFA',
};

// ── Light Mode Tokens ──────────────────────────────────────────────────────────
const LIGHT_TOKENS = {
  bgBase:        '#F2F4FB',
  bgSurface:     '#FFFFFF',
  bgElevated:    '#EEF0FA',
  bgHover:       '#E8EAF6',
  border:        '#D8DBEF',
  borderHover:   '#B0B4D0',
  textPrimary:   '#0F1128',
  textSecondary: '#4B4E75',
  textMuted:     '#5F6588',
  textDisabled:  '#C0C4DC',
  gold:          '#92400E',
  goldDim:       '#78350F',
  redText:       '#B91C1C',
  errorText:     '#B91C1C',
  successText:   '#065F46',
  infoText:      '#1D4ED8',
  violetText:    '#6D28D9',
};

// ── Backwards-compatible TOKENS export (dark + brand) ─────────────────────────
export const TOKENS = {
  ...BRAND_TOKENS,
  ...DARK_TOKENS,
};

// ── TypeScript Module Augmentation ────────────────────────────────────────────
declare module '@mui/material/styles' {
  interface Palette {
    gold: { main: string; light: string; dark: string; contrastText: string };
    surface: { default: string; elevated: string; hover: string };
  }
  interface PaletteOptions {
    gold?: { main: string; light: string; dark: string; contrastText: string };
    surface?: { default: string; elevated: string; hover: string };
  }
  interface TypographyVariants {
    mono: React.CSSProperties;
    label: React.CSSProperties;
  }
  interface TypographyVariantsOptions {
    mono?: React.CSSProperties;
    label?: React.CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    mono: true;
    label: true;
  }
}

// Минимальная зона нажатия на телефонах и планшетах
const TOUCH_TARGET = {
  '@media (pointer: coarse), (max-width: 899.95px)': { minWidth: 44, minHeight: 44 },
};

// ── Theme Factory ──────────────────────────────────────────────────────────────
export function createAppTheme(mode: 'light' | 'dark') {
  const t = mode === 'dark' ? DARK_TOKENS : LIGHT_TOKENS;
  const b = BRAND_TOKENS;
  const isDark = mode === 'dark';

  return createTheme({
    palette: {
      mode,
      primary: {
        main:         b.red,
        light:        '#FF5252',
        dark:         b.redDim,
        contrastText: '#FFFFFF',
      },
      secondary: {
        main:         t.gold,
        light:        '#FCD34D',
        dark:         t.goldDim,
        contrastText: isDark ? '#0A0D14' : '#FFFFFF',
      },
      gold: {
        main:         t.gold,
        light:        '#FCD34D',
        dark:         t.goldDim,
        contrastText: isDark ? '#0A0D14' : '#FFFFFF',
      },
      success: {
        main:  t.successText,
        light: isDark ? '#6EE7B7' : '#059669',
        dark:  isDark ? '#059669' : '#064E3B',
      },
      warning: {
        main:  t.gold,
        light: '#FCD34D',
        dark:  t.goldDim,
      },
      error: {
        main:  t.errorText,
        light: '#F87171',
        dark:  isDark ? '#DC2626' : '#991B1B',
      },
      info: {
        main:  t.infoText,
        light: '#60A5FA',
        dark:  isDark ? '#2563EB' : '#1E3A8A',
      },
      surface: {
        default:  t.bgSurface,
        elevated: t.bgElevated,
        hover:    t.bgHover,
      },
      background: {
        default: t.bgBase,
        paper:   t.bgSurface,
      },
      text: {
        primary:   t.textPrimary,
        secondary: t.textSecondary,
        disabled:  t.textDisabled,
      },
      divider: t.border,
    },

    typography: {
      fontFamily: b.fontDisplay,
      h1: { fontSize: '2.5rem',   fontWeight: 800, lineHeight: 1.1,  letterSpacing: '-0.02em' },
      h2: { fontSize: '2rem',     fontWeight: 700, lineHeight: 1.15, letterSpacing: '-0.01em' },
      h3: { fontSize: '1.625rem', fontWeight: 700, lineHeight: 1.2 },
      h4: { fontSize: '1.375rem', fontWeight: 700, lineHeight: 1.25 },
      h5: { fontSize: '1.125rem', fontWeight: 600, lineHeight: 1.3 },
      h6: { fontSize: '1rem',     fontWeight: 600, lineHeight: 1.35 },
      body1: { fontSize: '0.9375rem', lineHeight: 1.6 },
      body2: { fontSize: '0.875rem',  lineHeight: 1.55 },
      mono: {
        fontFamily: b.fontMono,
        fontSize: '0.9375rem',
        fontWeight: 500,
        letterSpacing: '0.01em',
      },
      label: {
        fontSize: '0.75rem',
        fontWeight: 600,
        color: t.textSecondary,
      },
      caption: { fontSize: '0.8125rem', lineHeight: 1.4 },
      button: { fontWeight: 600, letterSpacing: '0.02em', textTransform: 'none' as const },
    },

    shape: { borderRadius: 10 },

    components: {
      MuiCssBaseline: {
        styleOverrides: `
          :root {
            color-scheme: ${mode};
            --color-bg-base:        ${t.bgBase};
            --color-bg-surface:     ${t.bgSurface};
            --color-bg-elevated:    ${t.bgElevated};
            --color-bg-hover:       ${t.bgHover};
            --color-border:         ${t.border};
            --color-border-hover:   ${t.borderHover};
            --color-border-subtle:  ${alpha(t.border, 0.6)};
            --color-text-primary:   ${t.textPrimary};
            --color-text-secondary: ${t.textSecondary};
            --color-text-muted:     ${t.textMuted};
            --color-text-disabled:  ${t.textDisabled};
            --color-red:            ${b.red};
            --color-red-dim:        ${b.redDim};
            --color-red-muted:      ${alpha(b.red, 0.08)};
            --color-red-subtle:     ${alpha(b.red, 0.12)};
            --color-gold:           ${t.gold};
            --color-gold-dim:       ${t.goldDim};
            --color-gold-muted:     ${alpha(t.gold, 0.10)};
            --color-gold-glow:      ${alpha(t.gold, 0.12)};
            --color-success:        ${t.successText};
            --color-red-text:       ${t.redText};
            --color-info:           ${t.infoText};
            --color-info-muted:     ${alpha(t.infoText, 0.12)};
            --color-violet:         ${t.violetText};
            --color-success-muted:  ${alpha(b.success, 0.12)};
            --color-error:          ${t.errorText};
            --color-error-muted:    ${alpha(b.error, 0.12)};
            --color-surface-hover:  ${alpha(t.textPrimary, 0.04)};
            --font-display:         ${b.fontDisplay};
            --font-mono:            ${b.fontMono};
          }
          html, body {
            background-color: ${t.bgBase};
          }
          ::selection {
            background: ${alpha(b.red, 0.22)};
            color: ${t.textPrimary};
          }
          * { box-sizing: border-box; }
          @media (prefers-reduced-motion: reduce) {
            *, *::before, *::after {
              animation-duration: 0.01ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.01ms !important;
              scroll-behavior: auto !important;
            }
          }
          *:focus-visible {
            outline: 2px solid ${t.redText};
            outline-offset: 2px;
          }
          ::-webkit-scrollbar { width: 6px; height: 6px; }
          ::-webkit-scrollbar-track { background: ${t.bgBase}; }
          ::-webkit-scrollbar-thumb { background: ${t.border}; border-radius: 3px; }
          ::-webkit-scrollbar-thumb:hover { background: ${t.borderHover}; }
        `,
      },

      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            borderRadius: 8,
            fontWeight: 600,
            fontSize: '0.9375rem',
            padding: '10px 24px',
            textTransform: 'none',
            transition: 'all 200ms ease',
            ...TOUCH_TARGET,
          },
          contained: {
            backgroundColor: b.red,
            '&:hover': {
              backgroundColor: b.redDim,
            },
            '&.Mui-disabled': {
              backgroundColor: t.bgElevated,
              color: t.textMuted,
            },
          },
          outlined: {
            borderColor: t.border,
            color: t.textPrimary,
            '&:hover': {
              borderColor: t.borderHover,
              backgroundColor: alpha(t.textPrimary, 0.05),
            },
          },
          text: {
            color: t.textSecondary,
            '&:hover': {
              backgroundColor: alpha(t.textPrimary, 0.05),
              color: t.textPrimary,
            },
          },
          containedSecondary: {
            backgroundColor: t.gold,
            color: isDark ? '#0A0D14' : '#FFFFFF',
            '&:hover': {
              backgroundColor: isDark ? '#FBBF24' : t.goldDim,
            },
          },
        },
      },

      MuiCard: {
        styleOverrides: {
          root: {
            backgroundColor: t.bgSurface,
            backgroundImage: 'none',
            border: `1px solid ${t.border}`,
            borderRadius: 12,
            boxShadow: isDark ? 'none' : '0 1px 4px rgba(0,0,0,0.06)',
          },
        },
      },

      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundColor: t.bgSurface,
            backgroundImage: 'none',
            border: `1px solid ${t.border}`,
            borderRadius: 12,
          },
          elevation1: { boxShadow: isDark ? '0 2px 8px rgba(0,0,0,0.4)' : '0 2px 8px rgba(0,0,0,0.08)' },
          elevation2: { boxShadow: isDark ? '0 4px 16px rgba(0,0,0,0.5)' : '0 4px 16px rgba(0,0,0,0.10)' },
          elevation3: { boxShadow: isDark ? '0 8px 32px rgba(0,0,0,0.6)' : '0 8px 32px rgba(0,0,0,0.12)' },
        },
      },

      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            backgroundColor: t.bgElevated,
            borderRadius: 8,
            '& .MuiInputBase-input::placeholder': { color: t.textMuted, opacity: 1 },
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: t.border,
              transition: 'border-color 200ms ease',
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: t.borderHover,
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: b.red,
              borderWidth: '2px',
              boxShadow: `0 0 0 3px ${alpha(b.red, 0.15)}`,
            },
          },
        },
      },

      MuiInputLabel: {
        styleOverrides: {
          root: {
            color: t.textSecondary,
            '&.Mui-focused': { color: t.redText },
          },
        },
      },

      MuiTableHead: {
        styleOverrides: {
          root: {
            '& .MuiTableCell-head': {
              backgroundColor: t.bgElevated,
              color: t.textSecondary,
              fontWeight: 600,
              fontSize: '0.8125rem',
              borderBottom: `2px solid ${t.border}`,
              padding: '12px 16px',
            },
          },
        },
      },

      MuiTableBody: {
        styleOverrides: {
          root: {
            '& .MuiTableRow-root': {
              transition: 'background-color 150ms ease',
              '&:nth-of-type(odd)': { backgroundColor: alpha(t.bgElevated, 0.4) },
              '&:nth-of-type(even)': { backgroundColor: 'transparent' },
              '&:hover': { backgroundColor: alpha(b.red, 0.06) },
            },
            '& .MuiTableCell-body': {
              borderBottom: `1px solid ${alpha(t.border, 0.6)}`,
              color: t.textPrimary,
              padding: '11px 16px',
            },
          },
        },
      },

      MuiTablePagination: {
        styleOverrides: {
          root: { color: t.textSecondary, borderTop: `1px solid ${t.border}` },
          selectIcon: { color: t.textSecondary },
        },
      },

      MuiTableContainer: {
        styleOverrides: {
          root: { backgroundImage: 'none' },
        },
      },

      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundColor: t.bgSurface,
            backgroundImage: 'none',
            borderRight: `1px solid ${t.border}`,
          },
        },
      },

      MuiListItemButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            margin: '2px 8px',
            width: 'calc(100% - 16px)',
            transition: 'all 200ms ease',
            '&.Mui-selected': {
              backgroundColor: alpha(b.red, 0.12),
              color: t.redText,
              boxShadow: `inset 3px 0 0 ${b.red}`,
              '& .MuiListItemIcon-root': { color: t.redText },
              '&:hover': { backgroundColor: alpha(b.red, 0.16) },
            },
            '&:hover': { backgroundColor: alpha(t.textPrimary, 0.04) },
          },
        },
      },

      MuiListItemIcon: {
        styleOverrides: {
          root: {
            color: t.textSecondary,
            minWidth: 40,
          },
        },
      },

      MuiListItemText: {
        styleOverrides: {
          primary: {
            fontSize: '0.9375rem',
            fontWeight: 500,
          },
        },
      },

      MuiChip: {
        styleOverrides: {
          root: {
            backgroundColor: t.bgElevated,
            border: `1px solid ${t.border}`,
            color: t.textSecondary,
            fontFamily: b.fontMono,
            fontSize: '0.8125rem',
            '&.MuiChip-clickable': TOUCH_TARGET,
          },
        },
      },

      MuiTableSortLabel: {
        styleOverrides: { root: TOUCH_TARGET },
      },

      MuiAlert: {
        styleOverrides: {
          root: { borderRadius: 8, border: '1px solid' },
          standardError: {
            backgroundColor: alpha(b.error, 0.1),
            borderColor: alpha(b.error, 0.3),
            color: t.errorText,
          },
          standardSuccess: {
            backgroundColor: alpha(b.success, 0.1),
            borderColor: alpha(b.success, 0.3),
            color: t.successText,
          },
          standardWarning: {
            backgroundColor: alpha(t.gold, 0.1),
            borderColor: alpha(t.gold, 0.3),
            color: t.gold,
          },
        },
      },

      MuiSkeleton: {
        defaultProps: { animation: 'wave' },
        styleOverrides: {
          root: {
            backgroundColor: alpha(t.bgElevated, 0.8),
            '&::after': {
              background: `linear-gradient(90deg, transparent, ${alpha(t.border, 0.8)}, transparent)`,
            },
          },
        },
      },

      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            backgroundColor: t.bgElevated,
            border: `1px solid ${t.border}`,
            borderRadius: 6,
            fontSize: '0.8125rem',
            color: t.textPrimary,
            boxShadow: isDark ? '0 4px 16px rgba(0,0,0,0.4)' : '0 4px 16px rgba(0,0,0,0.12)',
          },
          arrow: { color: t.bgElevated },
        },
      },

      MuiDivider: {
        styleOverrides: {
          root: { borderColor: t.border },
        },
      },

      MuiIconButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            transition: 'all 200ms ease',
            '&:hover': {
              backgroundColor: alpha(t.textPrimary, 0.06),
            },
            ...TOUCH_TARGET,
          },
        },
      },

      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: t.bgSurface,
            backgroundImage: 'none',
            color: t.textPrimary,
            borderBottom: `1px solid ${t.border}`,
            boxShadow: 'none',
          },
        },
      },

      MuiBottomNavigation: {
        styleOverrides: {
          root: {
            backgroundColor: t.bgSurface,
            height: 56,
          },
        },
      },

      MuiBottomNavigationAction: {
        styleOverrides: {
          root: {
            color: t.textSecondary,
            minWidth: 0,
            padding: '6px 4px',
            '&.Mui-selected': {
              color: t.redText,
            },
          },
          label: {
            fontSize: '0.6875rem',
            fontWeight: 500,
            letterSpacing: '-0.02em',
            '&.Mui-selected': {
              fontSize: '0.6875rem',
            },
          },
        },
      },
    },
  });
}

// ── Default dark theme export (for any legacy imports) ─────────────────────────
export default createAppTheme('dark');
