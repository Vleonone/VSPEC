import aiReviewImage from '../../assets/ai-review.webp';

interface AiReviewOptimizedProps {
  width?: string;
  height?: string;
}

export default function AiReviewOptimized({
  width = '100%',
  height = '100%'
}: AiReviewOptimizedProps) {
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
        src={aiReviewImage}
        alt="AI Review illustration"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain'
        }}
      />
    </div>
  );
}
