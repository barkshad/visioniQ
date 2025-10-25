import React from 'react';
import { CameraIcon, SparkleIcon, ResetIcon } from './icons';

interface ActionButtonsProps {
  isLoading: boolean;
  isImageSelected: boolean;
  isCameraActive: boolean;
  onAnalyze: () => void;
  onReset: () => void;
  onToggleCamera: () => void;
  onCapture: () => void;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({
  isLoading,
  isImageSelected,
  isCameraActive,
  onAnalyze,
  onReset,
  onToggleCamera,
  onCapture,
}) => {
  const baseButtonClass = "flex items-center justify-center w-full sm:w-auto text-sm font-semibold px-4 py-3 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed";
  const primaryButtonClass = `bg-blue-600 text-white hover:bg-blue-500 focus:ring-blue-500 ${baseButtonClass}`;
  const secondaryButtonClass = `bg-gray-700 text-gray-200 hover:bg-gray-600 focus:ring-gray-500 ${baseButtonClass}`;

  return (
    <div className="sticky bottom-0 left-0 right-0 w-full p-4 bg-gray-900/80 backdrop-blur-lg border-t border-gray-700/50">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3">
          {isCameraActive ? (
             <button onClick={onCapture} className={`${primaryButtonClass} flex-1`}>
                <CameraIcon className="w-5 h-5 mr-2" />
                Capture Image
             </button>
          ) : (
            <button onClick={onAnalyze} disabled={!isImageSelected || isLoading} className={`${primaryButtonClass} flex-1`}>
              <SparkleIcon className={`w-5 h-5 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              {isLoading ? 'Analyzing...' : 'Analyze Image'}
            </button>
          )}

          <button onClick={onToggleCamera} className={`${secondaryButtonClass} ${isCameraActive ? 'ring-2 ring-blue-500' : ''}`}>
             <CameraIcon className="w-5 h-5" />
             <span className="sr-only">Toggle Camera</span>
          </button>
          <button onClick={onReset} disabled={!isImageSelected && !isCameraActive} className={secondaryButtonClass}>
            <ResetIcon className="w-5 h-5" />
            <span className="sr-only">Reset</span>
          </button>
        </div>
    </div>
  );
};