import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';

// Create a custom icon for the ISS
const issIcon = new L.Icon({
  iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/International_Space_Station.svg',
  iconSize: [50, 50],
  iconAnchor: [25, 25],
  popupAnchor: [0, -25],
});

const ISSMap = ({ position, history }) => {
  if (!position) return null;

  // Extract coordinates for the polyline path
  const pathCoordinates = history.map(point => [point.lat, point.lon]);

  return (
    <div className="h-[400px] w-full rounded-xl overflow-hidden relative z-0">
      <MapContainer 
        center={[position.lat, position.lon]} 
        zoom={3} 
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {pathCoordinates.length > 1 && (
          <Polyline positions={pathCoordinates} color="#f43f5e" weight={3} opacity={0.7} />
        )}

        <Marker position={[position.lat, position.lon]} icon={issIcon}>
          <Popup>
            <div className="text-center font-sans">
              <strong>ISS Location</strong><br/>
              Lat: {position.lat.toFixed(4)}&deg;<br/>
              Lon: {position.lon.toFixed(4)}&deg;
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default ISSMap;
