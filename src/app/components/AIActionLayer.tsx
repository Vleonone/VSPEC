/**
 * AI Action Layer
 *
 * Unified AI interface that consolidates:
 * - AIDocumentProcessor
 * - AIProofreadingDemo
 * - StructureAnalysisDemo
 * - NarrativeIntegrationDemo
 * - QualityAcceptanceDemo
 * - VSPECAssistant
 *
 * Actions are verbs, not tools:
 * - Analyze (full document review)
 * - Fix (auto-correct issues)
 * - Generate (create content)
 * - Explain (clarify selected text)
 * - Transform (rewrite content)
 */

import { useState, useCallback, useRef, useEffect } from 'react';
import {
  Sparkles,
  CheckCircle,
  Wand2,
  BookOpen,
  Scissors,
  RefreshCw,
  ChevronRight,
  Send,
  AlertTriangle,
  Info,
  X,
  ArrowUp,
  ArrowDown,
  Zap,
  Crown
} from 'lucide-react';
import { preflightCheck, PreflightResult } from '../ai/AIStrategy';
import { useSubscription } from '../hooks/useSubscription';
import { useAINotification } from '../hooks/useAINotification';

// Types
export interface AIIssue {
  id: string;
  severity: 'error' | 'warning' | 'suggestion';
  category: 'grammar' | 'logic' | 'structure' | 'terminology';
  line: number;
  column: number;
  originalText: string;
  message: string;
  evidence: string;
  suggestion: string;
  autoFixable: boolean;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface AIActionLayerProps {
  content: string;
  selection?: {
    text: string;
    start: number;
    end: number;
  };
  onFix: (issue: AIIssue) => void;
  onFixAll: (issues: AIIssue[]) => void;
  onInsert: (text: string, position: 'cursor' | 'end' | 'replace') => void;
  onTransform: (original: string, transformed: string) => void;
  isCollapsed?: boolean;
  onCollapse?: () => void;
}

type AIAction = 'analyze' | 'fix' | 'generate' | 'explain' | 'transform';
type TransformMode = 'simplify' | 'expand' | 'formalize' | 'summarize';

export function AIActionLayer({
  content,
  selection,
  onFix,
  onFixAll,
  onInsert,
  onTransform,
  isCollapsed = false,
  onCollapse
}: AIActionLayerProps) {
  // Hooks
  const { tier, canUseAI, incrementUsage, getRemainingCount, getUsagePercent, hasFeature } = useSubscription();
  const { notifications, showPreflightNotification, showLimitWarning, showUpgradePrompt, removeNotification } = useAINotification();

  // State
  const [activeTab, setActiveTab] = useState<'review' | 'assist'>('review');
  const [issues, setIssues] = useState<AIIssue[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeAction, setActiveAction] = useState<AIAction | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isResponding, setIsResponding] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [upgradeReason, setUpgradeReason] = useState('');

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // Actions
  const analyze = useCallback(async () => {
    // Step 1: Check usage limits
    const usageCheck = canUseAI();
    if (!usageCheck.allowed) {
      setUpgradeReason('daily_limit');
      setShowUpgradeModal(true);
      return;
    }

    // Step 2: Preflight check - validate document size and tier limits
    const userTier = tier === 'demo' ? 'personal' : tier as 'personal' | 'pro' | 'team';
    const preflight = preflightCheck(content, userTier, 'analyze');

    // Handle rejected documents
    if (!preflight.canProcess) {
      showPreflightNotification(preflight);
      setUpgradeReason('document_too_large');
      setShowUpgradeModal(true);
      return;
    }

    // Show warning for chunked processing
    if (preflight.strategy === 'chunked') {
      showPreflightNotification(preflight);
    }

    // Check if approaching daily limit
    const usagePercent = getUsagePercent();
    if (usagePercent >= 80) {
      showLimitWarning(usagePercent, 100);
    }

    setIsAnalyzing(true);
    setActiveAction('analyze');

    // Increment usage counter
    incrementUsage();

    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 1500));

    const mockIssues: AIIssue[] = [
      {
        id: '1',
        severity: 'error',
        category: 'grammar',
        line: 7,
        column: 89,
        originalText: 'documentation The platform',
        message: 'Missing punctuation',
        evidence: 'Missing period between sentences',
        suggestion: 'documentation. The platform',
        autoFixable: true
      },
      {
        id: '2',
        severity: 'warning',
        category: 'structure',
        line: 36,
        column: 0,
        originalText: '### 2.2 Smart Organization',
        message: 'Section lacks transition',
        evidence: 'Jumping to new section without connecting paragraph',
        suggestion: 'Add transition paragraph before this section',
        autoFixable: false
      },
      {
        id: '3',
        severity: 'suggestion',
        category: 'terminology',
        line: 54,
        column: 18,
        originalText: 'DOCX',
        message: 'Inconsistent format naming',
        evidence: 'Mixed case conventions for file formats',
        suggestion: '.docx',
        autoFixable: true
      }
    ];

    setIssues(mockIssues);
    setIsAnalyzing(false);
    setActiveAction(null);
  }, [content, tier, canUseAI, incrementUsage, getUsagePercent, showPreflightNotification, showLimitWarning]);

  const fixAll = useCallback(() => {
    const fixable = issues.filter(i => i.autoFixable);
    onFixAll(fixable);
    setIssues(issues.filter(i => !i.autoFixable));
  }, [issues, onFixAll]);

  const generate = useCallback(async (prompt: string) => {
    setIsResponding(true);
    setActiveAction('generate');

    await new Promise(resolve => setTimeout(resolve, 2000));

    const generated = `## Generated Section

Based on your prompt: "${prompt}"

This is AI-generated content that would be inserted at your cursor position. The content is contextually relevant to your document structure and maintains consistent terminology.

### Key Points
- Point one based on context
- Point two with relevant detail
- Point three summarizing impact`;

    onInsert(generated, 'cursor');
    setIsResponding(false);
    setActiveAction(null);
  }, [onInsert]);

  const explain = useCallback(async () => {
    if (!selection?.text) return;

    setActiveAction('explain');
    setIsResponding(true);

    await new Promise(resolve => setTimeout(resolve, 1000));

    const explanation: ChatMessage = {
      id: Date.now().toString(),
      role: 'assistant',
      content: `**Explanation of selected text:**\n\n"${selection.text}"\n\nThis passage describes... [AI would provide contextual explanation based on the selection and surrounding document content]`,
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, explanation]);
    setIsResponding(false);
    setActiveAction(null);
    setActiveTab('assist');
  }, [selection]);

  const transform = useCallback(async (mode: TransformMode) => {
    if (!selection?.text) return;

    setActiveAction('transform');
    setIsResponding(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    const transformations: Record<TransformMode, string> = {
      simplify: selection.text.split(' ').slice(0, Math.ceil(selection.text.split(' ').length * 0.7)).join(' ') + '.',
      expand: selection.text + ' This concept is fundamental because it establishes the foundation for understanding the broader system architecture.',
      formalize: selection.text.replace(/don't/g, 'do not').replace(/can't/g, 'cannot'),
      summarize: 'Summary: ' + selection.text.split(' ').slice(0, 10).join(' ') + '...'
    };

    onTransform(selection.text, transformations[mode]);
    setIsResponding(false);
    setActiveAction(null);
  }, [selection, onTransform]);

  const sendMessage = useCallback(async () => {
    if (!chatInput.trim() || isResponding) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: chatInput,
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, userMessage]);
    setChatInput('');
    setIsResponding(true);

    // Check for action keywords
    const input = chatInput.toLowerCase();
    if (input.includes('generate') || input.includes('create') || input.includes('write')) {
      await generate(chatInput);
    } else if (input.includes('explain')) {
      await explain();
    } else if (input.includes('simplify')) {
      await transform('simplify');
    } else {
      // General response
      await new Promise(resolve => setTimeout(resolve, 1500));

      const response: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateResponse(chatInput, content),
        timestamp: new Date()
      };

      setChatMessages(prev => [...prev, response]);
    }

    setIsResponding(false);
  }, [chatInput, isResponding, content, generate, explain, transform]);

  // Stats
  const errorCount = issues.filter(i => i.severity === 'error').length;
  const warningCount = issues.filter(i => i.severity === 'warning').length;
  const suggestionCount = issues.filter(i => i.severity === 'suggestion').length;
  const autoFixableCount = issues.filter(i => i.autoFixable).length;

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'error': return 'text-red-600 bg-red-50';
      case 'warning': return 'text-amber-600 bg-amber-50';
      case 'suggestion': return 'text-blue-600 bg-blue-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'error': return <X className="w-3.5 h-3.5" strokeWidth={2} />;
      case 'warning': return <AlertTriangle className="w-3.5 h-3.5" strokeWidth={1.5} />;
      case 'suggestion': return <Info className="w-3.5 h-3.5" strokeWidth={1.5} />;
      default: return null;
    }
  };

  return (
    <div className="h-full flex flex-col bg-white" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-gray-700" strokeWidth={1.5} />
          <span className="text-[13px] font-semibold text-gray-900">AI Actions</span>
        </div>
        {onCollapse && (
          <button
            onClick={onCollapse}
            className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('review')}
          className={`flex-1 px-4 py-2.5 text-[12px] font-medium transition-colors ${
            activeTab === 'review'
              ? 'text-gray-900 border-b-2 border-gray-900'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <CheckCircle className="w-3.5 h-3.5 inline mr-1.5" strokeWidth={1.5} />
          Review
          {issues.length > 0 && (
            <span className="ml-1.5 px-1.5 py-0.5 text-[10px] bg-gray-200 rounded-full">
              {issues.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('assist')}
          className={`flex-1 px-4 py-2.5 text-[12px] font-medium transition-colors ${
            activeTab === 'assist'
              ? 'text-gray-900 border-b-2 border-gray-900'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 inline mr-1.5" strokeWidth={1.5} />
          Assist
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'review' && (
          <div className="p-4">
            {/* Primary Action */}
            <button
              onClick={analyze}
              disabled={isAnalyzing}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-[13px] font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 disabled:opacity-50 transition-colors"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" strokeWidth={1.5} />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4" strokeWidth={1.5} />
                  <span>Analyze Document</span>
                </>
              )}
            </button>

            {/* Summary */}
            {issues.length > 0 && (
              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] font-semibold text-gray-700">Issues Found</span>
                  {autoFixableCount > 0 && (
                    <button
                      onClick={fixAll}
                      className="flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-white bg-gray-900 rounded hover:bg-gray-800 transition-colors"
                    >
                      <Wand2 className="w-3 h-3" strokeWidth={1.5} />
                      Fix All ({autoFixableCount})
                    </button>
                  )}
                </div>
                <div className="flex items-center gap-4 text-[11px]">
                  {errorCount > 0 && (
                    <span className="flex items-center gap-1.5 text-red-600">
                      <span className="w-2 h-2 bg-red-500 rounded-full" />
                      {errorCount} errors
                    </span>
                  )}
                  {warningCount > 0 && (
                    <span className="flex items-center gap-1.5 text-amber-600">
                      <span className="w-2 h-2 bg-amber-500 rounded-full" />
                      {warningCount} warnings
                    </span>
                  )}
                  {suggestionCount > 0 && (
                    <span className="flex items-center gap-1.5 text-blue-600">
                      <span className="w-2 h-2 bg-blue-500 rounded-full" />
                      {suggestionCount} suggestions
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Issue List */}
            <div className="mt-4 space-y-2">
              {issues.map(issue => (
                <div
                  key={issue.id}
                  className="p-3 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-1 rounded ${getSeverityColor(issue.severity)}`}>
                      {getSeverityIcon(issue.severity)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[12px] font-medium text-gray-900">{issue.message}</span>
                      </div>
                      <p className="text-[11px] text-gray-500 mb-2">
                        Line {issue.line} · {issue.category}
                      </p>
                      {issue.autoFixable && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              onFix(issue);
                              setIssues(prev => prev.filter(i => i.id !== issue.id));
                            }}
                            className="px-2.5 py-1 text-[11px] font-medium text-gray-700 bg-gray-100 rounded hover:bg-gray-200 transition-colors"
                          >
                            Apply Fix
                          </button>
                          <span className="text-[10px] text-gray-400">
                            → {issue.suggestion}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State */}
            {issues.length === 0 && !isAnalyzing && (
              <div className="mt-8 text-center py-6">
                <CheckCircle className="w-12 h-12 mx-auto mb-3 text-green-500" strokeWidth={1} />
                <p className="text-[14px] text-gray-700 font-medium">Document looks good!</p>
                <p className="text-[12px] text-gray-500 mt-1">
                  No issues detected. Run analysis to check again.
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'assist' && (
          <div className="flex flex-col h-full">
            {/* Quick Actions */}
            <div className="p-4 border-b border-gray-100">
              <p className="text-[11px] text-gray-500 uppercase tracking-wider font-medium mb-3">
                Quick Actions
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => generate('Generate a section')}
                  disabled={isResponding}
                  className="flex items-center gap-2 px-3 py-2.5 text-[12px] font-medium text-gray-700 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
                >
                  <Wand2 className="w-4 h-4" strokeWidth={1.5} />
                  Generate
                </button>
                <button
                  onClick={explain}
                  disabled={!selection?.text || isResponding}
                  className="flex items-center gap-2 px-3 py-2.5 text-[12px] font-medium text-gray-700 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
                >
                  <BookOpen className="w-4 h-4" strokeWidth={1.5} />
                  Explain
                </button>
                <button
                  onClick={() => transform('simplify')}
                  disabled={!selection?.text || isResponding}
                  className="flex items-center gap-2 px-3 py-2.5 text-[12px] font-medium text-gray-700 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
                >
                  <Scissors className="w-4 h-4" strokeWidth={1.5} />
                  Simplify
                </button>
                <button
                  onClick={() => transform('expand')}
                  disabled={!selection?.text || isResponding}
                  className="flex items-center gap-2 px-3 py-2.5 text-[12px] font-medium text-gray-700 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
                >
                  <ArrowUp className="w-4 h-4" strokeWidth={1.5} />
                  Expand
                </button>
              </div>
              {!selection?.text && (
                <p className="mt-2 text-[10px] text-gray-400 text-center">
                  Select text to enable transform actions
                </p>
              )}
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {chatMessages.length === 0 ? (
                <div className="text-center py-8">
                  <Sparkles className="w-10 h-10 mx-auto mb-3 text-gray-300" strokeWidth={1} />
                  <p className="text-[13px] text-gray-500">
                    Ask me anything about your document
                  </p>
                  <p className="text-[11px] text-gray-400 mt-1">
                    Try: "Generate an introduction" or "Explain this section"
                  </p>
                </div>
              ) : (
                chatMessages.map(msg => (
                  <div
                    key={msg.id}
                    className={`${msg.role === 'user' ? 'ml-8' : 'mr-8'}`}
                  >
                    <div
                      className={`p-3 rounded-lg ${
                        msg.role === 'user'
                          ? 'bg-gray-900 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-[13px] whitespace-pre-wrap">{msg.content}</p>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1 px-1">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                ))
              )}
              {isResponding && (
                <div className="mr-8">
                  <div className="p-3 bg-gray-100 rounded-lg">
                    <div className="flex items-center gap-2">
                      <RefreshCw className="w-4 h-4 animate-spin text-gray-500" strokeWidth={1.5} />
                      <span className="text-[12px] text-gray-500">Thinking...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t border-gray-200">
              <div className="relative">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Ask AI..."
                  disabled={isResponding}
                  className="w-full pl-4 pr-12 py-3 text-[13px] border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400 disabled:opacity-50"
                />
                <button
                  onClick={sendMessage}
                  disabled={!chatInput.trim() || isResponding}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50 transition-colors"
                >
                  <Send className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Notifications */}
      {notifications.length > 0 && (
        <div className="fixed bottom-4 right-4 z-50 space-y-2">
          {notifications.map(notification => (
            <div
              key={notification.id}
              className={`p-4 rounded-lg shadow-lg max-w-sm ${
                notification.type === 'error' ? 'bg-red-50 border border-red-200' :
                notification.type === 'warning' ? 'bg-amber-50 border border-amber-200' :
                notification.type === 'limit' ? 'bg-purple-50 border border-purple-200' :
                'bg-blue-50 border border-blue-200'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-1 rounded ${
                  notification.type === 'error' ? 'bg-red-100 text-red-600' :
                  notification.type === 'warning' ? 'bg-amber-100 text-amber-600' :
                  notification.type === 'limit' ? 'bg-purple-100 text-purple-600' :
                  'bg-blue-100 text-blue-600'
                }`}>
                  {notification.type === 'error' ? <X className="w-4 h-4" /> :
                   notification.type === 'warning' ? <AlertTriangle className="w-4 h-4" /> :
                   notification.type === 'limit' ? <Crown className="w-4 h-4" /> :
                   <Info className="w-4 h-4" />}
                </div>
                <div className="flex-1">
                  <p className="text-[13px] font-medium text-gray-900">{notification.title}</p>
                  <p className="text-[12px] text-gray-600 mt-0.5">{notification.message}</p>
                  {notification.action && (
                    <button
                      onClick={notification.action.handler}
                      className="mt-2 px-3 py-1 text-[11px] font-medium text-white bg-gray-900 rounded hover:bg-gray-800 transition-colors"
                    >
                      {notification.action.label}
                    </button>
                  )}
                </div>
                <button
                  onClick={() => removeNotification(notification.id)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upgrade Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full mx-4 overflow-hidden">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Crown className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-[16px] font-semibold text-gray-900">Upgrade to PRO</h3>
                  <p className="text-[13px] text-gray-500">Unlock unlimited AI capabilities</p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {upgradeReason === 'document_too_large' && (
                  <p className="text-[13px] text-gray-600">
                    Your document exceeds the current tier limit. PRO users can process documents up to 4x larger.
                  </p>
                )}
                {upgradeReason === 'daily_limit' && (
                  <p className="text-[13px] text-gray-600">
                    You've reached your daily AI analysis limit. PRO users enjoy unlimited analyses.
                  </p>
                )}
                {upgradeReason === 'feature_locked' && (
                  <p className="text-[13px] text-gray-600">
                    This feature is exclusive to PRO subscribers.
                  </p>
                )}

                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-[12px] font-medium text-gray-700 mb-2">PRO Benefits:</p>
                  <ul className="space-y-1.5">
                    <li className="flex items-center gap-2 text-[12px] text-gray-600">
                      <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                      Unlimited AI analyses
                    </li>
                    <li className="flex items-center gap-2 text-[12px] text-gray-600">
                      <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                      Process 4x larger documents
                    </li>
                    <li className="flex items-center gap-2 text-[12px] text-gray-600">
                      <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                      Priority queue processing
                    </li>
                    <li className="flex items-center gap-2 text-[12px] text-gray-600">
                      <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                      Advanced export options
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowUpgradeModal(false)}
                  className="flex-1 px-4 py-2.5 text-[13px] font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Maybe Later
                </button>
                <button
                  onClick={() => window.location.href = '/pricing'}
                  className="flex-1 px-4 py-2.5 text-[13px] font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Upgrade Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Helper function for generating responses
function generateResponse(input: string, documentContent: string): string {
  const wordCount = documentContent.split(/\s+/).filter(Boolean).length;
  const lowerInput = input.toLowerCase();

  if (lowerInput.includes('summary') || lowerInput.includes('summarize')) {
    return `**Document Summary:**\n\nThis document contains ${wordCount} words across multiple sections. The main topics covered include:\n\n1. Introduction and overview\n2. Core concepts and features\n3. Technical implementation details\n\nThe document appears to be technical documentation with a focus on clarity and completeness.`;
  }

  if (lowerInput.includes('improve') || lowerInput.includes('better')) {
    return `**Suggestions for Improvement:**\n\n1. **Add transitions** between sections to improve flow\n2. **Include examples** for complex concepts\n3. **Add a table of contents** for easier navigation\n4. **Review terminology** for consistency throughout`;
  }

  if (lowerInput.includes('structure') || lowerInput.includes('outline')) {
    return `**Document Structure:**\n\n- Heading 1 (main sections): 4 found\n- Heading 2 (subsections): 8 found\n- Code blocks: 3 found\n- Links: 5 found\n\nThe structure follows a logical progression from overview to implementation details.`;
  }

  return `I understand you're asking about "${input}". Based on the document content, I can help you with:\n\n- Generating new sections\n- Explaining existing content\n- Improving specific passages\n- Analyzing document structure\n\nWhat would you like me to focus on?`;
}

export default AIActionLayer;
