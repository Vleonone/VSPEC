/**
 * VSPEC Pricing Table
 *
 * Pricing Strategy (Updated):
 * - Personal (Free): Full individual experience, generous limits
 * - PRO ($12/mo): Team-focused with collaboration + advanced AI
 * - Team ($8/user/mo): Enterprise-grade team features
 *
 * Philosophy:
 * - Free users should have a complete, usable experience
 * - Pro adds team collaboration + unlimited AI
 * - Team adds enterprise controls + priority support
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Check,
  X,
  Crown,
  Users,
  Sparkles,
  Zap,
  ArrowRight,
  Star
} from 'lucide-react';

type BillingCycle = 'monthly' | 'annual';

interface PricingTier {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  highlighted: boolean;
  cta: string;
  features: {
    category: string;
    items: {
      name: string;
      included: boolean | string;
      highlight?: boolean;
    }[];
  }[];
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: 'personal',
    name: 'Personal',
    description: 'Complete individual experience',
    monthlyPrice: 0,
    annualPrice: 0,
    highlighted: false,
    cta: 'Start Free',
    features: [
      {
        category: 'Documents',
        items: [
          { name: 'Local documents', included: 'Unlimited' },
          { name: 'Cloud documents', included: '20' },
          { name: 'Document templates', included: '50+' },
        ]
      },
      {
        category: 'AI Features',
        items: [
          { name: 'AI analysis', included: '50/day' },
          { name: 'Grammar checking', included: true },
          { name: 'One-click fix all', included: true },
          { name: 'Batch processing', included: false },
          { name: 'Terminology consistency', included: false },
        ]
      },
      {
        category: 'Export & Publish',
        items: [
          { name: 'Markdown export', included: true },
          { name: 'PDF export', included: true },
          { name: 'DOCX export', included: false },
          { name: 'Publish to web', included: '3 pages' },
          { name: 'Custom domain', included: false },
        ]
      },
      {
        category: 'Collaboration',
        items: [
          { name: 'Share links', included: true },
          { name: 'Real-time collaboration', included: false },
          { name: 'Comments & mentions', included: false },
          { name: 'Version history', included: '30 days' },
        ]
      },
    ]
  },
  {
    id: 'pro',
    name: 'PRO',
    description: 'Team collaboration + unlimited AI',
    monthlyPrice: 12,
    annualPrice: 99,
    highlighted: true,
    cta: 'Start 7-Day Trial',
    features: [
      {
        category: 'Documents',
        items: [
          { name: 'Local documents', included: 'Unlimited' },
          { name: 'Cloud documents', included: 'Unlimited', highlight: true },
          { name: 'Document templates', included: 'All 100+', highlight: true },
        ]
      },
      {
        category: 'AI Features',
        items: [
          { name: 'AI analysis', included: 'Unlimited', highlight: true },
          { name: 'Grammar checking', included: true },
          { name: 'One-click fix all', included: true },
          { name: 'Batch processing', included: true, highlight: true },
          { name: 'Terminology consistency', included: true, highlight: true },
        ]
      },
      {
        category: 'Export & Publish',
        items: [
          { name: 'Markdown export', included: true },
          { name: 'PDF export', included: true },
          { name: 'DOCX export', included: true, highlight: true },
          { name: 'Publish to web', included: 'Unlimited', highlight: true },
          { name: 'Custom domain', included: true, highlight: true },
        ]
      },
      {
        category: 'Collaboration',
        items: [
          { name: 'Share links', included: true },
          { name: 'Real-time collaboration', included: '5 users', highlight: true },
          { name: 'Comments & mentions', included: true, highlight: true },
          { name: 'Version history', included: 'Unlimited', highlight: true },
          { name: 'Team workspaces', included: true, highlight: true },
        ]
      },
    ]
  },
  {
    id: 'team',
    name: 'Team',
    description: 'For growing teams',
    monthlyPrice: 8,
    annualPrice: 69,
    highlighted: false,
    cta: 'Start Team Trial',
    features: [
      {
        category: 'Documents',
        items: [
          { name: 'Local documents', included: 'Unlimited' },
          { name: 'Cloud documents', included: 'Unlimited' },
          { name: 'Document templates', included: 'All + Custom' },
        ]
      },
      {
        category: 'AI Features',
        items: [
          { name: 'AI analysis', included: 'Unlimited' },
          { name: 'Grammar checking', included: true },
          { name: 'One-click fix all', included: true },
          { name: 'Batch processing', included: true },
          { name: 'Terminology consistency', included: true },
        ]
      },
      {
        category: 'Export & Publish',
        items: [
          { name: 'Markdown export', included: true },
          { name: 'PDF export', included: true },
          { name: 'DOCX export', included: true },
          { name: 'Publish to web', included: true },
          { name: 'Custom domain', included: true },
        ]
      },
      {
        category: 'Collaboration',
        items: [
          { name: 'Share links', included: true },
          { name: 'Real-time collaboration', included: 'Unlimited', highlight: true },
          { name: 'Comments & mentions', included: true },
          { name: 'Version history', included: 'Unlimited' },
        ]
      },
      {
        category: 'Team Features',
        items: [
          { name: 'Team workspaces', included: true, highlight: true },
          { name: 'Role-based permissions', included: true, highlight: true },
          { name: 'Admin dashboard', included: true, highlight: true },
          { name: 'Usage analytics', included: true },
          { name: 'Priority support', included: true },
        ]
      },
    ]
  }
];

export function PricingTable() {
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annual');

  const getPrice = (tier: PricingTier) => {
    if (tier.monthlyPrice === 0) return 'Free';
    const price = billingCycle === 'annual' ? tier.annualPrice : tier.monthlyPrice;
    return `$${price}`;
  };

  const getPeriod = (tier: PricingTier) => {
    if (tier.monthlyPrice === 0) return 'forever';
    if (tier.id === 'team') {
      return billingCycle === 'annual' ? '/user/year' : '/user/month';
    }
    return billingCycle === 'annual' ? '/year' : '/month';
  };

  const getSavings = (tier: PricingTier) => {
    if (tier.monthlyPrice === 0 || billingCycle === 'monthly') return null;
    const monthlyCost = tier.monthlyPrice * 12;
    const annualCost = tier.annualPrice;
    const savings = monthlyCost - annualCost;
    return savings;
  };

  return (
    <div style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Billing Toggle */}
      <div className="flex items-center justify-center gap-4 mb-10">
        <span className={`text-sm ${billingCycle === 'monthly' ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
          Monthly
        </span>
        <button
          onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
          className="relative w-14 h-7 bg-gray-200 rounded-full transition-colors"
          style={{ backgroundColor: billingCycle === 'annual' ? '#1a1a1a' : '#e5e7eb' }}
        >
          <div
            className="absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-transform"
            style={{ left: billingCycle === 'annual' ? '32px' : '4px' }}
          />
        </button>
        <span className={`text-sm ${billingCycle === 'annual' ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
          Annual
        </span>
        {billingCycle === 'annual' && (
          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
            Save 2 months
          </span>
        )}
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {PRICING_TIERS.map(tier => (
          <div
            key={tier.id}
            className={`relative rounded-2xl p-6 ${
              tier.highlighted
                ? 'bg-gray-900 text-white ring-2 ring-gray-900'
                : 'bg-white border border-gray-200'
            }`}
          >
            {/* Recommended Badge */}
            {tier.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="px-3 py-1 bg-yellow-400 text-gray-900 text-xs font-bold rounded-full flex items-center gap-1">
                  <Star className="w-3 h-3" />
                  RECOMMENDED
                </span>
              </div>
            )}

            {/* Header */}
            <div className="text-center mb-6">
              <div className="flex items-center justify-center gap-2 mb-2">
                {tier.id === 'pro' && <Crown className="w-5 h-5 text-yellow-400" />}
                {tier.id === 'team' && <Users className="w-5 h-5 text-blue-400" />}
                <h3 className="text-xl font-bold">{tier.name}</h3>
              </div>
              <p className={`text-sm ${tier.highlighted ? 'text-gray-400' : 'text-gray-500'}`}>
                {tier.description}
              </p>
            </div>

            {/* Price */}
            <div className="text-center mb-6">
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-4xl font-bold">{getPrice(tier)}</span>
                <span className={`text-sm ${tier.highlighted ? 'text-gray-400' : 'text-gray-500'}`}>
                  {getPeriod(tier)}
                </span>
              </div>
              {getSavings(tier) && (
                <p className="text-sm text-green-400 mt-1">
                  Save ${getSavings(tier)}/year
                </p>
              )}
              {tier.id === 'team' && (
                <p className={`text-xs mt-1 ${tier.highlighted ? 'text-gray-400' : 'text-gray-500'}`}>
                  Minimum 3 users
                </p>
              )}
            </div>

            {/* CTA Button */}
            <button
              onClick={() => navigate(`/signup?plan=${tier.id}`)}
              className={`w-full py-3 rounded-lg font-medium text-sm transition-colors mb-6 flex items-center justify-center gap-2 ${
                tier.highlighted
                  ? 'bg-white text-gray-900 hover:bg-gray-100'
                  : 'bg-gray-900 text-white hover:bg-gray-800'
              }`}
            >
              <span>{tier.cta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Features */}
            <div className="space-y-4">
              {tier.features.map(category => (
                <div key={category.category}>
                  <h4 className={`text-xs font-semibold uppercase tracking-wider mb-2 ${
                    tier.highlighted ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    {category.category}
                  </h4>
                  <ul className="space-y-2">
                    {category.items.map(item => (
                      <li key={item.name} className="flex items-center gap-2 text-sm">
                        {item.included === false ? (
                          <X className={`w-4 h-4 ${tier.highlighted ? 'text-gray-600' : 'text-gray-300'}`} />
                        ) : (
                          <Check className={`w-4 h-4 ${
                            item.highlight
                              ? 'text-green-400'
                              : tier.highlighted ? 'text-gray-400' : 'text-gray-500'
                          }`} />
                        )}
                        <span className={
                          item.included === false
                            ? tier.highlighted ? 'text-gray-600' : 'text-gray-400'
                            : item.highlight
                              ? tier.highlighted ? 'text-white font-medium' : 'text-gray-900 font-medium'
                              : ''
                        }>
                          {item.name}
                          {typeof item.included === 'string' && item.included !== 'Unlimited' && (
                            <span className={`ml-1 ${tier.highlighted ? 'text-gray-400' : 'text-gray-500'}`}>
                              ({item.included})
                            </span>
                          )}
                          {item.included === 'Unlimited' && (
                            <span className="ml-1 text-green-400">(Unlimited)</span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-12">
        <p className="text-sm text-gray-500 mb-4">
          All plans include 7-day free trial · No credit card required · Cancel anytime
        </p>
        <button
          onClick={() => navigate('/dashboard')}
          className="text-sm text-gray-600 hover:text-gray-900 font-medium underline"
        >
          Or try the editor first →
        </button>
      </div>
    </div>
  );
}

export default PricingTable;
