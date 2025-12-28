/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * VSPEC Video Background Component
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * 
 * Full-screen video background with overlay support
 * Optimized for performance and accessibility
 */

interface VideoBackgroundProps {
  videoSrc: string;
  videoSrcWebm?: string; // Optional WebM fallback
  posterSrc?: string; // Optional poster image
  overlay?: boolean; // Show dark overlay
  overlayOpacity?: number; // Overlay opacity (0-1)
  className?: string;
  children?: React.ReactNode;
}

export default function VideoBackground({
  videoSrc,
  videoSrcWebm,
  posterSrc,
  overlay = true,
  overlayOpacity = 0.5,
  className = '',
  children
}: VideoBackgroundProps) {
  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      {/* Video Element */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster={posterSrc}
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        {videoSrcWebm && <source src={videoSrcWebm} type="video/webm" />}
        <source src={videoSrc} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Optional Overlay */}
      {overlay && (
        <div 
          className="absolute inset-0 bg-black"
          style={{ opacity: overlayOpacity }}
        />
      )}

      {/* Content Layer */}
      {children && (
        <div className="relative z-10 w-full h-full">
          {children}
        </div>
      )}
    </div>
  );
}
