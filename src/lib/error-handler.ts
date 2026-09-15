import { API_ERROR_CODES } from '@/constants/api-error-codes';
import { AxiosError } from 'axios';

export type ApiErrorCode = keyof typeof API_ERROR_CODES;
interface ApiErrorResponse {
  code?: number;
  message?: string;
}

export const getErrorMessage = (
  error: AxiosError<ApiErrorResponse>,
  defaultMessage = 'Ocorreu um erro inesperado. Tente novamente mais tarde.'
): string => {
  const code = error?.response?.data?.code as ApiErrorCode;
  console.log(error, 'Error');

  if (code && API_ERROR_CODES[code]) {
    return API_ERROR_CODES[code];
  }

  return error.response?.data?.message || defaultMessage;
};
