/**
 * Logger Utility
 * Structured logging for production applications
 */

import { config } from '@/config/env';

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const LOG_LEVELS = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

const COLORS = {
  debug: '#7c3aed',
  info: '#0ea5e9',
  warn: '#f59e0b',
  error: '#ef4444',
};

class Logger {
  private level: LogLevel = config.logLevel;

  private shouldLog(level: LogLevel): boolean {
    return LOG_LEVELS[level] >= LOG_LEVELS[this.level];
  }

  private formatMessage(level: LogLevel, message: string, data?: any): string {
    const timestamp = new Date().toISOString();
    const prefix = `[${timestamp}] [${level.toUpperCase()}]`;
    return `${prefix} ${message}`;
  }

  debug(message: string, data?: any): void {
    if (!this.shouldLog('debug')) return;
    console.debug(
      `%c${this.formatMessage('debug', message)}`,
      `color: ${COLORS.debug}; font-weight: bold;`,
      data || ''
    );
  }

  info(message: string, data?: any): void {
    if (!this.shouldLog('info')) return;
    console.log(
      `%c${this.formatMessage('info', message)}`,
      `color: ${COLORS.info}; font-weight: bold;`,
      data || ''
    );
  }

  warn(message: string, data?: any): void {
    if (!this.shouldLog('warn')) return;
    console.warn(
      `%c${this.formatMessage('warn', message)}`,
      `color: ${COLORS.warn}; font-weight: bold;`,
      data || ''
    );
  }

  error(message: string, error?: Error | any, data?: any): void {
    if (!this.shouldLog('error')) return;
    console.error(
      `%c${this.formatMessage('error', message)}`,
      `color: ${COLORS.error}; font-weight: bold;`,
      error || '',
      data || ''
    );
  }

  setLevel(level: LogLevel): void {
    this.level = level;
  }
}

export const logger = new Logger();
