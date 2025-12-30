/**
 * PublishedDoc - Document Publishing Template
 *
 * This is how VSPEC-published documents look.
 * Represents the product's document publishing capability.
 *
 * Features:
 * - Clean, professional reading experience
 * - Table of contents navigation
 * - Responsive design (mobile TOC collapses)
 * - Light/dark theme support
 * - Share, export, and edit actions
 * - "Powered by VSPEC" branding (optional)
 */

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu,
  X,
  Share2,
  Download,
  Edit3,
  ChevronRight,
  ChevronDown,
  Copy,
  Check,
  Moon,
  Sun,
  ExternalLink,
  Clock,
  User,
  ArrowUp,
} from 'lucide-react';

interface TOCItem {
  id: string;
  title: string;
  level: number;
  children?: TOCItem[];
}

interface DocMeta {
  title: string;
  author: string;
  authorAvatar?: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  tags?: string[];
}

// Demo content for showcase
const DEMO_CONTENT = `
# VSPEC Documentation

Welcome to the official VSPEC documentation. This guide will help you understand how to use VSPEC effectively.

## Getting Started

VSPEC is a powerful documentation platform that combines the best features of Obsidian, GitBook, and AI-powered assistance.

### Installation

To get started with VSPEC, simply visit our website and create an account:

\`\`\`bash
# Clone the repository
git clone https://github.com/vspec/vspec-app.git

# Install dependencies
npm install

# Start the development server
npm run dev
\`\`\`

### Basic Usage

1. Create a new document using **Cmd+N** or the Command Palette (**Cmd+K**)
2. Write your content using Markdown
3. Use AI features to analyze and improve your document
4. Publish when ready

## Core Features

### AI-Powered Analysis

VSPEC uses advanced AI to analyze your documents for:

- **Grammar and spelling** - Catch errors before publishing
- **Structure analysis** - Ensure logical flow
- **Terminology consistency** - Maintain professional standards
- **Logic detection** - Find contradictions and gaps

### One-Click Fix

The killer feature of VSPEC PRO. Fix all detected issues with a single click, saving you hours of manual editing.

| Feature | Personal | PRO | Team |
|---------|----------|-----|------|
| AI Analysis | 20/day | Unlimited | Unlimited |
| One-Click Fix | ❌ | ✅ | ✅ |
| Batch Processing | ❌ | ✅ | ✅ |
| Cloud Sync | ❌ | ✅ | ✅ |

### Publishing

Share your documents with the world:

1. Click the **Publish** button
2. Choose your visibility settings
3. Get a shareable link instantly

> **Pro Tip**: Use custom domains with VSPEC PRO to brand your documentation.

## Advanced Topics

### API Integration

\`\`\`typescript
import { VSPECClient } from '@vspec/sdk';

const client = new VSPECClient({
  apiKey: process.env.VSPEC_API_KEY,
});

// Analyze a document
const analysis = await client.analyze({
  content: documentContent,
  options: {
    grammar: true,
    structure: true,
    terminology: true,
  },
});

console.log(analysis.issues);
\`\`\`

### Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Command Palette | Cmd+K |
| New Document | Cmd+N |
| Save | Cmd+S |
| Publish | Cmd+Shift+P |
| AI Analyze | Cmd+Shift+A |

## Conclusion

VSPEC is designed to make documentation effortless. With AI-powered features and a clean interface, you can focus on writing great content.

---

*Need help? Visit our [FAQ](/faq) or [Contact Support](/contact).*
`;

const DEMO_TOC: TOCItem[] = [
  { id: 'vspec-documentation', title: 'VSPEC Documentation', level: 1 },
  {
    id: 'getting-started',
    title: 'Getting Started',
    level: 2,
    children: [
      { id: 'installation', title: 'Installation', level: 3 },
      { id: 'basic-usage', title: 'Basic Usage', level: 3 },
    ],
  },
  {
    id: 'core-features',
    title: 'Core Features',
    level: 2,
    children: [
      { id: 'ai-powered-analysis', title: 'AI-Powered Analysis', level: 3 },
      { id: 'one-click-fix', title: 'One-Click Fix', level: 3 },
      { id: 'publishing', title: 'Publishing', level: 3 },
    ],
  },
  {
    id: 'advanced-topics',
    title: 'Advanced Topics',
    level: 2,
    children: [
      { id: 'api-integration', title: 'API Integration', level: 3 },
      { id: 'keyboard-shortcuts', title: 'Keyboard Shortcuts', level: 3 },
    ],
  },
  { id: 'conclusion', title: 'Conclusion', level: 2 },
];

const DEMO_META: DocMeta = {
  title: 'VSPEC Documentation',
  author: 'VSPEC Team',
  publishedAt: '2024-01-15',
  updatedAt: '2024-12-27',
  readTime: '8 min read',
  tags: ['documentation', 'guide', 'getting-started'],
};

export default function PublishedDoc() {
  const { slug } = useParams<{ slug: string }>();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [copied, setCopied] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Track scroll position for active section and scroll-to-top
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);

      // Update active section based on scroll
      const sections = document.querySelectorAll('[data-section]');
      let currentSection = '';

      sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 100) {
          currentSection = section.getAttribute('data-section') || '';
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setSidebarOpen(false);
    }
  };

  // Render TOC item recursively
  const renderTOCItem = (item: TOCItem, depth = 0) => {
    const isActive = activeSection === item.id;
    const hasChildren = item.children && item.children.length > 0;

    return (
      <div key={item.id}>
        <button
          onClick={() => scrollToSection(item.id)}
          className={`
            w-full text-left py-2 px-3 rounded-lg text-sm transition-all
            ${depth > 0 ? 'ml-4' : ''}
            ${isActive
              ? 'bg-[#7C85ED]/10 text-[#7C85ED] font-medium'
              : darkMode
                ? 'text-gray-400 hover:text-white hover:bg-white/5'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }
          `}
        >
          {item.title}
        </button>
        {hasChildren && (
          <div className="ml-2 border-l border-gray-200 dark:border-gray-700">
            {item.children!.map(child => renderTOCItem(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-[#0D0D0D] text-white' : 'bg-white text-gray-900'}`}>
      {/* Header */}
      <header className={`sticky top-0 z-50 ${darkMode ? 'bg-[#0D0D0D]/80' : 'bg-white/80'} backdrop-blur-xl border-b ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#7C85ED] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">V</span>
              </div>
              <span className="font-semibold text-lg" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                VSPEC
              </span>
            </Link>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Theme Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}
                title={darkMode ? 'Light mode' : 'Dark mode'}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Share */}
              <button
                onClick={handleCopyLink}
                className={`p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}
                title="Copy link"
              >
                {copied ? <Check className="w-5 h-5 text-green-500" /> : <Share2 className="w-5 h-5" />}
              </button>

              {/* Export */}
              <button
                className={`p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}
                title="Export"
              >
                <Download className="w-5 h-5" />
              </button>

              {/* Edit (if owner) */}
              <Link
                to="/workspace"
                className="hidden sm:flex items-center gap-2 px-4 py-2 bg-[#7C85ED] text-white rounded-lg hover:bg-[#6B74DC] transition-colors text-sm font-medium"
              >
                <Edit3 className="w-4 h-4" />
                Edit
              </Link>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className={`lg:hidden p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-8 py-8">
          {/* Sidebar - Table of Contents */}
          <AnimatePresence>
            {(sidebarOpen || typeof window !== 'undefined' && window.innerWidth >= 1024) && (
              <motion.aside
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className={`
                  fixed lg:sticky top-20 left-0 z-40
                  w-72 h-[calc(100vh-5rem)] overflow-y-auto
                  ${darkMode ? 'bg-[#0D0D0D] lg:bg-transparent' : 'bg-white lg:bg-transparent'}
                  lg:block p-4 lg:p-0
                  ${sidebarOpen ? 'block' : 'hidden lg:block'}
                `}
              >
                <div className={`${darkMode ? 'lg:bg-transparent' : 'lg:bg-transparent'} rounded-xl p-4`}>
                  <h3 className={`text-xs font-semibold uppercase tracking-wider mb-4 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    On this page
                  </h3>
                  <nav className="space-y-1">
                    {DEMO_TOC.map(item => renderTOCItem(item))}
                  </nav>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Overlay for mobile sidebar */}
          {sidebarOpen && (
            <div
              className="fixed inset-0 bg-black/50 z-30 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}

          {/* Article Content */}
          <article className="flex-1 min-w-0 lg:pl-8">
            {/* Meta Header */}
            <header className="mb-8 pb-8 border-b border-gray-200 dark:border-gray-800">
              {/* Tags */}
              {DEMO_META.tags && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {DEMO_META.tags.map(tag => (
                    <span
                      key={tag}
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        darkMode ? 'bg-[#7C85ED]/20 text-[#7C85ED]' : 'bg-[#7C85ED]/10 text-[#7C85ED]'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Title */}
              <h1
                className="text-4xl sm:text-5xl font-bold mb-6"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {DEMO_META.title}
              </h1>

              {/* Author and Meta */}
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#7C85ED] rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{DEMO_META.author}</span>
                </div>
                <span className={darkMode ? 'text-gray-600' : 'text-gray-400'}>•</span>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>{DEMO_META.readTime}</span>
                </div>
                <span className={darkMode ? 'text-gray-600' : 'text-gray-400'}>•</span>
                <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
                  Updated {DEMO_META.updatedAt}
                </span>
              </div>
            </header>

            {/* Document Content */}
            <div
              className={`
                prose prose-lg max-w-none
                ${darkMode ? 'prose-invert' : ''}
                prose-headings:font-semibold
                prose-headings:scroll-mt-20
                prose-a:text-[#7C85ED]
                prose-a:no-underline
                hover:prose-a:underline
                prose-code:bg-gray-100
                prose-code:px-1.5
                prose-code:py-0.5
                prose-code:rounded
                prose-code:before:content-none
                prose-code:after:content-none
                dark:prose-code:bg-gray-800
                prose-pre:bg-[#1E1E1E]
                prose-pre:text-gray-100
                prose-table:border-collapse
                prose-th:bg-gray-50
                dark:prose-th:bg-gray-800
                prose-th:border
                prose-th:border-gray-200
                dark:prose-th:border-gray-700
                prose-td:border
                prose-td:border-gray-200
                dark:prose-td:border-gray-700
              `}
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {/* Render markdown content - in production this would use a markdown parser */}
              <div data-section="vspec-documentation">
                <h1 id="vspec-documentation">VSPEC Documentation</h1>
                <p>Welcome to the official VSPEC documentation. This guide will help you understand how to use VSPEC effectively.</p>
              </div>

              <div data-section="getting-started">
                <h2 id="getting-started">Getting Started</h2>
                <p>VSPEC is a powerful documentation platform that combines the best features of Obsidian, GitBook, and AI-powered assistance.</p>

                <h3 id="installation">Installation</h3>
                <p>To get started with VSPEC, simply visit our website and create an account:</p>
                <pre><code className="language-bash">{`# Clone the repository
git clone https://github.com/vspec/vspec-app.git

# Install dependencies
npm install

# Start the development server
npm run dev`}</code></pre>

                <h3 id="basic-usage">Basic Usage</h3>
                <ol>
                  <li>Create a new document using <strong>Cmd+N</strong> or the Command Palette (<strong>Cmd+K</strong>)</li>
                  <li>Write your content using Markdown</li>
                  <li>Use AI features to analyze and improve your document</li>
                  <li>Publish when ready</li>
                </ol>
              </div>

              <div data-section="core-features">
                <h2 id="core-features">Core Features</h2>

                <h3 id="ai-powered-analysis">AI-Powered Analysis</h3>
                <p>VSPEC uses advanced AI to analyze your documents for:</p>
                <ul>
                  <li><strong>Grammar and spelling</strong> - Catch errors before publishing</li>
                  <li><strong>Structure analysis</strong> - Ensure logical flow</li>
                  <li><strong>Terminology consistency</strong> - Maintain professional standards</li>
                  <li><strong>Logic detection</strong> - Find contradictions and gaps</li>
                </ul>

                <h3 id="one-click-fix">One-Click Fix</h3>
                <p>The killer feature of VSPEC PRO. Fix all detected issues with a single click, saving you hours of manual editing.</p>
                <table>
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th>Personal</th>
                      <th>PRO</th>
                      <th>Team</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>AI Analysis</td><td>20/day</td><td>Unlimited</td><td>Unlimited</td></tr>
                    <tr><td>One-Click Fix</td><td>❌</td><td>✅</td><td>✅</td></tr>
                    <tr><td>Batch Processing</td><td>❌</td><td>✅</td><td>✅</td></tr>
                    <tr><td>Cloud Sync</td><td>❌</td><td>✅</td><td>✅</td></tr>
                  </tbody>
                </table>

                <h3 id="publishing">Publishing</h3>
                <p>Share your documents with the world:</p>
                <ol>
                  <li>Click the <strong>Publish</strong> button</li>
                  <li>Choose your visibility settings</li>
                  <li>Get a shareable link instantly</li>
                </ol>
                <blockquote>
                  <p><strong>Pro Tip</strong>: Use custom domains with VSPEC PRO to brand your documentation.</p>
                </blockquote>
              </div>

              <div data-section="advanced-topics">
                <h2 id="advanced-topics">Advanced Topics</h2>

                <h3 id="api-integration">API Integration</h3>
                <pre><code className="language-typescript">{`import { VSPECClient } from '@vspec/sdk';

const client = new VSPECClient({
  apiKey: process.env.VSPEC_API_KEY,
});

// Analyze a document
const analysis = await client.analyze({
  content: documentContent,
  options: {
    grammar: true,
    structure: true,
    terminology: true,
  },
});

console.log(analysis.issues);`}</code></pre>

                <h3 id="keyboard-shortcuts">Keyboard Shortcuts</h3>
                <table>
                  <thead>
                    <tr>
                      <th>Action</th>
                      <th>Shortcut</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>Command Palette</td><td>Cmd+K</td></tr>
                    <tr><td>New Document</td><td>Cmd+N</td></tr>
                    <tr><td>Save</td><td>Cmd+S</td></tr>
                    <tr><td>Publish</td><td>Cmd+Shift+P</td></tr>
                    <tr><td>AI Analyze</td><td>Cmd+Shift+A</td></tr>
                  </tbody>
                </table>
              </div>

              <div data-section="conclusion">
                <h2 id="conclusion">Conclusion</h2>
                <p>VSPEC is designed to make documentation effortless. With AI-powered features and a clean interface, you can focus on writing great content.</p>
                <hr />
                <p><em>Need help? Visit our <a href="/faq">FAQ</a> or <a href="/contact">Contact Support</a>.</em></p>
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* Footer */}
      <footer className={`border-t ${darkMode ? 'border-gray-800 bg-[#0D0D0D]' : 'border-gray-200 bg-gray-50'} mt-16`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Made with
              </span>
              <Link to="/" className="flex items-center gap-1.5 text-[#7C85ED] font-medium text-sm hover:underline">
                <div className="w-5 h-5 bg-[#7C85ED] rounded flex items-center justify-center">
                  <span className="text-white font-bold text-xs">V</span>
                </div>
                VSPEC
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
            <div className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
              Last updated: {DEMO_META.updatedAt}
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to top button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 p-3 bg-[#7C85ED] text-white rounded-full shadow-lg hover:bg-[#6B74DC] transition-colors z-50"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
