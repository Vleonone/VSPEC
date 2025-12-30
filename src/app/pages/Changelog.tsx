/**
 * Changelog Page - Product Updates
 *
 * Shows version history and updates
 * Good for SEO and user trust
 */

import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Sparkles,
  Bug,
  Zap,
  Shield,
  ArrowRight,
  Calendar,
  Tag,
  Rocket,
} from 'lucide-react';

interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  description: string;
  type: 'feature' | 'improvement' | 'fix' | 'security';
  changes: {
    type: 'added' | 'changed' | 'fixed' | 'security';
    text: string;
  }[];
}

const CHANGELOG_DATA: ChangelogEntry[] = [
  {
    version: '1.2.0',
    date: '2024-12-27',
    title: 'AI Strategy & Documentation',
    description: 'Major update with new AI strategy system and comprehensive documentation.',
    type: 'feature',
    changes: [
      { type: 'added', text: 'AI Strategy system with token limits and cost optimization' },
      { type: 'added', text: 'Preflight check to prevent inaccurate AI results' },
      { type: 'added', text: 'Chunked processing for long documents' },
      { type: 'added', text: 'Published document template for sharing' },
      { type: 'added', text: 'Terms of Service and Privacy Policy pages' },
      { type: 'added', text: 'FAQ page with searchable questions' },
      { type: 'added', text: 'Keyboard shortcuts panel (Cmd+/)' },
      { type: 'changed', text: 'Improved onboarding flow for new users' },
      { type: 'fixed', text: 'AI usage counter reset at midnight' },
    ],
  },
  {
    version: '1.1.0',
    date: '2024-12-15',
    title: 'Payment Integration',
    description: 'Added multiple payment providers for global accessibility.',
    type: 'feature',
    changes: [
      { type: 'added', text: 'Lemon Squeezy integration for credit card payments' },
      { type: 'added', text: 'NOWPayments integration for 200+ cryptocurrencies' },
      { type: 'added', text: 'Stripe payment processing' },
      { type: 'added', text: 'Subscription management dashboard' },
      { type: 'added', text: 'Invoice generation and history' },
      { type: 'changed', text: 'Updated pricing page with comparison table' },
    ],
  },
  {
    version: '1.0.5',
    date: '2024-12-01',
    title: 'Performance & SEO',
    description: 'Major performance improvements and SEO optimization.',
    type: 'improvement',
    changes: [
      { type: 'added', text: 'Comprehensive meta tags and Open Graph support' },
      { type: 'added', text: 'JSON-LD structured data for rich search results' },
      { type: 'added', text: 'Sitemap and robots.txt configuration' },
      { type: 'changed', text: 'Improved page load time by 40%' },
      { type: 'changed', text: 'Optimized CSS with Tailwind v4' },
      { type: 'fixed', text: 'Mobile viewport issues on Safari' },
    ],
  },
  {
    version: '1.0.0',
    date: '2024-11-15',
    title: 'VSPEC Launch',
    description: 'Initial public release of VSPEC Documentation Platform.',
    type: 'feature',
    changes: [
      { type: 'added', text: 'Markdown editor with real-time preview' },
      { type: 'added', text: 'AI-powered document analysis' },
      { type: 'added', text: 'One-click fix for detected issues' },
      { type: 'added', text: 'Document publishing with shareable links' },
      { type: 'added', text: 'Personal, PRO, and Team subscription tiers' },
      { type: 'added', text: 'Knowledge graph visualization' },
      { type: 'added', text: 'Command Palette (Cmd+K)' },
      { type: 'added', text: 'Multi-language support' },
    ],
  },
];

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'feature':
      return <Sparkles className="w-5 h-5" />;
    case 'improvement':
      return <Zap className="w-5 h-5" />;
    case 'fix':
      return <Bug className="w-5 h-5" />;
    case 'security':
      return <Shield className="w-5 h-5" />;
    default:
      return <Tag className="w-5 h-5" />;
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case 'feature':
      return 'bg-purple-100 text-purple-700';
    case 'improvement':
      return 'bg-blue-100 text-blue-700';
    case 'fix':
      return 'bg-orange-100 text-orange-700';
    case 'security':
      return 'bg-red-100 text-red-700';
    default:
      return 'bg-gray-100 text-gray-700';
  }
};

const getChangeTypeColor = (type: string) => {
  switch (type) {
    case 'added':
      return 'bg-green-100 text-green-700';
    case 'changed':
      return 'bg-blue-100 text-blue-700';
    case 'fixed':
      return 'bg-orange-100 text-orange-700';
    case 'security':
      return 'bg-red-100 text-red-700';
    default:
      return 'bg-gray-100 text-gray-700';
  }
};

export default function Changelog() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#6C63FF] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">V</span>
              </div>
              <span className="font-semibold text-lg" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                VSPEC
              </span>
            </Link>
            <nav className="flex items-center gap-6 text-sm">
              <Link to="/docs" className="text-gray-600 hover:text-gray-900 transition-colors">
                Documentation
              </Link>
              <Link to="/pricing" className="text-gray-600 hover:text-gray-900 transition-colors">
                Pricing
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero */}
      <div className="bg-gradient-to-b from-[#6C63FF]/5 to-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#6C63FF]/10 rounded-full text-[#6C63FF] text-sm font-medium mb-6">
              <Rocket className="w-4 h-4" />
              Product Updates
            </div>
            <h1
              className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Changelog
            </h1>
            <p className="text-xl text-gray-600">
              New features, improvements, and fixes in VSPEC
            </p>
          </motion.div>
        </div>
      </div>

      {/* Changelog Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Subscribe CTA */}
        <div className="mb-12 p-6 bg-gray-50 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Stay Updated</h3>
            <p className="text-sm text-gray-600">Get notified when we ship new features</p>
          </div>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#6C63FF]"
            />
            <button className="px-4 py-2 bg-[#6C63FF] text-white rounded-lg text-sm font-medium hover:bg-[#6B74DC] transition-colors">
              Subscribe
            </button>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gray-200 hidden sm:block" />

          <div className="space-y-12">
            {CHANGELOG_DATA.map((entry, index) => (
              <motion.article
                key={entry.version}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                {/* Timeline dot */}
                <div className="absolute left-4 top-2 w-5 h-5 bg-white border-2 border-[#6C63FF] rounded-full hidden sm:block" />

                <div className="sm:ml-16">
                  {/* Header */}
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="text-2xl font-bold text-gray-900">
                      v{entry.version}
                    </span>
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(entry.type)}`}>
                      {getTypeIcon(entry.type)}
                      {entry.type.charAt(0).toUpperCase() + entry.type.slice(1)}
                    </span>
                    <span className="flex items-center gap-1.5 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      {entry.date}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    {entry.title}
                  </h2>
                  <p className="text-gray-600 mb-6">
                    {entry.description}
                  </p>

                  {/* Changes */}
                  <div className="space-y-2">
                    {entry.changes.map((change, changeIndex) => (
                      <div
                        key={changeIndex}
                        className="flex items-start gap-3"
                      >
                        <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium uppercase ${getChangeTypeColor(change.type)}`}>
                          {change.type}
                        </span>
                        <span className="text-gray-700">{change.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* View All CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 mb-4">
            Want to see what's coming next?
          </p>
          <Link
            to="/docs"
            className="inline-flex items-center gap-2 text-[#6C63FF] font-medium hover:underline"
          >
            View our roadmap
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-50 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-sm text-gray-500">© 2025 VSPEC. All rights reserved.</span>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <Link to="/terms" className="hover:text-gray-900 transition-colors">Terms</Link>
              <Link to="/privacy" className="hover:text-gray-900 transition-colors">Privacy</Link>
              <Link to="/changelog" className="hover:text-gray-900 transition-colors font-medium text-[#6C63FF]">Changelog</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
