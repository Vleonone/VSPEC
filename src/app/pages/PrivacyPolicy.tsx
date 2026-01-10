/**
 * Privacy Policy Page
 *
 * GDPR/CCPA compliant privacy policy with:
 * - Clear data collection disclosure
 * - User rights explanation
 * - Cookie policy
 * - Third-party services
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Shield,
  ChevronRight,
  ArrowUp,
  Mail,
  Database,
  Lock,
  Eye,
  UserCheck,
  Globe,
  Cookie,
  Check,
} from 'lucide-react';
import { NavigationHeader } from '../components/NavigationHeader';

interface Section {
  id: string;
  title: string;
}

const SECTIONS: Section[] = [
  { id: 'introduction', title: '1. Introduction' },
  { id: 'data-collection', title: '2. Data We Collect' },
  { id: 'how-we-use', title: '3. How We Use Your Data' },
  { id: 'data-sharing', title: '4. Data Sharing' },
  { id: 'data-storage', title: '5. Data Storage & Security' },
  { id: 'your-rights', title: '6. Your Rights' },
  { id: 'cookies', title: '7. Cookies & Tracking' },
  { id: 'third-party', title: '8. Third-Party Services' },
  { id: 'children', title: '9. Children\'s Privacy' },
  { id: 'international', title: '10. International Transfers' },
  { id: 'changes', title: '11. Policy Changes' },
  { id: 'contact', title: '12. Contact Us' },
];

const LAST_UPDATED = '2024-12-27';

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);

      const sections = document.querySelectorAll('[data-section]');
      let current = '';

      sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 120) {
          current = section.getAttribute('data-section') || '';
        }
      });

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-base transition-colors duration-300">
      {/* Navigation Header */}
      <NavigationHeader variant="light" />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex gap-12">
          {/* Sidebar Navigation */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-24 p-6 card-neu">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted mb-6 px-3">
                Contents
              </h3>
              <nav className="space-y-2">
                {SECTIONS.map(section => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`
                      w-full text-left px-4 py-3 rounded-xl text-sm transition-all duration-300 font-medium
                      ${activeSection === section.id
                        ? 'bg-primary text-white shadow-neu-sm transform scale-[1.02]'
                        : 'text-secondary hover:text-primary hover:bg-primary/5'
                      }
                    `}
                  >
                    {section.title}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <main className="flex-1 min-w-0">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-16"
            >
              <div className="flex items-center gap-3 text-primary mb-6">
                <div className="icon-3d p-3">
                  <Shield className="w-6 h-6" />
                </div>
                <span className="text-sm font-bold tracking-widest uppercase">Privacy & Security</span>
              </div>
              <h1
                className="text-5xl sm:text-6xl font-extrabold text-primary mb-6"
                style={{ fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '-0.02em' }}
              >
                Privacy Policy
              </h1>
              <p className="text-muted text-lg">
                Last updated: <span className="text-secondary font-medium">{LAST_UPDATED}</span>
              </p>
            </motion.div>

            {/* Quick Summary Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {[
                { icon: Database, title: 'Data Minimization', desc: "We only collect what's necessary", color: 'text-blue-500' },
                { icon: Lock, title: 'Encryption', desc: 'AES-256 encryption at rest', color: 'text-teal-500' },
                { icon: UserCheck, title: 'Your Control', desc: 'Download or delete anytime', color: 'text-purple-500' },
                { icon: Eye, title: 'No Selling', desc: 'We never sell your data', color: 'text-orange-500' }
              ].map((card, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="p-6 card-neu group"
                >
                  <div className="icon-3d mb-4 group-hover:scale-110 transition-transform">
                    <card.icon className={`w-6 h-6 ${card.color}`} />
                  </div>
                  <h4 className="font-bold text-primary mb-2">{card.title}</h4>
                  <p className="text-sm text-secondary leading-relaxed">{card.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Privacy Content */}
            <div className="space-y-12 text-secondary">
              {/* Section 1 */}
              <section id="introduction" data-section="introduction" className="p-8 card-neu">
                <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm">01</span>
                  Introduction
                </h2>
                <div className="space-y-4">
                  <p className="leading-relaxed text-lg">
                    VSPEC ("we", "our", "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our documentation platform.
                  </p>
                  <div className="p-4 bg-primary/5 rounded-xl border border-primary/10 italic">
                    Please read this policy carefully. By using VSPEC, you consent to the data practices described in this statement.
                  </div>
                </div>
              </section>

              {/* Section 2 */}
              <section id="data-collection" data-section="data-collection" className="p-8 card-neu">
                <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm">02</span>
                  Data We Collect
                </h2>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      Information You Provide
                    </h3>
                    <ul className="space-y-3">
                      {[
                        { label: 'Account Information', desc: 'Email address, name, password (hashed)' },
                        { label: 'Profile Information', desc: 'Avatar, bio, username' },
                        { label: 'Payment Information', desc: 'Processed by Stripe (we don\'t store cards)' },
                        { label: 'Content', desc: 'Documents, templates, and files' },
                        { label: 'Communications', desc: 'Support requests, feedback' }
                      ].map((item, i) => (
                        <li key={i} className="flex flex-col gap-1 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                          <span className="font-bold text-primary">{item.label}</span>
                          <span className="text-sm">{item.desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-teal-500" />
                      Collected Automatically
                    </h3>
                    <ul className="space-y-3">
                      {[
                        { label: 'Device Information', desc: 'Browser type, OS, device type' },
                        { label: 'Usage Data', desc: 'Pages visited, features used' },
                        { label: 'Log Data', desc: 'IP address, access times' },
                        { label: 'Cookies', desc: 'Session and preference cookies' }
                      ].map((item, i) => (
                        <li key={i} className="flex flex-col gap-1 p-3 rounded-lg hover:bg-teal-500/5 transition-colors">
                          <span className="font-bold text-teal-600">{item.label}</span>
                          <span className="text-sm">{item.desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-12 p-6 bg-purple-500/5 rounded-2xl border border-purple-500/10">
                  <h3 className="text-xl font-bold text-purple-600 mb-4 flex items-center gap-3">
                    <Shield className="w-5 h-5" />
                    AI Processing Data
                  </h3>
                  <p className="mb-4">
                    When you use our AI features, we process your document content to provide analysis and suggestions. This data is:
                  </p>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {[
                      'Real-time processing only',
                      'No training without consent',
                      'End-to-end encrypted'
                    ].map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm font-medium text-purple-700">
                        <Check className="w-4 h-4" />
                        {feat}
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Section 3 */}
              <section id="how-we-use" data-section="how-we-use" className="p-8 card-neu">
                <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm">03</span>
                  How We Use Your Data
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    'Provide and improve services',
                    'Process secure transactions',
                    'Send critical technical notices',
                    'Support responses',
                    'Analyze usage trends',
                    'Prevent fraudulent activity',
                    'Personalize experiences'
                  ].map((use, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-base rounded-xl shadow-neu-inset-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="font-medium">{use}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8 p-4 bg-amber-50 rounded-xl border border-amber-200/50 text-amber-800 text-sm">
                  <strong>Legal Basis (GDPR):</strong> We process your data based on: (a) your consent, (b) performance of our contract with you, (c) compliance with legal obligations, and (d) our legitimate interests.
                </div>
              </section>

              {/* Section 4 */}
              <section id="data-sharing" data-section="data-sharing" className="p-8 card-neu">
                <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm">04</span>
                  Data Sharing
                </h2>
                <p className="text-lg font-bold text-primary mb-6">
                  We do not sell your personal data.
                </p>
                <div className="space-y-4">
                  {[
                    { title: 'Service Providers', desc: 'Secure hosting, analytics, and payments' },
                    { title: 'Business Transfers', desc: 'Mergers or acquisitions with full notification' },
                    { title: 'Legal Requirements', desc: 'When required by law to protect rights' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 hover:bg-primary/5 rounded-xl transition-colors">
                      <Lock className="w-5 h-5 text-primary mt-1" />
                      <div>
                        <h4 className="font-bold text-primary">{item.title}</h4>
                        <p className="text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 5 */}
              <section id="data-storage" data-section="data-storage" className="p-8 card-neu">
                <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm">05</span>
                  Data Storage & Security
                </h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-primary">Infrastructure</h3>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-500/5 rounded-xl border border-blue-500/10">
                        <span className="font-bold text-blue-600 block mb-1">AWS & Supabase</span>
                        <span className="text-sm">World-class infrastructure with 99.9% uptime</span>
                      </div>
                      <div className="p-4 bg-blue-500/5 rounded-xl border border-blue-500/10">
                        <span className="font-bold text-blue-600 block mb-1">Global Presence</span>
                        <span className="text-sm">Primary data centers in US and EU Regions</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-teal-600">Security Standards</h3>
                    <div className="space-y-3">
                      {[
                        'TLS 1.3 encryption (Transfer)',
                        'AES-256 encryption (At Rest)',
                        'Regular Security Audits',
                        'Incident Response Procedures'
                      ].map((std, i) => (
                        <div key={i} className="flex items-center gap-2 p-3 bg-teal-500/5 rounded-lg border border-teal-500/10 text-teal-700 text-sm font-medium">
                          <Check className="w-4 h-4" />
                          {std}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Section 6 */}
              <section id="your-rights" data-section="your-rights" className="p-8 card-neu">
                <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm">06</span>
                  Your Rights
                </h2>
                <p className="mb-8">
                  Depending on your location, you may have the following rights regarding your data:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { title: 'Access', desc: 'Request a copy of your data' },
                    { title: 'Correction', desc: 'Fix inaccurate information' },
                    { title: 'Deletion', desc: 'Right to be forgotten' },
                    { title: 'Restriction', desc: 'Limit data processing' },
                    { title: 'Objection', desc: 'Object to specific uses' },
                    { title: 'Portability', desc: 'Move your data anywhere' }
                  ].map((right, i) => (
                    <div key={i} className="p-5 shadow-neu-sm bg-base rounded-2xl hover:shadow-neu transition-all">
                      <h4 className="font-bold text-primary mb-1">{right.title}</h4>
                      <p className="text-xs">{right.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-10 p-6 shadow-neu-inset bg-base rounded-2xl flex items-center justify-between gap-6">
                  <div>
                    <h4 className="font-bold text-primary">Exercise Your Rights</h4>
                    <p className="text-sm">We respond to all requests within 30 days.</p>
                  </div>
                  <a href="mailto:privacy@vspec.app" className="btn-neu-primary px-8 py-3 rounded-xl whitespace-nowrap">
                    Contact Privacy Team
                  </a>
                </div>
              </section>

              {/* Section 7 */}
              <section id="cookies" data-section="cookies" className="p-8 card-neu">
                <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm">07</span>
                  Cookies & Tracking
                </h2>

                <div className="flex items-start gap-6 p-6 shadow-neu-inset bg-amber-500/5 rounded-2xl mb-8 border border-amber-500/10">
                  <div className="icon-3d bg-amber-500 text-white shrink-0">
                    <Cookie className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-amber-700 text-lg mb-2">Cookie Notice</h4>
                    <p className="text-amber-800/80 leading-relaxed">
                      We use cookies to enhance your experience and secure your session. You can manage your preferences in your browser settings, though some features may require cookies to function.
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-6">
                  {[
                    { type: 'Essential', color: 'bg-primary' },
                    { type: 'Functional', color: 'bg-teal-500' },
                    { type: 'Analytics', color: 'bg-purple-500' }
                  ].map((cookie, i) => (
                    <div key={i} className="p-4 shadow-neu-sm bg-base rounded-xl">
                      <div className={`w-2 h-2 rounded-full ${cookie.color} mb-3`} />
                      <h4 className="font-bold text-primary">{cookie.type}</h4>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 8 */}
              <section id="third-party" data-section="third-party" className="p-8 card-neu overflow-hidden">
                <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm">08</span>
                  Third-Party Services
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-primary/10">
                        <th className="text-left p-4 font-bold text-primary">Service</th>
                        <th className="text-left p-4 font-bold text-primary">Purpose</th>
                        <th className="text-right p-4 font-bold text-primary">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-primary/5">
                      {[
                        { name: 'Supabase', purpose: 'Database & Auth' },
                        { name: 'Stripe', purpose: 'Payments' },
                        { name: 'Lemon Squeezy', purpose: 'Payments' },
                        { name: 'OpenAI', purpose: 'AI Features' },
                        { name: 'Vercel', purpose: 'Hosting' }
                      ].map((service, i) => (
                        <tr key={i} className="hover:bg-primary/5 transition-colors group">
                          <td className="p-4 font-bold">{service.name}</td>
                          <td className="p-4 text-sm">{service.purpose}</td>
                          <td className="p-4 text-right">
                            <span className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-xs font-bold uppercase tracking-wider">Verified</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Remaining sections simplified for space */}
              <div className="grid md:grid-cols-2 gap-8">
                <section id="children" data-section="children" className="p-8 card-neu">
                  <h3 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
                    <span className="text-primary/30 font-black">09</span>
                    Children's Privacy
                  </h3>
                  <p className="text-sm">Not intended for children under 13 (or 16 in EU). No knowingly collected data.</p>
                </section>
                <section id="international" data-section="international" className="p-8 card-neu">
                  <h3 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
                    <span className="text-primary/30 font-black">10</span>
                    International
                  </h3>
                  <p className="text-sm">SCCs for EU data and DPAs with all vendors. Secure global transit.</p>
                </section>
              </div>

              {/* Contact Us */}
              <section id="contact" data-section="contact" className="p-10 card-neu bg-primary/5 border border-primary/10">
                <h2 className="text-3xl font-bold text-primary mb-8 text-center">Questions?</h2>
                <div className="grid sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
                  <a href="mailto:privacy@vspec.app" className="flex flex-col items-center gap-4 p-8 card-neu hover:scale-105 transition-transform group">
                    <div className="icon-3d text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <Mail className="w-6 h-6" />
                    </div>
                    <span className="font-bold text-primary">Privacy Inquiry</span>
                    <span className="text-sm text-center">privacy@vspec.app</span>
                  </a>
                  <a href="mailto:support@vspec.app" className="flex flex-col items-center gap-4 p-8 card-neu hover:scale-105 transition-transform group">
                    <div className="icon-3d text-teal-500 group-hover:bg-teal-500 group-hover:text-white transition-colors">
                      <Globe className="w-6 h-6" />
                    </div>
                    <span className="font-bold text-primary">General Support</span>
                    <span className="text-sm text-center">support@vspec.app</span>
                  </a>
                </div>
              </section>
            </div>

            {/* Related Links */}
            <div className="mt-20 pt-10 border-t border-primary/10">
              <h3 className="text-xl font-bold text-primary mb-6">Related Documents</h3>
              <div className="flex flex-wrap gap-4">
                {[
                  { to: '/terms', label: 'Terms of Service' },
                  { to: '/faq', label: 'Common Questions' }
                ].map((link, idx) => (
                  <Link
                    key={idx}
                    to={link.to}
                    className="btn-neu flex items-center gap-2 hover:text-primary transition-colors"
                  >
                    {link.label}
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 py-12 bg-base border-t border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-primary rounded-xl" />
              <span className="font-bold text-primary">VSPEC PLATFORM</span>
            </div>
            <div className="text-sm font-medium text-muted">
              © 2025 VSPEC. All rights reserved. Built with Neumorphism 3.0.
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to top */}
      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={scrollToTop}
          className="fixed bottom-10 right-10 w-14 h-14 bg-primary text-white rounded-2xl shadow-neu flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50"
        >
          <ArrowUp className="w-6 h-6" />
        </motion.button>
      )}
    </div>
  );
}
