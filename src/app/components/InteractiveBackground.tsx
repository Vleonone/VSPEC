/**
 * InteractiveBackground - Lightweight mouse-reactive background effect
 * Inspired by Framer's InteractiveSymbolGrid
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { FileText, Code, Zap, Star, Circle, Square, Triangle } from 'lucide-react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  icon: 'doc' | 'code' | 'zap' | 'star' | 'circle' | 'square' | 'triangle';
  opacity: number;
  rotation: number;
  delay: number;
}

interface InteractiveBackgroundProps {
  particleCount?: number;
  className?: string;
  variant?: 'light' | 'dark';
}

const iconComponents = {
  doc: FileText,
  code: Code,
  zap: Zap,
  star: Star,
  circle: Circle,
  square: Square,
  triangle: Triangle,
};

const iconTypes: (keyof typeof iconComponents)[] = ['doc', 'code', 'zap', 'star', 'circle', 'square', 'triangle'];

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 16 + Math.random() * 24,
    icon: iconTypes[Math.floor(Math.random() * iconTypes.length)],
    opacity: 0.03 + Math.random() * 0.07,
    rotation: Math.random() * 360,
    delay: Math.random() * 2,
  }));
}

export function InteractiveBackground({
  particleCount = 30,
  className = '',
  variant = 'light',
}: InteractiveBackgroundProps) {
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [isActive, setIsActive] = useState(false);

  const particles = useMemo(() => generateParticles(particleCount), [particleCount]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
    setIsActive(true);
  }, []);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    const onMouseMove = (e: MouseEvent) => {
      handleMouseMove(e);
      clearTimeout(timeout);
      timeout = setTimeout(() => setIsActive(false), 2000);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      clearTimeout(timeout);
    };
  }, [handleMouseMove]);

  const baseColor = variant === 'dark' ? 'rgba(255, 255, 255,' : 'rgba(124, 133, 237,';

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
      style={{ zIndex: 0 }}
    >
      {particles.map((particle) => {
        const Icon = iconComponents[particle.icon];

        // Calculate distance from mouse
        const dx = (particle.x / 100) * (typeof window !== 'undefined' ? window.innerWidth : 1000) - mousePos.x;
        const dy = (particle.y / 100) * (typeof window !== 'undefined' ? window.innerHeight : 1000) - mousePos.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = 200;
        const influence = isActive ? Math.max(0, 1 - distance / maxDistance) : 0;

        // Enhanced opacity and scale when mouse is near
        const enhancedOpacity = particle.opacity + influence * 0.15;
        const scale = 1 + influence * 0.3;
        const translateX = influence * (dx / distance) * -20 || 0;
        const translateY = influence * (dy / distance) * -20 || 0;

        return (
          <div
            key={particle.id}
            className="absolute will-change-transform"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              transform: `translate(${translateX}px, ${translateY}px) scale(${scale}) rotate(${particle.rotation}deg)`,
              transition: 'transform 0.3s ease-out, opacity 0.3s ease-out',
              animationDelay: `${particle.delay}s`,
            }}
          >
            <Icon
              className="transition-opacity duration-300"
              style={{
                width: particle.size,
                height: particle.size,
                color: `${baseColor} ${enhancedOpacity})`,
              }}
            />
          </div>
        );
      })}

      {/* Subtle gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: variant === 'dark'
            ? 'radial-gradient(circle at 50% 50%, transparent 0%, rgba(0, 0, 0, 0.3) 100%)'
            : 'radial-gradient(circle at 50% 50%, transparent 0%, rgba(250, 250, 250, 0.5) 100%)',
          pointerEvents: 'none',
        }}
      />

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
}

export default InteractiveBackground;
