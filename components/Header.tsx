
import React from 'react';
import { VisionIcon } from './icons';

export const Header: React.FC = () => {
  return (
    <header className="py-4 px-4 md:px-8 w-full max-w-4xl mx-auto">
      <div className="flex items-center space-x-3">
        <div className="bg-blue-500/20 p-2 rounded-lg">
            <VisionIcon className="w-6 h-6 text-blue-400" />
        </div>
        <h1 className="text-2xl font-bold text-gray-100 tracking-tight">
          VisionIQ
        </h1>
      </div>
    </header>
  );
};
