/**
 * Environment Configuration
 * Centralized environment variable management for production
 */

interface EnvConfig {
  apiUrl: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
  appName: string;
  appVersion: string;
  env: 'development' | 'production' | 'staging';
  enableAnalytics: boolean;
  enableErrorTracking: boolean;
  logLevel: 'debug' | 'info' | 'warn' | 'error';
}

function getEnvVariable(key: string, defaultValue?: string): string {
  const value = import.meta.env[`VITE_${key}`];
  
  if (!value && !defaultValue) {
    if (import.meta.env.PROD) {
      console.warn(`⚠️  Missing required environment variable: VITE_${key}`);
    }
    return defaultValue || '';
  }
  
  return value || defaultValue || '';
}

function getEnvBoolean(key: string, defaultValue: boolean = false): boolean {
  const value = getEnvVariable(key);
  if (!value) return defaultValue;
  return value.toLowerCase() === 'true';
}

export const config: EnvConfig = {
  apiUrl: getEnvVariable('API_URL', 'http://localhost:3000/api'),
  supabaseUrl: getEnvVariable('SUPABASE_URL', ''),
  supabaseAnonKey: getEnvVariable('SUPABASE_ANON_KEY', ''),
  appName: getEnvVariable('APP_NAME', 'FestOS'),
  appVersion: getEnvVariable('APP_VERSION', '1.0.0'),
  env: (getEnvVariable('ENV', 'development') as any) || 'development',
  enableAnalytics: getEnvBoolean('ENABLE_ANALYTICS'),
  enableErrorTracking: getEnvBoolean('ENABLE_ERROR_TRACKING'),
  logLevel: (getEnvVariable('LOG_LEVEL', 'info') as any) || 'info',
};

// Validate critical environment variables in production
if (import.meta.env.PROD) {
  if (!config.supabaseUrl || !config.supabaseAnonKey) {
    console.error('❌ Critical environment variables missing for production!');
  }
}

export default config;
