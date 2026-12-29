export function formatPrice(value, digits = 2) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) {
    return '—';
  }
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  }).format(Number(value));
}

export function formatSigned(value, digits = 2) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) {
    return '—';
  }
  const num = Number(value);
  const sign = num > 0 ? '+' : '';
  return `${sign}${formatPrice(num, digits)}`;
}

export function formatPercent(value) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) {
    return '—';
  }
  const num = Number(value);
  const sign = num > 0 ? '+' : '';
  return `${sign}${num.toFixed(2)}%`;
}

export function formatCompactCurrency(value) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) {
    return '—';
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 2
  }).format(Number(value));
}

export function formatTimestamp(isoString) {
  if (!isoString) return 'No quote timestamp';
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return '—';
  return `${d.toISOString().replace('T', ' ').slice(0, 19)} UTC`;
}

export function formatShortTime(isoString) {
  if (!isoString) return '—';
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return '—';
  return `${d.toISOString().slice(11, 19)} UTC`;
}

export function statusSlug(status) {
  return String(status || 'unavailable')
    .toLowerCase()
    .replace(/\s+/g, '-');
}

export function categoryLabel(cat) {
  const map = {
    all: 'All Markets',
    forex: 'Forex',
    metals: 'Precious Metals',
    energy: 'Energy',
    indices: 'Indices',
    shares: 'Shares',
    crypto: 'Crypto'
  };
  return map[cat] || cat;
}
