import uploadImage from '../../assets/upload-parse.webp';

interface UploadCloudOptimizedProps {
  width?: string;
  height?: string;
}

export default function UploadCloudOptimized({ 
  width = '100%', 
  height = '100%' 
}: UploadCloudOptimizedProps) {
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
      <img 
        src={uploadImage}
        alt="Upload and Parse illustration"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain'
        }}
      />
    </div>
  );
}