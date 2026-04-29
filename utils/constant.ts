export const BASE_URL = 'https://api.example.com';

export const CACHE_KEY = {
  HOME_DASHBOARD: 'home_dashboard',
  ITEM_DETAIL: (oid: number | string) => `item_detail_${oid}`,
  ITEM_KLINE: (oid: number | string, range: string, interval: string) =>
    `item_kline_${oid}_${range}_${interval}`,
};

export const CACHE_TTL = {
  HOME_DASHBOARD: 30,
  ITEM_DETAIL: 60,
  ITEM_KLINE: 60,
};
