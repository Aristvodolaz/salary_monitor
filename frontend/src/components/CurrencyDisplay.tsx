import { Box } from '@mui/material';
import { TOKENS } from '../theme';

interface CurrencyDisplayProps {
  amount: number;
  decimals?: number;
  variant?: 'default' | 'inline' | 'large' | 'compact';
  /** Монетка «К» перед суммой. По умолчанию включена. */
  showBadge?: boolean;
}

// Буква нарисована контуром, а размеры в em: значок одинаков при любом шрифте и растёт вместе с суммой
export const CoinBadge = () => (
  <Box
    component="svg"
    viewBox="0 0 24 24"
    aria-hidden
    sx={{ width: '1em', height: '1em', mr: '0.3em', flexShrink: 0, position: 'relative', top: '0.135em' }}
  >
    <circle cx="12" cy="12" r="12" fill={TOKENS.red} />
    <path d="M8.75 6.5v11M16 6.5 10 12l6 5.5" fill="none" stroke="#fff" strokeWidth="2.5" />
  </Box>
);

const CurrencyDisplay: React.FC<CurrencyDisplayProps> = ({
  amount,
  decimals = 2,
  variant = 'default',
  showBadge = true,
}) => {
  const formattedAmount = amount.toLocaleString('ru-RU', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  if (variant === 'large') {
    return (
      <Box
        component="span"
        title={formattedAmount}
        aria-label={formattedAmount}
        sx={{
          display: 'inline-flex',
          alignItems: 'baseline',
          fontFamily: 'var(--font-mono)',
          fontSize: '2rem',
          fontWeight: 700,
          lineHeight: 1,
          letterSpacing: '-0.01em',
        }}
      >
        {showBadge && <CoinBadge />}
        {formattedAmount}
      </Box>
    );
  }

  if (variant === 'compact') {
    return (
      <Box
        component="span"
        title={formattedAmount}
        aria-label={formattedAmount}
        sx={{
          display: 'inline-flex',
          alignItems: 'baseline',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.875rem',
          fontWeight: 500,
        }}
      >
        {showBadge && <CoinBadge />}
        {formattedAmount}
      </Box>
    );
  }

  return (
    <Box
      component="span"
      title={formattedAmount}
      aria-label={formattedAmount}
      sx={{
        display: 'inline-flex',
        alignItems: 'baseline',
        fontFamily: 'var(--font-mono)',
        fontWeight: 500,
      }}
    >
      {showBadge && <CoinBadge />}
      {formattedAmount}
    </Box>
  );
};

export default CurrencyDisplay;
