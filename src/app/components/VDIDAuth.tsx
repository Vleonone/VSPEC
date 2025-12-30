import { useState } from 'react';
import { Check, AlertCircle, Loader2 } from 'lucide-react';
import VDIDLogoIcon from './VDIDLogoIcon';
import { initiateVDIDLogin, isVDIDConfigured } from '../../lib/vdid';

interface VDIDAuthResult {
  success: boolean;
  vid?: string;
  did?: string;
  address?: string;
  promoEligible?: boolean;
  error?: string;
}

interface VDIDAuthButtonProps {
  onAuthSuccess?: (result: VDIDAuthResult) => void;
  onAuthError?: (error: string) => void;
  variant?: 'primary' | 'secondary' | 'glass';
  isSignup?: boolean;
}

function VDIDAuthButton({
  onAuthSuccess,
  onAuthError,
  variant = 'glass',
  isSignup = false
}: VDIDAuthButtonProps) {
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleVDIDAuth = async () => {
    setIsConnecting(true);
    setError(null);

    try {
      // Check if VDID is configured
      if (!isVDIDConfigured()) {
        // Fallback to direct wallet connection if VDID is not configured
        await handleDirectWalletAuth();
        return;
      }

      // Redirect to VDID OAuth
      initiateVDIDLogin(isSignup);

    } catch (err: any) {
      const errorMessage = err.message || 'Failed to authenticate with VDID';
      setError(errorMessage);
      setIsConnecting(false);

      if (onAuthError) {
        onAuthError(errorMessage);
      }
    }
  };

  // Fallback: Direct wallet connection (when VDID is not configured)
  const handleDirectWalletAuth = async () => {
    try {
      if (typeof window.ethereum === 'undefined') {
        throw new Error('No Web3 wallet detected. Please install MetaMask or similar.');
      }

      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      });

      if (!accounts || accounts.length === 0) {
        throw new Error('No accounts found. Please unlock your wallet.');
      }

      const address = accounts[0];
      const did = `did:ethr:${address}`;

      await new Promise(resolve => setTimeout(resolve, 1500));

      const result: VDIDAuthResult = {
        success: true,
        did,
        address,
        promoEligible: isSignup,
      };

      if (onAuthSuccess) {
        onAuthSuccess(result);
      }

      return result;

    } catch (err: any) {
      throw err;
    } finally {
      setIsConnecting(false);
    }
  };

  const getButtonStyle = () => {
    const baseStyle: React.CSSProperties = {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      padding: '14px 24px',
      borderRadius: '8px',
      fontFamily: 'Inter, sans-serif',
      fontSize: '15px',
      fontWeight: 600,
      cursor: isConnecting ? 'not-allowed' : 'pointer',
      transition: 'all 0.2s ease',
      border: 'none',
      opacity: isConnecting ? 0.7 : 1,
    };

    if (variant === 'primary') {
      return {
        ...baseStyle,
        background: '#6C63FF',
        color: '#FFFFFF',
      };
    } else if (variant === 'secondary') {
      return {
        ...baseStyle,
        background: '#FAFAFA',
        color: 'var(--text-primary)',
        border: '1px solid #E0E0E0',
      };
    } else {
      return {
        ...baseStyle,
        background: 'rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        color: '#FFFFFF',
      };
    }
  };

  return (
    <div style={{ width: '100%' }}>
      <button
        onClick={handleVDIDAuth}
        disabled={isConnecting}
        style={getButtonStyle()}
        onMouseEnter={(e) => {
          if (!isConnecting) {
            if (variant === 'primary') {
              e.currentTarget.style.background = '#6B70E0';
            } else if (variant === 'secondary') {
              e.currentTarget.style.background = '#F0F0F0';
            } else {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.12)';
            }
          }
        }}
        onMouseLeave={(e) => {
          if (variant === 'primary') {
            e.currentTarget.style.background = '#6C63FF';
          } else if (variant === 'secondary') {
            e.currentTarget.style.background = '#FAFAFA';
          } else {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
          }
        }}
      >
        {isConnecting ? (
          <>
            <Loader2 style={{ width: '18px', height: '18px' }} className="animate-spin" />
            Connecting...
          </>
        ) : (
          <>
            <VDIDLogoIcon size={18} color="#FFFFFF" />
            {isSignup ? 'Sign up with VDID' : 'Login with VDID'}
          </>
        )}
      </button>

      {error && (
        <div
          style={{
            marginTop: '12px',
            padding: '12px',
            background: '#FEF2F2',
            border: '1px solid #FCA5A5',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '8px'
          }}
        >
          <AlertCircle style={{ width: '16px', height: '16px', color: '#DC2626', flexShrink: 0, marginTop: '2px' }} />
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              fontWeight: 400,
              color: '#991B1B',
              lineHeight: '1.5'
            }}
          >
            {error}
          </div>
        </div>
      )}
    </div>
  );
}

function VDIDBenefitsCard() {
  const benefits = [
    'No email or password required',
    'Full control of your identity',
    'Enhanced privacy & security',
    '1 month PRO subscription (new users)',
    'Cross-platform authentication',
    'Decentralized data ownership'
  ];

  return (
    <div
      style={{
        padding: '24px',
        background: 'rgba(124, 133, 237, 0.08)',
        border: '1px solid rgba(124, 133, 237, 0.2)',
        borderRadius: '12px',
        marginTop: '24px'
      }}
    >
      <div style={{ marginBottom: '16px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '8px'
          }}
        >
          <VDIDLogoIcon size={20} color="#6C63FF" />
          <h3
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '16px',
              fontWeight: 700,
              color: 'var(--text-primary)',
              margin: 0
            }}
          >
            Why use VDID?
          </h3>
        </div>
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            fontWeight: 400,
            color: 'var(--text-muted)',
            lineHeight: '1.5',
            margin: 0
          }}
        >
          Decentralized Identity puts you in control
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {benefits.map((benefit, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '10px'
            }}
          >
            <div
              style={{
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                background: '#6C63FF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                marginTop: '2px'
              }}
            >
              <Check style={{ width: '12px', height: '12px', color: '#FFFFFF' }} />
            </div>
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                fontWeight: 400,
                color: '#2A2A2A',
                lineHeight: '1.5'
              }}
            >
              {benefit}
            </span>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: '16px',
          padding: '12px',
          background: 'rgba(124, 133, 237, 0.06)',
          borderRadius: '6px'
        }}
      >
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '12px',
            fontWeight: 400,
            color: 'var(--text-muted)',
            lineHeight: '1.5',
            margin: 0
          }}
        >
          VDID is powered by Velon Protocol - your identity, your control.
        </p>
      </div>
    </div>
  );
}

interface VDIDStatusBadgeProps {
  vid?: string;
  did?: string;
  address?: string;
}

function VDIDStatusBadge({ vid, did, address }: VDIDStatusBadgeProps) {
  const truncateAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  // Display VID if available, otherwise show truncated address
  const displayText = vid || (address ? truncateAddress(address) : 'Connected');

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 16px',
        background: 'rgba(124, 133, 237, 0.1)',
        border: '1px solid rgba(124, 133, 237, 0.3)',
        borderRadius: '100px'
      }}
    >
      <div
        style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          background: '#6C63FF'
        }}
      />
      <span
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '13px',
          fontWeight: 600,
          color: '#6C63FF'
        }}
      >
        {displayText}
      </span>
      <VDIDLogoIcon size={14} color="#6C63FF" />
    </div>
  );
}

declare global {
  interface Window {
    ethereum?: any;
  }
}

export { VDIDAuthButton, VDIDBenefitsCard, VDIDStatusBadge };
export type { VDIDAuthResult };
