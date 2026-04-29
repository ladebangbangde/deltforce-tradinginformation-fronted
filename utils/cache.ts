interface CachePayload<T> {
  value: T;
  expireAt: number;
}

export function setCache<T>(key: string, value: T, ttlSeconds: number): void {
  const payload: CachePayload<T> = {
    value,
    expireAt: Date.now() + ttlSeconds * 1000,
  };
  wx.setStorageSync(key, payload);
}

export function getCache<T>(key: string): T | null {
  const payload = wx.getStorageSync(key) as CachePayload<T> | undefined;
  if (!payload || !payload.expireAt) {
    return null;
  }
  if (Date.now() > payload.expireAt) {
    wx.removeStorageSync(key);
    return null;
  }
  return payload.value;
}

export function removeCache(key: string): void {
  wx.removeStorageSync(key);
}
