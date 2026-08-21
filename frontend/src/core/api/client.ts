import axios from 'axios';
import { Platform } from 'react-native';

interface IStorageAdapter {
  getString: (key: string) => string | undefined;
  set: (key: string, value: string) => void;
  delete: (key: string) => void;
}

class MemoryOrLocalStorage implements IStorageAdapter {
  private memory: Record<string, string> = {};

  getString(key: string): string | undefined {
    if (typeof window !== 'undefined' && window.localStorage) {
      const val = window.localStorage.getItem(key);
      return val !== null ? val : undefined;
    }
    return this.memory[key];
  }

  set(key: string, value: string): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, value);
    } else {
      this.memory[key] = value;
    }
  }

  delete(key: string): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(key);
    } else {
      delete this.memory[key];
    }
  }
}

const createStorage = (): IStorageAdapter => {
  if (Platform.OS !== 'web') {
    try {
      const { MMKV } = require('react-native-mmkv');
      if (typeof MMKV === 'function') {
        return new MMKV();
      }
    } catch {
      // Fallback if MMKV fails to initialize
    }
  }
  return new MemoryOrLocalStorage();
};

export const storage = createStorage();
const TOKEN_KEY = 'lifeos_access_token';

import Constants from 'expo-constants';

const getBaseUrl = (): string => {
  if (process.env.EXPO_PUBLIC_API_URL) {
    return process.env.EXPO_PUBLIC_API_URL;
  }

  const hostUri =
    Constants.expoConfig?.hostUri ||
    (Constants as any)?.manifest2?.extra?.expoClient?.hostUri ||
    (Constants as any)?.manifest?.debuggerHost;

  if (hostUri) {
    const host = hostUri.split(':')[0];
    if (host) {
      return `http://${host}:5000/api/v1`;
    }
  }

  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:5000/api/v1';
  }

  return 'http://localhost:5000/api/v1';
};

export const apiClient = axios.create({
  baseURL: getBaseUrl(),
  withCredentials: true,
});

const WORKSPACE_KEY = 'lifeos_active_workspace_id';

type AuthErrorListener = () => void;
const authErrorListeners = new Set<AuthErrorListener>();

export const onAuthError = (listener: AuthErrorListener) => {
  authErrorListeners.add(listener);
  return () => authErrorListeners.delete(listener);
};

apiClient.interceptors.request.use((config) => {
  const token = storage.getString(TOKEN_KEY);
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  const workspaceId = storage.getString(WORKSPACE_KEY);
  if (workspaceId && config.headers) {
    config.headers['x-workspace-id'] = workspaceId;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      // Do not clear token if the 401 came from an explicit login attempt with wrong password
      if (!error.config?.url?.includes('/auth/login')) {
        setAuthToken(null);
        authErrorListeners.forEach((listener) => {
          try {
            listener();
          } catch {}
        });
      }
    }
    return Promise.reject(error);
  }
);

export const setAuthToken = (token: string | null) => {
  if (token) {
    storage.set(TOKEN_KEY, token);
  } else {
    storage.delete(TOKEN_KEY);
  }
};

export const getAuthToken = () => storage.getString(TOKEN_KEY);
