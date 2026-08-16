import axios from 'axios';
import { MMKV } from 'react-native-mmkv';

// @ts-ignore
export const storage = new MMKV();
const TOKEN_KEY = 'lifeos_access_token';

export const apiClient = axios.create({
  baseURL: 'http://localhost:5000/api/v1',
  withCredentials: true,
});

apiClient.interceptors.request.use((config) => {
  const token = storage.getString(TOKEN_KEY);
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const setAuthToken = (token: string | null) => {
  if (token) {
    storage.set(TOKEN_KEY, token);
  } else {
    storage.delete(TOKEN_KEY);
  }
};

export const getAuthToken = () => storage.getString(TOKEN_KEY);
