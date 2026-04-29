import { getItemDetail, getItemKline, ItemDetail, KlineInterval, KlineRange, KlineItem } from '../../services/item';
import { formatPercent, formatPrice } from '../../utils/format';

Page({
  data: {
    oid: 10001,
    detail: null as ItemDetail | null,
    klineData: [] as KlineItem[],
    range: '1d' as KlineRange,
    interval: '5m' as KlineInterval,
    klineLoading: false,
    stat: null as { open: number; close: number; high: number; low: number; volume: number; volatility: number } | null,
  },
  onLoad(query) {
    const oid = Number(query.oid || 10001);
    this.setData({ oid });
    this.fetchDetail();
    this.fetchKline();
  },
  async fetchDetail() {
    const detail = await getItemDetail(this.data.oid);
    this.setData({ detail });
  },
  async fetchKline(forceRefresh = false) {
    this.setData({ klineLoading: true });
    const { range, interval, oid } = this.data;
    try {
      const res = await getItemKline(oid, range, interval, forceRefresh);
      const items = res.items || [];
      const latest = items[items.length - 1];
      const first = items[0];
      const high = Math.max(...items.map((i) => i.high), 0);
      const low = Math.min(...items.map((i) => i.low), 0);
      const volume = items.reduce((sum, i) => sum + i.volume, 0);
      const volatility = first && latest ? ((high - low) / first.open) * 100 : 0;
      this.setData({
        klineData: items,
        stat: latest
          ? { open: first.open, close: latest.close, high, low, volume, volatility }
          : null,
      });
    } finally {
      this.setData({ klineLoading: false });
    }
  },
  onRangeChange(e: WechatMiniprogram.BaseEvent) {
    this.setData({ range: e.currentTarget.dataset.range });
    this.fetchKline();
  },
  onIntervalChange(e: WechatMiniprogram.BaseEvent) {
    this.setData({ interval: e.currentTarget.dataset.interval });
    this.fetchKline();
  },
  formatPrice,
  formatPercent,
});
