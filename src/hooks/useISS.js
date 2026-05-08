import { useState, useEffect, useRef, useCallback } from 'react';
import { fetchISSLocation, fetchAstronauts } from '../services/issService';
import { calculateSpeed } from '../utils/haversine';
import { REFRESH_INTERVAL_MS, MAX_HISTORY_POINTS } from '../utils/constants';

export const useISS = () => {
  const [position, setPosition] = useState(null);
  const [history, setHistory] = useState([]);
  const [speed, setSpeed] = useState(0);
  const [astronauts, setAstronauts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ─── BUG FIX: speed was in getISSData's dependency array ─────────────────
  // useCallback([speed]) → every speed update recreated getISSData → useEffect
  // saw a new fn reference → tore down the interval and set a new one → fired
  // getISSData immediately → updated speed → infinite loop of 429 requests.
  //
  // Fix: store the previous position in a ref (not state) so we can compute
  // speed inside setHistory's functional updater without capturing stale state,
  // and keep getISSData's deps array EMPTY so it never gets recreated.
  // ─────────────────────────────────────────────────────────────────────────
  const prevPositionRef = useRef(null);
  const isFetchingRef = useRef(false); // prevent overlapping poll requests

  const getISSData = useCallback(async () => {
    // Skip if a fetch is already in flight (prevents pile-up on slow network)
    if (isFetchingRef.current) return;
    isFetchingRef.current = true;

    try {
      const posData = await fetchISSLocation();
      const newLat = parseFloat(posData.iss_position.latitude);
      const newLon = parseFloat(posData.iss_position.longitude);
      const timestamp = posData.timestamp * 1000;
      const newPosition = { lat: newLat, lon: newLon, timestamp };

      // Compute speed using the ref — no stale closure, no re-render cascade
      if (prevPositionRef.current) {
        const prev = prevPositionRef.current;
        const calculatedSpeed = calculateSpeed(
          prev.lat, prev.lon,
          newLat, newLon,
          timestamp - prev.timestamp
        );
        if (calculatedSpeed > 0 && calculatedSpeed < 50_000) {
          setSpeed(calculatedSpeed);
        }
      }

      prevPositionRef.current = newPosition;
      setPosition(newPosition);

      setHistory(prev => {
        const updated = [...prev, { ...newPosition, speed }];
        return updated.length > MAX_HISTORY_POINTS ? updated.slice(-MAX_HISTORY_POINTS) : updated;
      });

      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to fetch ISS data');
      console.error('[SpacePulse] ISS fetch error:', err.message);
    } finally {
      isFetchingRef.current = false;
    }
  }, []); // ← EMPTY deps: getISSData never recreates → interval never restarts

  const getAstroData = useCallback(async () => {
    try {
      const astrosData = await fetchAstronauts();
      const spaceAstros = (astrosData.people ?? []).filter(p => p.craft === 'ISS');
      setAstronauts(spaceAstros);
    } catch (err) {
      console.error('[SpacePulse] Astronaut fetch error:', err.message);
    }
  }, []); // ← EMPTY deps: also stable

  useEffect(() => {
    // Initial load
    Promise.all([getISSData(), getAstroData()]).finally(() => setLoading(false));

    // Poll ISS position only — astronaut list is cached for hours
    const intervalId = setInterval(getISSData, REFRESH_INTERVAL_MS);
    return () => clearInterval(intervalId);
  }, [getISSData, getAstroData]); // safe: these refs are now stable (empty deps above)

  const refreshISS = useCallback(() => {
    setLoading(true);
    getISSData().finally(() => setLoading(false));
  }, [getISSData]);

  return { position, history, speed, astronauts, loading, error, refreshISS };
};
