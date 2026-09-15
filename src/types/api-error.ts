import { AxiosError } from 'axios';

export interface ApiErrorResponse {
  formattedMessage: string;
  code: number;
}

export type ApiError = AxiosError<ApiErrorResponse>;
