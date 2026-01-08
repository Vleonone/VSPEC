/**
 * AI Types - Shared type definitions for AI functionality
 */

// AI capability types
export type AICapability =
  | 'proofread'
  | 'summarize'
  | 'translate'
  | 'rewrite'
  | 'expand'
  | 'analyze'
  | 'structure'
  | 'merge'
  | 'compare'
  | 'chat';

// AI operation status
export type AIOperationStatus = 'idle' | 'processing' | 'success' | 'error';

// Proofread issue
export interface ProofreadIssue {
  id: string;
  type: 'grammar' | 'spelling' | 'style' | 'clarity' | 'consistency';
  severity: 'error' | 'warning' | 'suggestion';
  message: string;
  original: string;
  suggestion: string;
  position: { start: number; end: number };
  isFixed: boolean;
}

// Translation result
export interface TranslationResult {
  sourceLanguage: string;
  targetLanguage: string;
  originalContent: string;
  translatedContent: string;
}

// Document comparison result
export interface ComparisonResult {
  doc1Id: string;
  doc2Id: string;
  additions: Array<{ line: number; content: string }>;
  deletions: Array<{ line: number; content: string }>;
  changes: Array<{ line: number; original: string; modified: string }>;
  similarity: number; // 0-100
}

// Merge result
export interface MergeResult {
  sourceDocIds: string[];
  mergedContent: string;
  conflictCount: number;
  resolvedConflicts: Array<{
    sources: string[];
    resolution: string;
  }>;
}

// AI chat message
export interface AIChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  metadata?: {
    capability?: AICapability;
    documentIds?: string[];
    status?: AIOperationStatus;
  };
}
