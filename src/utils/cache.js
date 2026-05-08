import { RETRY_MAX_ATTEMPTS, RETRY_BASE_DELAY_MS } from './constants';

// ─── localStorage cache ───────────────────────────────────────────────────────

export const getCachedData = (key, maxAgeMinutes = 60) => {
  try {
    const cached = localStorage.getItem(key);
    if (!cached) return null;

    const { data, timestamp } = JSON.parse(cached);
    const ageMinutes = (Date.now() - timestamp) / 60_000;

    if (ageMinutes > maxAgeMinutes) {
      localStorage.removeItem(key);
      return null;
    }

    return data;
  } catch {
    localStorage.removeItem(key);
    return null;
  }
};

export const setCachedData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify({ data, timestamp: Date.now() }));
  } catch (e) {
    // localStorage may be full — clear old news keys and retry
    console.warn('[SpacePulse] localStorage write failed, clearing old cache:', e.message);
    clearOldCacheKeys();
    try {
      localStorage.setItem(key, JSON.stringify({ data, timestamp: Date.now() }));
    } catch { /* give up silently */ }
  }
};

const clearOldCacheKeys = () => {
  const keysToRemove = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && (k.startsWith('news_') || k.startsWith('astros_'))) {
      keysToRemove.push(k);
    }
  }
  keysToRemove.forEach(k => localStorage.removeItem(k));
};

// ─── Exponential backoff retry ────────────────────────────────────────────────
// Retries a fn up to RETRY_MAX_ATTEMPTS times on 429 or network error.
// Delay doubles each attempt: 1s → 2s → 4s
export const withRetry = async (fn, label = 'request') => {
  let lastError;
  for (let attempt = 1; attempt <= RETRY_MAX_ATTEMPTS; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      const status = err?.response?.status;

      // Don't retry on auth errors or missing keys — they won't self-heal
      if (status === 401 || status === 403 || !status) {
        throw err;
      }

      if (attempt < RETRY_MAX_ATTEMPTS) {
        const delay = RETRY_BASE_DELAY_MS * Math.pow(2, attempt - 1);
        console.warn(
          `[SpacePulse] ${label} failed (${status}) — retry ${attempt}/${RETRY_MAX_ATTEMPTS - 1} in ${delay}ms`
        );
        await new Promise(res => setTimeout(res, delay));
      }
    }
  }
  throw lastError;
};

// ─── In-flight deduplication ──────────────────────────────────────────────────
// Prevents multiple simultaneous requests for the same key (e.g. from React
// StrictMode double-invocation or multiple hook instances for same category).
const inFlight = new Map();

export const deduplicatedFetch = (key, fn) => {
  if (inFlight.has(key)) {
    return inFlight.get(key); // return the same promise to all callers
  }
  const promise = fn().finally(() => inFlight.delete(key));
  inFlight.set(key, promise);
  return promise;
};
