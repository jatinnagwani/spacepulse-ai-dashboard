import React from 'react';
import { Users } from 'lucide-react';
import Card from '../UI/Card';

const AstronautsList = ({ astronauts }) => {
  return (
    <Card title="Crew in Space">
      {astronauts && astronauts.length > 0 ? (
        <div className="flex flex-col space-y-4">
          <div className="flex items-center text-accent-blue font-semibold mb-2">
            <Users className="w-5 h-5 mr-2" />
            <span>{astronauts.length} Astronauts currently on ISS</span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {astronauts.map((astro, index) => (
              <li key={index} className="flex items-center p-3 bg-gray-50 dark:bg-space-900 rounded-lg border border-gray-100 dark:border-gray-800">
                <div className="w-8 h-8 rounded-full bg-accent-purple/20 flex items-center justify-center text-accent-purple font-bold mr-3">
                  {astro.name.charAt(0)}
                </div>
                <span className="font-medium text-gray-800 dark:text-gray-200">{astro.name}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="text-gray-500">No astronaut data available.</p>
      )}
    </Card>
  );
};

export default AstronautsList;
