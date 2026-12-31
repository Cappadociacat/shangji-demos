export function fmtPrice(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '—';
  return String(Math.round(n));
}

export function fmtMoney(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '—';
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function calcIncome(price, feeRate) {
  const n = Number(price);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return n * (1 - Number(feeRate || 0));
}

export function normalizeQuery(s) {
  return String(s || '').trim().toLowerCase();
}
