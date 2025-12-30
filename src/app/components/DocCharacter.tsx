import { useEffect, useState } from 'react';
// import docSmile from 'figma:asset/3e1323ce6af47115fd63945fd7b44e1c0cbaaad7.png';
const docSmile = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"%3E%3Crect fill="%237C85ED" width="120" height="120" rx="12"/%3E%3Ctext x="60" y="70" text-anchor="middle" font-size="40"%3E😊%3C/text%3E%3C/svg%3E';

interface DocCharacterProps {
  size?: number;
  emotion?: 'happy' | 'excited' | 'thinking' | 'waving' | 'pointing' | 'celebrating' | 'normal' | 'working' | 'success' | 'curious';
  animate?: boolean;
  showArms?: boolean;
  showLegs?: boolean;
}

export default function DocCharacter({ 
  size = 120, 
  emotion = 'happy',
  animate = false,
  showArms = true,
  showLegs = true
}: DocCharacterProps) {
  const [bouncing, setBouncing] = useState(false);

  useEffect(() => {
    if (animate) {
      const interval = setInterval(() => {
        setBouncing(true);
        setTimeout(() => setBouncing(false), 600);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [animate]);

  const getArmPosition = () => {
    switch (emotion) {
      case 'waving':
        return { left: 'rotate(-45deg) translateY(-10px)', right: 'rotate(45deg) translateY(-20px)' };
      case 'pointing':
        return { left: 'rotate(-30deg)', right: 'rotate(90deg) translateX(10px)' };
      case 'celebrating':
        return { left: 'rotate(-60deg) translateY(-15px)', right: 'rotate(60deg) translateY(-15px)' };
      case 'excited':
        return { left: 'rotate(-45deg) translateY(-8px)', right: 'rotate(45deg) translateY(-8px)' };
      case 'thinking':
        return { left: 'rotate(-10deg)', right: 'rotate(45deg) translateY(5px)' };
      default:
        return { left: 'rotate(-20deg)', right: 'rotate(20deg)' };
    }
  };

  const getFaceExpression = () => {
    switch (emotion) {
      case 'happy':
      case 'normal':
        return { eyes: '😊', mouth: 'translateY(0)' };
      case 'excited':
      case 'celebrating':
        return { eyes: '🤩', mouth: 'translateY(0) scale(1.2)' };
      case 'thinking':
      case 'curious':
        return { eyes: '🤔', mouth: 'translateY(2px) scale(0.9)' };
      case 'working':
        return { eyes: '😌', mouth: 'translateY(0)' };
      case 'success':
        return { eyes: '😄', mouth: 'translateY(0) scale(1.1)' };
      case 'waving':
        return { eyes: '😊', mouth: 'translateY(0)' };
      case 'pointing':
        return { eyes: '😃', mouth: 'translateY(0)' };
      default:
        return { eyes: '😊', mouth: 'translateY(0)' };
    }
  };

  const armPos = getArmPosition();
  const faceExp = getFaceExpression();

  return (
    <div
      style={{
        position: 'relative',
        width: `${size}px`,
        height: `${size}px`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Left Arm */}
      {showArms && (
        <div
          style={{
            position: 'absolute',
            left: '15%',
            top: '40%',
            width: '30%',
            height: '8%',
            background: '#6C63FF',
            borderRadius: '20px',
            transformOrigin: 'right center',
            transform: armPos.left,
            transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
            boxShadow: '0 2px 8px rgba(124, 133, 237, 0.3)',
          }}
        >
          {/* Hand */}
          <div
            style={{
              position: 'absolute',
              left: '-8px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '16px',
              height: '16px',
              background: '#6C63FF',
              borderRadius: '50%',
              boxShadow: '0 2px 6px rgba(124, 133, 237, 0.4)',
            }}
          />
        </div>
      )}

      {/* Right Arm */}
      {showArms && (
        <div
          style={{
            position: 'absolute',
            right: '15%',
            top: '40%',
            width: '30%',
            height: '8%',
            background: '#6C63FF',
            borderRadius: '20px',
            transformOrigin: 'left center',
            transform: armPos.right,
            transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
            boxShadow: '0 2px 8px rgba(124, 133, 237, 0.3)',
          }}
        >
          {/* Hand */}
          <div
            style={{
              position: 'absolute',
              right: '-8px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '16px',
              height: '16px',
              background: '#6C63FF',
              borderRadius: '50%',
              boxShadow: '0 2px 6px rgba(124, 133, 237, 0.4)',
            }}
          />
        </div>
      )}

      {/* Main Body - Document Icon with Smile */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: bouncing ? 'translateY(-10px)' : 'translateY(0)',
          transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        <img
          src={docSmile}
          alt="VSPEC Character"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            filter: 'drop-shadow(0 4px 12px rgba(124, 133, 237, 0.3))',
          }}
        />

        {/* Expression Overlay (if needed for more emotions) */}
        <div
          style={{
            position: 'absolute',
            top: '45%',
            left: '50%',
            transform: `translate(-50%, -50%) ${faceExp.mouth}`,
            fontSize: `${size * 0.15}px`,
            transition: 'all 0.3s ease',
            opacity: 0.9,
          }}
        >
          {emotion === 'celebrating' && '🎉'}
        </div>
      </div>

      {/* Left Leg */}
      {showLegs && (
        <div
          style={{
            position: 'absolute',
            left: '35%',
            bottom: '5%',
            width: '8%',
            height: '25%',
            background: '#6C63FF',
            borderRadius: '10px',
            boxShadow: '0 2px 6px rgba(124, 133, 237, 0.3)',
          }}
        >
          {/* Foot */}
          <div
            style={{
              position: 'absolute',
              bottom: '-6px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '18px',
              height: '10px',
              background: '#6C63FF',
              borderRadius: '10px',
              boxShadow: '0 2px 4px rgba(124, 133, 237, 0.4)',
            }}
          />
        </div>
      )}

      {/* Right Leg */}
      {showLegs && (
        <div
          style={{
            position: 'absolute',
            right: '35%',
            bottom: '5%',
            width: '8%',
            height: '25%',
            background: '#6C63FF',
            borderRadius: '10px',
            boxShadow: '0 2px 6px rgba(124, 133, 237, 0.3)',
          }}
        >
          {/* Foot */}
          <div
            style={{
              position: 'absolute',
              bottom: '-6px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '18px',
              height: '10px',
              background: '#6C63FF',
              borderRadius: '10px',
              boxShadow: '0 2px 4px rgba(124, 133, 237, 0.4)',
            }}
          />
        </div>
      )}

      <style>{`
        @keyframes wave {
          0%, 100% { transform: rotate(45deg) translateY(-20px); }
          50% { transform: rotate(65deg) translateY(-25px); }
        }
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
      `}</style>
    </div>
  );
}
