import { getErrorMessage } from '@/lib/utils/error-handler';
import axios from 'axios';
import qs from 'qs';

export const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL,

  paramsSerializer: (params) =>
    qs.stringify(params, {
      arrayFormat: 'repeat',
    }),
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = getErrorMessage(error);

    console.error('ERRO:', message, {
      original: error.response?.data || error.code,
      mappedMessage: message,
    });

    if (error.response?.data) {
      error.response.data.formattedMessage = message;
    }

    return Promise.reject(error);
  }
);
