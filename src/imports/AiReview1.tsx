import aiReviewImage from '../assets/ai-review.webp';

export default function AiReview() {
  return (
    <div className="relative size-full bg-white flex items-center justify-center p-[10%]" data-name="AI Review">
      <img 
        src={aiReviewImage}
        alt="AI Review illustration"
        className="w-full h-full object-contain"
      />
    </div>
  );
}