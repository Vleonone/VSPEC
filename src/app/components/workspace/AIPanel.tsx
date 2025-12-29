/**
 * AIPanel Component - Simplified AI Assistant Panel
 * Obsidian + GitBook style: Clean, intuitive, powerful
 */

import React, { useState, useRef, useCallback, useMemo } from 'react';
import {
  Sparkles,
  Send,
  Upload,
  FileText,
  Languages,
  CheckCircle,
  Merge,
  GitCompare,
  PenTool,
  Loader2,
  Trash2,
  AlertCircle,
  Info,
  X,
  Copy,
  Check,
  FolderUp,
  Files,
  Wand2,
  Crown,
  ArrowRight,
  Search,
  PenLine,
  ListTree,
  Expand,
  FolderSync,
  Zap,
} from 'lucide-react';
import { ProLockAnimation } from '../animations';
import { AIAvatar, AI_IDENTITY, TypingIndicator, AIChatHeader } from '../AIAvatar';
import { useAIStore } from '../../stores/aiStore';
import { useResponsive } from '../../hooks/useResponsive';
import { useSubscription } from '../../hooks/useSubscription';
import type { AICapability } from '../../types/ai';
import { useDocumentStore } from '../../stores/documentStore';
import {
  proofreadDocument,
  findDuplicates,
  selectBestVersion,
  mergeDocuments,
  handleUserInput,
  rewriteDocument,
  translateDocument,
  summarizeDocument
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

// AI Issue interface for proofreading
interface AIIssue {
  id: string;
  severity: 'error' | 'warning' | 'suggestion';
  message: string;
  suggestion?: string;
}

export function AIPanel({ colors }: AIPanelProps) {
  // Responsive
  const { isMobile, isTablet } = useResponsive();
  const isCompact = isMobile || isTablet;

  // Subscription/Pro status
  const { tier, isPro, hasFeature } = useSubscription();
  const isProUser = isPro || tier === 'pro' || tier === 'team';

  // Stores
  const chatMessages = useAIStore((state) => state.chatMessages);
  const operationStatus = useAIStore((state) => state.operationStatus);
  const addMessage = useAIStore((state) => state.addMessage);
  const clearHistory = useAIStore((state) => state.clearHistory);
  const setProcessing = useAIStore((state) => state.setProcessing);

  const documents = useDocumentStore((state) => state.documents);
  const selectedDocIds = useDocumentStore((state) => state.selectedDocIds);
  const activeDocId = useDocumentStore((state) => state.activeDocId);

  // Local state
  const [chatInput, setChatInput] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [issues, setIssues] = useState<AIIssue[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Compute selected documents
  const selectedDocs = useMemo(() => {
    if (selectedDocIds.size > 0) {
      return documents.filter(d => selectedDocIds.has(d.id));
    }
    const activeDoc = documents.find(d => d.id === activeDocId);
    return activeDoc ? [activeDoc] : [];
  }, [documents, selectedDocIds, activeDocId]);

  const hasMultipleSelection = selectedDocs.length >= 2;
  const hasActiveDoc = selectedDocs.length > 0;

  const isProcessing = operationStatus === 'processing';

  // Scroll to bottom when new messages
  const scrollToBottom = useCallback(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  // File drop handlers
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files).filter(
      f => f.type === 'text/plain' ||
           f.type === 'text/markdown' ||
           f.name.endsWith('.md') ||
           f.name.endsWith('.txt') ||
           f.type === 'application/json'
    );
    if (files.length > 0) {
      setUploadedFiles(prev => [...prev, ...files]);
    }
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      setUploadedFiles(prev => [...prev, ...files]);
    }
  }, []);

  const removeUploadedFile = useCallback((index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  }, []);

  // AI Actions
  const handleSmartOptimize = useCallback(async () => {
    if (!hasActiveDoc || isProcessing) return;

    setProcessing('processing', 'proofread');
    addMessage({ role: 'user', content: '✨ Smart Optimize (Proofread + Polish)' });

    try {
      const content = selectedDocs[0].content;

      // Step 1: Proofread
      const proofResult = await proofreadDocument(content);

      // Step 2: Rewrite for better style
      const rewriteResult = await rewriteDocument(content, 'formal');

      const response = `## Smart Optimization Complete\n\n### Proofreading Results\nFound ${proofResult.errors.length} issues\n\n### Polish Suggestions\n${rewriteResult.content.substring(0, 500)}${rewriteResult.content.length > 500 ? '...' : ''}`;

      addMessage({ role: 'assistant', content: response });

      // Convert to issues for display
      setIssues(proofResult.errors.map((e, i) => ({
        id: `issue-${i}`,
        severity: e.type === 'grammar' ? 'error' : 'warning',
        message: e.error,
        suggestion: e.fix
      })));
    } catch (error) {
      addMessage({ role: 'assistant', content: '❌ Processing failed, please try again' });
    } finally {
      setProcessing('idle', null);
    }

    scrollToBottom();
  }, [hasActiveDoc, isProcessing, selectedDocs, addMessage, setProcessing, scrollToBottom]);

  const handleProofread = useCallback(async () => {
    if (!hasActiveDoc || isProcessing) return;

    setProcessing('processing', 'proofread');
    addMessage({ role: 'user', content: '📝 Proofread Document' });

    try {
      const result = await proofreadDocument(selectedDocs[0].content);
      const response = result.errors.length > 0
        ? `Found ${result.errors.length} issues:\n\n${result.errors.map(e => `• ${e.error}\n  Suggestion: ${e.fix}`).join('\n\n')}`
        : '✅ No issues found in document!';

      addMessage({ role: 'assistant', content: response });
      setIssues(result.errors.map((e, i) => ({
        id: `issue-${i}`,
        severity: e.type === 'grammar' ? 'error' : 'warning',
        message: e.error,
        suggestion: e.fix
      })));
    } catch (error) {
      addMessage({ role: 'assistant', content: '❌ Proofreading failed' });
    } finally {
      setProcessing('idle', null);
    }

    scrollToBottom();
  }, [hasActiveDoc, isProcessing, selectedDocs, addMessage, setProcessing, scrollToBottom]);

  const handleRewrite = useCallback(async () => {
    if (!hasActiveDoc || isProcessing) return;

    setProcessing('processing', 'rewrite');
    addMessage({ role: 'user', content: '✏️ Polish Document' });

    try {
      const result = await rewriteDocument(selectedDocs[0].content, 'formal');
      addMessage({ role: 'assistant', content: `## Polished Content\n\n${result.content}` });
    } catch (error) {
      addMessage({ role: 'assistant', content: '❌ Polishing failed' });
    } finally {
      setProcessing('idle', null);
    }

    scrollToBottom();
  }, [hasActiveDoc, isProcessing, selectedDocs, addMessage, setProcessing, scrollToBottom]);

  const handleTranslate = useCallback(async () => {
    if (!hasActiveDoc || isProcessing) return;

    setProcessing('processing', 'translate');
    addMessage({ role: 'user', content: '🌐 Translate Document' });

    try {
      const result = await translateDocument(selectedDocs[0].content, 'zh');
      addMessage({ role: 'assistant', content: `## Translation Result\n\n${result.content}` });
    } catch (error) {
      addMessage({ role: 'assistant', content: '❌ Translation failed' });
    } finally {
      setProcessing('idle', null);
    }

    scrollToBottom();
  }, [hasActiveDoc, isProcessing, selectedDocs, addMessage, setProcessing, scrollToBottom]);

  const handleMerge = useCallback(async () => {
    if (!hasMultipleSelection || isProcessing) return;

    setProcessing('processing', 'merge');
    addMessage({ role: 'user', content: `📄 Merge ${selectedDocs.length} documents` });

    try {
      const docsForMerge = selectedDocs.map(d => ({ name: d.title, content: d.content }));
      const result = await mergeDocuments(docsForMerge);
      addMessage({
        role: 'assistant',
        content: `## Merge Complete\n\nRemoved ${result.removedDuplicates} duplicate sections\n\n${result.content.substring(0, 1000)}${result.content.length > 1000 ? '\n\n...(content truncated)' : ''}`
      });
    } catch (error) {
      addMessage({ role: 'assistant', content: '❌ Merge failed' });
    } finally {
      setProcessing('idle', null);
    }

    scrollToBottom();
  }, [hasMultipleSelection, isProcessing, selectedDocs, addMessage, setProcessing, scrollToBottom]);

  const handleDeduplicate = useCallback(async () => {
    if (!hasMultipleSelection || isProcessing) return;

    setProcessing('processing', 'deduplicate');
    addMessage({ role: 'user', content: `🔍 Detect duplicates in ${selectedDocs.length} documents` });

    try {
      const docsForCheck = selectedDocs.map(d => ({ name: d.title, content: d.content }));
      const result = await findDuplicates(docsForCheck);

      if (result.duplicates.length > 0) {
        const dupInfo = result.duplicates.map(d =>
          `• ${d.doc1} ↔ ${d.doc2}: ${Math.round(d.similarity * 100)}% similar\n  Suggestion: ${d.recommendation === 'merge' ? 'Merge' : d.recommendation === 'keep_first' ? 'Keep first' : 'Keep second'}`
        ).join('\n\n');
        addMessage({ role: 'assistant', content: `## Duplicates Found\n\n${dupInfo}` });
      } else {
        addMessage({ role: 'assistant', content: '✅ No duplicates found' });
      }
    } catch (error) {
      addMessage({ role: 'assistant', content: '❌ Detection failed' });
    } finally {
      setProcessing('idle', null);
    }

    scrollToBottom();
  }, [hasMultipleSelection, isProcessing, selectedDocs, addMessage, setProcessing, scrollToBottom]);

  const handleCompare = useCallback(async () => {
    if (!hasMultipleSelection || isProcessing) return;

    setProcessing('processing', 'compare');
    addMessage({ role: 'user', content: `📊 Compare ${selectedDocs.length} documents` });

    try {
      const docsForCompare = selectedDocs.map(d => ({ name: d.title, content: d.content }));
      const result = await selectBestVersion(docsForCompare);
      addMessage({
        role: 'assistant',
        content: `## Comparison Result\n\n**Recommended**: ${selectedDocs[result.best].title}\n\n**Reason**: ${result.reason}\n\n**Evidence**:\n${result.evidence.map(e => `• ${e}`).join('\n')}`
      });
    } catch (error) {
      addMessage({ role: 'assistant', content: '❌ Comparison failed' });
    } finally {
      setProcessing('idle', null);
    }

    scrollToBottom();
  }, [hasMultipleSelection, isProcessing, selectedDocs, addMessage, setProcessing, scrollToBottom]);

  // Chat submit
  const handleChatSubmit = useCallback(async () => {
    if (!chatInput.trim() || isProcessing) return;

    const userMessage = chatInput.trim();
    setChatInput('');
    addMessage({ role: 'user', content: userMessage });
    setProcessing('processing', 'chat');

    try {
      const docsContext = selectedDocs.length > 0
        ? selectedDocs.map(d => ({ name: d.title, content: d.content.substring(0, 2000) }))
        : undefined;

      const response = await handleUserInput(userMessage, docsContext);
      addMessage({ role: 'assistant', content: response });
    } catch (error) {
      addMessage({ role: 'assistant', content: '❌ Processing failed, please try again' });
    } finally {
      setProcessing('idle', null);
    }

    scrollToBottom();
  }, [chatInput, isProcessing, selectedDocs, addMessage, setProcessing, scrollToBottom]);

  // Copy handler
  const handleCopy = useCallback((text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  }, []);

  // Button style helper - responsive
  const buttonStyle = (variant: 'primary' | 'secondary' | 'ghost' = 'secondary', disabled = false) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: isCompact ? '4px' : '6px',
    padding: isCompact ? '6px 10px' : '8px 12px',
    borderRadius: '8px',
    border: variant === 'ghost' ? 'none' : `1px solid ${colors.border}`,
    background: variant === 'primary'
      ? colors.accent
      : variant === 'ghost'
        ? 'transparent'
        : colors.surface,
    color: variant === 'primary' ? '#FFF' : colors.text,
    fontSize: isCompact ? '12px' : '13px',
    fontWeight: 500,
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    transition: 'all 0.15s ease',
    minHeight: isCompact ? '36px' : '40px', // Touch-friendly on mobile
  });

  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: colors.background,
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: isCompact ? '12px' : '16px',
          borderBottom: `1px solid ${colors.border}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <AIAvatar
            size={32}
            isThinking={isProcessing}
            mood={isProcessing ? 'working' : 'neutral'}
          />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontWeight: 600, fontSize: '14px', color: colors.text }}>
              {AI_IDENTITY.name}
            </span>
            <span style={{ fontSize: '11px', color: isProcessing ? '#10B981' : colors.textSecondary }}>
              {isProcessing ? 'Working...' : 'AI Assistant'}
            </span>
          </div>
        </div>
        {chatMessages.length > 0 && (
          <button
            onClick={clearHistory}
            style={buttonStyle('ghost')}
            title="Clear chat"
          >
            <Trash2 size={14} />
          </button>
        )}
      </div>

      {/* Scrollable Content */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: isCompact ? '12px' : '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: isCompact ? '12px' : '16px',
        }}
      >
        {/* Drop Zone */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          style={{
            padding: isCompact ? '16px' : '20px',
            border: `2px dashed ${isDragging ? colors.accent : colors.border}`,
            borderRadius: isCompact ? '10px' : '12px',
            background: isDragging ? `${colors.accent}10` : colors.surface,
            textAlign: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".txt,.md,.json"
            onChange={handleFileSelect}
            style={{ display: 'none' }}
          />
          <FolderUp size={24} style={{ color: colors.textSecondary, marginBottom: '8px' }} />
          <div style={{ fontSize: '13px', color: colors.textSecondary }}>
            Drag files here, or click to upload
          </div>
          <div style={{ fontSize: '11px', color: colors.textSecondary, marginTop: '4px' }}>
            Supports .txt, .md, .json
          </div>
        </div>

        {/* Uploaded Files */}
        {uploadedFiles.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ fontSize: '12px', color: colors.textSecondary, fontWeight: 500 }}>
              {uploadedFiles.length} file(s) uploaded
            </div>
            {uploadedFiles.map((file, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 12px',
                  background: colors.surface,
                  borderRadius: '8px',
                  border: `1px solid ${colors.border}`,
                }}
              >
                <FileText size={14} style={{ color: colors.accent }} />
                <span style={{ flex: 1, fontSize: '13px', color: colors.text, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {file.name}
                </span>
                <button
                  onClick={(e) => { e.stopPropagation(); removeUploadedFile(index); }}
                  style={{ ...buttonStyle('ghost'), padding: '4px' }}
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Document Status */}
        <div
          style={{
            padding: '12px',
            background: colors.surface,
            borderRadius: '8px',
            border: `1px solid ${colors.border}`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <Files size={14} style={{ color: colors.accent }} />
            <span style={{ fontSize: '12px', fontWeight: 500, color: colors.text }}>
              {hasActiveDoc
                ? `${selectedDocs.length} document(s) selected`
                : 'Select a document'}
            </span>
          </div>
          {selectedDocs.length > 0 && (
            <div style={{ fontSize: '11px', color: colors.textSecondary }}>
              {selectedDocs.map(d => d.title).join(', ')}
            </div>
          )}
        </div>

        {/* Smart Optimize Button */}
        <button
          onClick={handleSmartOptimize}
          disabled={!hasActiveDoc || isProcessing}
          style={{
            ...buttonStyle('primary', !hasActiveDoc || isProcessing),
            padding: '14px 20px',
            fontSize: '14px',
            width: '100%',
          }}
        >
          {isProcessing ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Wand2 size={16} />
              ✨ Smart Optimize
            </>
          )}
        </button>

        {/* Single Document Actions */}
        <div>
          <div style={{ fontSize: '12px', color: colors.textSecondary, marginBottom: '8px', fontWeight: 500 }}>
            Single Document
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              onClick={handleProofread}
              disabled={!hasActiveDoc || isProcessing}
              style={buttonStyle('secondary', !hasActiveDoc || isProcessing)}
            >
              <CheckCircle size={14} />
              Proofread
            </button>
            <button
              onClick={handleRewrite}
              disabled={!hasActiveDoc || isProcessing}
              style={buttonStyle('secondary', !hasActiveDoc || isProcessing)}
            >
              <PenTool size={14} />
              Polish
            </button>
            <button
              onClick={handleTranslate}
              disabled={!hasActiveDoc || isProcessing}
              style={buttonStyle('secondary', !hasActiveDoc || isProcessing)}
            >
              <Languages size={14} />
              Translate
            </button>
          </div>
        </div>

        {/* Multi-Document Actions */}
        <div>
          <div style={{ fontSize: '12px', color: colors.textSecondary, marginBottom: '8px', fontWeight: 500 }}>
            Multi-Document {!hasMultipleSelection && <span style={{ opacity: 0.7 }}>(select ≥2 docs)</span>}
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              onClick={handleMerge}
              disabled={!hasMultipleSelection || isProcessing}
              style={buttonStyle('secondary', !hasMultipleSelection || isProcessing)}
            >
              <Merge size={14} />
              Merge
            </button>
            <button
              onClick={handleDeduplicate}
              disabled={!hasMultipleSelection || isProcessing}
              style={buttonStyle('secondary', !hasMultipleSelection || isProcessing)}
            >
              <Files size={14} />
              Dedupe
            </button>
            <button
              onClick={handleCompare}
              disabled={!hasMultipleSelection || isProcessing}
              style={buttonStyle('secondary', !hasMultipleSelection || isProcessing)}
            >
              <GitCompare size={14} />
              Compare
            </button>
          </div>
        </div>

        {/* Pro Features Section */}
        <div
          style={{
            padding: '14px',
            background: isProUser ? colors.surface : `linear-gradient(135deg, ${colors.accent}08, ${colors.accent}15)`,
            borderRadius: '10px',
            border: `1px solid ${isProUser ? colors.border : colors.accent}40`,
          }}
        >
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '12px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Crown size={14} style={{ color: colors.accent }} />
              <span style={{ fontSize: '12px', fontWeight: 600, color: colors.text }}>
                Pro Features
              </span>
              {!isProUser && (
                <span style={{
                  fontSize: '10px',
                  padding: '2px 6px',
                  background: colors.accent,
                  color: '#FFF',
                  borderRadius: '4px',
                }}>
                  Upgrade
                </span>
              )}
            </div>
            {!isProUser && (
              <button
                onClick={() => window.location.href = '/pricing'}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '6px 10px',
                  background: colors.accent,
                  border: 'none',
                  borderRadius: '6px',
                  color: '#FFF',
                  fontSize: '11px',
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                Upgrade Now
                <ArrowRight size={12} />
              </button>
            )}
          </div>

          {/* Writing Assistant */}
          <div style={{ marginBottom: '12px' }}>
            <div style={{
              fontSize: '11px',
              color: colors.textSecondary,
              marginBottom: '6px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}>
              <PenLine size={11} />
              Writing Assistant
            </div>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {!isProUser ? (
                <ProLockAnimation
                  size={36}
                  label="Continue Writing"
                  showUpgradeModal={true}
                />
              ) : (
                <button
                  onClick={() => {
                    addMessage({ role: 'user', content: '✍️ Continue writing...' });
                  }}
                  disabled={!hasActiveDoc || isProcessing}
                  style={buttonStyle('secondary', !hasActiveDoc || isProcessing)}
                >
                  <Expand size={13} />
                  Continue
                </button>
              )}
              {!isProUser ? (
                <ProLockAnimation
                  size={36}
                  label="Expand Content"
                  showUpgradeModal={true}
                />
              ) : (
                <button
                  onClick={() => {
                    addMessage({ role: 'user', content: '📝 Expand content...' });
                  }}
                  disabled={!hasActiveDoc || isProcessing}
                  style={buttonStyle('secondary', !hasActiveDoc || isProcessing)}
                >
                  <PenLine size={13} />
                  Expand
                </button>
              )}
              {!isProUser ? (
                <ProLockAnimation
                  size={36}
                  label="Generate Outline"
                  showUpgradeModal={true}
                />
              ) : (
                <button
                  onClick={() => {
                    addMessage({ role: 'user', content: '📋 Generate outline...' });
                  }}
                  disabled={!hasActiveDoc || isProcessing}
                  style={buttonStyle('secondary', !hasActiveDoc || isProcessing)}
                >
                  <ListTree size={13} />
                  Outline
                </button>
              )}
            </div>
          </div>

          {/* Batch Operations */}
          <div style={{ marginBottom: '12px' }}>
            <div style={{
              fontSize: '11px',
              color: colors.textSecondary,
              marginBottom: '6px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}>
              <FolderSync size={11} />
              Batch Operations
            </div>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {!isProUser ? (
                <ProLockAnimation
                  size={36}
                  label="Batch Proofread"
                  showUpgradeModal={true}
                />
              ) : (
                <button
                  onClick={() => {
                    addMessage({ role: 'user', content: '📚 Batch proofread all documents...' });
                  }}
                  disabled={documents.length < 2 || isProcessing}
                  style={buttonStyle('secondary', documents.length < 2 || isProcessing)}
                >
                  <CheckCircle size={13} />
                  Batch Proofread
                </button>
              )}
              {!isProUser ? (
                <ProLockAnimation
                  size={36}
                  label="Batch Translate"
                  showUpgradeModal={true}
                />
              ) : (
                <button
                  onClick={() => {
                    addMessage({ role: 'user', content: '🌐 Batch translate all documents...' });
                  }}
                  disabled={documents.length < 2 || isProcessing}
                  style={buttonStyle('secondary', documents.length < 2 || isProcessing)}
                >
                  <Languages size={13} />
                  Batch Translate
                </button>
              )}
            </div>
          </div>

          {/* Semantic Search */}
          <div>
            <div style={{
              fontSize: '11px',
              color: colors.textSecondary,
              marginBottom: '6px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}>
              <Zap size={11} />
              AI-Powered Search
            </div>
            <div style={{ position: 'relative' }}>
              <Search size={14} style={{
                position: 'absolute',
                left: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: colors.textSecondary,
                zIndex: 1,
              }} />
              <input
                type="text"
                placeholder={isProUser ? "Search by meaning..." : "Upgrade to Pro for semantic search"}
                disabled={!isProUser}
                style={{
                  width: '100%',
                  padding: '10px 10px 10px 34px',
                  paddingRight: !isProUser ? '44px' : '10px',
                  borderRadius: '8px',
                  border: `1px solid ${colors.border}`,
                  background: colors.background,
                  color: colors.text,
                  fontSize: '12px',
                  outline: 'none',
                  opacity: !isProUser ? 0.6 : 1,
                }}
              />
              {!isProUser && (
                <div style={{
                  position: 'absolute',
                  right: '6px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                }}>
                  <ProLockAnimation
                    size={24}
                    label="Semantic Search"
                    showUpgradeModal={true}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Issues Panel */}
        {issues.length > 0 && (
          <div
            style={{
              padding: '12px',
              background: colors.surface,
              borderRadius: '8px',
              border: `1px solid ${colors.border}`,
            }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '12px'
            }}>
              <span style={{ fontSize: '12px', fontWeight: 600, color: colors.text }}>
                Found {issues.length} issue(s)
              </span>
              <button
                onClick={() => setIssues([])}
                style={{ ...buttonStyle('ghost'), padding: '4px' }}
              >
                <X size={12} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {issues.slice(0, 5).map((issue) => (
                <div
                  key={issue.id}
                  style={{
                    padding: '10px',
                    background: issue.severity === 'error'
                      ? 'rgba(239, 68, 68, 0.1)'
                      : 'rgba(245, 158, 11, 0.1)',
                    borderRadius: '6px',
                    borderLeft: `3px solid ${issue.severity === 'error' ? '#EF4444' : '#F59E0B'}`,
                  }}
                >
                  <div style={{ fontSize: '12px', color: colors.text, marginBottom: '4px' }}>
                    {issue.message}
                  </div>
                  {issue.suggestion && (
                    <div style={{ fontSize: '11px', color: colors.textSecondary }}>
                      💡 {issue.suggestion}
                    </div>
                  )}
                </div>
              ))}
              {issues.length > 5 && (
                <div style={{ fontSize: '11px', color: colors.textSecondary, textAlign: 'center' }}>
                  {issues.length - 5} more issue(s)...
                </div>
              )}
            </div>
          </div>
        )}

        {/* Chat History */}
        {chatMessages.length > 0 && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              padding: '12px',
              background: colors.surface,
              borderRadius: '8px',
              border: `1px solid ${colors.border}`,
            }}
          >
            <div style={{ fontSize: '12px', fontWeight: 600, color: colors.text }}>
              Chat History
            </div>
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  padding: '10px 12px',
                  background: msg.role === 'user'
                    ? `${colors.accent}15`
                    : colors.background,
                  borderRadius: '8px',
                  borderLeft: msg.role === 'user'
                    ? `3px solid ${colors.accent}`
                    : `3px solid ${colors.accent}40`,
                }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '6px'
                }}>
                  {msg.role === 'assistant' ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <AIAvatar size={20} mood="happy" variant="chat" />
                      <span style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        color: colors.accent,
                      }}>
                        {AI_IDENTITY.name}
                      </span>
                    </div>
                  ) : (
                    <span style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      color: colors.accent,
                    }}>
                      You
                    </span>
                  )}
                  {msg.role === 'assistant' && (
                    <button
                      onClick={() => handleCopy(msg.content, msg.id)}
                      style={{ ...buttonStyle('ghost'), padding: '4px' }}
                      title="Copy"
                    >
                      {copiedId === msg.id ? <Check size={12} /> : <Copy size={12} />}
                    </button>
                  )}
                </div>
                <div
                  style={{
                    fontSize: '13px',
                    color: colors.text,
                    whiteSpace: 'pre-wrap',
                    lineHeight: 1.5,
                  }}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {/* Typing indicator when AI is processing */}
            {isProcessing && (
              <TypingIndicator colors={colors} />
            )}
            <div ref={chatEndRef} />
          </div>
        )}
      </div>

      {/* Chat Input */}
      <div
        style={{
          padding: isCompact ? '12px' : '16px',
          paddingBottom: isCompact ? 'calc(12px + env(safe-area-inset-bottom))' : '16px',
          borderTop: `1px solid ${colors.border}`,
          background: colors.background,
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: '8px',
            alignItems: 'flex-end',
          }}
        >
          <textarea
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleChatSubmit();
              }
            }}
            placeholder="Ask me anything..."
            disabled={isProcessing}
            style={{
              flex: 1,
              padding: '10px 12px',
              borderRadius: '8px',
              border: `1px solid ${colors.border}`,
              background: colors.surface,
              color: colors.text,
              fontSize: '13px',
              resize: 'none',
              minHeight: '40px',
              maxHeight: '120px',
              outline: 'none',
              fontFamily: 'inherit',
            }}
            rows={1}
          />
          <button
            onClick={handleChatSubmit}
            disabled={!chatInput.trim() || isProcessing}
            style={{
              ...buttonStyle('primary', !chatInput.trim() || isProcessing),
              padding: '10px',
              flexShrink: 0,
            }}
          >
            {isProcessing ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
          </button>
        </div>
        <div style={{
          fontSize: '11px',
          color: colors.textSecondary,
          marginTop: '8px',
          textAlign: 'center'
        }}>
          Enter to send · Shift+Enter for new line
        </div>
      </div>
    </div>
  );
}

export default AIPanel;
