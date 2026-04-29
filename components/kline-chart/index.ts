import * as echarts from '../../ec-canvas/echarts';
import { KlineItem } from '../../services/item';

function calcMA(dayCount: number, values: number[][]): (number | '-')[] {
  const result: (number | '-')[] = [];
  for (let i = 0; i < values.length; i += 1) {
    if (i < dayCount) {
      result.push('-');
      continue;
    }
    let sum = 0;
    for (let j = 0; j < dayCount; j += 1) {
      sum += values[i - j][1];
    }
    result.push(Number((sum / dayCount).toFixed(2)));
  }
  return result;
}

Component({
  properties: { data: { type: Array, value: [] }, range: String, interval: String, loading: Boolean, height: { type: Number, value: 520 } },
  data: { ec: { lazyLoad: true }, isEmpty: false },
  lifetimes: {
    attached() {
      this.initChart();
    },
  },
  observers: {
    'data,loading'() {
      this.updateChart();
    },
  },
  methods: {
    chart: null as echarts.ECharts | null,
    initChart() {
      const comp = this.selectComponent('#kline') as WechatMiniprogram.Component.TrivialInstance & {
        init: (cb: (canvas: unknown, width: number, height: number, dpr: number) => echarts.ECharts) => void;
      };
      if (!comp) return;
      comp.init((canvas, width, height, dpr) => {
        const chart = echarts.init(canvas as never, null, { width, height, devicePixelRatio: dpr });
        this.chart = chart;
        return chart;
      });
      this.updateChart();
    },
    updateChart() {
      const data = this.properties.data as KlineItem[];
      const isEmpty = !data || data.length === 0;
      this.setData({ isEmpty });
      if (isEmpty || !this.chart) return;
      const categoryData = data.map((i) => i.ts.slice(5, 16));
      const values = data.map((i) => [i.open, i.close, i.low, i.high]);
      const volumes = data.map((i) => i.volume);
      this.chart.setOption({
        animation: false,
        grid: [{ left: '8%', right: '5%', top: '8%', height: '52%' }, { left: '8%', right: '5%', top: '68%', height: '18%' }],
        xAxis: [{ type: 'category', data: categoryData, boundaryGap: true, axisLine: { lineStyle: { color: '#c8d1e6' } } }, { type: 'category', gridIndex: 1, data: categoryData, axisLabel: { show: false } }],
        yAxis: [{ scale: true, axisLine: { show: false } }, { scale: true, gridIndex: 1, axisLine: { show: false } }],
        series: [
          { name: 'K', type: 'candlestick', data: values, itemStyle: { color: '#ff4f67', color0: '#22bf73', borderColor: '#ff4f67', borderColor0: '#22bf73' } },
          { name: 'MA5', type: 'line', data: calcMA(5, values), smooth: true, symbol: 'none' },
          { name: 'MA10', type: 'line', data: calcMA(10, values), smooth: true, symbol: 'none' },
          { name: 'MA20', type: 'line', data: calcMA(20, values), smooth: true, symbol: 'none' },
          { name: 'VOL', type: 'bar', xAxisIndex: 1, yAxisIndex: 1, data: volumes }
        ]
      });
    },
  },
});
