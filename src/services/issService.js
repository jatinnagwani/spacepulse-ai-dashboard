import axios from 'axios';
import { ISS_API_URL, ASTROS_API_URL, ASTRO_CACHE_TTL_MINUTES } from '../utils/constants';
import { getCachedData, setCachedData, withRetry } from '../utils/cache';

/**
 * Fetch current ISS position from wheretheiss.at.
 * No caching here — position data is time-sensitive.
 * Retries on 429/5xx with exponential backoff.
 */
export const fetchISSLocation = async () => {
  const data = await withRetry(
    () => axios.get(ISS_API_URL).then(r => r.data),
    'ISS position'
  );

  // Normalize wheretheiss.at shape → shape expected by useISS hook
  const { latitude, longitude, altitude, velocity } = data;
  return {
    iss_position: { latitude: String(latitude), longitude: String(longitude) },
    altitude_km: altitude,
    velocity_kms: velocity,
    timestamp: Math.floor(Date.now() / 1000),
  };
};

/**
 * Fetch astronaut list. Cached for ASTRO_CACHE_TTL_MINUTES (6 hours) because
 * crew composition changes rarely and open-notify.org has tight rate limits.
 */
export const fetchAstronauts = async () => {
  const cacheKey = 'astros_list';
  const cached = getCachedData(cacheKey, ASTRO_CACHE_TTL_MINUTES);
  if (cached) {
    console.log('[SpacePulse] Astronaut list served from cache');
    return cached;
  }

  const data = await withRetry(
    () => axios.get(ASTROS_API_URL).then(r => r.data),
    'astronauts'
  );

  setCachedData(cacheKey, data);
  return data;
};
