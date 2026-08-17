import { Platform } from 'react-native';

export interface IStorageAdapter {
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T): Promise<void>;
  remove(key: string): Promise<void>;
  clear(): Promise<void>;
}

class LocalStorageAdapter implements IStorageAdapter {
  private memoryStore: Map<string, string> = new Map();

  async get<T>(key: string): Promise<T | null> {
    try {
      let raw: string | null = null;
      if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
        raw = window.localStorage.getItem(key);
      } else {
        raw = this.memoryStore.get(key) || null;
      }
      if (!raw) return null;
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }

  async set<T>(key: string, value: T): Promise<void> {
    try {
      const raw = JSON.stringify(value);
      if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(key, raw);
      } else {
        this.memoryStore.set(key, raw);
      }
    } catch (err) {
      console.warn('[StorageAdapter] Set failed for key:', key, err);
    }
  }

  async remove(key: string): Promise<void> {
    try {
      if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(key);
      } else {
        this.memoryStore.delete(key);
      }
    } catch (err) {
      console.warn('[StorageAdapter] Remove failed for key:', key, err);
    }
  }

  async clear(): Promise<void> {
    try {
      if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.clear();
      } else {
        this.memoryStore.clear();
      }
    } catch (err) {
      console.warn('[StorageAdapter] Clear failed:', err);
    }
  }
}

export const storageAdapter: IStorageAdapter = new LocalStorageAdapter();
