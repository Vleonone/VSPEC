/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * VSPEC VDID Promo Banner
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * 
 * Top promotional banner for VDID (Decentralized Identity) registration offer
 * Offers 1 month free PRO subscription when signing up with VDID
 */

import { Link } from 'react-router-dom';
import { Sparkles, X } from 'lucide-react';
import { useState, useEffect } from 'react';

interface VDIDPromoBannerProps {
  onDismiss?: () => void;
}

export default function VDIDPromoBanner({ onDismiss }: VDIDPromoBannerProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto-dismiss on mobile after 5 seconds
  useEffect(() => {
    if (isMobile && isVisible) {
      const timer = setTimeout(() => {
        handleDismiss();
      }, 5000);
      
      return () => clearTimeout(timer);
    }
  }, [isMobile, isVisible]);

  const handleDismiss = () => {
    setIsVisible(false);
    if (onDismiss) {
      onDismiss();
    }
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        background: '#7C85ED', // VSPEC purple
        color: '#FFFFFF',
        padding: '12px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}
    >
      {/* Content Container */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '28px',
          maxWidth: '1400px',
          width: '100%',
          position: 'relative'
        }}
      >
        {/* Left: Main Message */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}
        >
          {/* Icon */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '28px',
              height: '28px',
              background: 'rgba(255, 255, 255, 0.2)',
              borderRadius: '50%'
            }}
          >
            <Sparkles style={{ width: '16px', height: '16px', color: '#FFFFFF' }} />
          </div>

          {/* Text */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '15px',
                fontWeight: 700,
                letterSpacing: '-0.01em'
              }}
            >
              Sign up with VDID
            </span>
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '15px',
                fontWeight: 400
              }}
            >
              — Get 1 Month PRO Free. Decentralized, secure, your control.
            </span>
          </div>
        </div>

        {/* Right: CTA Button */}
        <Link
          to="/signup?promo=vdid-free"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            padding: '8px 20px',
            background: 'rgba(255, 255, 255, 0.2)',
            border: '1px solid rgba(255, 255, 255, 0.4)',
            borderRadius: '100px',
            color: '#FFFFFF',
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            fontWeight: 600,
            textDecoration: 'none',
            transition: 'all 0.2s ease',
            whiteSpace: 'nowrap'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.6)';
            e.currentTarget.style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.4)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          Get Started
        </Link>

        {/* Close Button */}
        <button
          onClick={handleDismiss}
          style={{
            position: 'absolute',
            right: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '32px',
            height: '32px',
            background: 'transparent',
            border: 'none',
            borderRadius: '50%',
            color: '#FFFFFF',
            cursor: 'pointer',
            transition: 'background 0.2s ease',
            opacity: 0.7
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
            e.currentTarget.style.opacity = '1';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.opacity = '0.7';
          }}
          aria-label="Dismiss banner"
        >
          <X style={{ width: '16px', height: '16px' }} />
        </button>
      </div>

      {/* Responsive Styles for Mobile */}
      <style>{`
        @media (max-width: 768px) {
          div[style*="gap: 28px"] {
            flex-direction: column;
            gap: 12px !important;
            padding: 0 40px 0 20px;
          }
          div[style*="gap: 8px"][style*="flex-wrap: wrap"] {
            flex-direction: column;
            align-items: flex-start;
            gap: 4px !important;
          }
        }
      `}</style>
    </div>
  );
}
