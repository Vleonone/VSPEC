import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { logger } from '../../lib/logger';
import {
  Search,
  FileText,
  Plus,
  Upload,
  Layout,
  FolderOpen,
  History,
  Share2,
  Globe,
  GitBranch,
  Download,
  Sparkles,
  CheckCircle,
  Wand2,
  BookOpen,
  Scissors,
  Settings,
  Keyboard,
  LogOut,
  ArrowRight,
  Command,
  CornerDownLeft,
  Network,
  Eye
} from 'lucide-react';

interface Command {
  id: string;
  label: string;
  description?: string;
  icon: React.ElementType;
  shortcut?: string;
  domain: 'create' | 'manage' | 'analyze' | 'navigation' | 'recent';
  action: () => void;
  keywords?: string[];
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  context?: {
    currentDocId?: string;
    hasSelection?: boolean;
    selectedText?: string;
  };
}

export function CommandPalette({ isOpen, onClose, context }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Define all commands
  const allCommands: Command[] = useMemo(() => [
    // CREATE Domain
    {
      id: 'new-document',
      label: 'New document',
      description: 'Create a blank document',
      icon: Plus,
      shortcut: 'Cmd+N',
      domain: 'create',
      action: () => { navigate('/workspace'); onClose(); },
      keywords: ['create', 'new', 'blank', 'start']
    },
    {
      id: 'from-template',
      label: 'New from template',
      description: 'Start with a template',
      icon: Layout,
      shortcut: 'Cmd+Shift+N',
      domain: 'create',
      action: () => { navigate('/workspace?modal=templates'); onClose(); },
      keywords: ['template', 'preset', 'starter']
    },
    {
      id: 'import-file',
      label: 'Import file',
      description: 'Import Markdown, DOCX, or PDF',
      icon: Upload,
      shortcut: 'Cmd+I',
      domain: 'create',
      action: () => { navigate('/workspace?modal=import'); onClose(); },
      keywords: ['upload', 'import', 'markdown', 'docx', 'pdf']
    },
    {
      id: 'ai-generate',
      label: 'AI generate section',
      description: 'Generate content from a prompt',
      icon: Sparkles,
      shortcut: 'Cmd+G',
      domain: 'create',
      action: () => { navigate('/workspace?panel=ai&action=generate'); onClose(); },
      keywords: ['ai', 'generate', 'write', 'create', 'prompt']
    },
    {
      id: 'open-canvas',
      label: 'Open canvas',
      description: 'Visual diagram workspace',
      icon: Network,
      shortcut: 'Cmd+Shift+C',
      domain: 'create',
      action: () => { navigate('/canvas'); onClose(); },
      keywords: ['canvas', 'diagram', 'visual', 'flowchart', 'mind map']
    },

    // MANAGE Domain
    {
      id: 'documents',
      label: 'Browse documents',
      description: 'View all documents',
      icon: FolderOpen,
      shortcut: 'Cmd+2',
      domain: 'manage',
      action: () => { navigate('/workspace?view=documents'); onClose(); },
      keywords: ['documents', 'files', 'browse', 'library']
    },
    {
      id: 'version-history',
      label: 'View history',
      description: 'See version history',
      icon: History,
      shortcut: 'Cmd+H',
      domain: 'manage',
      action: () => { navigate('/workspace?panel=history'); onClose(); },
      keywords: ['history', 'versions', 'changelog', 'restore']
    },
    {
      id: 'share-document',
      label: 'Share document',
      description: 'Share with team members',
      icon: Share2,
      shortcut: 'Cmd+Shift+S',
      domain: 'manage',
      action: () => { navigate('/workspace?modal=share'); onClose(); },
      keywords: ['share', 'collaborate', 'invite', 'team']
    },
    {
      id: 'publish',
      label: 'Publish',
      description: 'Make document public',
      icon: Globe,
      shortcut: 'Cmd+P',
      domain: 'manage',
      action: () => { navigate('/workspace?modal=publish'); onClose(); },
      keywords: ['publish', 'public', 'deploy', 'release']
    },
    {
      id: 'git-sync',
      label: 'Sync to Git',
      description: 'Push to connected repository',
      icon: GitBranch,
      domain: 'manage',
      action: () => { navigate('/workspace?modal=git'); onClose(); },
      keywords: ['git', 'github', 'gitlab', 'sync', 'push', 'commit']
    },
    {
      id: 'export-pdf',
      label: 'Export as PDF',
      description: 'Download as PDF file',
      icon: Download,
      domain: 'manage',
      action: () => { logger.debug('Export PDF'); onClose(); },
      keywords: ['export', 'pdf', 'download', 'print']
    },
    {
      id: 'export-md',
      label: 'Export as Markdown',
      description: 'Download as .md file',
      icon: FileText,
      domain: 'manage',
      action: () => { logger.debug('Export Markdown'); onClose(); },
      keywords: ['export', 'markdown', 'md', 'download']
    },

    // ANALYZE Domain
    {
      id: 'analyze',
      label: 'Analyze document',
      description: 'Full AI analysis',
      icon: CheckCircle,
      shortcut: 'Cmd+Shift+A',
      domain: 'analyze',
      action: () => { navigate('/workspace?panel=ai&action=analyze'); onClose(); },
      keywords: ['analyze', 'review', 'check', 'ai', 'scan']
    },
    {
      id: 'fix-all',
      label: 'Fix all issues',
      description: 'Auto-fix all fixable issues',
      icon: Wand2,
      domain: 'analyze',
      action: () => { navigate('/workspace?panel=ai&action=fix-all'); onClose(); },
      keywords: ['fix', 'repair', 'auto', 'correct']
    },
    {
      id: 'structure-graph',
      label: 'View structure graph',
      description: 'Visualize document structure',
      icon: Network,
      domain: 'analyze',
      action: () => { navigate('/workspace?view=graph'); onClose(); },
      keywords: ['graph', 'structure', 'visualize', 'map', 'outline']
    },
    {
      id: 'explain',
      label: 'Explain selection',
      description: 'AI explains selected text',
      icon: BookOpen,
      domain: 'analyze',
      action: () => { navigate('/workspace?panel=ai&action=explain'); onClose(); },
      keywords: ['explain', 'understand', 'clarify', 'what']
    },
    {
      id: 'simplify',
      label: 'Simplify text',
      description: 'Reduce complexity',
      icon: Scissors,
      domain: 'analyze',
      action: () => { navigate('/workspace?panel=ai&action=simplify'); onClose(); },
      keywords: ['simplify', 'simple', 'easy', 'reduce']
    },

    // NAVIGATION Domain
    {
      id: 'go-workspace',
      label: 'Go to workspace',
      description: 'Main workspace view',
      icon: Layout,
      shortcut: 'Cmd+1',
      domain: 'navigation',
      action: () => { navigate('/workspace'); onClose(); },
      keywords: ['workspace', 'home', 'main', 'dashboard']
    },
    {
      id: 'preview-mode',
      label: 'Preview mode',
      description: 'Toggle preview',
      icon: Eye,
      shortcut: 'Cmd+Shift+P',
      domain: 'navigation',
      action: () => { logger.debug('Toggle preview'); onClose(); },
      keywords: ['preview', 'view', 'read', 'render']
    },
    {
      id: 'settings',
      label: 'Settings',
      description: 'App preferences',
      icon: Settings,
      shortcut: 'Cmd+,',
      domain: 'navigation',
      action: () => { navigate('/workspace?modal=settings'); onClose(); },
      keywords: ['settings', 'preferences', 'config', 'options']
    },
    {
      id: 'shortcuts',
      label: 'Keyboard shortcuts',
      description: 'View all shortcuts',
      icon: Keyboard,
      shortcut: 'Cmd+/',
      domain: 'navigation',
      action: () => { navigate('/workspace?modal=shortcuts'); onClose(); },
      keywords: ['keyboard', 'shortcuts', 'keys', 'hotkeys']
    },
    {
      id: 'sign-out',
      label: 'Sign out',
      description: 'Log out of account',
      icon: LogOut,
      domain: 'navigation',
      action: () => { navigate('/'); onClose(); },
      keywords: ['logout', 'sign out', 'exit']
    },
  ], [navigate, onClose]);

  // Filter commands based on query
  const filteredCommands = useMemo(() => {
    if (!query.trim()) return allCommands;

    const lowerQuery = query.toLowerCase();
    return allCommands.filter(cmd => {
      const labelMatch = cmd.label.toLowerCase().includes(lowerQuery);
      const descMatch = cmd.description?.toLowerCase().includes(lowerQuery);
      const keywordMatch = cmd.keywords?.some(k => k.includes(lowerQuery));
      return labelMatch || descMatch || keywordMatch;
    });
  }, [query, allCommands]);

  // Group commands by domain
  const groupedCommands = useMemo(() => {
    const groups: Record<string, Command[]> = {
      create: [],
      manage: [],
      analyze: [],
      navigation: []
    };

    filteredCommands.forEach(cmd => {
      if (groups[cmd.domain]) {
        groups[cmd.domain].push(cmd);
      }
    });

    return groups;
  }, [filteredCommands]);

  // Flatten for keyboard navigation
  const flatCommands = useMemo(() => {
    return [
      ...groupedCommands.create,
      ...groupedCommands.manage,
      ...groupedCommands.analyze,
      ...groupedCommands.navigation
    ];
  }, [groupedCommands]);

  // Handle keyboard navigation
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!isOpen) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(i => Math.min(i + 1, flatCommands.length - 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(i => Math.max(i - 1, 0));
        break;
      case 'Enter':
        e.preventDefault();
        if (flatCommands[selectedIndex]) {
          flatCommands[selectedIndex].action();
        }
        break;
      case 'Escape':
        e.preventDefault();
        onClose();
        break;
    }
  }, [isOpen, flatCommands, selectedIndex, onClose]);

  // Register global keyboard listener
  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Scroll selected item into view
  useEffect(() => {
    const selectedEl = listRef.current?.querySelector(`[data-index="${selectedIndex}"]`);
    selectedEl?.scrollIntoView({ block: 'nearest' });
  }, [selectedIndex]);

  if (!isOpen) return null;

  const domainLabels: Record<string, string> = {
    create: 'Create',
    manage: 'Manage',
    analyze: 'Analyze',
    navigation: 'Navigation'
  };

  let globalIndex = 0;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50"
        onClick={onClose}
      />

      {/* Palette */}
      <div
        className="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-[560px] bg-white rounded-xl shadow-2xl z-50 overflow-hidden"
        style={{ maxHeight: '60vh' }}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200">
          <Search className="w-5 h-5 text-gray-400" strokeWidth={1.5} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Type a command or search..."
            className="flex-1 bg-transparent text-[15px] text-gray-900 placeholder:text-gray-400 focus:outline-none"
            style={{ fontFamily: 'Inter, sans-serif' }}
          />
          <div className="flex items-center gap-1 px-2 py-1 bg-gray-100 rounded text-[11px] text-gray-500 font-medium">
            <Command className="w-3 h-3" />
            <span>K</span>
          </div>
        </div>

        {/* Command List */}
        <div ref={listRef} className="overflow-y-auto" style={{ maxHeight: 'calc(60vh - 56px)' }}>
          {Object.entries(groupedCommands).map(([domain, commands]) => {
            if (commands.length === 0) return null;

            return (
              <div key={domain} className="py-2">
                {/* Domain Header */}
                <div className="px-4 py-1.5">
                  <span
                    className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {domainLabels[domain]}
                  </span>
                </div>

                {/* Commands */}
                {commands.map((cmd) => {
                  const currentIndex = globalIndex++;
                  const isSelected = currentIndex === selectedIndex;
                  const Icon = cmd.icon;

                  return (
                    <button
                      key={cmd.id}
                      data-index={currentIndex}
                      onClick={cmd.action}
                      onMouseEnter={() => setSelectedIndex(currentIndex)}
                      className={`
                        w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors
                        ${isSelected ? 'bg-gray-100' : 'hover:bg-gray-50'}
                      `}
                    >
                      <Icon
                        className={`w-4 h-4 ${isSelected ? 'text-gray-900' : 'text-gray-500'}`}
                        strokeWidth={1.5}
                      />
                      <div className="flex-1 min-w-0">
                        <div
                          className={`text-[14px] truncate ${isSelected ? 'text-gray-900 font-medium' : 'text-gray-700'}`}
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                          {cmd.label}
                        </div>
                        {cmd.description && (
                          <div
                            className="text-[12px] text-gray-500 truncate"
                            style={{ fontFamily: 'Inter, sans-serif' }}
                          >
                            {cmd.description}
                          </div>
                        )}
                      </div>
                      {cmd.shortcut && (
                        <div className="flex items-center gap-1 text-[11px] text-gray-400 font-medium">
                          {cmd.shortcut.split('+').map((key, i) => (
                            <span
                              key={i}
                              className="px-1.5 py-0.5 bg-gray-100 rounded"
                            >
                              {key === 'Cmd' ? <Command className="w-3 h-3 inline" /> : key}
                            </span>
                          ))}
                        </div>
                      )}
                      {isSelected && (
                        <CornerDownLeft className="w-4 h-4 text-gray-400" strokeWidth={1.5} />
                      )}
                    </button>
                  );
                })}
              </div>
            );
          })}

          {/* No Results */}
          {flatCommands.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-[14px] text-gray-500" style={{ fontFamily: 'Inter, sans-serif' }}>
                No commands found
              </p>
              <p className="text-[12px] text-gray-400 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                Try a different search term
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 py-2 border-t border-gray-100 bg-gray-50">
          <div className="flex items-center gap-3 text-[11px] text-gray-400">
            <span className="flex items-center gap-1">
              <ArrowRight className="w-3 h-3 rotate-90" />
              <ArrowRight className="w-3 h-3 -rotate-90" />
              <span>Navigate</span>
            </span>
            <span className="flex items-center gap-1">
              <CornerDownLeft className="w-3 h-3" />
              <span>Select</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="px-1 bg-gray-200 rounded text-[10px]">Esc</span>
              <span>Close</span>
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

// Global keyboard shortcut hook
export function useCommandPalette() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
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
    toggle: () => setIsOpen(prev => !prev)
  };
}

export default CommandPalette;
