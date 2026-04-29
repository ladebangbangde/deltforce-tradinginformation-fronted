import { BASE_URL } from './constant';

interface RequestOptions<T> {
  url: string;
  method?: 'GET' | 'POST';
  data?: Record<string, unknown>;
  timeout?: number;
  showLoading?: boolean;
  loadingText?: string;
  fallback?: T;
}

interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

export function request<T>(options: RequestOptions<T>): Promise<T> {
  const {
    url,
    method = 'GET',
    data,
    timeout = 12000,
    showLoading = false,
    loadingText = '加载中',
    fallback,
  } = options;

  if (showLoading) {
    wx.showLoading({ title: loadingText, mask: true });
  }

  return new Promise((resolve, reject) => {
    wx.request({
      url: `${BASE_URL}${url}`,
      method,
      data,
      timeout,
      success: (res) => {
        const statusCode = res.statusCode;
        const body = res.data as ApiResponse<T> | T;
        if (statusCode === 401) {
          wx.showToast({ title: '登录状态失效', icon: 'none' });
          reject(new Error('401 Unauthorized'));
          return;
        }

        if (statusCode >= 200 && statusCode < 300) {
          if ((body as ApiResponse<T>).code !== undefined) {
            const apiData = body as ApiResponse<T>;
            if (apiData.code === 0) {
              resolve(apiData.data);
            } else {
              wx.showToast({ title: apiData.message || '服务异常', icon: 'none' });
              if (fallback !== undefined) {
                resolve(fallback);
                return;
              }
              reject(new Error(apiData.message || 'API Error'));
            }
          } else {
            resolve(body as T);
          }
          return;
        }

        wx.showToast({ title: '网络繁忙，请稍后重试', icon: 'none' });
        if (fallback !== undefined) {
          resolve(fallback);
        } else {
          reject(new Error(`HTTP ${statusCode}`));
        }
      },
      fail: (err) => {
        wx.showToast({ title: '请求失败，请检查网络', icon: 'none' });
        if (fallback !== undefined) {
          resolve(fallback);
        } else {
          reject(err);
        }
      },
      complete: () => {
        if (showLoading) {
          wx.hideLoading();
        }
      },
    });
  });
}

export function get<T>(url: string, data?: Record<string, unknown>, opts?: Partial<RequestOptions<T>>): Promise<T> {
  return request<T>({ ...opts, url, method: 'GET', data });
}

export function post<T>(url: string, data?: Record<string, unknown>, opts?: Partial<RequestOptions<T>>): Promise<T> {
  return request<T>({ ...opts, url, method: 'POST', data });
}
