/**
 * Terms of Service Page
 *
 * Professional legal page with:
 * - Clean typography
 * - Section navigation
 * - Last updated date
 * - Contact information
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  FileText,
  ChevronRight,
  ArrowUp,
  Mail,
  ExternalLink,
} from 'lucide-react';
import { NavigationHeader } from '../components/NavigationHeader';

interface Section {
  id: string;
  title: string;
}

const SECTIONS: Section[] = [
  { id: 'acceptance', title: '1. Acceptance of Terms' },
  { id: 'description', title: '2. Service Description' },
  { id: 'accounts', title: '3. User Accounts' },
  { id: 'subscriptions', title: '4. Subscriptions & Payments' },
  { id: 'content', title: '5. User Content' },
  { id: 'intellectual-property', title: '6. Intellectual Property' },
  { id: 'prohibited', title: '7. Prohibited Activities' },
  { id: 'termination', title: '8. Termination' },
  { id: 'disclaimers', title: '9. Disclaimers' },
  { id: 'liability', title: '10. Limitation of Liability' },
  { id: 'indemnification', title: '11. Indemnification' },
  { id: 'governing-law', title: '12. Governing Law' },
  { id: 'changes', title: '13. Changes to Terms' },
  { id: 'contact', title: '14. Contact Information' },
];

const LAST_UPDATED = '2024-12-27';

export default function TermsOfService() {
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
                <FileText className="w-6 h-6" />
                <span className="text-sm font-medium">Legal Document</span>
              </div>
              <h1
                className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Terms of Service
              </h1>
              <p className="text-gray-500">
                Last updated: {LAST_UPDATED}
              </p>
            </motion.div>

            {/* Terms Content */}
            <div className="prose prose-lg max-w-none prose-headings:scroll-mt-24">
              {/* Section 1 */}
              <section id="acceptance" data-section="acceptance" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Acceptance of Terms</h2>
                <p className="text-gray-600 leading-relaxed">
                  By accessing or using VSPEC ("Service"), you agree to be bound by these Terms of Service ("Terms"). If you disagree with any part of the terms, you may not access the Service.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  These Terms apply to all visitors, users, and others who access or use the Service. By using the Service, you represent that you are at least 18 years of age, or if you are under 18, that you have obtained parental or guardian consent to use the Service.
                </p>
              </section>

              {/* Section 2 */}
              <section id="description" data-section="description" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Service Description</h2>
                <p className="text-gray-600 leading-relaxed">
                  VSPEC is a documentation platform that provides:
                </p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>Document creation and editing tools</li>
                  <li>AI-powered document analysis and improvement</li>
                  <li>Document publishing and sharing capabilities</li>
                  <li>Team collaboration features</li>
                  <li>Cloud storage and synchronization</li>
                </ul>
                <p className="text-gray-600 leading-relaxed mt-4">
                  We reserve the right to modify, suspend, or discontinue any aspect of the Service at any time without prior notice.
                </p>
              </section>

              {/* Section 3 */}
              <section id="accounts" data-section="accounts" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. User Accounts</h2>
                <p className="text-gray-600 leading-relaxed">
                  When you create an account with us, you must provide accurate, complete, and current information. Failure to do so constitutes a breach of the Terms.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  You are responsible for:
                </p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>Safeguarding the password used to access the Service</li>
                  <li>Any activities or actions under your account</li>
                  <li>Notifying us immediately of any unauthorized use</li>
                </ul>
                <p className="text-gray-600 leading-relaxed mt-4">
                  You may not use another user's account without permission.
                </p>
              </section>

              {/* Section 4 */}
              <section id="subscriptions" data-section="subscriptions" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Subscriptions & Payments</h2>
                <p className="text-gray-600 leading-relaxed">
                  Some parts of the Service are billed on a subscription basis ("Subscription(s)"). You will be billed in advance on a recurring and periodic basis ("Billing Cycle").
                </p>
                <h3 className="text-xl font-medium text-gray-800 mt-6 mb-3">Billing</h3>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>Billing cycles are monthly or annual, depending on your plan</li>
                  <li>Payments are processed through our payment providers (Stripe, Lemon Squeezy, NOWPayments)</li>
                  <li>All fees are exclusive of applicable taxes</li>
                </ul>
                <h3 className="text-xl font-medium text-gray-800 mt-6 mb-3">Refunds</h3>
                <p className="text-gray-600 leading-relaxed">
                  We offer a 14-day money-back guarantee for annual subscriptions. Monthly subscriptions are non-refundable. Contact support@vspec.app for refund requests.
                </p>
                <h3 className="text-xl font-medium text-gray-800 mt-6 mb-3">Cancellation</h3>
                <p className="text-gray-600 leading-relaxed">
                  You may cancel your subscription at any time. Upon cancellation, you will retain access until the end of your current billing period.
                </p>
              </section>

              {/* Section 5 */}
              <section id="content" data-section="content" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. User Content</h2>
                <p className="text-gray-600 leading-relaxed">
                  Our Service allows you to create, upload, store, and share content ("User Content"). You retain all rights to your User Content.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  By using the Service, you grant us a license to:
                </p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>Store and process your content to provide the Service</li>
                  <li>Display your content as directed by your publishing settings</li>
                  <li>Use your content to improve our AI models (anonymized and aggregated)</li>
                </ul>
                <p className="text-gray-600 leading-relaxed mt-4">
                  You represent that you own or have the necessary rights to your User Content and that it does not violate any third party's rights.
                </p>
              </section>

              {/* Section 6 */}
              <section id="intellectual-property" data-section="intellectual-property" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Intellectual Property</h2>
                <p className="text-gray-600 leading-relaxed">
                  The Service and its original content (excluding User Content), features, and functionality are and will remain the exclusive property of VSPEC and its licensors.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  The Service is protected by copyright, trademark, and other laws. Our trademarks may not be used in connection with any product or service without prior written consent.
                </p>
              </section>

              {/* Section 7 */}
              <section id="prohibited" data-section="prohibited" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Prohibited Activities</h2>
                <p className="text-gray-600 leading-relaxed">
                  You agree not to:
                </p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>Use the Service for any illegal purpose</li>
                  <li>Violate any laws in your jurisdiction</li>
                  <li>Infringe upon the rights of others</li>
                  <li>Submit false or misleading information</li>
                  <li>Upload viruses or malicious code</li>
                  <li>Attempt to gain unauthorized access to the Service</li>
                  <li>Interfere with or disrupt the Service</li>
                  <li>Harvest or collect user information without consent</li>
                  <li>Use the Service for spam or unsolicited communications</li>
                  <li>Reverse engineer or decompile the Service</li>
                </ul>
              </section>

              {/* Section 8 */}
              <section id="termination" data-section="termination" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Termination</h2>
                <p className="text-gray-600 leading-relaxed">
                  We may terminate or suspend your account immediately, without prior notice or liability, for any reason, including breach of these Terms.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Upon termination:
                </p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>Your right to use the Service will immediately cease</li>
                  <li>You may export your data within 30 days</li>
                  <li>We may delete your account and content after 30 days</li>
                </ul>
              </section>

              {/* Section 9 */}
              <section id="disclaimers" data-section="disclaimers" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Disclaimers</h2>
                <p className="text-gray-600 leading-relaxed">
                  THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS. VSPEC MAKES NO WARRANTIES, EXPRESSED OR IMPLIED, AND HEREBY DISCLAIMS ALL WARRANTIES INCLUDING, WITHOUT LIMITATION, IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  VSPEC does not warrant that:
                </p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>The Service will be uninterrupted, secure, or error-free</li>
                  <li>The results obtained from the Service will be accurate</li>
                  <li>Any defects in the Service will be corrected</li>
                </ul>
              </section>

              {/* Section 10 */}
              <section id="liability" data-section="liability" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Limitation of Liability</h2>
                <p className="text-gray-600 leading-relaxed">
                  IN NO EVENT SHALL VSPEC, ITS DIRECTORS, EMPLOYEES, PARTNERS, AGENTS, OR SUPPLIERS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOSS OF PROFITS, DATA, USE, OR GOODWILL.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Our total liability shall not exceed the amount you paid to VSPEC in the twelve (12) months prior to the claim.
                </p>
              </section>

              {/* Section 11 */}
              <section id="indemnification" data-section="indemnification" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Indemnification</h2>
                <p className="text-gray-600 leading-relaxed">
                  You agree to defend, indemnify, and hold harmless VSPEC and its licensors, employees, contractors, agents, officers, and directors from any claims, damages, obligations, losses, liabilities, costs, or expenses arising from:
                </p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>Your use of the Service</li>
                  <li>Your violation of these Terms</li>
                  <li>Your violation of any third party rights</li>
                  <li>Your User Content</li>
                </ul>
              </section>

              {/* Section 12 */}
              <section id="governing-law" data-section="governing-law" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">12. Governing Law</h2>
                <p className="text-gray-600 leading-relaxed">
                  These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which VSPEC operates, without regard to conflict of law provisions.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Any disputes arising from these Terms shall be resolved through binding arbitration in accordance with the rules of the applicable arbitration association.
                </p>
              </section>

              {/* Section 13 */}
              <section id="changes" data-section="changes" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">13. Changes to Terms</h2>
                <p className="text-gray-600 leading-relaxed">
                  We reserve the right to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days' notice prior to any new terms taking effect.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  By continuing to access or use our Service after revisions become effective, you agree to be bound by the revised terms.
                </p>
              </section>

              {/* Section 14 */}
              <section id="contact" data-section="contact" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">14. Contact Information</h2>
                <p className="text-gray-600 leading-relaxed">
                  If you have any questions about these Terms, please contact us:
                </p>
                <div className="mt-4 p-6 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <Mail className="w-5 h-5 text-[#7C85ED]" />
                    <a href="mailto:legal@vspec.app" className="text-[#7C85ED] hover:underline">
                      legal@vspec.app
                    </a>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Response time: 1-3 business days
                  </p>
                </div>
              </section>
            </div>

            {/* Related Links */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Related Documents</h3>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/privacy"
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg text-gray-700 hover:bg-gray-200 transition-colors"
                >
                  Privacy Policy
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
              <span className="text-sm text-gray-500">© 2025 VSPEC. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <Link to="/terms" className="hover:text-gray-900 transition-colors font-medium text-[#7C85ED]">
                Terms
              </Link>
              <Link to="/privacy" className="hover:text-gray-900 transition-colors">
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
