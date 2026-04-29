export function safeNumber(value: unknown): number {
  const num = Number(value);
  return Number.isFinite(num) ? num : 0;
}

export function formatPrice(value: number, digits = 2): string {
  const num = safeNumber(value);
  return `¥${num.toLocaleString('zh-CN', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;
}

export function formatPercent(value: number, withSign = true): string {
  const num = safeNumber(value);
  const sign = withSign && num > 0 ? '+' : '';
  return `${sign}${num.toFixed(2)}%`;
}

export function formatTime(value: string): string {
  if (!value) return '--';
  return value.replace(/-/g, '.');
}

export function formatTrendText(trend: TrendType): string {
  const map: Record<TrendType, string> = {
    UP: '上涨',
    DOWN: '下跌',
    FLAT: '稳定',
    VOLATILE: '波动',
  };
  return map[trend] || '稳定';
}
