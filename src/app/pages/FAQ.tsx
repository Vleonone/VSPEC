/**
 * FAQ Page - Frequently Asked Questions
 *
 * Organized by category with expandable accordions
 * Helps with SEO and reduces support burden
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  HelpCircle,
  ChevronDown,
  Search,
  CreditCard,
  Sparkles,
  FileText,
  Users,
  Shield,
  Mail,
  MessageCircle,
} from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQCategory {
  name: string;
  icon: React.ReactNode;
  items: FAQItem[];
}

const FAQ_DATA: FAQCategory[] = [
  {
    name: 'General',
    icon: <HelpCircle className="w-5 h-5" />,
    items: [
      {
        question: 'What is VSPEC?',
        answer:
          'VSPEC is an AI-powered documentation platform that combines the best features of Obsidian, GitBook, and intelligent automation. Create, analyze, and publish professional documents with ease.',
      },
      {
        question: 'Do I need to install anything?',
        answer:
          'No installation required! VSPEC is a web-based application. Just sign up and start writing. We also offer a desktop app for offline editing (coming soon).',
      },
      {
        question: 'Can I use VSPEC offline?',
        answer:
          'Currently, VSPEC requires an internet connection for AI features and cloud sync. Local document editing without AI is available with the PRO plan.',
      },
      {
        question: 'What file formats does VSPEC support?',
        answer:
          'VSPEC supports Markdown (.md), plain text (.txt), and can import from Word (.docx). Export options include Markdown, PDF, DOCX, and HTML.',
      },
    ],
  },
  {
    name: 'Pricing & Plans',
    icon: <CreditCard className="w-5 h-5" />,
    items: [
      {
        question: 'Is there a free plan?',
        answer:
          'Yes! The Personal plan is completely free and includes unlimited local documents, 5 cloud documents, and 20 AI analyses per day. Perfect for getting started.',
      },
      {
        question: 'What does PRO include?',
        answer:
          'PRO ($12/month or $99/year) includes unlimited cloud documents, unlimited AI analysis, one-click fix, batch processing, PDF export, cloud sync, and custom domains.',
      },
      {
        question: 'Can I cancel my subscription anytime?',
        answer:
          "Yes, you can cancel anytime from your account settings. You'll keep access until the end of your billing period. We also offer a 14-day money-back guarantee for annual plans.",
      },
      {
        question: 'Do you offer team pricing?',
        answer:
          'Yes! The Team plan is $8/person/month (or $69/person/year) and includes all PRO features plus real-time collaboration, role-based permissions, and admin dashboard.',
      },
      {
        question: 'What payment methods do you accept?',
        answer:
          'We accept all major credit cards (Visa, Mastercard, American Express) via Stripe, and 200+ cryptocurrencies via NOWPayments (Bitcoin, Ethereum, USDT, etc.).',
      },
    ],
  },
  {
    name: 'AI Features',
    icon: <Sparkles className="w-5 h-5" />,
    items: [
      {
        question: 'What can the AI do?',
        answer:
          'Our AI can analyze your documents for grammar, spelling, structure, terminology consistency, and logical issues. It can also generate content, summarize, translate, and explain complex sections.',
      },
      {
        question: 'Is my content used to train AI models?',
        answer:
          'No. Your content is processed in real-time and not stored for AI training. We use OpenAI and Anthropic APIs with strict data handling agreements. See our Privacy Policy for details.',
      },
      {
        question: 'What is "One-Click Fix"?',
        answer:
          "One-Click Fix is a PRO feature that automatically fixes all detected issues in your document with a single click. It's our killer feature that saves users an average of 10 minutes per document.",
      },
      {
        question: 'Are there usage limits for AI?',
        answer:
          'Personal plan: 20 AI analyses/day. PRO and Team: Unlimited. Each analysis covers your entire document.',
      },
      {
        question: 'Which languages does the AI support?',
        answer:
          'Our AI supports analysis and generation in English, Chinese, Japanese, Korean, French, German, Spanish, and more. Translation is available between all supported languages.',
      },
    ],
  },
  {
    name: 'Documents & Publishing',
    icon: <FileText className="w-5 h-5" />,
    items: [
      {
        question: 'How do I publish a document?',
        answer:
          'Click the "Publish" button or use Cmd+Shift+P. Choose your visibility settings (public, unlisted, or password-protected) and get an instant shareable link.',
      },
      {
        question: 'Can I use my own domain?',
        answer:
          'Yes! PRO users can set up custom domains. Your docs will be available at yourdomain.com instead of username.vspec.pub.',
      },
      {
        question: 'Is there version history?',
        answer:
          'Personal plan includes 7 days of version history. PRO and Team have unlimited version history with the ability to restore any previous version.',
      },
      {
        question: 'Can I collaborate with others?',
        answer:
          'PRO includes collaboration with up to 3 people. Team plan offers unlimited collaborators with real-time editing, comments, and approval workflows.',
      },
    ],
  },
  {
    name: 'Team & Collaboration',
    icon: <Users className="w-5 h-5" />,
    items: [
      {
        question: 'How does team billing work?',
        answer:
          'Team billing is per seat. Add or remove team members anytime - billing adjusts automatically. Volume discounts available for 20+ seats.',
      },
      {
        question: 'Can I transfer ownership of documents?',
        answer:
          "Yes, document owners can transfer ownership to other team members. Admins can also reassign documents if someone leaves the team.",
      },
      {
        question: 'What roles are available?',
        answer:
          'Team plans include Admin (full access), Editor (can edit and publish), Viewer (read-only), and custom roles for enterprise plans.',
      },
    ],
  },
  {
    name: 'Security & Privacy',
    icon: <Shield className="w-5 h-5" />,
    items: [
      {
        question: 'Is my data secure?',
        answer:
          'Yes. We use TLS 1.3 for data in transit and AES-256 encryption at rest. Our infrastructure is hosted on AWS with SOC 2 compliance.',
      },
      {
        question: 'Can I delete my data?',
        answer:
          'Yes. You can export all your data at any time and request complete deletion. We process deletion requests within 30 days.',
      },
      {
        question: 'Are you GDPR compliant?',
        answer:
          "Yes. We're fully GDPR compliant. EU user data is processed in accordance with GDPR requirements. See our Privacy Policy for details.",
      },
    ],
  },
];

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    const newOpen = new Set(openItems);
    if (newOpen.has(id)) {
      newOpen.delete(id);
    } else {
      newOpen.add(id);
    }
    setOpenItems(newOpen);
  };

  // Filter FAQ items based on search
  const filteredCategories = FAQ_DATA.map(category => ({
    ...category,
    items: category.items.filter(
      item =>
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter(category => category.items.length > 0);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#7C85ED] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">V</span>
              </div>
              <span className="font-semibold text-lg" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                VSPEC
              </span>
            </Link>
            <nav className="flex items-center gap-6 text-sm">
              <Link to="/pricing" className="text-gray-600 hover:text-gray-900 transition-colors">
                Pricing
              </Link>
              <Link to="/contact" className="text-gray-600 hover:text-gray-900 transition-colors">
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero */}
      <div className="bg-gradient-to-b from-[#7C85ED]/5 to-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#7C85ED]/10 rounded-full text-[#7C85ED] text-sm font-medium mb-6">
              <HelpCircle className="w-4 h-4" />
              Help Center
            </div>
            <h1
              className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Find answers to common questions about VSPEC
            </p>

            {/* Search */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl text-lg focus:outline-none focus:ring-2 focus:ring-[#7C85ED] focus:border-transparent shadow-sm"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* FAQ Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredCategories.length === 0 ? (
          <div className="text-center py-16">
            <HelpCircle className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No results found</h3>
            <p className="text-gray-600 mb-6">
              We couldn't find any questions matching "{searchQuery}"
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#7C85ED] text-white rounded-xl font-medium hover:bg-[#6B74DC] transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Ask Us Directly
            </Link>
          </div>
        ) : (
          <div className="space-y-12">
            {filteredCategories.map((category, categoryIndex) => (
              <motion.section
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: categoryIndex * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-[#7C85ED]/10 rounded-xl flex items-center justify-center text-[#7C85ED]">
                    {category.icon}
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">{category.name}</h2>
                </div>

                <div className="space-y-3">
                  {category.items.map((item, itemIndex) => {
                    const itemId = `${category.name}-${itemIndex}`;
                    const isOpen = openItems.has(itemId);

                    return (
                      <div
                        key={itemIndex}
                        className="border border-gray-200 rounded-xl overflow-hidden"
                      >
                        <button
                          onClick={() => toggleItem(itemId)}
                          className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                        >
                          <span className="font-medium text-gray-900 pr-4">
                            {item.question}
                          </span>
                          <ChevronDown
                            className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <div className="px-5 pb-5 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                                {item.answer}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </motion.section>
            ))}
          </div>
        )}

        {/* Contact CTA */}
        <div className="mt-16 p-8 bg-gradient-to-r from-[#7C85ED]/10 to-purple-100/50 rounded-2xl text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">Still have questions?</h3>
          <p className="text-gray-600 mb-6">
            Can't find what you're looking for? Our support team is here to help.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#7C85ED] text-white rounded-xl font-medium hover:bg-[#6B74DC] transition-colors"
            >
              <Mail className="w-5 h-5" />
              Contact Support
            </Link>
            <a
              href="mailto:support@vspec.app"
              className="inline-flex items-center gap-2 px-6 py-3 border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
            >
              support@vspec.app
            </a>
          </div>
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
              <Link to="/faq" className="hover:text-gray-900 transition-colors font-medium text-[#7C85ED]">FAQ</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
