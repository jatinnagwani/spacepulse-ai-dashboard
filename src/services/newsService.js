import axios from 'axios';
import { NEWS_API_URL, NEWS_CACHE_TTL_MINUTES } from '../utils/constants';
import { getCachedData, setCachedData, withRetry, deduplicatedFetch } from '../utils/cache';

/**
 * Fetch top headlines for a given category.
 * - API key is read inside the function (not at module level) so that
 *   Vite HMR picks up .env changes without needing a full page reload.
 * - Results cached in localStorage for NEWS_CACHE_TTL_MINUTES.
 * - Parallel requests for the same category share one in-flight fetch.
 * - Retries on 429/5xx with exponential backoff.
 */
export const fetchNews = async (category, forceRefresh = false) => {
  // Read the key fresh on every call — avoids module-level stale closure
  const apiKey = import.meta.env.VITE_NEWS_API_KEY;

  // Detailed log so you can see exactly what Vite resolved
  console.log(
    `[SpacePulse] fetchNews("${category}") — VITE_NEWS_API_KEY =`,
    apiKey === undefined
      ? 'undefined (key not in .env or server not restarted)'
      : apiKey === ''
      ? 'empty string (key is in .env but has no value after the =)'
      : `"${apiKey.slice(0, 4)}…${apiKey.slice(-4)}" (length: ${apiKey.length}) ✓`
  );

  // Only reject if the value is truly absent or blank
  if (!apiKey || !apiKey.trim()) {
    throw new Error(
      apiKey === ''
        ? 'VITE_NEWS_API_KEY is blank — open .env and add your key after the = sign, then restart the dev server.'
        : 'VITE_NEWS_API_KEY is missing from .env — add the line VITE_NEWS_API_KEY=yourkey and restart the dev server.'
    );
  }

  const key = apiKey.trim();
  const cacheKey = `news_${category}`;

  if (!forceRefresh) {
    const cached = getCachedData(cacheKey, NEWS_CACHE_TTL_MINUTES);
    if (cached) {
      console.log(`[SpacePulse] News "${category}" ← cache (${cached.length} articles)`);
      return { articles: cached };
    }
  }

  return deduplicatedFetch(`news_fetch_${category}`, async () => {
    console.log(`[SpacePulse] News "${category}" — sending request to ${NEWS_API_URL}`);

    const data = await withRetry(
      () =>
        axios
          .get(NEWS_API_URL, {
            params: { category, language: 'en', apiKey: key, pageSize: 6 },
          })
          .then(r => r.data),
      `news/${category}`
    );

    const valid = (data.articles ?? []).filter(a => a.title !== '[Removed]');
    setCachedData(cacheKey, valid);
    console.log(`[SpacePulse] News "${category}" — fetched & cached ${valid.length} articles`);
    return { articles: valid };
  });
};
