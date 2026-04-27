/**
 * Storage Service Layer
 * Centralized local storage management for production
 */

import { logger } from '@/utils/logger';
import { handleError } from '@/utils/error-handler';

interface StorageOptions {
  encrypt?: boolean;
  ttl?: number; // Time to live in milliseconds
}

interface StorageItem<T> {
  value: T;
  timestamp: number;
  ttl?: number;
}

class StorageService {
  private prefix: string = 'festos_';

  private getKey(key: string): string {
    return `${this.prefix}${key}`;
  }

  private isExpired(item: StorageItem<any>): boolean {
    if (!item.ttl) return false;
    const now = Date.now();
    return now - item.timestamp > item.ttl;
  }

  /**
   * Set item in localStorage
   */
  set<T>(key: string, value: T, options?: StorageOptions): boolean {
    try {
      const item: StorageItem<T> = {
        value,
        timestamp: Date.now(),
        ttl: options?.ttl,
      };

      const serialized = JSON.stringify(item);
      localStorage.setItem(this.getKey(key), serialized);
      logger.debug(`Storage: Set key '${key}'`);
      return true;
    } catch (error) {
      logger.error(`Storage: Failed to set key '${key}'`, error);
      return false;
    }
  }

  /**
   * Get item from localStorage
   */
  get<T>(key: string, defaultValue?: T): T | null {
    try {
      const item = localStorage.getItem(this.getKey(key));
      if (!item) {
        return defaultValue ?? null;
      }

      const parsed: StorageItem<T> = JSON.parse(item);

      if (this.isExpired(parsed)) {
        this.remove(key);
        logger.debug(`Storage: Item '${key}' expired`);
        return defaultValue ?? null;
      }

      return parsed.value;
    } catch (error) {
      logger.error(`Storage: Failed to get key '${key}'`, error);
      return defaultValue ?? null;
    }
  }

  /**
   * Remove item from localStorage
   */
  remove(key: string): boolean {
    try {
      localStorage.removeItem(this.getKey(key));
      logger.debug(`Storage: Removed key '${key}'`);
      return true;
    } catch (error) {
      logger.error(`Storage: Failed to remove key '${key}'`, error);
      return false;
    }
  }

  /**
   * Clear all items with prefix
   */
  clear(): boolean {
    try {
      const keys = Object.keys(localStorage);
      keys.forEach(key => {
        if (key.startsWith(this.prefix)) {
          localStorage.removeItem(key);
        }
      });
      logger.debug('Storage: Cleared all items');
      return true;
    } catch (error) {
      logger.error('Storage: Failed to clear items', error);
      return false;
    }
  }

  /**
   * Check if key exists
   */
  has(key: string): boolean {
    const item = this.get(key);
    return item !== null;
  }

  /**
   * Get all items
   */
  getAll(): Record<string, any> {
    const result: Record<string, any> = {};
    const keys = Object.keys(localStorage);

    keys.forEach(key => {
      if (key.startsWith(this.prefix)) {
        const cleanKey = key.replace(this.prefix, '');
        const value = this.get(cleanKey);
        if (value !== null) {
          result[cleanKey] = value;
        }
      }
    });

    return result;
  }

  /**
   * Set prefix for all keys
   */
  setPrefix(prefix: string): void {
    this.prefix = prefix;
  }
}

export const storage = new StorageService();
