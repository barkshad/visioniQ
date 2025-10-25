
import React from 'react';
import { SparkleIcon } from './icons';
import { MarkdownRenderer } from './MarkdownRenderer';

interface ResultDisplayProps {
  result: string | null;
  isLoading: boolean;
  error: string | null;
}

const LoadingState: React.FC = () => (
    <div className="flex flex-col items-center justify-center p-8 text-gray-400">
        <SparkleIcon className="w-12 h-12 mb-4 animate-pulse text-blue-500" />
        <p className="text-lg">Analyzing your image...</p>
        <p className="text-sm text-gray-500">VisionIQ is thinking.</p>
    </div>
);

const ErrorState: React.FC<{ error: string }> = ({ error }) => (
    <div className="p-8 text-center text-red-400">
        <h3 className="text-lg font-semibold mb-2">An Error Occurred</h3>
        <p className="text-sm bg-red-900/50 p-3 rounded-md">{error}</p>
    </div>
);

const InitialState: React.FC = () => (
    <div className="p-8 text-center text-gray-500">
        <h3 className="text-lg font-semibold">VisionIQ is ready</h3>
        <p>Your image analysis will appear here.</p>
    </div>
);


export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, isLoading, error }) => {
  return (
    <div className="bg-gray-800/30 min-h-[150px] border-t border-gray-700">
      {error ? (
        <ErrorState error={error} />
      ) : isLoading && result === null ? (
        <LoadingState />
      ) : result !== null ? (
        <div className="p-4 md:p-6">
          <MarkdownRenderer content={result} />
        </div>
      ) : (
        <InitialState />
      )}
    </div>
  );
};
