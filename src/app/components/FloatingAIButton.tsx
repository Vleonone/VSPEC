import { Sparkles } from 'lucide-react';

interface FloatingAIButtonProps {
  onClick: () => void;
  hasIssues?: boolean;
  issueCount?: number;
}

export function FloatingAIButton({ onClick, hasIssues = false, issueCount = 0 }: FloatingAIButtonProps) {
  return (
    <button
      onClick={onClick}
      className="xl:hidden fixed bottom-6 right-6 z-30 group"
      style={{
        width: '64px',
        height: '64px',
        borderRadius: '50%',
        background: 'var(--color-primary)',
        boxShadow: `
          0 4px 12px rgba(124, 133, 237, 0.3),
          0 8px 24px rgba(124, 133, 237, 0.2),
          0 16px 48px rgba(124, 133, 237, 0.15)
        `,
        border: 'none',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'relative',
        overflow: 'visible'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.1) translateY(-2px)';
        e.currentTarget.style.boxShadow = `
          0 6px 16px rgba(124, 133, 237, 0.4),
          0 12px 32px rgba(124, 133, 237, 0.25),
          0 20px 60px rgba(124, 133, 237, 0.2)
        `;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1) translateY(0)';
        e.currentTarget.style.boxShadow = `
          0 4px 12px rgba(124, 133, 237, 0.3),
          0 8px 24px rgba(124, 133, 237, 0.2),
          0 16px 48px rgba(124, 133, 237, 0.15)
        `;
      }}
      aria-label="Open AI Assistant"
    >
      {/* Pulsing glow ring - breathing animation */}
      <div
        className="absolute inset-0 rounded-full animate-pulse"
        style={{
          background: 'rgba(124, 133, 237, 0.4)',
          filter: 'blur(12px)',
          animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
        }}
      />

      {/* Main icon */}
      <div className="relative z-10 flex items-center justify-center w-full h-full">
        <Sparkles 
          className="w-7 h-7" 
          style={{ 
            color: '#FFFFFF',
            filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2))'
          }} 
          strokeWidth={2.5}
        />
      </div>

      {/* Issue badge - if there are pending issues */}
      {hasIssues && issueCount > 0 && (
        <div
          className="absolute -top-1 -right-1 flex items-center justify-center"
          style={{
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            background: '#DC2626',
            border: '2px solid #FFFFFF',
            boxShadow: '0 2px 8px rgba(220, 38, 38, 0.3)',
            fontSize: '11px',
            fontWeight: '700',
            color: '#FFFFFF',
            fontFamily: 'Inter, sans-serif'
          }}
        >
          {issueCount > 9 ? '9+' : issueCount}
        </div>
      )}

      {/* Ripple effect on tap */}
      <style>{`
        @keyframes ripple {
          0% {
            transform: scale(1);
            opacity: 0.5;
          }
          100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }
      `}</style>
    </button>
  );
}
