import publishImage from '../../assets/publish.webp';

interface PublishOptimizedProps {
  width?: string;
  height?: string;
}

export default function PublishOptimized({ 
  width = '100%', 
  height = '100%' 
}: PublishOptimizedProps) {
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
        src={publishImage}
        alt="Publish illustration"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain'
        }}
      />
    </div>
  );
}