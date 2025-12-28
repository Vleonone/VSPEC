/**
 * VSPEC Pricing Page
 * Redesigned for quick understanding
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Check,
  X,
  ArrowRight,
  FileText,
  Zap,
  Users,
  Sparkles,
  Building2,
  Crown,
  Info,
  TrendingUp,
  Shield,
  Workflow,
  Code,
  Loader2
} from 'lucide-react';
import { useResponsive } from '../hooks/useResponsive';
import { NavigationHeader } from '../components/NavigationHeader';
import { openCryptoCheckout, PRODUCTS, isConfigured } from '../../lib/nowpayments';
import { logger } from '../../lib/logger';

interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  price: { monthly: number | string; annual: number | string };
  popular?: boolean;
  color: string;
  features: string[];
  limits: {
    documents: string;
    aiCalls: string;
    users: string;
    storage: string;
  };
  cta: string;
  ctaLink: string;
}

export default function Pricing() {
  const { isMobile, isTablet } = useResponsive();
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const [showAllFeatures, setShowAllFeatures] = useState(false);
  const [loadingTier, setLoadingTier] = useState<string | null>(null);

  // Check for payment status on mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const paymentStatus = urlParams.get('payment');
    if (paymentStatus === 'success') {
      navigate('/dashboard?payment=success');
    }
  }, [navigate]);

  // Handle checkout with NOWPayments
  const handleCheckout = async (tierId: string) => {
    if (tierId === 'free') {
      navigate('/signup');
      return;
    }

    if (tierId === 'enterprise') {
      navigate('/contact');
      return;
    }

    setLoadingTier(tierId);

    // Get the correct product based on tier and billing cycle
    const productKey = tierId === 'pro'
      ? (billingCycle === 'monthly' ? 'pro_monthly' : 'pro_annual')
      : 'lifetime';

    try {
      // Check if NOWPayments is configured
      if (!isConfigured()) {
        logger.warn('NOWPayments not configured, redirecting to signup');
        navigate('/signup');
        return;
      }

      // Open crypto checkout
      const checkoutUrl = await openCryptoCheckout(productKey as keyof typeof PRODUCTS, {
        // userId: currentUser?.id, // Add when auth is implemented
      });

      if (!checkoutUrl) {
        logger.error('Failed to create checkout');
        alert('Payment initialization failed. Please try again.');
      }
    } catch (error) {
      logger.error('Checkout error:', error);
      alert('Payment error. Please try again.');
    } finally {
      setLoadingTier(null);
    }
  };

  const tiers: PricingTier[] = [
    {
      id: 'free',
      name: 'Free',
      tagline: 'Get started',
      price: { monthly: 0, annual: 0 },
      color: 'var(--text-muted)',
      limits: {
        documents: '3',
        aiCalls: '20/mo',
        users: '1',
        storage: '100MB',
      },
      features: [
        'Rich document editor',
        'AI writing assistant (20/mo)',
        'Basic templates',
        'PDF & Markdown export',
        'Community support',
      ],
      cta: 'Start Free',
      ctaLink: '/signup',
    },
    {
      id: 'pro',
      name: 'Pro',
      tagline: 'For professionals',
      price: { monthly: 29, annual: 290 },
      popular: true,
      color: '#7C85ED',
      limits: {
        documents: 'Unlimited',
        aiCalls: 'Unlimited',
        users: '5',
        storage: '10GB',
      },
      features: [
        'Everything in Free',
        'Unlimited AI assistance',
        'Canvas diagram workspace',
        'Auto structure generator',
        'Git sync & publish',
        'All export formats',
        'Premium templates',
        'Priority support',
      ],
      cta: 'Upgrade to Pro',
      ctaLink: '/signup',
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      tagline: 'For teams',
      price: { monthly: 'Custom', annual: 'Custom' },
      color: 'var(--text-primary)',
      limits: {
        documents: 'Unlimited',
        aiCalls: 'Unlimited',
        users: 'Unlimited',
        storage: 'Unlimited',
      },
      features: [
        'Everything in Pro',
        'Team collaboration',
        'Custom AI models',
        'VDID verification',
        'SSO integration',
        'API access',
        'Dedicated support',
        'Custom deployment',
      ],
      cta: 'Contact Sales',
      ctaLink: '/contact',
    },
  ];

  const comparisonFeatures = [
    { name: 'Documents', free: '3', pro: 'Unlimited', enterprise: 'Unlimited', icon: FileText },
    { name: 'AI Assistance', free: '20/month', pro: 'Unlimited', enterprise: 'Unlimited', icon: Sparkles },
    { name: 'Team Members', free: '1', pro: '5', enterprise: 'Unlimited', icon: Users },
    { name: 'Storage', free: '100 MB', pro: '10 GB', enterprise: 'Unlimited', icon: TrendingUp },
    { name: 'Canvas Workspace', free: false, pro: true, enterprise: true, icon: Workflow },
    { name: 'Structure Generator', free: false, pro: true, enterprise: true, icon: Zap },
    { name: 'Git Sync & Publish', free: false, pro: true, enterprise: true, icon: Code },
    { name: 'Team Collaboration', free: false, pro: false, enterprise: true, icon: Users },
    { name: 'VDID Verification', free: false, pro: false, enterprise: true, icon: Shield },
    { name: 'Custom Deployment', free: false, pro: false, enterprise: true, icon: Building2 },
  ];

  const renderValue = (value: boolean | string) => {
    if (typeof value === 'boolean') {
      return value ? (
        <Check size={20} color="#10B981" strokeWidth={2.5} />
      ) : (
        <X size={18} color="#D1D5DB" strokeWidth={2} />
      );
    }
    return (
      <span style={{
        fontFamily: 'var(--font-sans)',
        fontSize: '14px',
        fontWeight: 600,
        color: 'var(--text-secondary)',
      }}>
        {value}
      </span>
    );
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #FFFFFF 0%, #FAFAFA 100%)',
      fontFamily: 'var(--font-sans)',
    }}>
      {/* Navigation */}
      <NavigationHeader
        pageTitle="Pricing"
        showBack
        backTo="/"
        backLabel="Home"
      />

      {/* Hero Section - Simplified */}
      <section style={{
        padding: isMobile ? '40px 20px' : '60px 40px',
        textAlign: 'center',
        maxWidth: '800px',
        margin: '0 auto',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 style={{
            fontFamily: 'var(--font-sans)',
            fontWeight: 700,
            fontSize: isMobile ? '32px' : '48px',
            color: 'var(--text-primary)',
            marginBottom: '12px',
            letterSpacing: '-0.02em',
          }}>
            Simple, Transparent Pricing
          </h1>
          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: isMobile ? '16px' : '18px',
            color: 'var(--text-muted)',
            lineHeight: 1.6,
            marginBottom: '32px',
          }}>
            Start free. Scale as you grow. Cancel anytime.
          </p>

          {/* Billing Toggle */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            padding: '4px',
            background: 'white',
            border: '2px solid #E5E7EB',
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
          }}>
            <button
              onClick={() => setBillingCycle('monthly')}
              style={{
                padding: '10px 24px',
                borderRadius: '8px',
                border: 'none',
                background: billingCycle === 'monthly' ? '#7C85ED' : 'transparent',
                color: billingCycle === 'monthly' ? 'white' : '#6B7280',
                fontFamily: 'var(--font-sans)',
                fontWeight: 600,
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              style={{
                padding: '10px 24px',
                borderRadius: '8px',
                border: 'none',
                background: billingCycle === 'annual' ? '#7C85ED' : 'transparent',
                color: billingCycle === 'annual' ? 'white' : '#6B7280',
                fontFamily: 'var(--font-sans)',
                fontWeight: 600,
                fontSize: '14px',
                cursor: 'pointer',
                position: 'relative',
                transition: 'all 0.2s ease',
              }}
            >
              Annual
              <span style={{
                position: 'absolute',
                top: '-10px',
                right: '-10px',
                padding: '2px 6px',
                background: '#10B981',
                color: 'white',
                fontSize: '10px',
                fontWeight: 700,
                borderRadius: '4px',
              }}>
                -17%
              </span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* Pricing Cards - Redesigned for Quick Scan */}
      <section style={{
        padding: isMobile ? '0 16px 48px' : '0 40px 80px',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? '1fr' : 'repeat(3, 1fr)',
          gap: isMobile ? '16px' : '24px',
        }}>
          {tiers.map((tier, index) => {
            const price = tier.price[billingCycle];
            const isPopular = tier.popular;

            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                style={{
                  position: 'relative',
                  background: 'white',
                  border: isPopular ? `2px solid ${tier.color}` : '1px solid #E5E7EB',
                  borderRadius: '16px',
                  padding: '28px',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: isPopular 
                    ? '0 12px 40px rgba(124, 133, 237, 0.15)' 
                    : '0 2px 8px rgba(0, 0, 0, 0.04)',
                  transform: isPopular ? 'scale(1.05)' : 'scale(1)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = isPopular ? 'scale(1.08)' : 'scale(1.02)';
                  e.currentTarget.style.boxShadow = isPopular
                    ? '0 16px 48px rgba(124, 133, 237, 0.25)'
                    : '0 8px 24px rgba(0, 0, 0, 0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = isPopular ? 'scale(1.05)' : 'scale(1)';
                  e.currentTarget.style.boxShadow = isPopular
                    ? '0 12px 40px rgba(124, 133, 237, 0.15)'
                    : '0 2px 8px rgba(0, 0, 0, 0.04)';
                }}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div style={{
                    position: 'absolute',
                    top: '-12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    padding: '6px 16px',
                    background: 'linear-gradient(135deg, #7C85ED 0%, #6366F1 100%)',
                    color: 'white',
                    fontSize: '11px',
                    fontWeight: 700,
                    borderRadius: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    boxShadow: '0 4px 12px rgba(124, 133, 237, 0.4)',
                  }}>
                    <Crown size={12} />
                    MOST POPULAR
                  </div>
                )}

                {/* Tier Name & Tagline */}
                <div style={{ marginBottom: '24px' }}>
                  <h3 style={{
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 700,
                    fontSize: '24px',
                    color: 'var(--text-primary)',
                    marginBottom: '4px',
                  }}>
                    {tier.name}
                  </h3>
                  <p style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '14px',
                    color: 'var(--text-muted)',
                  }}>
                    {tier.tagline}
                  </p>
                </div>

                {/* Price */}
                <div style={{ marginBottom: '24px' }}>
                  {typeof price === 'number' ? (
                    <>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                        <span style={{
                          fontFamily: 'var(--font-sans)',
                          fontWeight: 700,
                          fontSize: '48px',
                          color: 'var(--text-primary)',
                          lineHeight: 1,
                        }}>
                          ${price}
                        </span>
                        <span style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '16px',
                          color: '#9CA3AF',
                        }}>
                          /{billingCycle === 'monthly' ? 'mo' : 'yr'}
                        </span>
                      </div>
                      {billingCycle === 'annual' && price > 0 && (
                        <p style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '13px',
                          color: '#10B981',
                          marginTop: '6px',
                          fontWeight: 600,
                        }}>
                          ${(price / 12).toFixed(2)}/month when paid annually
                        </p>
                      )}
                    </>
                  ) : (
                    <div style={{
                      fontFamily: 'var(--font-sans)',
                      fontWeight: 700,
                      fontSize: '36px',
                      color: 'var(--text-primary)',
                      lineHeight: 1,
                    }}>
                      {price}
                    </div>
                  )}
                </div>

                {/* Key Limits - Quick Visual */}
                <div style={{
                  padding: '16px',
                  background: '#F9FAFB',
                  borderRadius: '12px',
                  marginBottom: '24px',
                }}>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '12px',
                  }}>
                    <div>
                      <div style={{
                        fontSize: '11px',
                        color: '#9CA3AF',
                        marginBottom: '4px',
                        textTransform: 'uppercase',
                        fontWeight: 600,
                        letterSpacing: '0.05em',
                      }}>
                        Documents
                      </div>
                      <div style={{
                        fontSize: '15px',
                        color: 'var(--text-primary)',
                        fontWeight: 700,
                      }}>
                        {tier.limits.documents}
                      </div>
                    </div>
                    <div>
                      <div style={{
                        fontSize: '11px',
                        color: '#9CA3AF',
                        marginBottom: '4px',
                        textTransform: 'uppercase',
                        fontWeight: 600,
                        letterSpacing: '0.05em',
                      }}>
                        AI Calls
                      </div>
                      <div style={{
                        fontSize: '15px',
                        color: 'var(--text-primary)',
                        fontWeight: 700,
                      }}>
                        {tier.limits.aiCalls}
                      </div>
                    </div>
                    <div>
                      <div style={{
                        fontSize: '11px',
                        color: '#9CA3AF',
                        marginBottom: '4px',
                        textTransform: 'uppercase',
                        fontWeight: 600,
                        letterSpacing: '0.05em',
                      }}>
                        Users
                      </div>
                      <div style={{
                        fontSize: '15px',
                        color: 'var(--text-primary)',
                        fontWeight: 700,
                      }}>
                        {tier.limits.users}
                      </div>
                    </div>
                    <div>
                      <div style={{
                        fontSize: '11px',
                        color: '#9CA3AF',
                        marginBottom: '4px',
                        textTransform: 'uppercase',
                        fontWeight: 600,
                        letterSpacing: '0.05em',
                      }}>
                        Storage
                      </div>
                      <div style={{
                        fontSize: '15px',
                        color: 'var(--text-primary)',
                        fontWeight: 700,
                      }}>
                        {tier.limits.storage}
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => handleCheckout(tier.id)}
                  disabled={loadingTier === tier.id}
                  style={{
                    width: '100%',
                    padding: '14px 24px',
                    borderRadius: '10px',
                    border: 'none',
                    background: isPopular
                      ? 'linear-gradient(135deg, #7C85ED 0%, #6366F1 100%)'
                      : tier.id === 'enterprise' ? '#111827' : 'white',
                    color: isPopular || tier.id === 'enterprise' ? 'white' : '#7C85ED',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 700,
                    fontSize: '16px',
                    cursor: loadingTier === tier.id ? 'wait' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    transition: 'all 0.3s ease',
                    marginBottom: '24px',
                    boxShadow: isPopular
                      ? '0 4px 16px rgba(124, 133, 237, 0.4)'
                      : tier.id === 'enterprise'
                        ? '0 4px 16px rgba(17, 24, 39, 0.3)'
                        : '0 0 0 2px #7C85ED inset',
                    opacity: loadingTier === tier.id ? 0.7 : 1,
                  }}
                  onMouseEnter={(e) => {
                    if (loadingTier !== tier.id) {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = isPopular
                        ? '0 8px 24px rgba(124, 133, 237, 0.5)'
                        : tier.id === 'enterprise'
                          ? '0 8px 24px rgba(17, 24, 39, 0.4)'
                          : '0 0 0 2px #7C85ED inset, 0 4px 12px rgba(124, 133, 237, 0.2)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = isPopular
                      ? '0 4px 16px rgba(124, 133, 237, 0.4)'
                      : tier.id === 'enterprise'
                        ? '0 4px 16px rgba(17, 24, 39, 0.3)'
                        : '0 0 0 2px #7C85ED inset';
                  }}>
                  {loadingTier === tier.id ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      {tier.cta}
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>

                {/* Features List - Condensed */}
                <div style={{
                  borderTop: '1px solid #E5E7EB',
                  paddingTop: '20px',
                }}>
                  <p style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: '#9CA3AF',
                    marginBottom: '12px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}>
                    Key Features
                  </p>
                  <ul style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                  }}>
                    {tier.features.map((feature, idx) => (
                      <li key={idx} style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '10px',
                        marginBottom: '10px',
                        fontSize: '14px',
                        color: '#4B5563',
                      }}>
                        <Check 
                          size={16} 
                          color={tier.color} 
                          strokeWidth={2.5} 
                          style={{ marginTop: '2px', flexShrink: 0 }} 
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Quick Comparison Table */}
      <section style={{
        padding: isMobile ? '48px 16px' : '80px 40px',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: isMobile ? '32px' : '48px' }}
        >
          <h2 style={{
            fontFamily: 'var(--font-sans)',
            fontWeight: 700,
            fontSize: isMobile ? '28px' : '36px',
            color: 'var(--text-primary)',
            marginBottom: '12px',
            letterSpacing: '-0.02em',
          }}>
            Compare Plans at a Glance
          </h2>
          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: isMobile ? '15px' : '17px',
            color: 'var(--text-muted)',
            lineHeight: 1.6,
          }}>
            See what's included in each plan
          </p>
        </motion.div>

        {/* Comparison Table */}
        <div style={{
          overflowX: 'auto',
          borderRadius: '16px',
          background: 'white',
          border: '1px solid #E5E7EB',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)',
        }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            minWidth: isMobile ? '700px' : 'auto',
          }}>
            <thead>
              <tr>
                <th style={{
                  padding: '20px',
                  textAlign: 'left',
                  fontWeight: 700,
                  fontSize: '14px',
                  color: 'var(--text-primary)',
                  borderBottom: '2px solid #E5E7EB',
                  background: '#FAFAFA',
                  width: '35%',
                }}>
                  Feature
                </th>
                <th style={{
                  padding: '20px',
                  textAlign: 'center',
                  fontWeight: 700,
                  fontSize: '14px',
                  color: 'var(--text-muted)',
                  borderBottom: '2px solid #E5E7EB',
                  background: '#FAFAFA',
                  width: '21.67%',
                }}>
                  Free
                </th>
                <th style={{
                  padding: '20px',
                  textAlign: 'center',
                  fontWeight: 700,
                  fontSize: '14px',
                  color: '#FFFFFF',
                  borderBottom: '2px solid #7C85ED',
                  background: '#7C85ED',
                  width: '21.67%',
                }}>
                  Pro
                </th>
                <th style={{
                  padding: '20px',
                  textAlign: 'center',
                  fontWeight: 700,
                  fontSize: '14px',
                  color: 'var(--text-primary)',
                  borderBottom: '2px solid #E5E7EB',
                  background: '#FAFAFA',
                  width: '21.67%',
                }}>
                  Enterprise
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <tr
                    key={index}
                    style={{
                      borderBottom: index < comparisonFeatures.length - 1 ? '1px solid #F3F4F6' : 'none',
                      transition: 'background 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#FAFAFA';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                    }}
                  >
                    <td style={{
                      padding: '16px 20px',
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                      }}>
                        <Icon size={18} color="#7C85ED" strokeWidth={2} />
                        <span style={{
                          fontSize: '15px',
                          color: 'var(--text-secondary)',
                          fontWeight: 500,
                        }}>
                          {feature.name}
                        </span>
                      </div>
                    </td>
                    <td style={{
                      padding: '16px 20px',
                      textAlign: 'center',
                    }}>
                      {renderValue(feature.free)}
                    </td>
                    <td style={{
                      padding: '16px 20px',
                      textAlign: 'center',
                      background: 'rgba(124, 133, 237, 0.04)',
                    }}>
                      {renderValue(feature.pro)}
                    </td>
                    <td style={{
                      padding: '16px 20px',
                      textAlign: 'center',
                    }}>
                      {renderValue(feature.enterprise)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* See All Features Link */}
        <div style={{
          marginTop: '24px',
          textAlign: 'center',
        }}>
          <button
            onClick={() => setShowAllFeatures(!showAllFeatures)}
            style={{
              padding: '12px 24px',
              borderRadius: '8px',
              border: '1px solid #E5E7EB',
              background: 'white',
              color: '#7C85ED',
              fontFamily: 'var(--font-sans)',
              fontWeight: 600,
              fontSize: '14px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#7C85ED';
              e.currentTarget.style.background = 'rgba(124, 133, 237, 0.04)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#E5E7EB';
              e.currentTarget.style.background = 'white';
            }}
          >
            <Info size={16} />
            {showAllFeatures ? 'Hide' : 'View'} Detailed Feature List
          </button>
        </div>
      </section>

      {/* Detailed Features - Expandable */}
      <AnimatePresence>
        {showAllFeatures && (
          <motion.section
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              padding: isMobile ? '0 16px 64px' : '0 40px 96px',
              maxWidth: '1200px',
              margin: '0 auto',
            }}
          >
            <DetailedFeatures isMobile={isMobile} />
          </motion.section>
        )}
      </AnimatePresence>

      {/* CTA Section */}
      <section style={{
        padding: isMobile ? '48px 20px' : '80px 40px',
        maxWidth: '900px',
        margin: '0 auto',
        textAlign: 'center',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            padding: isMobile ? '40px 24px' : '56px 48px',
            background: 'linear-gradient(135deg, #7C85ED 0%, #6366F1 100%)',
            borderRadius: '24px',
            boxShadow: '0 16px 48px rgba(124, 133, 237, 0.3)',
          }}
        >
          <h2 style={{
            fontFamily: 'var(--font-sans)',
            fontWeight: 700,
            fontSize: isMobile ? '28px' : '36px',
            color: 'white',
            marginBottom: '16px',
            letterSpacing: '-0.02em',
          }}>
            Got questions about Vspec pricing?
          </h2>
          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: isMobile ? '16px' : '18px',
            color: 'rgba(255, 255, 255, 0.9)',
            lineHeight: 1.6,
            marginBottom: '32px',
          }}>
            Our team is here to help you choose the right plan
          </p>
          <div style={{
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            gap: '16px',
            justifyContent: 'center',
          }}>
            <Link to="/contact" style={{ textDecoration: 'none' }}>
              <button style={{
                padding: '14px 32px',
                borderRadius: '10px',
                border: 'none',
                background: 'white',
                color: '#7C85ED',
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: '16px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
                width: isMobile ? '100%' : 'auto',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
              }}>
                Contact Sales
              </button>
            </Link>
            <Link to="/signup" style={{ textDecoration: 'none' }}>
              <button style={{
                padding: '14px 32px',
                borderRadius: '10px',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                background: 'transparent',
                color: 'white',
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: '16px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                width: isMobile ? '100%' : 'auto',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
              }}>
                Start Free Trial
              </button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

// Detailed Features Component
function DetailedFeatures({ isMobile }: { isMobile: boolean }) {
  const detailedCategories = [
    {
      name: 'Core Features',
      features: [
        { name: 'Documents', free: '3', pro: 'Unlimited', enterprise: 'Unlimited' },
        { name: 'Storage', free: '50 MB', pro: '20 GB', enterprise: 'Unlimited' },
        { name: 'Version History', free: '7 days', pro: 'Unlimited', enterprise: 'Unlimited' },
        { name: 'Export Formats', free: 'PDF', pro: 'PDF, MD, DOCX', enterprise: 'All + Custom' },
        { name: 'Canvas Workspace', free: false, pro: true, enterprise: true },
      ],
    },
    {
      name: 'AI & Analysis',
      features: [
        { name: 'AI Review & Proofreading', free: '30/month', pro: 'Unlimited', enterprise: 'Unlimited' },
        { name: 'Auto Structure Graph', free: false, pro: true, enterprise: true },
        { name: 'Quality Scoring', free: false, pro: true, enterprise: true },
        { name: 'Terminology Check', free: false, pro: true, enterprise: true },
        { name: 'Custom AI Training', free: false, pro: false, enterprise: true },
      ],
    },
    {
      name: 'Collaboration',
      features: [
        { name: 'Team Members', free: '1 user', pro: '10 users', enterprise: 'Unlimited' },
        { name: 'Real-time Editing', free: false, pro: true, enterprise: true },
        { name: 'Comments & Mentions', free: true, pro: true, enterprise: true },
        { name: 'Approval Workflows', free: false, pro: true, enterprise: true },
        { name: 'Role Permissions', free: false, pro: 'Basic', enterprise: 'Advanced' },
      ],
    },
    {
      name: 'Security & Enterprise',
      features: [
        { name: 'SSL Encryption', free: true, pro: true, enterprise: true },
        { name: 'Two-Factor Auth', free: true, pro: true, enterprise: true },
        { name: 'VDID Verification', free: false, pro: false, enterprise: true },
        { name: 'SSO (SAML/OAuth)', free: false, pro: false, enterprise: true },
        { name: 'Private Deployment', free: false, pro: false, enterprise: true },
        { name: 'SLA Guarantee', free: false, pro: false, enterprise: '99.9%' },
      ],
    },
    {
      name: 'Integrations & API',
      features: [
        { name: 'API Access', free: false, pro: 'Full', enterprise: 'Full + Priority' },
        { name: 'Webhooks', free: false, pro: '20', enterprise: 'Unlimited' },
        { name: 'Third-party Apps', free: '3', pro: '30+', enterprise: 'All + Custom' },
        { name: 'GitHub Integration', free: false, pro: true, enterprise: true },
        { name: 'Custom Integrations', free: false, pro: false, enterprise: true },
      ],
    },
  ];

  const renderValue = (value: boolean | string) => {
    if (typeof value === 'boolean') {
      return value ? (
        <Check size={18} color="#10B981" strokeWidth={2.5} />
      ) : (
        <X size={16} color="#D1D5DB" strokeWidth={2} />
      );
    }
    return (
      <span style={{
        fontSize: '14px',
        fontWeight: 600,
        color: 'var(--text-secondary)',
      }}>
        {value}
      </span>
    );
  };

  return (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      border: '1px solid #E5E7EB',
      overflow: 'hidden',
      boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)',
    }}>
      {detailedCategories.map((category, catIndex) => (
        <div key={catIndex}>
          {/* Category Header */}
          <div style={{
            padding: '16px 20px',
            background: '#F9FAFB',
            borderTop: catIndex > 0 ? '1px solid #E5E7EB' : 'none',
          }}>
            <h4 style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 700,
              fontSize: '15px',
              color: 'var(--text-primary)',
            }}>
              {category.name}
            </h4>
          </div>

          {/* Category Features */}
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
          }}>
            <tbody>
              {category.features.map((feature, featIndex) => (
                <tr
                  key={featIndex}
                  style={{
                    borderBottom: featIndex < category.features.length - 1 ? '1px solid #F3F4F6' : 'none',
                  }}
                >
                  <td style={{
                    padding: '14px 20px',
                    fontSize: '14px',
                    color: '#4B5563',
                    width: '35%',
                  }}>
                    {feature.name}
                  </td>
                  <td style={{
                    padding: '14px 20px',
                    textAlign: 'center',
                    width: '21.67%',
                  }}>
                    {renderValue(feature.free)}
                  </td>
                  <td style={{
                    padding: '14px 20px',
                    textAlign: 'center',
                    background: 'rgba(124, 133, 237, 0.04)',
                    width: '21.67%',
                  }}>
                    {renderValue(feature.pro)}
                  </td>
                  <td style={{
                    padding: '14px 20px',
                    textAlign: 'center',
                    width: '21.67%',
                  }}>
                    {renderValue(feature.enterprise)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}