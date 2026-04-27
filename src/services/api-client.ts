/**
 * API Service Layer
 * Centralized HTTP client for production applications
 */

import { config } from '@/config/env';
import { logger } from '@/utils/logger';
import { handleError, AppError } from '@/utils/error-handler';

interface RequestConfig {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: Record<string, string>;
  body?: any;
  timeout?: number;
  retries?: number;
}

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  statusCode: number;
}

class ApiClient {
  private baseUrl: string;
  private defaultTimeout: number = 10000;
  private defaultRetries: number = 3;

  constructor(baseUrl: string = config.apiUrl) {
    this.baseUrl = baseUrl;
  }

  private buildUrl(endpoint: string): string {
    return endpoint.startsWith('http')
      ? endpoint
      : `${this.baseUrl}${endpoint.startsWith('/') ? endpoint : '/' + endpoint}`;
  }

  private async delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private async executeRequest<T>(
    url: string,
    config: RequestConfig,
    attempt: number = 1
  ): Promise<ApiResponse<T>> {
    try {
      const timeout = config.timeout || this.defaultTimeout;
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeout);

      logger.debug(`[${config.method || 'GET'}] ${url}`, { attempt });

      const response = await fetch(url, {
        method: config.method || 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...config.headers,
        },
        body: config.body ? JSON.stringify(config.body) : undefined,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        logger.warn(`API Error [${response.status}]:`, errorData);
        
        return {
          success: false,
          error: errorData.message || `HTTP ${response.status}`,
          statusCode: response.status,
        };
      }

      const data = await response.json();
      logger.debug(`[${config.method || 'GET'}] ${url} - Success`);

      return {
        success: true,
        data: data as T,
        statusCode: response.status,
      };
    } catch (error: any) {
      const retries = config.retries || this.defaultRetries;
      
      if (error.name === 'AbortError') {
        logger.error(`Request timeout: ${url}`);
      } else {
        logger.error(`Request failed: ${url}`, error);
      }

      // Retry on network errors (not on client errors)
      if (attempt < retries && error.name !== 'TypeError') {
        const backoffMs = Math.pow(2, attempt) * 1000;
        logger.info(`Retrying in ${backoffMs}ms... (attempt ${attempt + 1}/${retries})`);
        await this.delay(backoffMs);
        return this.executeRequest<T>(url, config, attempt + 1);
      }

      return {
        success: false,
        error: error.message || 'Network error',
        statusCode: 0,
      };
    }
  }

  async get<T>(endpoint: string, config?: Omit<RequestConfig, 'method' | 'body'>): Promise<T> {
    const response = await this.executeRequest<T>(this.buildUrl(endpoint), {
      ...config,
      method: 'GET',
    });

    if (!response.success) {
      throw handleError(new AppError('API_ERROR', response.statusCode, response.error));
    }

    return response.data as T;
  }

  async post<T>(
    endpoint: string,
    body?: any,
    config?: Omit<RequestConfig, 'method'>
  ): Promise<T> {
    const response = await this.executeRequest<T>(this.buildUrl(endpoint), {
      ...config,
      method: 'POST',
      body,
    });

    if (!response.success) {
      throw handleError(new AppError('API_ERROR', response.statusCode, response.error));
    }

    return response.data as T;
  }

  async put<T>(
    endpoint: string,
    body?: any,
    config?: Omit<RequestConfig, 'method'>
  ): Promise<T> {
    const response = await this.executeRequest<T>(this.buildUrl(endpoint), {
      ...config,
      method: 'PUT',
      body,
    });

    if (!response.success) {
      throw handleError(new AppError('API_ERROR', response.statusCode, response.error));
    }

    return response.data as T;
  }

  async delete<T>(endpoint: string, config?: Omit<RequestConfig, 'method' | 'body'>): Promise<T> {
    const response = await this.executeRequest<T>(this.buildUrl(endpoint), {
      ...config,
      method: 'DELETE',
    });

    if (!response.success) {
      throw handleError(new AppError('API_ERROR', response.statusCode, response.error));
    }

    return response.data as T;
  }

  async patch<T>(
    endpoint: string,
    body?: any,
    config?: Omit<RequestConfig, 'method'>
  ): Promise<T> {
    const response = await this.executeRequest<T>(this.buildUrl(endpoint), {
      ...config,
      method: 'PATCH',
      body,
    });

    if (!response.success) {
      throw handleError(new AppError('API_ERROR', response.statusCode, response.error));
    }

    return response.data as T;
  }

  setDefaultTimeout(ms: number): void {
    this.defaultTimeout = ms;
  }

  setDefaultRetries(count: number): void {
    this.defaultRetries = count;
  }
}

export const apiClient = new ApiClient();
