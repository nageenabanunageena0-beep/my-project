/**
 * Error Handling Utilities
 * Standardized error handling for production
 */

import { logger } from './logger';

export class AppError extends Error {
  constructor(
    public code: string,
    public statusCode: number = 500,
    message: string = 'An error occurred',
    public details?: any
  ) {
    super(message);
    this.name = 'AppError';
    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationError extends AppError {
  constructor(message: string, details?: any) {
    super('VALIDATION_ERROR', 400, message, details);
    this.name = 'ValidationError';
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string = 'Resource') {
    super('NOT_FOUND', 404, `${resource} not found`);
    this.name = 'NotFoundError';
  }
}

export class UnauthorizedError extends AppError {
  constructor(message: string = 'Unauthorized') {
    super('UNAUTHORIZED', 401, message);
    this.name = 'UnauthorizedError';
  }
}

export class ForbiddenError extends AppError {
  constructor(message: string = 'Forbidden') {
    super('FORBIDDEN', 403, message);
    this.name = 'ForbiddenError';
  }
}

export class ConflictError extends AppError {
  constructor(message: string = 'Conflict') {
    super('CONFLICT', 409, message);
    this.name = 'ConflictError';
  }
}

/**
 * Global error handler wrapper
 */
export function handleError(error: any): AppError {
  if (error instanceof AppError) {
    return error;
  }

  if (error instanceof Error) {
    logger.error('Unexpected error:', error);
    return new AppError(
      'INTERNAL_ERROR',
      500,
      import.meta.env.PROD ? 'An error occurred' : error.message,
      { originalError: error.message }
    );
  }

  logger.error('Unknown error:', error);
  return new AppError(
    'UNKNOWN_ERROR',
    500,
    'An unexpected error occurred',
    { error }
  );
}

/**
 * Async error handler wrapper for try-catch
 */
export function asyncHandler<T extends any[], R>(
  fn: (...args: T) => Promise<R>
) {
  return async (...args: T): Promise<R> => {
    try {
      return await fn(...args);
    } catch (error) {
      throw handleError(error);
    }
  };
}
