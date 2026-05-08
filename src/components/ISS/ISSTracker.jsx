import React from 'react';
import Card from '../UI/Card';
import Loader from '../UI/Loader';
import ISSMap from './ISSMap';
import AstronautsList from './AstronautsList';
import { RefreshCw, Navigation, Compass, Activity } from 'lucide-react';

const ISSTracker = ({ issData }) => {
  const { position, history, speed, astronauts, loading, error, refreshISS } = issData;

  if (loading && !position) return <Card><Loader message="Acquiring ISS Signal..." /></Card>;
  if (error && !position) return <Card><div className="text-red-500 p-4">Error: {error}</div></Card>;

  return (
    <div className="space-y-6">
      <Card 
        title="Live ISS Tracking"
        action={
          <button 
            onClick={refreshISS}
            className="flex items-center text-sm px-3 py-1.5 bg-gray-100 hover:bg-gray-200 dark:bg-space-700 dark:hover:bg-space-600 rounded-lg transition-colors"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        }
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="p-4 rounded-xl bg-gray-50 dark:bg-space-900 border border-gray-100 dark:border-gray-800">
            <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm mb-1">
              <Navigation className="w-4 h-4 mr-1" /> Latitude
            </div>
            <div className="text-xl font-bold">{position?.lat?.toFixed(4)}&deg;</div>
          </div>
          
          <div className="p-4 rounded-xl bg-gray-50 dark:bg-space-900 border border-gray-100 dark:border-gray-800">
            <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm mb-1">
              <Compass className="w-4 h-4 mr-1" /> Longitude
            </div>
            <div className="text-xl font-bold">{position?.lon?.toFixed(4)}&deg;</div>
          </div>
          
          <div className="p-4 rounded-xl bg-gray-50 dark:bg-space-900 border border-gray-100 dark:border-gray-800">
            <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm mb-1">
              <Activity className="w-4 h-4 mr-1" /> Est. Speed
            </div>
            <div className="text-xl font-bold">{speed > 0 ? `${speed.toLocaleString()} km/h` : 'Calculating...'}</div>
          </div>

          <div className="p-4 rounded-xl bg-gray-50 dark:bg-space-900 border border-gray-100 dark:border-gray-800">
            <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm mb-1">
              <Navigation className="w-4 h-4 mr-1" /> Data Points
            </div>
            <div className="text-xl font-bold">{history.length} / 30</div>
          </div>
        </div>

        <ISSMap position={position} history={history} />
      </Card>

      <AstronautsList astronauts={astronauts} />
    </div>
  );
};

export default ISSTracker;
