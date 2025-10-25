import React from 'react';
import { VisionIcon } from './icons';

interface SplashScreenProps {
  onClose: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-gray-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-800 border border-gray-700 rounded-2xl shadow-2xl max-w-md w-full p-8 text-center flex flex-col items-center">
        <div className="bg-blue-500/20 p-3 rounded-lg mb-4">
            <VisionIcon className="w-8 h-8 text-blue-400" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">Welcome to VisionIQ</h1>
        <p className="text-gray-400 mb-6">
          Your intelligent assistant to understand the world through your camera.
          Upload or capture an image to identify objects, text, and scenes.
        </p>
        <button
          onClick={onClose}
          className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-full transition-all duration-200 hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500"
        >
          Get Started
        </button>
        <p className="text-xs text-gray-500 mt-8">
          Developed by Shadrack
        </p>
      </div>
    </div>
  );
};
