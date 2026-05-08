import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchNews } from '../services/newsService';

/**
 * useNews — fetches and manages news articles for one category.
 *
 * Key changes vs previous version:
 * - Cache logic lives in newsService (not duplicated here)
 * - Uses a mounted ref to prevent setState on unmounted component
 * - forceRefresh passed down to service so it can bypass cache
 * - No polling — news doesn't need real-time updates; user can manually refresh
 */
export const useNews = (category) => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const mountedRef = useRef(true);

  const getNews = useCallback(async (forceRefresh = false) => {
    if (!mountedRef.current) return;
    setLoading(true);
    setError(null);

    try {
      const data = await fetchNews(category, forceRefresh);
      if (mountedRef.current && data.articles) {
        setNews(data.articles);
      }
    } catch (err) {
      if (mountedRef.current) {
        setError(err.message || `Failed to load ${category} news`);
      }
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
    }
  }, [category]);

  useEffect(() => {
    mountedRef.current = true;
    getNews();
    return () => {
      mountedRef.current = false;
    };
  }, [getNews]);

  const refreshNews = useCallback(() => getNews(true), [getNews]);

  return { news, loading, error, refreshNews };
};
