import axios, { AxiosError } from 'axios';
import { ApiError } from '../types';

export const api = axios.create({
  baseURL: 'http://localhost:8080/api'
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('library_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function apiMessage(error: unknown): string {
  const axiosError = error as AxiosError<ApiError>;
  const data = axiosError.response?.data;
  const fields = data?.fieldErrors ? Object.values(data.fieldErrors).join(' ') : '';
  return fields || data?.message || axiosError.message || 'Request failed';
}

export function apiFieldErrors(error: unknown): Record<string, string> {
  return ((error as AxiosError<ApiError>).response?.data?.fieldErrors) || {};
}
