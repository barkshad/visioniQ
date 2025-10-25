
import React, { useState, useCallback, useRef } from 'react';
import { Header } from './components/Header';
import { ImageInput } from './components/ImageInput';
import { ResultDisplay } from './components/ResultDisplay';
import { ActionButtons } from './components/ActionButtons';
import { analyzeImageStream } from './services/geminiService';
import { SplashScreen } from './components/SplashScreen';

const App: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [useCamera, setUseCamera] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showSplash, setShowSplash] = useState<boolean>(true);


  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      setUseCamera(false);
      const base64Image = await fileToBase64(file);
      setImage(base64Image);
      setAnalysisResult(null);
      setError(null);
    }
  };
  
  const handleCapture = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const context = canvas.getContext('2d');
        if (context) {
            context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
            const dataUrl = canvas.toDataURL('image/jpeg');
            setImage(dataUrl);
            setUseCamera(false); 
            setAnalysisResult(null);
            setError(null);
        }
    }
  }, [videoRef, canvasRef]);

  const handleAnalyze = async () => {
    if (!image) {
      setError("Please select an image first.");
      return;
    }

    setIsLoading(true);
    setAnalysisResult(null);
    setError(null);

    try {
      const { base64Data, mimeType } = extractBase64AndMimeType(image);
      
      const onStream = (chunk: string) => {
        setAnalysisResult(prev => (prev || '') + chunk);
      };
      
      await analyzeImageStream(base64Data, mimeType, onStream);

    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const extractBase64AndMimeType = (dataUrl: string) => {
    const parts = dataUrl.split(',');
    const mimeType = parts[0].match(/:(.*?);/)?.[1] || 'application/octet-stream';
    const base64Data = parts[1];
    return { base64Data, mimeType };
  };

  const handleReset = () => {
    setImage(null);
    setAnalysisResult(null);
    setError(null);
    setUseCamera(false);
  };
  
  const toggleCamera = () => {
      if (!useCamera) {
          handleReset();
      }
      setUseCamera(prev => !prev);
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans flex flex-col">
      {showSplash && <SplashScreen onClose={() => setShowSplash(false)} />}
      <Header />
      <main className="flex-grow flex flex-col items-center justify-center p-4 md:p-8 w-full max-w-4xl mx-auto">
        <div className="w-full bg-gray-800/50 rounded-2xl shadow-2xl overflow-hidden border border-gray-700 backdrop-blur-sm">
          <ImageInput
            image={image}
            useCamera={useCamera}
            onImageUpload={handleImageUpload}
            videoRef={videoRef}
            canvasRef={canvasRef}
          />
          <ResultDisplay result={analysisResult} isLoading={isLoading} error={error} />
        </div>
        
        <ActionButtons
          isLoading={isLoading}
          isImageSelected={!!image}
          isCameraActive={useCamera}
          onAnalyze={handleAnalyze}
          onReset={handleReset}
          onToggleCamera={toggleCamera}
          onCapture={handleCapture}
        />
      </main>
    </div>
  );
};

export default App;
