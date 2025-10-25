import React, { useEffect } from 'react';
import { UploadIcon } from './icons';

interface ImageInputProps {
  image: string | null;
  useCamera: boolean;
  onImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  videoRef: React.RefObject<HTMLVideoElement>;
  canvasRef: React.RefObject<HTMLCanvasElement>;
}

export const ImageInput: React.FC<ImageInputProps> = ({ 
    image, 
    useCamera, 
    onImageUpload, 
    videoRef, 
    canvasRef,
}) => {
    
  useEffect(() => {
    let stream: MediaStream | null = null;
    if (useCamera) {
      navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
        .then(mediaStream => {
          stream = mediaStream;
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch(err => {
          console.error("Error accessing camera: ", err);
        });
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      if(videoRef.current) {
        videoRef.current.srcObject = null;
      }
    };
  }, [useCamera, videoRef]);
    
  return (
    <div className="aspect-video w-full bg-gray-900 relative flex items-center justify-center overflow-hidden">
      {image && !useCamera ? (
        <img src={image} alt="Selected" className="max-h-full max-w-full object-contain" />
      ) : useCamera ? (
        <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover"></video>
      ) : (
        <div className="text-center text-gray-500">
          <label htmlFor="file-upload" className="cursor-pointer group">
            <UploadIcon className="w-16 h-16 mx-auto mb-4 text-gray-600 group-hover:text-blue-500 transition-colors" />
            <h3 className="text-xl font-semibold text-gray-400 group-hover:text-white">Upload an Image</h3>
            <p>or use your camera</p>
          </label>
          <input id="file-upload" type="file" accept="image/*" className="hidden" onChange={onImageUpload} />
        </div>
      )}

      <canvas ref={canvasRef} className="hidden"></canvas>
    </div>
  );
};