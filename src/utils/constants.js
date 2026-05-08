// ISS tracking APIs (CORS-friendly, direct calls OK)
export const ISS_API_URL = 'https://api.wheretheiss.at/v1/satellites/25544';
export const ASTROS_API_URL = 'http://api.open-notify.org/astros.json';

// News API — must go through Vite proxy to avoid CORS block
// Proxy path: /api/news → https://newsapi.org/v2  (see vite.config.js)
export const NEWS_API_URL = '/api/news/top-headlines';

// HuggingFace API — proxied to avoid CORS
// Proxy path: /api/hf → https://api-inference.huggingface.co  (see vite.config.js)
export const HF_API_BASE_URL = '/api/hf/models';

// ISS polls every 30s — wheretheiss.at rate limit is ~1 req/s globally shared
// 15s was too aggressive and caused 429s under concurrent users
export const REFRESH_INTERVAL_MS = 30_000;

// News cache held for 60 min — NewsAPI free tier is 100 req/day
// 3 categories × fetches per session adds up fast
export const NEWS_CACHE_TTL_MINUTES = 60;

// Astronaut list changes rarely; cache for 6 hours
export const ASTRO_CACHE_TTL_MINUTES = 360;

export const MAX_HISTORY_POINTS = 30;

// Exponential backoff config for retries
export const RETRY_MAX_ATTEMPTS = 3;
export const RETRY_BASE_DELAY_MS = 1000;
