import './Badge.css';

const VARIANTS = {
  success: { symbol: '✓' },
  warning: { symbol: '⚠' },
  error:   { symbol: '✕' },
  info:    { symbol: 'ℹ' },
};

export default function Badge({ variant = 'info', children, live = false }) {
  const { symbol } = VARIANTS[variant] ?? VARIANTS.info;
  const label = typeof children === 'string' ? `${variant}: ${children}` : variant;

  return (
    <span
      className={`badge badge--${variant}`}
      role={live ? "status" : undefined}
      aria-label={label}
    >
      <span className="badge__icon" aria-hidden="true">{symbol}</span>
      <span className="badge__content">{children}</span>
    </span>
  );
}