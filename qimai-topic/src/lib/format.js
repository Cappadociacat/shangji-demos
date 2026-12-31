export function fmtInt(n) {
  return new Intl.NumberFormat('en-US').format(n);
}

export function fmtMoney(n) {
  const num = Number(n);
  if (!Number.isFinite(num)) return '—';
  if (Number.isInteger(num)) return fmtInt(num);
  return num.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
