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
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}
      <NavigationHeader variant="light" />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex gap-12">
          {/* Sidebar Navigation */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">
                Contents
              </h3>
              <nav className="space-y-1">
                {SECTIONS.map(section => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`
                      w-full text-left px-3 py-2 rounded-lg text-sm transition-all
                      ${activeSection === section.id
                        ? 'bg-[#7C85ED]/10 text-[#7C85ED] font-medium'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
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
              className="mb-12"
            >
              <div className="flex items-center gap-3 text-[#7C85ED] mb-4">
                <Shield className="w-6 h-6" />
                <span className="text-sm font-medium">Privacy & Security</span>
              </div>
              <h1
                className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Privacy Policy
              </h1>
              <p className="text-gray-500">
                Last updated: {LAST_UPDATED}
              </p>
            </motion.div>

            {/* Quick Summary Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
              <div className="p-4 bg-blue-50 rounded-xl">
                <Database className="w-6 h-6 text-blue-600 mb-2" />
                <h4 className="font-medium text-gray-900">Data Minimization</h4>
                <p className="text-sm text-gray-600">We only collect what's necessary</p>
              </div>
              <div className="p-4 bg-green-50 rounded-xl">
                <Lock className="w-6 h-6 text-green-600 mb-2" />
                <h4 className="font-medium text-gray-900">Encryption</h4>
                <p className="text-sm text-gray-600">AES-256 encryption at rest</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-xl">
                <UserCheck className="w-6 h-6 text-purple-600 mb-2" />
                <h4 className="font-medium text-gray-900">Your Control</h4>
                <p className="text-sm text-gray-600">Download or delete anytime</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-xl">
                <Eye className="w-6 h-6 text-orange-600 mb-2" />
                <h4 className="font-medium text-gray-900">No Selling</h4>
                <p className="text-sm text-gray-600">We never sell your data</p>
              </div>
            </div>

            {/* Privacy Content */}
            <div className="prose prose-lg max-w-none prose-headings:scroll-mt-24">
              {/* Section 1 */}
              <section id="introduction" data-section="introduction" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Introduction</h2>
                <p className="text-gray-600 leading-relaxed">
                  VSPEC ("we", "our", "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our documentation platform.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Please read this policy carefully. By using VSPEC, you consent to the data practices described in this statement.
                </p>
              </section>

              {/* Section 2 */}
              <section id="data-collection" data-section="data-collection" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Data We Collect</h2>

                <h3 className="text-xl font-medium text-gray-800 mt-6 mb-3">Information You Provide</h3>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li><strong>Account Information:</strong> Email address, name, password (hashed)</li>
                  <li><strong>Profile Information:</strong> Avatar, bio, username</li>
                  <li><strong>Payment Information:</strong> Processed by Stripe/LemonSqueezy (we don't store card numbers)</li>
                  <li><strong>Content:</strong> Documents, templates, and files you create</li>
                  <li><strong>Communications:</strong> Support requests, feedback</li>
                </ul>

                <h3 className="text-xl font-medium text-gray-800 mt-6 mb-3">Information Collected Automatically</h3>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li><strong>Device Information:</strong> Browser type, operating system, device type</li>
                  <li><strong>Usage Data:</strong> Pages visited, features used, time spent</li>
                  <li><strong>Log Data:</strong> IP address, access times, referring URLs</li>
                  <li><strong>Cookies:</strong> Session cookies, preference cookies (see Section 7)</li>
                </ul>

                <h3 className="text-xl font-medium text-gray-800 mt-6 mb-3">AI Processing Data</h3>
                <p className="text-gray-600 leading-relaxed">
                  When you use our AI features, we process your document content to provide analysis and suggestions. This data is:
                </p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>Processed in real-time and not stored beyond the session</li>
                  <li>Not used to train AI models without explicit consent</li>
                  <li>Encrypted during transmission</li>
                </ul>
              </section>

              {/* Section 3 */}
              <section id="how-we-use" data-section="how-we-use" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. How We Use Your Data</h2>
                <p className="text-gray-600 leading-relaxed">
                  We use your information to:
                </p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>Provide, maintain, and improve our services</li>
                  <li>Process transactions and send related information</li>
                  <li>Send you technical notices, updates, and support messages</li>
                  <li>Respond to your comments, questions, and requests</li>
                  <li>Monitor and analyze trends, usage, and activities</li>
                  <li>Detect, investigate, and prevent fraudulent transactions</li>
                  <li>Personalize and improve your experience</li>
                </ul>
                <p className="text-gray-600 leading-relaxed mt-4">
                  <strong>Legal Basis (GDPR):</strong> We process your data based on: (a) your consent, (b) performance of our contract with you, (c) compliance with legal obligations, and (d) our legitimate interests.
                </p>
              </section>

              {/* Section 4 */}
              <section id="data-sharing" data-section="data-sharing" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Data Sharing</h2>
                <p className="text-gray-600 leading-relaxed">
                  <strong>We do not sell your personal data.</strong> We may share your information with:
                </p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li><strong>Service Providers:</strong> Third parties that perform services on our behalf (hosting, analytics, payment processing)</li>
                  <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
                  <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                  <li><strong>With Your Consent:</strong> When you explicitly agree to share</li>
                </ul>
              </section>

              {/* Section 5 */}
              <section id="data-storage" data-section="data-storage" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Data Storage & Security</h2>

                <h3 className="text-xl font-medium text-gray-800 mt-6 mb-3">Storage</h3>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>Data is stored on Supabase infrastructure (AWS)</li>
                  <li>Primary data centers in the United States and EU</li>
                  <li>Data is retained as long as your account is active</li>
                  <li>Deleted data is purged within 30 days</li>
                </ul>

                <h3 className="text-xl font-medium text-gray-800 mt-6 mb-3">Security Measures</h3>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>TLS 1.3 encryption for data in transit</li>
                  <li>AES-256 encryption for data at rest</li>
                  <li>Regular security audits and penetration testing</li>
                  <li>Access controls and employee training</li>
                  <li>Incident response procedures</li>
                </ul>
              </section>

              {/* Section 6 */}
              <section id="your-rights" data-section="your-rights" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Your Rights</h2>
                <p className="text-gray-600 leading-relaxed">
                  Depending on your location, you may have the following rights:
                </p>

                <div className="mt-6 space-y-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <h4 className="font-medium text-gray-900 mb-2">Access & Portability</h4>
                    <p className="text-sm text-gray-600">Request a copy of your personal data in a structured format</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <h4 className="font-medium text-gray-900 mb-2">Correction</h4>
                    <p className="text-sm text-gray-600">Request correction of inaccurate personal data</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <h4 className="font-medium text-gray-900 mb-2">Deletion</h4>
                    <p className="text-sm text-gray-600">Request deletion of your personal data (right to be forgotten)</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <h4 className="font-medium text-gray-900 mb-2">Restriction</h4>
                    <p className="text-sm text-gray-600">Request restriction of processing your data</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <h4 className="font-medium text-gray-900 mb-2">Objection</h4>
                    <p className="text-sm text-gray-600">Object to processing based on legitimate interests</p>
                  </div>
                </div>

                <p className="text-gray-600 leading-relaxed mt-6">
                  To exercise these rights, contact us at <a href="mailto:privacy@vspec.app" className="text-[#7C85ED] hover:underline">privacy@vspec.app</a>. We will respond within 30 days.
                </p>
              </section>

              {/* Section 7 */}
              <section id="cookies" data-section="cookies" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Cookies & Tracking</h2>

                <div className="flex items-start gap-4 p-4 bg-amber-50 rounded-xl mb-6">
                  <Cookie className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-gray-900">Cookie Notice</h4>
                    <p className="text-sm text-gray-600">We use cookies to enhance your experience. You can manage your preferences in your browser settings.</p>
                  </div>
                </div>

                <h3 className="text-xl font-medium text-gray-800 mt-6 mb-3">Types of Cookies We Use</h3>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li><strong>Essential Cookies:</strong> Required for the service to function (authentication, security)</li>
                  <li><strong>Functional Cookies:</strong> Remember your preferences (theme, language)</li>
                  <li><strong>Analytics Cookies:</strong> Help us understand how you use VSPEC (anonymized)</li>
                </ul>

                <h3 className="text-xl font-medium text-gray-800 mt-6 mb-3">Managing Cookies</h3>
                <p className="text-gray-600 leading-relaxed">
                  You can control cookies through your browser settings. Note that disabling certain cookies may affect functionality.
                </p>
              </section>

              {/* Section 8 */}
              <section id="third-party" data-section="third-party" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Third-Party Services</h2>
                <p className="text-gray-600 leading-relaxed">
                  We use the following third-party services:
                </p>
                <table className="w-full mt-4 border-collapse">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="text-left p-3 border border-gray-200">Service</th>
                      <th className="text-left p-3 border border-gray-200">Purpose</th>
                      <th className="text-left p-3 border border-gray-200">Privacy Policy</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-3 border border-gray-200">Supabase</td>
                      <td className="p-3 border border-gray-200">Database & Authentication</td>
                      <td className="p-3 border border-gray-200"><a href="https://supabase.com/privacy" className="text-[#7C85ED] hover:underline">Link</a></td>
                    </tr>
                    <tr>
                      <td className="p-3 border border-gray-200">Stripe</td>
                      <td className="p-3 border border-gray-200">Payment Processing</td>
                      <td className="p-3 border border-gray-200"><a href="https://stripe.com/privacy" className="text-[#7C85ED] hover:underline">Link</a></td>
                    </tr>
                    <tr>
                      <td className="p-3 border border-gray-200">Lemon Squeezy</td>
                      <td className="p-3 border border-gray-200">Payment Processing</td>
                      <td className="p-3 border border-gray-200"><a href="https://lemonsqueezy.com/privacy" className="text-[#7C85ED] hover:underline">Link</a></td>
                    </tr>
                    <tr>
                      <td className="p-3 border border-gray-200">OpenAI</td>
                      <td className="p-3 border border-gray-200">AI Processing</td>
                      <td className="p-3 border border-gray-200"><a href="https://openai.com/privacy" className="text-[#7C85ED] hover:underline">Link</a></td>
                    </tr>
                    <tr>
                      <td className="p-3 border border-gray-200">Vercel</td>
                      <td className="p-3 border border-gray-200">Hosting</td>
                      <td className="p-3 border border-gray-200"><a href="https://vercel.com/legal/privacy-policy" className="text-[#7C85ED] hover:underline">Link</a></td>
                    </tr>
                  </tbody>
                </table>
              </section>

              {/* Section 9 */}
              <section id="children" data-section="children" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Children's Privacy</h2>
                <p className="text-gray-600 leading-relaxed">
                  VSPEC is not intended for children under 13 (or 16 in the EU). We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately.
                </p>
              </section>

              {/* Section 10 */}
              <section id="international" data-section="international" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. International Transfers</h2>
                <p className="text-gray-600 leading-relaxed">
                  Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place:
                </p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>Standard Contractual Clauses (SCCs) for EU data</li>
                  <li>Data Processing Agreements with all vendors</li>
                  <li>Privacy Shield certification where applicable</li>
                </ul>
              </section>

              {/* Section 11 */}
              <section id="changes" data-section="changes" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Policy Changes</h2>
                <p className="text-gray-600 leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you of any changes by:
                </p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>Posting the new Privacy Policy on this page</li>
                  <li>Updating the "Last updated" date</li>
                  <li>Sending an email notification for material changes</li>
                </ul>
              </section>

              {/* Section 12 */}
              <section id="contact" data-section="contact" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">12. Contact Us</h2>
                <p className="text-gray-600 leading-relaxed">
                  If you have questions about this Privacy Policy or want to exercise your rights:
                </p>
                <div className="mt-4 p-6 bg-gray-50 rounded-xl space-y-3">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-[#7C85ED]" />
                    <span className="text-gray-600">Privacy inquiries:</span>
                    <a href="mailto:privacy@vspec.app" className="text-[#7C85ED] hover:underline">
                      privacy@vspec.app
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-[#7C85ED]" />
                    <span className="text-gray-600">General support:</span>
                    <a href="mailto:support@vspec.app" className="text-[#7C85ED] hover:underline">
                      support@vspec.app
                    </a>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed mt-4">
                  For EU residents: You have the right to lodge a complaint with your local supervisory authority.
                </p>
              </section>
            </div>

            {/* Related Links */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Related Documents</h3>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/terms"
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg text-gray-700 hover:bg-gray-200 transition-colors"
                >
                  Terms of Service
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/faq"
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg text-gray-700 hover:bg-gray-200 transition-colors"
                >
                  FAQ
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-50 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">© 2024 VSPEC. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <Link to="/terms" className="hover:text-gray-900 transition-colors">
                Terms
              </Link>
              <Link to="/privacy" className="hover:text-gray-900 transition-colors font-medium text-[#7C85ED]">
                Privacy
              </Link>
              <Link to="/contact" className="hover:text-gray-900 transition-colors">
                Contact
              </Link>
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
          className="fixed bottom-8 right-8 p-3 bg-[#7C85ED] text-white rounded-full shadow-lg hover:bg-[#6B74DC] transition-colors z-50"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </div>
  );
}
