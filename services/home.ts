import { getCache, setCache } from '../utils/cache';
import { CACHE_KEY, CACHE_TTL } from '../utils/constant';
import { get } from '../utils/request';

export interface BulletHero {
  oid: number;
  name: string;
  pic: string;
  buyPrice: number;
  sellPrice: number;
  groupProfit: number;
  roi: number;
  trend: TrendType;
}

export interface BulletTopItem {
  oid: number;
  rank: number;
  name: string;
  currentPrice: number;
  suggestBuyPrice: number;
  suggestSellPrice: number;
  profit: number;
  trend: TrendType;
}

export interface QuickEntry {
  key: string;
  name: string;
  icon: string;
}

export interface HomeDashboard {
  bulletHero: BulletHero;
  bulletTopList: BulletTopItem[];
  quickEntries: QuickEntry[];
  lastUpdateTime: string;
}

const fallbackData: HomeDashboard = {
  bulletHero: {
    oid: 10001,
    name: '5.45×39mm BT',
    pic: '',
    buyPrice: 0.86,
    sellPrice: 1.18,
    groupProfit: 13.8,
    roi: 18.6,
    trend: 'UP',
  },
  bulletTopList: [],
  quickEntries: [],
  lastUpdateTime: '',
};

export async function getHomeDashboard(forceRefresh = false): Promise<HomeDashboard> {
  const cacheKey = CACHE_KEY.HOME_DASHBOARD;
  if (!forceRefresh) {
    const cache = getCache<HomeDashboard>(cacheKey);
    if (cache) return cache;
  }
  const data = await get<HomeDashboard>('/api/home/dashboard', undefined, {
    showLoading: true,
    fallback: fallbackData,
  });
  setCache(cacheKey, data, CACHE_TTL.HOME_DASHBOARD);
  return data;
}
