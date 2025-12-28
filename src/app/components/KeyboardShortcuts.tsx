/**
 * KeyboardShortcuts - Keyboard Shortcuts Panel
 *
 * Triggered by Cmd+/ or from help menu
 * Shows all available keyboard shortcuts organized by category
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Command,
  Search,
  FileText,
  Edit3,
  Sparkles,
  Globe,
  Settings,
  HelpCircle,
} from 'lucide-react';

interface Shortcut {
  keys: string[];
  description: string;
}

interface ShortcutCategory {
  name: string;
  icon: React.ReactNode;
  shortcuts: Shortcut[];
}

interface KeyboardShortcutsProps {
  isOpen: boolean;
  onClose: () => void;
}

const SHORTCUT_CATEGORIES: ShortcutCategory[] = [
  {
    name: 'General',
    icon: <Command className="w-4 h-4" />,
    shortcuts: [
      { keys: ['⌘', 'K'], description: 'Open Command Palette' },
      { keys: ['⌘', '/'], description: 'Show Keyboard Shortcuts' },
      { keys: ['⌘', ','], description: 'Open Settings' },
      { keys: ['⌘', 'Q'], description: 'Quit / Close' },
    ],
  },
  {
    name: 'Navigation',
    icon: <Search className="w-4 h-4" />,
    shortcuts: [
      { keys: ['⌘', 'P'], description: 'Quick Open File' },
      { keys: ['⌘', 'G'], description: 'Go to Line' },
      { keys: ['⌘', 'F'], description: 'Find in Document' },
      { keys: ['⌘', '⇧', 'F'], description: 'Find in All Files' },
    ],
  },
  {
    name: 'Documents',
    icon: <FileText className="w-4 h-4" />,
    shortcuts: [
      { keys: ['⌘', 'N'], description: 'New Document' },
      { keys: ['⌘', 'S'], description: 'Save' },
      { keys: ['⌘', '⇧', 'S'], description: 'Save As' },
      { keys: ['⌘', 'W'], description: 'Close Document' },
      { keys: ['⌘', 'O'], description: 'Open Document' },
    ],
  },
  {
    name: 'Editing',
    icon: <Edit3 className="w-4 h-4" />,
    shortcuts: [
      { keys: ['⌘', 'Z'], description: 'Undo' },
      { keys: ['⌘', '⇧', 'Z'], description: 'Redo' },
      { keys: ['⌘', 'X'], description: 'Cut' },
      { keys: ['⌘', 'C'], description: 'Copy' },
      { keys: ['⌘', 'V'], description: 'Paste' },
      { keys: ['⌘', 'A'], description: 'Select All' },
      { keys: ['⌘', 'D'], description: 'Duplicate Line' },
      { keys: ['⌘', '↵'], description: 'Insert Line Below' },
    ],
  },
  {
    name: 'Formatting',
    icon: <Edit3 className="w-4 h-4" />,
    shortcuts: [
      { keys: ['⌘', 'B'], description: 'Bold' },
      { keys: ['⌘', 'I'], description: 'Italic' },
      { keys: ['⌘', 'U'], description: 'Underline' },
      { keys: ['⌘', '`'], description: 'Inline Code' },
      { keys: ['⌘', '⇧', 'K'], description: 'Insert Link' },
    ],
  },
  {
    name: 'AI Features',
    icon: <Sparkles className="w-4 h-4" />,
    shortcuts: [
      { keys: ['⌘', '⇧', 'A'], description: 'AI Analyze' },
      { keys: ['⌘', '⇧', 'F'], description: 'AI Fix All (PRO)' },
      { keys: ['⌘', '⇧', 'G'], description: 'AI Generate' },
      { keys: ['⌘', '⇧', 'E'], description: 'AI Explain Selection' },
      { keys: ['⌘', '⇧', 'T'], description: 'AI Translate' },
    ],
  },
  {
    name: 'View',
    icon: <Globe className="w-4 h-4" />,
    shortcuts: [
      { keys: ['⌘', '\\'], description: 'Toggle Sidebar' },
      { keys: ['⌘', '⇧', 'P'], description: 'Toggle Preview' },
      { keys: ['⌘', '⇧', 'G'], description: 'Toggle Graph View' },
      { keys: ['⌘', '+'], description: 'Zoom In' },
      { keys: ['⌘', '-'], description: 'Zoom Out' },
      { keys: ['⌘', '0'], description: 'Reset Zoom' },
    ],
  },
  {
    name: 'Publishing',
    icon: <Globe className="w-4 h-4" />,
    shortcuts: [
      { keys: ['⌘', '⇧', 'P'], description: 'Publish Document' },
      { keys: ['⌘', '⇧', 'E'], description: 'Export PDF' },
      { keys: ['⌘', '⇧', 'C'], description: 'Copy Public Link' },
    ],
  },
];

export default function KeyboardShortcuts({ isOpen, onClose }: KeyboardShortcutsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredCategories, setFilteredCategories] = useState(SHORTCUT_CATEGORIES);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Filter shortcuts based on search
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredCategories(SHORTCUT_CATEGORIES);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = SHORTCUT_CATEGORIES.map(category => ({
      ...category,
      shortcuts: category.shortcuts.filter(shortcut =>
        shortcut.description.toLowerCase().includes(query) ||
        shortcut.keys.join('').toLowerCase().includes(query)
      ),
    })).filter(category => category.shortcuts.length > 0);

    setFilteredCategories(filtered);
  }, [searchQuery]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[80vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2
                className="text-xl font-bold text-gray-900"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Keyboard Shortcuts
              </h2>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search shortcuts..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-100 border-0 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#7C85ED]"
                autoFocus
              />
            </div>
          </div>

          {/* Shortcuts List */}
          <div className="flex-1 overflow-y-auto p-6">
            {filteredCategories.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <HelpCircle className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p>No shortcuts found for "{searchQuery}"</p>
              </div>
            ) : (
              <div className="space-y-8">
                {filteredCategories.map(category => (
                  <div key={category.name}>
                    <div className="flex items-center gap-2 mb-3 text-gray-500">
                      {category.icon}
                      <h3 className="text-sm font-semibold uppercase tracking-wider">
                        {category.name}
                      </h3>
                    </div>
                    <div className="space-y-2">
                      {category.shortcuts.map((shortcut, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <span className="text-gray-700">{shortcut.description}</span>
                          <div className="flex items-center gap-1">
                            {shortcut.keys.map((key, keyIndex) => (
                              <kbd
                                key={keyIndex}
                                className="min-w-[28px] h-7 px-2 bg-gray-100 border border-gray-200 rounded-md text-sm font-medium text-gray-700 flex items-center justify-center shadow-sm"
                              >
                                {key}
                              </kbd>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <div className="flex items-center justify-between text-sm text-gray-500">
              <span>Press <kbd className="px-1.5 py-0.5 bg-white border rounded text-xs">Esc</kbd> to close</span>
              <span>
                <kbd className="px-1.5 py-0.5 bg-white border rounded text-xs">⌘</kbd> = Cmd/Ctrl
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/**
 * Hook to manage keyboard shortcuts panel
 */
export function useKeyboardShortcuts() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd+/ or Ctrl+/ to toggle shortcuts panel
      if ((e.metaKey || e.ctrlKey) && e.key === '/') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return {
    isOpen,
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
    toggle: () => setIsOpen(prev => !prev),
  };
}
