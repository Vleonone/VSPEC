/**
 * AIPanel Component - AI Assistant Panel
 * Functional prompts, preset options, token optimization, multi-document integration
 */

import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import {
  Sparkles,
  Send,
  Wand2,
  FileText,
  Languages,
  CheckCircle,
  Merge,
  GitCompare,
  Lightbulb,
  BookOpen,
  PenTool,
  Zap,
  ChevronDown,
  ChevronUp,
  X,
  RotateCcw,
  Copy,
  Check,
  Loader2,
  AlertCircle,
  HelpCircle,
  Settings2,
  Trash2,
  XCircle,
  Info
} from 'lucide-react';
import { useAIStore, AI_QUICK_ACTIONS } from '../../stores/aiStore';
import type { AICapability } from '../../types/ai';
import { useDocumentStore } from '../../stores/documentStore';
import {
  proofreadDocument,
  findDuplicates,
  selectBestVersion,
  analyzeNarrative,
  mergeDocuments,
  handleUserInput
} from '../../../lib/ai-service';

interface AIPanelProps {
  colors: {
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    accent: string;
  };
}

// AI Proofreading issue interface
interface AIIssue {
  id: string;
  severity: 'error' | 'warning' | 'suggestion';
  category: 'grammar' | 'logic' | 'structure' | 'terminology';
  line: number;
  column: number;
  originalText: string;
  issue: string;
  evidence: string;
  suggestion: string;
  autoFixable: boolean;
}

// Note: mockAIIssues removed - now using real AI proofreading

// AI capability groups
const AI_CAPABILITIES: {
  category: string;
  items: {
    id: AICapability;
    label: string;
    labelEn: string;
    icon: any;
    description: string;
    requiresSelection?: boolean;
    minSelection?: number;
  }[];
}[] = [
  {
    category: 'Smart Writing',
    items: [
      { id: 'proofread', label: 'Proofread', labelEn: 'Proofread', icon: CheckCircle, description: 'Check grammar, spelling, punctuation' },
      { id: 'rewrite', label: 'Rewrite', labelEn: 'Rewrite', icon: PenTool, description: 'Optimize expression and style' },
      { id: 'expand', label: 'Expand', labelEn: 'Expand', icon: Zap, description: 'Expand content with more details' },
      { id: 'summarize', label: 'Summarize', labelEn: 'Summarize', icon: FileText, description: 'Extract key points and summary' },
    ]
  },
  {
    category: 'Multi-Document',
    items: [
      { id: 'merge', label: 'Merge', labelEn: 'Merge', icon: Merge, description: 'Merge multiple documents', requiresSelection: true, minSelection: 2 },
      { id: 'compare', label: 'Compare', labelEn: 'Compare', icon: GitCompare, description: 'Compare document differences', requiresSelection: true, minSelection: 2 },
    ]
  },
  {
    category: 'Content Analysis',
    items: [
      { id: 'analyze', label: 'Analyze', labelEn: 'Analyze', icon: Lightbulb, description: 'Analyze structure and themes' },
      { id: 'structure', label: 'Outline', labelEn: 'Outline', icon: BookOpen, description: 'Generate document outline' },
    ]
  },
  {
    category: 'Translation',
    items: [
      { id: 'translate', label: 'Translate', labelEn: 'Translate', icon: Languages, description: 'Translate to other languages' },
    ]
  }
];

// Suggested prompts
const SUGGESTED_PROMPTS = [
  { label: 'Check this article for issues', capability: 'proofread' as AICapability },
  { label: 'Summarize the core content', capability: 'summarize' as AICapability },
  { label: 'Rewrite this more professionally', capability: 'rewrite' as AICapability },
  { label: 'Generate an outline for this article', capability: 'structure' as AICapability },
  { label: 'Translate to Chinese', capability: 'translate' as AICapability },
];

// Multi-document prompts
const MULTI_DOC_PROMPTS = [
  { label: 'Merge these documents', capability: 'merge' as AICapability },
  { label: 'Compare these versions', capability: 'compare' as AICapability },
  { label: 'Find common themes', capability: 'analyze' as AICapability },
];

export function AIPanel({ colors }: AIPanelProps) {
  // Use direct selector for chatMessages to ensure reactivity
  const chatMessages = useAIStore((state) => state.chatMessages);
  const operationStatus = useAIStore((state) => state.operationStatus);
  const currentOperation = useAIStore((state) => state.currentOperation);
  const addMessage = useAIStore((state) => state.addMessage);
  const clearHistory = useAIStore((state) => state.clearHistory);
  const setProcessing = useAIStore((state) => state.setProcessing);
  const setCurrentOperation = useAIStore((state) => state.setCurrentOperation);

  // Compute chatHistory from chatMessages for rendering
  const chatHistory = useMemo(() => chatMessages.map(msg => ({
    id: msg.id,
    role: msg.role as 'user' | 'assistant',
    content: msg.content,
    capability: msg.metadata?.capability,
  })), [chatMessages]);

  const isProcessing = operationStatus === 'processing';

  const { selectedDocIds, getSelectedDocuments, activeDocId, documents } = useDocumentStore();

  // Tab state: proofreading or assistant
  const [activeTab, setActiveTab] = useState<'proofreading' | 'assistant'>('proofreading');

  // Proofreading state - initialized empty, populated by real AI analysis
  const [issues, setIssues] = useState<AIIssue[]>([]);
  const [activeIssueId, setActiveIssueId] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const [inputValue, setInputValue] = useState('');
  const [expandedCategory, setExpandedCategory] = useState<string | null>('Smart Writing');
  const [showCapabilities, setShowCapabilities] = useState(true);
  const [showDocPicker, setShowDocPicker] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Get document store actions
  const { toggleDocumentSelection, clearSelection, selectAllDocuments, updateDocument } = useDocumentStore();

  // Issue statistics
  const errorCount = issues.filter(i => i.severity === 'error').length;
  const warningCount = issues.filter(i => i.severity === 'warning').length;
  const suggestionCount = issues.filter(i => i.severity === 'suggestion').length;
  const autoFixableCount = issues.filter(i => i.autoFixable).length;

  // Run real AI proofreading on active document
  const runProofreading = useCallback(async () => {
    const activeDoc = documents.find(d => d.id === activeDocId);
    if (!activeDoc || isAnalyzing || !activeDoc.content) return;

    setIsAnalyzing(true);
    setIssues([]);

    try {
      const result = await proofreadDocument(activeDoc.content);

      // Transform AI response to AIIssue format
      const aiIssues: AIIssue[] = result.errors.map((error, index) => ({
        id: String(index + 1),
        severity: (error.severity as AIIssue['severity']) || 'warning',
        category: (error.type as AIIssue['category']) || 'grammar',
        line: error.line || 0,
        column: error.column || 0,
        originalText: error.original || '',
        issue: error.error || 'Issue found',
        evidence: error.context || '',
        suggestion: error.fix || '',
        autoFixable: error.autoFixable !== false && !!error.fix
      }));

      setIssues(aiIssues);
    } catch (error) {
      console.error('Proofreading failed:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';

      // Provide helpful guidance based on error type
      let issue = 'Failed to analyze document';
      let suggestion = 'Please try again or check your connection';

      if (errorMessage.toLowerCase().includes('demo limit') || errorMessage.includes('403')) {
        issue = 'AI usage limit reached';
        suggestion = 'Demo users have 3 free analyses per day. Please log in for higher limits, or wait 24 hours.';
      } else if (errorMessage.toLowerCase().includes('temporarily unavailable') || errorMessage.includes('503') || errorMessage.toLowerCase().includes('high demand')) {
        issue = 'AI service temporarily unavailable';
        suggestion = 'The AI service is experiencing high demand. Please try again in a few moments.';
      } else if (errorMessage.toLowerCase().includes('rate limit') || errorMessage.includes('429')) {
        issue = 'Too many requests';
        suggestion = 'Please wait a moment before trying again.';
      } else if (errorMessage.toLowerCase().includes('api key') || errorMessage.includes('500')) {
        issue = 'AI service configuration error';
        suggestion = 'Please try again later or contact support if the issue persists.';
      }

      setIssues([{
        id: 'error',
        severity: 'warning',
        category: 'grammar',
        line: 0,
        column: 0,
        originalText: '',
        issue,
        evidence: errorMessage,
        suggestion,
        autoFixable: false
      }]);
    } finally {
      setIsAnalyzing(false);
    }
  }, [activeDocId, documents, isAnalyzing]);

  // Auto-run proofreading when tab is active and document changes
  useEffect(() => {
    if (activeTab === 'proofreading' && activeDocId && issues.length === 0 && !isAnalyzing) {
      // Only run if we haven't analyzed yet
      const activeDoc = documents.find(d => d.id === activeDocId);
      if (activeDoc?.content && activeDoc.content.length > 10) {
        runProofreading();
      }
    }
  }, [activeTab, activeDocId]);

  // Apply single fix - actually modifies document content
  const applyFix = useCallback((issue: AIIssue) => {
    if (!issue.autoFixable || !issue.originalText || !issue.suggestion) return;

    const activeDoc = documents.find(d => d.id === activeDocId);
    if (!activeDoc) return;

    // Replace the original text with the suggestion in document content
    const newContent = activeDoc.content.replace(issue.originalText, issue.suggestion);

    if (newContent !== activeDoc.content) {
      updateDocument(activeDocId!, { content: newContent });
      setIssues(prev => prev.filter(i => i.id !== issue.id));
    } else {
      // If replacement failed, just remove from list
      setIssues(prev => prev.filter(i => i.id !== issue.id));
    }
  }, [activeDocId, documents, updateDocument]);

  // Apply all auto-fixable fixes
  const applyAllFixes = useCallback(() => {
    const activeDoc = documents.find(d => d.id === activeDocId);
    if (!activeDoc) return;

    let newContent = activeDoc.content;
    const fixableIssues = issues.filter(i => i.autoFixable && i.originalText && i.suggestion);

    fixableIssues.forEach(issue => {
      newContent = newContent.replace(issue.originalText, issue.suggestion);
    });

    if (newContent !== activeDoc.content) {
      updateDocument(activeDocId!, { content: newContent });
    }

    setIssues(prev => prev.filter(i => !i.autoFixable));
  }, [activeDocId, documents, issues, updateDocument]);

  // Get severity color
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'error': return '#DC2626';
      case 'warning': return '#D97706';
      case 'suggestion': return '#7C85ED';
      default: return colors.textSecondary;
    }
  };

  // Get severity icon
  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'error': return <XCircle size={16} />;
      case 'warning': return <AlertCircle size={16} />;
      case 'suggestion': return <Info size={16} />;
      default: return null;
    }
  };

  // Get category label
  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'grammar': return 'Grammar';
      case 'logic': return 'Logic';
      case 'structure': return 'Structure';
      case 'terminology': return 'Terminology';
      default: return category;
    }
  };

  // Get currently selected documents
  const selectedDocs = useMemo(() => getSelectedDocuments(), [selectedDocIds, documents]);
  const activeDoc = useMemo(() => documents.find(d => d.id === activeDocId), [documents, activeDocId]);

  // Check if multiple documents are selected
  const hasMultipleSelection = selectedDocIds.length >= 2;

  // Scroll to latest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  // Handle AI request (with token optimization)
  const handleAIRequest = useCallback(async (capability: AICapability, customPrompt?: string) => {
    if (isProcessing) return;

    setProcessing(true);
    setCurrentOperation(capability);

    // Get content to process
    let contextContent = '';
    let contextInfo = '';

    if (hasMultipleSelection && ['merge', 'compare'].includes(capability)) {
      // Multi-document mode - Token optimization: only take first 1000 chars
      contextContent = selectedDocs.map((doc, i) => {
        const preview = doc.content.substring(0, 1000);
        return `[Document ${i + 1}: ${doc.title}]\n${preview}${doc.content.length > 1000 ? '...(truncated)' : ''}`;
      }).join('\n\n---\n\n');
      contextInfo = `Processing ${selectedDocs.length} selected documents`;
    } else if (activeDoc) {
      // Single document mode - Token optimization: length based on operation type
      const maxLength = capability === 'summarize' ? 3000 : 2000;
      contextContent = activeDoc.content.substring(0, maxLength);
      if (activeDoc.content.length > maxLength) {
        contextContent += '\n...(content optimized for processing)';
      }
      contextInfo = `Processing: ${activeDoc.title}`;
    }

    // Add user message
    const userMessage = customPrompt || getCapabilityPrompt(capability);
    addMessage({
      role: 'user',
      content: userMessage,
      capability
    });

    // Call real AI API
    try {
      let responseContent = '';

      // Prepare documents for AI service
      const docsForAI = selectedDocs.map(doc => ({
        name: doc.title,
        content: doc.content
      }));

      const activeDocForAI = activeDoc ? { name: activeDoc.title, content: activeDoc.content } : null;

      switch (capability) {
        case 'proofread':
          if (activeDocForAI) {
            const result = await proofreadDocument(activeDocForAI.content);
            if (result.errors.length === 0) {
              responseContent = '✅ Proofreading Complete!\n\nNo errors found. Your document looks great!';
            } else {
              responseContent = `✅ Proofreading Complete!\n\n${contextInfo}\n\nFound ${result.errors.length} issues:\n${result.errors.map((e, i) =>
                `${i + 1}. [${e.type}] Line ${e.line}: ${e.error}\n   Fix: ${e.fix}`
              ).join('\n\n')}`;
            }
          } else {
            responseContent = 'Please select a document to proofread.';
          }
          break;

        case 'merge':
          if (docsForAI.length >= 2) {
            const result = await mergeDocuments(docsForAI);
            responseContent = `🔄 Document Merge Complete\n\nMerged ${docsForAI.length} documents.\n\n${result.content.substring(0, 500)}${result.content.length > 500 ? '...' : ''}`;
          } else {
            responseContent = 'Please select at least 2 documents to merge.';
          }
          break;

        case 'compare':
          if (docsForAI.length >= 2) {
            const result = await selectBestVersion(docsForAI);
            responseContent = `📊 Version Comparison\n\nBest version: Document ${result.best + 1}\n\nReason: ${result.reason}\n\nEvidence:\n${result.evidence.map(e => `• ${e}`).join('\n')}`;
          } else {
            responseContent = 'Please select at least 2 documents to compare.';
          }
          break;

        case 'analyze':
          if (activeDocForAI) {
            const result = await analyzeNarrative(activeDocForAI.content);
            responseContent = `🔍 Content Analysis\n\nCoherence Score: ${result.score}/100\n\n${result.issues.length > 0 ?
              `Issues found:\n${result.issues.map(i => `• ${i.section}: ${i.problem}\n  Suggestion: ${i.suggestion}`).join('\n\n')}` :
              'No coherence issues found!'}`;
          } else {
            responseContent = 'Please select a document to analyze.';
          }
          break;

        default:
          // For other capabilities, use generic handleUserInput
          responseContent = await handleUserInput(userMessage, activeDocForAI ? [activeDocForAI] : docsForAI);
      }

      addMessage({
        role: 'assistant',
        content: responseContent,
        capability
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An error occurred while processing your request.';

      // Provide helpful guidance based on error type
      let helpMessage = 'Please try again or check your connection.';
      if (errorMessage.toLowerCase().includes('demo limit') || errorMessage.includes('403')) {
        helpMessage = 'Demo users have 3 free AI uses per day. Log in for higher limits (20/day), or wait 24 hours.';
      } else if (errorMessage.toLowerCase().includes('api key') || errorMessage.includes('500')) {
        helpMessage = 'AI service is temporarily unavailable. Please try again in a few moments.';
      }

      addMessage({
        role: 'assistant',
        content: `❌ Error: ${errorMessage}\n\n${helpMessage}`,
        capability
      });
    } finally {
      setProcessing(false);
      setCurrentOperation(null);
    }

  }, [isProcessing, hasMultipleSelection, selectedDocs, activeDoc, addMessage, setProcessing, setCurrentOperation]);

  // Send custom message
  const handleSend = useCallback(() => {
    if (!inputValue.trim() || isProcessing) return;

    // Detect user intent, auto-match capability
    const detectedCapability = detectCapability(inputValue);
    handleAIRequest(detectedCapability, inputValue);
    setInputValue('');
  }, [inputValue, isProcessing, handleAIRequest]);

  // Copy content
  const handleCopy = useCallback((id: string, content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  }, []);

  // Keyboard shortcuts
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }, [handleSend]);

  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: colors.background
    }}>
      {/* Top title bar */}
      <div style={{
        padding: '12px 16px',
        borderBottom: `1px solid ${colors.border}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {isProcessing ? (
            <dotlottie-wc
              key="ai-logo-animated"
              src="https://lottie.host/b23958b6-99c2-436c-89cd-191ba2f9d275/B5ebXT3FZ6.lottie"
              style={{ width: '28px', height: '28px' }}
              autoplay
              loop
            />
          ) : (
            <dotlottie-wc
              key="ai-logo-static"
              src="https://lottie.host/b23958b6-99c2-436c-89cd-191ba2f9d275/B5ebXT3FZ6.lottie"
              style={{ width: '28px', height: '28px' }}
            />
          )}
          <span style={{
            fontSize: '14px',
            fontWeight: 600,
            color: colors.text
          }}>AI Assistant</span>
        </div>
        <div style={{ display: 'flex', gap: '4px' }}>
          <button
            onClick={clearHistory}
            title="Clear Chat"
            style={{
              padding: '6px',
              background: 'transparent',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              color: colors.textSecondary
            }}
          >
            <Trash2 size={14} />
          </button>
          <button
            onClick={() => setShowSettings(!showSettings)}
            title="Settings"
            style={{
              padding: '6px',
              background: showSettings ? `${colors.accent}20` : 'transparent',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              color: showSettings ? colors.accent : colors.textSecondary
            }}
          >
            <Settings2 size={14} />
          </button>
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div style={{
          padding: '12px 16px',
          borderBottom: `1px solid ${colors.border}`,
          background: `${colors.surface}`,
          fontSize: '12px'
        }}>
          <div style={{ fontWeight: 600, marginBottom: '8px', color: colors.text }}>AI Settings</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: colors.textSecondary }}>
              <input type="checkbox" defaultChecked style={{ accentColor: colors.accent }} />
              Auto-analyze on document open
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: colors.textSecondary }}>
              <input type="checkbox" defaultChecked style={{ accentColor: colors.accent }} />
              Show suggestions in editor
            </label>
            <div style={{ marginTop: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: colors.textSecondary }}>Language:</span>
              <select style={{
                padding: '4px 8px',
                borderRadius: '4px',
                border: `1px solid ${colors.border}`,
                background: colors.background,
                color: colors.text,
                fontSize: '11px'
              }}>
                <option value="en">English</option>
                <option value="zh">中文</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Tab switcher */}
      <div style={{
        display: 'flex',
        borderBottom: `1px solid ${colors.border}`
      }}>
        <button
          onClick={() => setActiveTab('proofreading')}
          style={{
            flex: 1,
            padding: '12px 16px',
            background: activeTab === 'proofreading' ? colors.surface : 'transparent',
            borderBottom: activeTab === 'proofreading' ? `2px solid ${colors.accent}` : '2px solid transparent',
            color: activeTab === 'proofreading' ? colors.text : colors.textSecondary,
            fontSize: '13px',
            fontWeight: activeTab === 'proofreading' ? 600 : 400,
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            transition: 'all 0.15s ease'
          }}
        >
          <AlertCircle size={14} />
          AI Proofreading
        </button>
        <button
          onClick={() => setActiveTab('assistant')}
          style={{
            flex: 1,
            padding: '12px 16px',
            background: activeTab === 'assistant' ? colors.surface : 'transparent',
            borderBottom: activeTab === 'assistant' ? `2px solid ${colors.accent}` : '2px solid transparent',
            color: activeTab === 'assistant' ? colors.text : colors.textSecondary,
            fontSize: '13px',
            fontWeight: activeTab === 'assistant' ? 600 : 400,
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            transition: 'all 0.15s ease'
          }}
        >
          <Sparkles size={14} />
          VSPEC Assistant
        </button>
      </div>

      {/* Document Selector - for AI operations */}
      {activeTab === 'assistant' && (
        <div style={{
          borderBottom: `1px solid ${colors.border}`,
        }}>
          <button
            onClick={() => setShowDocPicker(!showDocPicker)}
            style={{
              width: '100%',
              padding: '10px 16px',
              background: showDocPicker ? `${colors.accent}10` : 'transparent',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              color: colors.text
            }}
          >
            <span style={{ fontSize: '12px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FileText size={14} color={colors.accent} />
              Select Documents
              {selectedDocIds.length > 0 && (
                <span style={{
                  background: colors.accent,
                  color: '#fff',
                  fontSize: '10px',
                  padding: '2px 6px',
                  borderRadius: '10px',
                  fontWeight: 600
                }}>
                  {selectedDocIds.length}
                </span>
              )}
            </span>
            {showDocPicker ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>

          {showDocPicker && (
            <div style={{ padding: '8px 12px 12px', borderTop: `1px solid ${colors.border}` }}>
              {/* Action buttons */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                <button
                  onClick={() => selectAllDocuments()}
                  style={{
                    flex: 1,
                    padding: '6px',
                    background: colors.surface,
                    border: `1px solid ${colors.border}`,
                    borderRadius: '4px',
                    fontSize: '11px',
                    color: colors.textSecondary,
                    cursor: 'pointer'
                  }}
                >
                  Select All
                </button>
                <button
                  onClick={() => clearSelection()}
                  style={{
                    flex: 1,
                    padding: '6px',
                    background: colors.surface,
                    border: `1px solid ${colors.border}`,
                    borderRadius: '4px',
                    fontSize: '11px',
                    color: colors.textSecondary,
                    cursor: 'pointer'
                  }}
                >
                  Clear
                </button>
              </div>

              {/* Document list */}
              <div style={{
                maxHeight: '180px',
                overflowY: 'auto',
                borderRadius: '6px',
                border: `1px solid ${colors.border}`,
                background: colors.background
              }}>
                {documents.filter(d => !d.isDeleted).length === 0 ? (
                  <div style={{
                    padding: '24px',
                    textAlign: 'center',
                    color: colors.textSecondary,
                    fontSize: '12px'
                  }}>
                    No documents available
                  </div>
                ) : (
                  documents.filter(d => !d.isDeleted).map(doc => {
                    const isSelected = selectedDocIds.includes(doc.id);
                    const isActive = activeDocId === doc.id;
                    return (
                      <div
                        key={doc.id}
                        onClick={() => toggleDocumentSelection(doc.id)}
                        style={{
                          padding: '8px 10px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          cursor: 'pointer',
                          background: isSelected ? `${colors.accent}15` : 'transparent',
                          borderBottom: `1px solid ${colors.border}`,
                          transition: 'background 0.15s ease'
                        }}
                      >
                        <div style={{
                          width: '16px',
                          height: '16px',
                          borderRadius: '4px',
                          border: `2px solid ${isSelected ? colors.accent : colors.border}`,
                          background: isSelected ? colors.accent : 'transparent',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}>
                          {isSelected && <Check size={10} color="#fff" strokeWidth={3} />}
                        </div>
                        <FileText size={14} color={isActive ? colors.accent : colors.textSecondary} />
                        <span style={{
                          flex: 1,
                          fontSize: '12px',
                          color: isActive ? colors.accent : colors.text,
                          fontWeight: isActive ? 600 : 400,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                        }}>
                          {doc.title}
                        </span>
                        {doc.isAIGenerated && (
                          <Sparkles size={12} color={colors.accent} />
                        )}
                      </div>
                    );
                  })
                )}
              </div>

              {/* Selected count info */}
              {selectedDocIds.length >= 2 && (
                <div style={{
                  marginTop: '8px',
                  padding: '8px 10px',
                  background: `${colors.accent}10`,
                  borderRadius: '4px',
                  fontSize: '11px',
                  color: colors.accent,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}>
                  <Merge size={12} />
                  Ready for merge/compare operations
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Proofreading Panel */}
      {activeTab === 'proofreading' && (
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
          {/* Summary statistics */}
          <div style={{
            padding: '16px',
            background: colors.surface,
            borderRadius: '8px',
            border: `1px solid ${colors.border}`,
            marginBottom: '16px'
          }}>
            <h3 style={{
              fontSize: '13px',
              fontWeight: 600,
              marginBottom: '12px',
              color: colors.text
            }}>
              AI Analysis Summary
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', marginBottom: '12px' }}>
              {/* Errors */}
              <div style={{
                textAlign: 'center',
                padding: '12px',
                background: 'rgba(220, 38, 38, 0.1)',
                borderRadius: '6px',
                border: '1px solid rgba(220, 38, 38, 0.3)'
              }}>
                <div style={{ fontSize: '24px', fontWeight: 700, color: '#EF4444', lineHeight: 1 }}>
                  {errorCount}
                </div>
                <div style={{ fontSize: '11px', color: colors.textSecondary, marginTop: '4px', fontWeight: 500 }}>
                  Errors
                </div>
              </div>

              {/* Warnings */}
              <div style={{
                textAlign: 'center',
                padding: '12px',
                background: 'rgba(245, 158, 11, 0.1)',
                borderRadius: '6px',
                border: '1px solid rgba(245, 158, 11, 0.3)'
              }}>
                <div style={{ fontSize: '24px', fontWeight: 700, color: '#F59E0B', lineHeight: 1 }}>
                  {warningCount}
                </div>
                <div style={{ fontSize: '11px', color: colors.textSecondary, marginTop: '4px', fontWeight: 500 }}>
                  Warnings
                </div>
              </div>

              {/* Suggestions */}
              <div style={{
                textAlign: 'center',
                padding: '12px',
                background: 'rgba(124, 133, 237, 0.1)',
                borderRadius: '6px',
                border: '1px solid rgba(124, 133, 237, 0.3)'
              }}>
                <div style={{ fontSize: '24px', fontWeight: 700, color: '#7C85ED', lineHeight: 1 }}>
                  {suggestionCount}
                </div>
                <div style={{ fontSize: '11px', color: colors.textSecondary, marginTop: '4px', fontWeight: 500 }}>
                  Suggestions
                </div>
              </div>
            </div>

            {autoFixableCount > 0 && (
              <button
                onClick={applyAllFixes}
                style={{
                  width: '100%',
                  padding: '10px',
                  background: colors.accent,
                  color: '#fff',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                <Check size={14} />
                Apply {autoFixableCount} fixes
              </button>
            )}
          </div>

          {/* Issue list */}
          <h4 style={{
            fontSize: '13px',
            fontWeight: 600,
            marginBottom: '12px',
            color: colors.text
          }}>
            Detected Issues
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {issues.length === 0 ? (
              <div style={{
                padding: '24px',
                textAlign: 'center',
                color: colors.textSecondary,
                background: 'rgba(16, 185, 129, 0.08)',
                borderRadius: '8px',
                border: '1px solid rgba(16, 185, 129, 0.3)'
              }}>
                <CheckCircle size={32} color="#10B981" style={{ marginBottom: '8px' }} />
                <div style={{ fontSize: '14px', fontWeight: 500, color: '#10B981' }}>
                  All issues resolved!
                </div>
                <div style={{ fontSize: '12px', marginTop: '4px', color: colors.textSecondary }}>
                  Your document is ready.
                </div>
              </div>
            ) : (
              issues.map((issue) => (
                <div
                  key={issue.id}
                  onClick={() => setActiveIssueId(activeIssueId === issue.id ? null : issue.id)}
                  style={{
                    background: activeIssueId === issue.id ? colors.surface : `${colors.text}05`,
                    border: `2px solid ${activeIssueId === issue.id ? colors.accent : 'rgba(124, 133, 237, 0.3)'}`,
                    borderRadius: '8px',
                    padding: '12px',
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {/* Left severity indicator bar */}
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: '4px',
                      background: getSeverityColor(issue.severity),
                      borderTopLeftRadius: '6px',
                      borderBottomLeftRadius: '6px'
                    }}
                  />

                  {/* Issue header */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '8px', marginLeft: '8px' }}>
                    <div style={{ color: getSeverityColor(issue.severity) }}>
                      {getSeverityIcon(issue.severity)}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                        <span style={{
                          fontSize: '10px',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          background: colors.background,
                          color: colors.textSecondary
                        }}>
                          {getCategoryLabel(issue.category)}
                        </span>
                        <span style={{ fontSize: '10px', color: colors.textSecondary }}>
                          Line {issue.line}, Col {issue.column}
                        </span>
                      </div>
                      <p style={{
                        fontSize: '13px',
                        fontWeight: 600,
                        color: getSeverityColor(issue.severity),
                        margin: 0
                      }}>
                        {issue.issue}
                      </p>
                    </div>
                  </div>

                  {/* Expanded details */}
                  {activeIssueId === issue.id && (
                    <>
                      {/* Original text */}
                      <div style={{ marginBottom: '8px', marginLeft: '8px' }}>
                        <div style={{ fontSize: '10px', color: colors.textSecondary, marginBottom: '4px' }}>
                          Original:
                        </div>
                        <div style={{
                          fontSize: '12px',
                          fontFamily: 'monospace',
                          background: colors.background,
                          padding: '8px',
                          borderRadius: '4px',
                          border: `1px solid ${colors.border}`,
                          color: colors.text
                        }}>
                          {issue.originalText}
                        </div>
                      </div>

                      {/* Evidence */}
                      <div style={{ marginBottom: '8px', marginLeft: '8px' }}>
                        <div style={{ fontSize: '10px', color: colors.textSecondary, marginBottom: '4px' }}>
                          Issue analysis:
                        </div>
                        <div style={{
                          fontSize: '12px',
                          color: colors.textSecondary,
                          lineHeight: 1.5,
                          background: `${colors.text}05`,
                          padding: '8px',
                          borderRadius: '4px',
                          borderLeft: `3px solid ${getSeverityColor(issue.severity)}`
                        }}>
                          {issue.evidence}
                        </div>
                      </div>

                      {/* Suggestion */}
                      <div style={{ marginBottom: '12px', marginLeft: '8px' }}>
                        <div style={{ fontSize: '10px', color: colors.textSecondary, marginBottom: '4px' }}>
                          Suggested fix:
                        </div>
                        <div style={{
                          fontSize: '12px',
                          fontFamily: 'monospace',
                          background: colors.background,
                          padding: '8px',
                          borderRadius: '4px',
                          border: `1px solid ${colors.border}`,
                          color: colors.text
                        }}>
                          {issue.suggestion}
                        </div>
                      </div>

                      {/* Action button */}
                      {issue.autoFixable ? (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            applyFix(issue);
                          }}
                          style={{
                            width: '100%',
                            padding: '8px',
                            background: colors.accent,
                            color: '#fff',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '12px',
                            fontWeight: 500,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                            marginLeft: '8px'
                          }}
                        >
                          <Check size={12} />
                          Apply fix
                        </button>
                      ) : (
                        <div style={{
                          fontSize: '11px',
                          color: colors.textSecondary,
                          textAlign: 'center',
                          padding: '8px',
                          background: colors.background,
                          borderRadius: '4px',
                          marginLeft: '8px'
                        }}>
                          Requires manual review and editing
                        </div>
                      )}
                    </>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Assistant Panel - Capabilities */}
      {activeTab === 'assistant' && (
      <div style={{
        borderBottom: `1px solid ${colors.border}`,
        maxHeight: showCapabilities ? '300px' : '40px',
        overflow: 'hidden',
        transition: 'max-height 0.3s ease'
      }}>
        <button
          onClick={() => setShowCapabilities(!showCapabilities)}
          style={{
            width: '100%',
            padding: '10px 16px',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            color: colors.text
          }}
        >
          <span style={{ fontSize: '12px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Wand2 size={14} color={colors.accent} />
            AI Capabilities
          </span>
          {showCapabilities ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>

        {showCapabilities && (
          <div style={{ padding: '0 12px 12px', overflowY: 'auto', maxHeight: '250px' }}>
            {AI_CAPABILITIES.map(group => (
              <div key={group.category} style={{ marginBottom: '8px' }}>
                <button
                  onClick={() => setExpandedCategory(expandedCategory === group.category ? null : group.category)}
                  style={{
                    width: '100%',
                    padding: '6px 8px',
                    background: expandedCategory === group.category ? `${colors.text}08` : 'transparent',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    color: colors.textSecondary,
                    fontSize: '11px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}
                >
                  {group.category}
                  <ChevronDown
                    size={12}
                    style={{
                      transform: expandedCategory === group.category ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease'
                    }}
                  />
                </button>

                {expandedCategory === group.category && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginTop: '6px' }}>
                    {group.items.map(item => {
                      const isDisabled = item.requiresSelection && selectedDocIds.length < (item.minSelection || 1);
                      const Icon = item.icon;

                      return (
                        <button
                          key={item.id}
                          onClick={() => !isDisabled && handleAIRequest(item.id)}
                          disabled={isDisabled || isProcessing}
                          title={isDisabled ? `Requires at least ${item.minSelection} documents` : item.description}
                          style={{
                            padding: '10px 8px',
                            background: colors.surface,
                            border: `1px solid ${colors.border}`,
                            borderRadius: '6px',
                            cursor: isDisabled ? 'not-allowed' : 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '4px',
                            opacity: isDisabled ? 0.5 : 1,
                            transition: 'all 0.15s ease'
                          }}
                          onMouseEnter={(e) => {
                            if (!isDisabled) {
                              e.currentTarget.style.borderColor = colors.accent;
                              e.currentTarget.style.background = `${colors.accent}10`;
                            }
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = colors.border;
                            e.currentTarget.style.background = colors.surface;
                          }}
                        >
                          <Icon size={16} color={isDisabled ? colors.textSecondary : colors.accent} />
                          <span style={{
                            fontSize: '11px',
                            fontWeight: 500,
                            color: colors.text,
                            textAlign: 'center'
                          }}>
                            {item.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      )}

      {/* Chat area - Only for assistant tab */}
      {activeTab === 'assistant' && (
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '16px'
      }}>
        {chatHistory.length === 0 ? (
          // Empty state - show suggested prompts
          <div style={{ paddingTop: '20px' }}>
            <div style={{
              textAlign: 'center',
              marginBottom: '24px'
            }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 12px',
                overflow: 'hidden'
              }}>
                <dotlottie-wc
                  src="https://lottie.host/b23958b6-99c2-436c-89cd-191ba2f9d275/B5ebXT3FZ6.lottie"
                  style={{ width: '64px', height: '64px' }}
                />
              </div>
              <h3 style={{
                fontSize: '14px',
                fontWeight: 600,
                color: colors.text,
                marginBottom: '4px'
              }}>
                How can I help you?
              </h3>
              <p style={{
                fontSize: '12px',
                color: colors.textSecondary
              }}>
                Select a feature below or type your request
              </p>
            </div>

            {/* Suggested prompts */}
            <div style={{ marginBottom: '16px' }}>
              <div style={{
                fontSize: '11px',
                fontWeight: 600,
                color: colors.textSecondary,
                marginBottom: '8px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                Quick Actions
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {(hasMultipleSelection ? MULTI_DOC_PROMPTS : SUGGESTED_PROMPTS).map((prompt, i) => (
                  <button
                    key={i}
                    onClick={() => handleAIRequest(prompt.capability, prompt.label)}
                    disabled={isProcessing}
                    style={{
                      padding: '10px 12px',
                      background: colors.surface,
                      border: `1px solid ${colors.border}`,
                      borderRadius: '8px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontSize: '13px',
                      color: colors.text,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      transition: 'all 0.15s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = colors.accent;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = colors.border;
                    }}
                  >
                    <Lightbulb size={14} color={colors.accent} />
                    {prompt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tips section */}
            <div style={{
              padding: '12px',
              background: `${colors.text}05`,
              borderRadius: '8px',
              display: 'flex',
              gap: '10px'
            }}>
              <HelpCircle size={14} color={colors.textSecondary} style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <div style={{ fontSize: '12px', color: colors.textSecondary, lineHeight: 1.5 }}>
                  <strong>Tip:</strong>
                  {hasMultipleSelection ? (
                    <> You have multiple documents selected. Try <span style={{ color: colors.accent }}>Smart Merge</span> or <span style={{ color: colors.accent }}>Compare Versions</span></>
                  ) : (
                    <> Select multiple documents in the file tree for <span style={{ color: colors.accent }}>batch processing</span> and <span style={{ color: colors.accent }}>content merging</span></>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Chat history
          <>
            {chatHistory.map((msg) => (
              <div
                key={msg.id}
                style={{
                  marginBottom: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start'
                }}
              >
                {/* Message label */}
                <div style={{
                  fontSize: '11px',
                  color: colors.textSecondary,
                  marginBottom: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  {msg.role === 'user' ? 'You' : 'AI'}
                  {msg.capability && (
                    <span style={{
                      padding: '2px 6px',
                      background: `${colors.accent}20`,
                      color: colors.accent,
                      borderRadius: '4px',
                      fontSize: '10px'
                    }}>
                      {getCapabilityLabel(msg.capability)}
                    </span>
                  )}
                </div>

                {/* Message content */}
                <div style={{
                  padding: '12px 14px',
                  background: msg.role === 'user' ? colors.accent : colors.surface,
                  color: msg.role === 'user' ? '#fff' : colors.text,
                  borderRadius: msg.role === 'user' ? '12px 12px 4px 12px' : '12px 12px 12px 4px',
                  maxWidth: '90%',
                  fontSize: '13px',
                  lineHeight: 1.6,
                  whiteSpace: 'pre-wrap'
                }}>
                  {msg.content}
                </div>

                {/* AI message action buttons */}
                {msg.role === 'assistant' && (
                  <div style={{
                    display: 'flex',
                    gap: '8px',
                    marginTop: '6px'
                  }}>
                    <button
                      onClick={() => handleCopy(msg.id, msg.content)}
                      style={{
                        padding: '4px 8px',
                        background: 'transparent',
                        border: `1px solid ${colors.border}`,
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '11px',
                        color: colors.textSecondary,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      {copiedId === msg.id ? (
                        <><Check size={12} color="#10B981" /> Copied</>
                      ) : (
                        <><Copy size={12} /> Copy</>
                      )}
                    </button>
                    <button
                      style={{
                        padding: '4px 8px',
                        background: 'transparent',
                        border: `1px solid ${colors.border}`,
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '11px',
                        color: colors.textSecondary,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <RotateCcw size={12} /> Regenerate
                    </button>
                  </div>
                )}
              </div>
            ))}

            {/* Processing state */}
            {isProcessing && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px',
                color: colors.textSecondary,
                fontSize: '13px'
              }}>
                <Loader2 size={16} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
                <span>AI is {getOperationLabel(currentOperation)}...</span>
              </div>
            )}

            <div ref={chatEndRef} />
          </>
        )}
      </div>
      )}

      {/* Input area */}
      {activeTab === 'assistant' && (
      <div style={{
        padding: '12px 16px',
        borderTop: `1px solid ${colors.border}`,
        background: colors.surface
      }}>
        <div style={{
          display: 'flex',
          gap: '8px',
          alignItems: 'flex-end'
        }}>
          <textarea
            ref={inputRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={hasMultipleSelection ? 'Describe how to process these documents...' : 'Type your request or select a feature above...'}
            disabled={isProcessing}
            style={{
              flex: 1,
              padding: '10px 12px',
              background: colors.background,
              border: `1px solid ${colors.border}`,
              borderRadius: '8px',
              fontSize: '13px',
              color: colors.text,
              resize: 'none',
              minHeight: '40px',
              maxHeight: '120px',
              outline: 'none',
              fontFamily: 'inherit',
              lineHeight: 1.5
            }}
            rows={1}
          />
          <button
            onClick={handleSend}
            disabled={!inputValue.trim() || isProcessing}
            style={{
              padding: '10px',
              background: inputValue.trim() && !isProcessing ? colors.accent : colors.border,
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: inputValue.trim() && !isProcessing ? 'pointer' : 'not-allowed',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.15s ease'
            }}
          >
            {isProcessing ? (
              <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} />
            ) : (
              <Send size={18} />
            )}
          </button>
        </div>

        {/* Token optimization hint */}
        <div style={{
          marginTop: '8px',
          fontSize: '10px',
          color: colors.textSecondary,
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          <Zap size={10} />
          <span>AI optimized processing for efficient token usage</span>
        </div>
      </div>
      )}

      {/* CSS animations */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

// Helper functions
function getCapabilityPrompt(capability: AICapability): string {
  const prompts: Record<AICapability, string> = {
    proofread: 'Please check and correct grammar, spelling, and punctuation errors',
    summarize: 'Please generate a concise summary of this article',
    translate: 'Please translate this content to Chinese',
    rewrite: 'Please rewrite this content to be more professional',
    expand: 'Please expand this content with more details',
    analyze: 'Please analyze the theme and structure of this article',
    structure: 'Please generate an outline for this article',
    merge: 'Please merge these documents into a comprehensive document',
    compare: 'Please compare these documents and list the main differences'
  };
  return prompts[capability] || 'Please process this content';
}

function getCapabilityLabel(capability: AICapability): string {
  const labels: Record<AICapability, string> = {
    proofread: 'Proofread',
    summarize: 'Summary',
    translate: 'Translate',
    rewrite: 'Rewrite',
    expand: 'Expand',
    analyze: 'Analyze',
    structure: 'Outline',
    merge: 'Merge',
    compare: 'Compare'
  };
  return labels[capability] || capability;
}

function getOperationLabel(operation: AICapability | null): string {
  if (!operation) return 'processing';
  const labels: Record<AICapability, string> = {
    proofread: 'proofreading',
    summarize: 'generating summary',
    translate: 'translating',
    rewrite: 'rewriting',
    expand: 'expanding',
    analyze: 'analyzing',
    structure: 'generating outline',
    merge: 'merging documents',
    compare: 'comparing differences'
  };
  return labels[operation] || 'processing';
}

function detectCapability(input: string): AICapability {
  const lower = input.toLowerCase();
  if (lower.includes('translate') || lower.includes('translation')) return 'translate';
  if (lower.includes('check') || lower.includes('proofread') || lower.includes('grammar') || lower.includes('error')) return 'proofread';
  if (lower.includes('summary') || lower.includes('summarize') || lower.includes('tldr')) return 'summarize';
  if (lower.includes('rewrite') || lower.includes('rephrase') || lower.includes('improve')) return 'rewrite';
  if (lower.includes('expand') || lower.includes('elaborate') || lower.includes('detail')) return 'expand';
  if (lower.includes('analyze') || lower.includes('analysis')) return 'analyze';
  if (lower.includes('outline') || lower.includes('structure')) return 'structure';
  if (lower.includes('merge') || lower.includes('combine') || lower.includes('integrate')) return 'merge';
  if (lower.includes('compare') || lower.includes('diff') || lower.includes('difference')) return 'compare';
  return 'analyze'; // Default to analyze
}

export default AIPanel;
