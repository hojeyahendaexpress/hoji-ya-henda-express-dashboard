import type { AxiosRequestConfig, AxiosResponse } from 'axios';

import { API } from './index';

export const customInstance = async <T>(
  config: AxiosRequestConfig
): Promise<T> => {
  const response: AxiosResponse<T> = await API(config);

  return response.data;
};
