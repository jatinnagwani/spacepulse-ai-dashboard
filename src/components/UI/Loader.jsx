import React from 'react';
import { Loader2 } from 'lucide-react';

const Loader = ({ message = "Loading..." }) => (
  <div className="flex flex-col items-center justify-center p-8 space-y-4">
    <Loader2 className="h-8 w-8 text-accent-blue animate-spin" />
    <p className="text-sm text-gray-500 dark:text-gray-400">{message}</p>
  </div>
);

export default Loader;
