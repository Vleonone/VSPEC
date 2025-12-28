import { useEffect, useState } from 'react';
import VspecLogo from './VspecLogo';
import { useResponsive } from '../hooks/useResponsive';

export default function HeroFlowAnimation() {
  const { isMobile, isTablet } = useResponsive();
  const [progress, setProgress] = useState(0);

  // Responsive scaling
  const scale = isMobile ? 0.55 : isTablet ? 0.75 : 1;
  const logoSize = isMobile ? 100 : isTablet ? 140 : 180;

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 0.5));
    }, 20);
    return () => clearInterval(interval);
  }, []);

  // Calculate progress for each stage
  const stage1 = Math.min(progress / 25, 1); // 0-25%
  const stage2 = Math.max(0, Math.min((progress - 25) / 25, 1)); // 25-50%
  const stage3 = Math.max(0, Math.min((progress - 50) / 25, 1)); // 50-75%
  const stage4 = Math.max(0, Math.min((progress - 75) / 25, 1)); // 75-100%

  return (
    <div className="hero-flow-animation relative w-full h-[280px] sm:h-[350px] md:h-[450px] lg:h-[600px] flex items-center justify-center">
      {/* Center Logo - enlarged size */}
      <div className="relative z-10">
        <div 
          className="transition-all duration-700"
          style={{
            transform: `scale(${0.9 + progress / 500})`,
            opacity: 0.95 + progress / 2000
          }}
        >
          <VspecLogo size={logoSize} variant="monochrome" />
        </div>
        
        {/* Text below Logo */}
        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap">
          <p className="text-sm text-gray-400 font-medium tracking-wide" style={{
            fontFamily: "var(--font-logo, 'Geist'), 'Space Grotesk', sans-serif"
          }}>
            VSPEC WORKFLOW
          </p>
        </div>
      </div>

      {/* Flowing document pages */}
      <div
        className="absolute inset-0 flex items-center justify-center overflow-hidden"
        style={{ transform: `scale(${scale})`, transformOrigin: 'center center' }}
      >
        {/* Stage 1: Upload - fly in from bottom left */}
        <div
          className="absolute"
          style={{
            left: `${-20 + stage1 * 40}%`,
            bottom: `${-10 + stage1 * 60}%`,
            opacity: stage1 * (1 - stage2 * 0.5),
            transform: `scale(${0.8 + stage1 * 0.4}) rotate(${-15 + stage1 * 15}deg)`,
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        >
          <div
            className="w-32 h-40 rounded-lg"
            style={{
              background: 'linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)',
              border: '2px solid #e5e5e5',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
              padding: '16px'
            }}
          >
            <div className="space-y-2">
              <div className="h-2 bg-gray-300 rounded w-3/4" />
              <div className="h-2 bg-gray-200 rounded w-full" />
              <div className="h-2 bg-gray-200 rounded w-5/6" />
              <div className="h-8 bg-gray-100 rounded mt-3" />
              <div className="h-2 bg-gray-200 rounded w-4/5" />
            </div>
          </div>
        </div>

        {/* Stage 2: AI Processing - center processing */}
        <div
          className="absolute"
          style={{
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            opacity: stage2 * (1 - stage3 * 0.5),
            scale: `${0.5 + stage2 * 0.5}`
          }}
        >
          {/* Scan line effect */}
          <div className="relative w-40 h-48">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(180deg, transparent ${stage2 * 100 - 20}%, rgba(99, 102, 241, 0.1) ${stage2 * 100}%, transparent ${stage2 * 100 + 20}%)`,
                  animationName: stage2 > 0 ? 'scan' : 'none',
                  animationDuration: '2s',
                  animationTimingFunction: 'ease-in-out',
                  animationIterationCount: 'infinite',
                  animationDelay: `${i * 0.3}s`
                }}
              />
            ))}
            {/* AI indicator */}
            <div
              className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 rounded"
              style={{
                background: 'rgba(99, 102, 241, 0.1)',
                border: '1px solid rgba(99, 102, 241, 0.2)'
              }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
              <span className="text-[10px] text-indigo-600 font-medium">AI</span>
            </div>
          </div>
        </div>

        {/* Stage 3: Team Collaboration - right side multi-person */}
        <div
          className="absolute"
          style={{
            right: `${-20 + stage3 * 25}%`,
            top: `${30 + Math.sin(progress / 10) * 5}%`,
            opacity: stage3 * (1 - stage4 * 0.5),
            transform: `scale(${0.6 + stage3 * 0.4})`,
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        >
          <div className="relative">
            {/* Document card */}
            <div
              className="w-32 h-40 rounded-lg"
              style={{
                background: '#ffffff',
                border: '2px solid #e5e5e5',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
                padding: '16px'
              }}
            >
              <div className="space-y-2">
                <div className="h-2 bg-gray-300 rounded w-3/4" />
                <div className="h-2 bg-gray-200 rounded w-full" />
                <div className="h-2 bg-indigo-100 rounded w-5/6" />
              </div>
            </div>
            {/* Collaborator avatars */}
            <div className="absolute -top-2 -right-2 flex">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="w-6 h-6 rounded-full border-2 border-white"
                  style={{
                    background: ['#6366f1', '#8b5cf6', '#ec4899'][i],
                    marginLeft: i > 0 ? '-8px' : '0',
                    zIndex: 3 - i
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Stage 4: Published - top publish */}
        <div
          className="absolute"
          style={{
            right: `${15 + stage4 * 20}%`,
            top: `${-10 + stage4 * 25}%`,
            opacity: stage4,
            transform: `scale(${0.5 + stage4 * 0.5}) rotate(${stage4 * 5}deg)`,
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        >
          <div
            className="w-28 h-36 rounded-lg"
            style={{
              background: 'linear-gradient(135deg, #fafafa 0%, #ffffff 100%)',
              border: '2px solid #10b981',
              boxShadow: '0 10px 30px rgba(16, 185, 129, 0.15)',
              padding: '12px'
            }}
          >
            <div className="space-y-2">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <div className="h-1.5 bg-gray-300 rounded w-12" />
              </div>
              <div className="h-1.5 bg-gray-200 rounded w-full" />
              <div className="h-1.5 bg-gray-200 rounded w-4/5" />
            </div>
          </div>
        </div>

        {/* Connection lines - data flow */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Upload to AI */}
          <path
            d={`M ${20 + stage1 * 40} ${90 - stage1 * 60} Q 40 60, 50 50`}
            fill="none"
            stroke="#e5e5e5"
            strokeWidth="0.5"
            strokeDasharray="2,2"
            style={{
              opacity: stage1 * 0.5,
              strokeDashoffset: -progress * 2
            }}
          />

          {/* AI to Collaboration */}
          <path
            d={`M 50 50 Q 65 45, ${80 - 20 + stage3 * 25} ${30 + Math.sin(progress / 10) * 5}`}
            fill="none"
            stroke="#e5e5e5"
            strokeWidth="0.5"
            strokeDasharray="2,2"
            style={{
              opacity: stage2 * 0.5,
              strokeDashoffset: -progress * 2
            }}
          />

          {/* Collaboration to Published */}
          <path
            d={`M ${80 - 20 + stage3 * 25} ${30} Q 75 20, ${35 + stage4 * 20} ${15 + stage4 * 25}`}
            fill="none"
            stroke="#10b981"
            strokeWidth="0.5"
            strokeDasharray="2,2"
            style={{
              opacity: stage3 * 0.5,
              strokeDashoffset: -progress * 2
            }}
          />
        </svg>

        {/* Flowing particles */}
        {stage1 > 0 && (
          <div
            className="absolute w-1 h-1 rounded-full bg-indigo-400"
            style={{
              left: `${20 + (progress % 25) * 1.2}%`,
              top: `${90 - (progress % 25) * 1.6}%`,
              opacity: 0.6,
              transition: 'all 0.1s linear'
            }}
          />
        )}
      </div>

      <style>{`
        @keyframes scan {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}