import { KEYS } from '@/constants/keys';
import { AxiosError, InternalAxiosRequestConfig } from 'axios';
import Cookies from 'js-cookie';
import { API } from '.';

export const setupInterceptors = () => {
  API.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
      const token = Cookies.get(KEYS.ACCESS_TOKEN);

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      if (config.data instanceof FormData) {
        delete config.headers['Content-Type'];
      }

      return config;
    },
    (error) => Promise.reject(error)
  );

  API.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      if (error.response?.status === 401) {
        Cookies.remove(KEYS.ACCESS_TOKEN);
      }

      if (error.response) {
        return Promise.reject(error);
      }

      if (error.request) {
        return Promise.reject(new Error('Sem conexão com o servidor.'));
      }

      return Promise.reject(error);
    }
  );
};
