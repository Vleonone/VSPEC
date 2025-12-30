import { useEffect, useState, useRef } from 'react';
import mascotImage from '../../assets/vspec-mascot.webp';

interface MascotAnimationProps {
  size?: number;
}

export default function MascotAnimation({
  size = 200
}: MascotAnimationProps) {
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const animationRef = useRef<number>();
  const timeRef = useRef(0);

  // Floating animation
  useEffect(() => {
    const animate = () => {
      timeRef.current += 0.02;

      // Smooth floating movement in a figure-8 pattern
      const newX = 50 + Math.sin(timeRef.current * 0.5) * 15;
      const newY = 50 + Math.sin(timeRef.current * 0.3) * 10 + Math.cos(timeRef.current * 0.7) * 5;

      setPosition({ x: newX, y: newY });
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '100%',
        background: 'linear-gradient(135deg, rgba(124, 133, 237, 0.05) 0%, rgba(124, 133, 237, 0.1) 100%)',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Background Particles */}
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${15 + (i % 4) * 25}%`,
            top: `${20 + Math.floor(i / 4) * 40}%`,
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: 'rgba(124, 133, 237, 0.3)',
            animation: `particleFloat ${3 + i * 0.5}s ease-in-out infinite`,
            animationDelay: `${i * 0.3}s`,
          }}
        />
      ))}

      {/* Floating Documents */}
      {[...Array(3)].map((_, i) => (
        <div
          key={`doc-${i}`}
          style={{
            position: 'absolute',
            left: `${20 + i * 30}%`,
            top: `${30 + (i % 2) * 40}%`,
            animation: `docFloat ${4 + i}s ease-in-out infinite`,
            animationDelay: `${i * 0.5}s`,
            opacity: 0.8,
          }}
        >
          <svg width="40" height="50" viewBox="0 0 40 50" fill="none">
            <rect x="2" y="2" width="36" height="46" rx="4" fill="white" stroke="#7C85ED" strokeWidth="2"/>
            <line x1="10" y1="15" x2="30" y2="15" stroke="#7C85ED" strokeWidth="2" opacity="0.5"/>
            <line x1="10" y1="23" x2="25" y2="23" stroke="#7C85ED" strokeWidth="2" opacity="0.5"/>
            <line x1="10" y1="31" x2="28" y2="31" stroke="#7C85ED" strokeWidth="2" opacity="0.5"/>
          </svg>
        </div>
      ))}

      {/* Main Mascot */}
      <div
        style={{
          position: 'absolute',
          left: `${position.x}%`,
          top: `${position.y}%`,
          transform: `translate(-50%, -50%) ${isHovered ? 'scale(1.1)' : 'scale(1)'}`,
          transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
          cursor: 'pointer',
          zIndex: 10,
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div
          style={{
            width: `${size}px`,
            height: `${size}px`,
            position: 'relative',
            animation: 'bounce 2s ease-in-out infinite',
          }}
        >
          <img
            src={mascotImage}
            alt="VSPEC Mascot"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              filter: 'drop-shadow(0 10px 20px rgba(124, 133, 237, 0.4))',
            }}
          />

          {/* Sparkles when hovered */}
          {isHovered && (
            <>
              <div style={{
                position: 'absolute',
                top: '-10px',
                left: '20%',
                animation: 'sparkle 0.6s ease-in-out infinite',
              }}>
                ✨
              </div>
              <div style={{
                position: 'absolute',
                top: '10%',
                right: '10%',
                animation: 'sparkle 0.6s ease-in-out infinite 0.2s',
              }}>
                ✨
              </div>
            </>
          )}
        </div>
      </div>

      {/* Trail effect */}
      <div
        style={{
          position: 'absolute',
          left: `${position.x - 5}%`,
          top: `${position.y + 5}%`,
          transform: 'translate(-50%, -50%)',
          width: `${size * 0.8}px`,
          height: `${size * 0.8}px`,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124, 133, 237, 0.2) 0%, transparent 70%)',
          transition: 'all 0.5s ease-out',
          pointerEvents: 'none',
        }}
      />

      <style>{`
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        @keyframes particleFloat {
          0%, 100% {
            transform: translateY(0) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-20px) scale(1.2);
            opacity: 0.6;
          }
        }

        @keyframes docFloat {
          0%, 100% {
            transform: translateY(0) rotate(-5deg);
          }
          50% {
            transform: translateY(-15px) rotate(5deg);
          }
        }

        @keyframes sparkle {
          0%, 100% {
            transform: scale(0) rotate(0deg);
            opacity: 0;
          }
          50% {
            transform: scale(1) rotate(180deg);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
