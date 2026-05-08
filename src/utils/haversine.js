/**
 * Calculate distance between two coordinates in kilometers using the Haversine formula
 */
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};

/**
 * Calculate speed in km/h given two coordinates and time difference in milliseconds
 */
export const calculateSpeed = (lat1, lon1, lat2, lon2, timeMs) => {
  if (!timeMs) return 0;
  const distance = calculateDistance(lat1, lon1, lat2, lon2);
  const hours = timeMs / (1000 * 60 * 60);
  return Math.round(distance / hours);
};
