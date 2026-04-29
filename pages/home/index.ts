import { getHomeDashboard, HomeDashboard, QuickEntry } from '../../services/home';
import { formatPrice, formatPercent, formatTrendText } from '../../utils/format';

const defaultQuickEntries: QuickEntry[] = [
  { key: 'all', name: '全物品行情', icon: '📊' },
  { key: 'keycard', name: '钥匙卡', icon: '🗝️' },
  { key: 'craft', name: '制造利润', icon: '🧪' },
  { key: 'alert', name: '价格提醒', icon: '🔔' },
  { key: 'pwd', name: '今日密码', icon: '🔐' },
  { key: 'fav', name: '我的收藏', icon: '⭐' },
];

Page({
  data: {
    dashboard: null as HomeDashboard | null,
    loading: false,
    quickEntries: defaultQuickEntries,
  },
  onLoad() {
    this.fetchData();
  },
  async onPullDownRefresh() {
    await this.fetchData(true);
    wx.stopPullDownRefresh();
  },
  async fetchData(forceRefresh = false) {
    this.setData({ loading: true });
    try {
      const dashboard = await getHomeDashboard(forceRefresh);
      this.setData({
        dashboard,
        quickEntries: dashboard.quickEntries.length ? dashboard.quickEntries : defaultQuickEntries,
      });
    } finally {
      this.setData({ loading: false });
    }
  },
  goDetail() {
    const oid = this.data.dashboard?.bulletHero?.oid || 10001;
    wx.navigateTo({ url: `/pages/item-detail/index?oid=${oid}` });
  },
  formatPrice,
  formatPercent,
  formatTrendText,
});
