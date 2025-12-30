import { useState } from 'react';
import uploadImage from '../../assets/upload-parse.webp';

interface UploadCloudOptimizedProps {
  width?: string;
  height?: string;
}

export default function UploadCloudOptimized({
  width = '100%',
  height = '100%'
}: UploadCloudOptimizedProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#FFFFFF',
        borderRadius: '12px',
        overflow: 'hidden'
      }}
    >
      {/* Placeholder while loading */}
      {!isLoaded && (
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '3px solid #e0e0e0',
            borderTopColor: '#6C63FF',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
        </div>
      )}
      <img
        src={uploadImage}
        alt="Upload and Parse illustration"
        loading="lazy"
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          opacity: isLoaded ? 1 : 0,
          transition: 'opacity 0.3s ease'
        }}
      />
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}