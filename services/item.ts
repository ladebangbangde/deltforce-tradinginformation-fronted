import { getCache, setCache } from '../utils/cache';
import { CACHE_KEY, CACHE_TTL } from '../utils/constant';
import { get } from '../utils/request';

export type KlineRange = '1d' | '7d' | '30d';
export type KlineInterval = '5m' | '1h' | '1d';

export interface ItemDetail {
  oid: number;
  name: string;
  pic: string;
  ossPic: string;
  currentPrice: number;
  todayChange: number;
  day7Change: number;
  day30Change: number;
  grade: string;
  primaryClass: string;
  secondClass: string;
  width: number;
  length: number;
  favorite: boolean;
  lastUpdateTime: string;
}

export interface KlineItem {
  ts: string;
  open: number;
  close: number;
  high: number;
  low: number;
  volume: number;
}

export interface ItemKlineResponse {
  oid: number;
  name: string;
  range: KlineRange;
  interval: KlineInterval;
  items: KlineItem[];
  lastUpdateTime: string;
}

export async function getItemDetail(oid: number, forceRefresh = false): Promise<ItemDetail> {
  const key = CACHE_KEY.ITEM_DETAIL(oid);
  if (!forceRefresh) {
    const cache = getCache<ItemDetail>(key);
    if (cache) return cache;
  }
  const data = await get<ItemDetail>(`/api/items/${oid}/detail`, undefined, { showLoading: true });
  setCache(key, data, CACHE_TTL.ITEM_DETAIL);
  return data;
}

export async function getItemKline(
  oid: number,
  range: KlineRange,
  interval: KlineInterval,
  forceRefresh = false,
): Promise<ItemKlineResponse> {
  const key = CACHE_KEY.ITEM_KLINE(oid, range, interval);
  if (!forceRefresh) {
    const cache = getCache<ItemKlineResponse>(key);
    if (cache) return cache;
  }
  const fallback: ItemKlineResponse = {
    oid,
    name: '',
    range,
    interval,
    items: [],
    lastUpdateTime: '',
  };
  const data = await get<ItemKlineResponse>(`/api/items/${oid}/kline`, { range, interval }, { fallback });
  setCache(key, data, CACHE_TTL.ITEM_KLINE);
  return data;
}
