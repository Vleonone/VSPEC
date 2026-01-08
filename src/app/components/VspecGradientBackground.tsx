/**
 * VSPEC Gradient Background Component
 * 
 * A subtle, professional background with brand color gradients
 * Designed to add depth without competing with content
 * 
 * Usage:
 * <VspecGradientBackground variant="default" />
 * 
 * Variants:
 * - "default": Subtle top-center radial gradient
 * - "hero": Stronger gradient for hero sections
 * - "minimal": Extra subtle for content-heavy pages
 */

interface VspecGradientBackgroundProps {
  variant?: 'default' | 'hero' | 'minimal';
  showGrid?: boolean;
}

export default function VspecGradientBackground({ 
  variant = 'default',
  showGrid = true 
}: VspecGradientBackgroundProps) {
  
  // Gradient intensity based on variant
  const gradientConfig = {
    default: {
      gradientOpacity: 0.06,
      gradientSize: '1400px',
      gradientTop: '-200px',
      accentOpacity: 0.03
    },
    hero: {
      gradientOpacity: 0.08,
      gradientSize: '1800px',
      gradientTop: '-300px',
      accentOpacity: 0.04
    },
    minimal: {
      gradientOpacity: 0.03,
      gradientSize: '1200px',
      gradientTop: '-150px',
      accentOpacity: 0.02
    }
  };

  const config = gradientConfig[variant];

  return (
    <div 
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{ zIndex: 0 }}
    >
      {/* Dot Grid Pattern - Ultra Subtle */}
      {showGrid && (
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            radial-gradient(circle at center, rgba(124, 133, 237, ${config.accentOpacity}) 0.5px, transparent 0.5px)
          `,
          backgroundSize: '24px 24px',
          opacity: 0.6
        }} />
      )}

      {/* Main Radial Gradient - Top Center */}
      <div style={{
        position: 'absolute',
        top: config.gradientTop,
        left: '50%',
        transform: 'translateX(-50%)',
        width: config.gradientSize,
        height: config.gradientSize,
        background: `radial-gradient(circle at center, rgba(124, 133, 237, ${config.gradientOpacity}) 0%, transparent 60%)`,
        pointerEvents: 'none'
      }} />

      {/* Accent Gradient - Bottom Right (Very Subtle) */}
      <div style={{
        position: 'absolute',
        bottom: '-300px',
        right: '-300px',
        width: '900px',
        height: '900px',
        background: `radial-gradient(circle at center, rgba(124, 133, 237, ${config.accentOpacity}) 0%, transparent 50%)`,
        pointerEvents: 'none'
      }} />

      {/* Soft Edge Vignette */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 0%, rgba(250, 250, 250, 0.3) 100%)',
        pointerEvents: 'none'
      }} />
    </div>
  );
}
