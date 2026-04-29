interface IAppOption {
  globalData: {
    env: 'dev' | 'test' | 'prod';
  };
  userInfoReadyCallback?: WechatMiniprogram.GetUserInfoSuccessCallback;
}

type TrendType = 'UP' | 'DOWN' | 'FLAT' | 'VOLATILE';

declare module '../../ec-canvas/echarts';
