export const familyTone = {
  opportunity: 'teal',
  calendar: 'amber',
  crowd: 'rose',
  scene: 'blue',
  pain: 'orange',
  region: 'green',
  ai: 'violet',
};

export const stageTone = {
  'AI 实验': 'violet',
  升温: 'coral',
  稳态: 'teal',
  降温: 'slate',
  实验: 'amber',
  待接入: 'slate',
  基线: 'ink',
  参赛: 'blue',
};

export function fmtInt(n) {
  return new Intl.NumberFormat('en-US').format(n);
}

export function fmtMoney(n) {
  const num = Number(n);
  if (!Number.isFinite(num)) return '—';
  if (Number.isInteger(num)) return fmtInt(num);
  return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function rotate(arr, offset) {
  if (!arr.length) return arr;
  const k = ((offset % arr.length) + arr.length) % arr.length;
  return [...arr.slice(k), ...arr.slice(0, k)];
}
