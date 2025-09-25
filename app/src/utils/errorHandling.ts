import { logEvent } from './analyticsApi';

/**
 * Retry a promise-returning function with exponential backoff.
 */
export async function retry<T>(fn: () => Promise<T>, retries = 3, delay = 500): Promise<T> {
  let lastError;
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      await new Promise(res => setTimeout(res, delay * Math.pow(2, i)));
    }
  }
  throw lastError;
}

/**
 * Graceful degradation: fallback to cached or default data if main fetch fails.
 */
export async function withFallback<T>(primary: () => Promise<T>, fallback: () => Promise<T>): Promise<T> {
  try {
    return await primary();
  } catch {
    return await fallback();
  }
}

/**
 * Log errors for monitoring and debugging.
 */
export async function logError(userId: string, error: any, context?: string): Promise<void> {
  await logEvent(userId, 'error', { error: error?.message || String(error), context });
}
