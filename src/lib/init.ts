/**
 * Application Initialization
 * Runs on application startup to set up production features
 */

import { config } from '@/config/env';
import { logger } from '@/utils/logger';

/**
 * Initialize application
 * Called from main.tsx before React renders
 */
export function initializeApp(): void {
  // Set logger level from config
  logger.setLevel(config.logLevel);

  // Log app startup
  logger.info(`🚀 ${config.appName} v${config.appVersion} starting...`);
  logger.info(`Environment: ${config.env}`);

  // Validate environment
  validateEnvironment();

  // Setup error handlers
  setupErrorHandlers();

  // Setup performance monitoring (optional)
  if (config.enableAnalytics) {
    setupAnalytics();
  }

  logger.info('✅ Application initialized successfully');
}

/**
 * Validate critical environment variables
 */
function validateEnvironment(): void {
  const missingVars: string[] = [];

  // Check production requirements
  if (config.env === 'production') {
    if (!config.supabaseUrl) missingVars.push('VITE_SUPABASE_URL');
    if (!config.supabaseAnonKey) missingVars.push('VITE_SUPABASE_ANON_KEY');
  }

  if (missingVars.length > 0) {
    logger.warn(`⚠️  Missing environment variables: ${missingVars.join(', ')}`);
  }
}

/**
 * Setup global error handlers
 */
function setupErrorHandlers(): void {
  // Handle unhandled promise rejections
  window.addEventListener('unhandledrejection', (event) => {
    logger.error('Unhandled Promise Rejection:', event.reason);
    
    if (config.enableErrorTracking) {
      // Send to error tracking service
      trackError(event.reason);
    }
  });

  // Handle uncaught errors
  window.addEventListener('error', (event) => {
    logger.error('Uncaught Error:', event.error);
    
    if (config.enableErrorTracking) {
      trackError(event.error);
    }
  });

  logger.debug('Global error handlers installed');
}

/**
 * Setup analytics (placeholder)
 */
function setupAnalytics(): void {
  logger.info('Analytics enabled');
  // Integrate with analytics service (e.g., Google Analytics, Mixpanel)
}

/**
 * Track error to external service (placeholder)
 */
function trackError(error: any): void {
  // TODO: Implement error tracking service
  // e.g., Sentry, LogRocket, etc.
  console.error('Error tracking enabled but not configured:', error);
}

/**
 * Check if app is in production
 */
export function isProduction(): boolean {
  return config.env === 'production';
}

/**
 * Check if app is in development
 */
export function isDevelopment(): boolean {
  return config.env === 'development';
}

/**
 * Get application config
 */
export function getConfig() {
  return config;
}
