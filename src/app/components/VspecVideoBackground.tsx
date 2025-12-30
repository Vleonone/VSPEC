/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * VSPEC Hero Video Background
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * 
 * Professional video background for hero section
 * Can be used as drop-in replacement for VspecGradientBackground
 */

interface VspecVideoBackgroundProps {
  videoSrc?: string;
  children?: React.ReactNode;
  showFallbackGradient?: boolean; // Show gradient if video fails to load
}

export default function VspecVideoBackground({
  videoSrc = '/videos/hero-background.mp4',
  children,
  showFallbackGradient = true
}: VspecVideoBackgroundProps) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Video Background Layer */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover"
          onError={(e) => {
            // Hide video if failed to load
            e.currentTarget.style.display = 'none';
          }}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      </div>

      {/* Fallback Gradient (shows if video doesn't load) */}
      {showFallbackGradient && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#7C85ED]/5 via-transparent to-[#7C85ED]/10" />
      )}

      {/* Brand Color Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#7C85ED]/10 via-transparent to-white/80" />

      {/* Dot Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle, #7C85ED 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
          backgroundPosition: '0 0, 16px 16px'
        }}
      />

      {/* Edge Vignette */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(250, 250, 250, 0.8) 100%)'
        }}
      />

      {/* Top Fade */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white/50 to-transparent" />

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-white via-white/80 to-transparent" />

      {/* Content Layer */}
      {children}
    </div>
  );
}
