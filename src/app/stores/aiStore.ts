/**
 * AI Store - AI Service State Management
 * Handles AI operations, chat history, and processing states
 */

import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

// Import and re-export types from dedicated types file
import type {
  AICapability,
  AIOperationStatus,
  ProofreadIssue,
  TranslationResult,
  ComparisonResult,
  MergeResult,
  AIChatMessage
} from '../types/ai';

export type {
  AICapability,
  AIOperationStatus,
  ProofreadIssue,
  TranslationResult,
  ComparisonResult,
  MergeResult,
  AIChatMessage
};

// Chat message for AIPanel (simplified)
interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  capability?: AICapability;
}

// AI Store state
interface AIState {
  // Current operation
  currentOperation: AICapability | null;
  operationStatus: AIOperationStatus;
  operationProgress: number; // 0-100
  operationError: string | null;

  // Results cache
  proofreadResults: Map<string, ProofreadIssue[]>;
  translationResults: Map<string, TranslationResult>;
  comparisonResults: Map<string, ComparisonResult>;
  structureResults: Map<string, any>;

  // Chat
  chatMessages: AIChatMessage[];
  chatContext: {
    documentIds: string[];
    mode: 'single' | 'multi';
  };

  // Settings
  targetLanguage: string;
  rewriteStyle: 'formal' | 'casual' | 'technical' | 'marketing';
  mergeStrategy: 'latest' | 'smart' | 'preserve-all';

  // Actions - Operations
  startOperation: (capability: AICapability) => void;
  setOperationProgress: (progress: number) => void;
  completeOperation: () => void;
  failOperation: (error: string) => void;
  cancelOperation: () => void;

  // Actions - Proofread
  setProofreadResults: (documentId: string, issues: ProofreadIssue[]) => void;
  fixIssue: (documentId: string, issueId: string) => void;
  ignoreIssue: (documentId: string, issueId: string) => void;
  clearProofreadResults: (documentId: string) => void;

  // Actions - Translation
  setTranslationResult: (documentId: string, result: TranslationResult) => void;
  setTargetLanguage: (language: string) => void;

  // Actions - Comparison
  setComparisonResult: (key: string, result: ComparisonResult) => void;

  // Actions - Structure
  setStructureResult: (documentId: string, structure: any) => void;

  // Actions - Chat
  addChatMessage: (message: Omit<AIChatMessage, 'id' | 'timestamp'>) => void;
  clearChatMessages: () => void;
  setChatContext: (documentIds: string[], mode: 'single' | 'multi') => void;

  // Actions - Settings
  setRewriteStyle: (style: 'formal' | 'casual' | 'technical' | 'marketing') => void;
  setMergeStrategy: (strategy: 'latest' | 'smart' | 'preserve-all') => void;

  // Getters
  getProofreadIssues: (documentId: string) => ProofreadIssue[];
  getUnfixedIssueCount: (documentId: string) => number;

  // Simplified accessors for AIPanel compatibility
  isProcessing: boolean;
  chatHistory: ChatMessage[];
  addMessage: (message: { role: 'user' | 'assistant'; content: string; capability?: AICapability }) => void;
  clearHistory: () => void;
  setProcessing: (status: boolean | AIOperationStatus, operation?: AICapability | null) => void;
  setCurrentOperation: (operation: AICapability | null) => void;
}

// Generate unique ID
const generateId = () => `ai_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

export const useAIStore = create<AIState>()(
  immer((set, get) => ({
    // Initial state
    currentOperation: null,
    operationStatus: 'idle',
    operationProgress: 0,
    operationError: null,
    proofreadResults: new Map(),
    translationResults: new Map(),
    comparisonResults: new Map(),
    structureResults: new Map(),
    chatMessages: [],
    chatContext: {
      documentIds: [],
      mode: 'single',
    },
    targetLanguage: 'en',
    rewriteStyle: 'formal',
    mergeStrategy: 'smart',

    // Operation actions
    startOperation: (capability) => {
      set((state) => {
        state.currentOperation = capability;
        state.operationStatus = 'processing';
        state.operationProgress = 0;
        state.operationError = null;
      });
    },

    setOperationProgress: (progress) => {
      set((state) => {
        state.operationProgress = Math.min(100, Math.max(0, progress));
      });
    },

    completeOperation: () => {
      set((state) => {
        state.operationStatus = 'success';
        state.operationProgress = 100;
      });
    },

    failOperation: (error) => {
      set((state) => {
        state.operationStatus = 'error';
        state.operationError = error;
      });
    },

    cancelOperation: () => {
      set((state) => {
        state.currentOperation = null;
        state.operationStatus = 'idle';
        state.operationProgress = 0;
        state.operationError = null;
      });
    },

    // Proofread actions
    setProofreadResults: (documentId, issues) => {
      set((state) => {
        state.proofreadResults.set(documentId, issues);
      });
    },

    fixIssue: (documentId, issueId) => {
      set((state) => {
        const issues = state.proofreadResults.get(documentId);
        if (issues) {
          const issue = issues.find((i) => i.id === issueId);
          if (issue) {
            issue.isFixed = true;
          }
        }
      });
    },

    ignoreIssue: (documentId, issueId) => {
      set((state) => {
        const issues = state.proofreadResults.get(documentId);
        if (issues) {
          const index = issues.findIndex((i) => i.id === issueId);
          if (index !== -1) {
            issues.splice(index, 1);
          }
        }
      });
    },

    clearProofreadResults: (documentId) => {
      set((state) => {
        state.proofreadResults.delete(documentId);
      });
    },

    // Translation actions
    setTranslationResult: (documentId, result) => {
      set((state) => {
        state.translationResults.set(documentId, result);
      });
    },

    setTargetLanguage: (language) => {
      set((state) => {
        state.targetLanguage = language;
      });
    },

    // Comparison actions
    setComparisonResult: (key, result) => {
      set((state) => {
        state.comparisonResults.set(key, result);
      });
    },

    // Structure actions
    setStructureResult: (documentId, structure) => {
      set((state) => {
        state.structureResults.set(documentId, structure);
      });
    },

    // Chat actions
    addChatMessage: (message) => {
      set((state) => {
        state.chatMessages.push({
          ...message,
          id: generateId(),
          timestamp: new Date().toISOString(),
        });
      });
    },

    clearChatMessages: () => {
      set((state) => {
        state.chatMessages = [];
      });
    },

    setChatContext: (documentIds, mode) => {
      set((state) => {
        state.chatContext = { documentIds, mode };
      });
    },

    // Settings actions
    setRewriteStyle: (style) => {
      set((state) => {
        state.rewriteStyle = style;
      });
    },

    setMergeStrategy: (strategy) => {
      set((state) => {
        state.mergeStrategy = strategy;
      });
    },

    // Getters
    getProofreadIssues: (documentId) => {
      return get().proofreadResults.get(documentId) || [];
    },

    getUnfixedIssueCount: (documentId) => {
      const issues = get().proofreadResults.get(documentId) || [];
      return issues.filter((i) => !i.isFixed).length;
    },

    // Simplified accessors for AIPanel compatibility
    // Note: isProcessing is a computed getter
    get isProcessing() {
      return get().operationStatus === 'processing';
    },

    // chatHistory - computed from chatMessages for AIPanel compatibility
    // Returns a simplified format for the chat UI
    get chatHistory() {
      return get().chatMessages.map(msg => ({
        id: msg.id,
        role: msg.role as 'user' | 'assistant',
        content: msg.content,
        capability: msg.metadata?.capability,
      }));
    },

    addMessage: (message) => {
      set((state) => {
        state.chatMessages.push({
          id: generateId(),
          role: message.role,
          content: message.content,
          timestamp: new Date().toISOString(),
          metadata: message.capability ? { capability: message.capability } : undefined,
        });
      });
    },

    clearHistory: () => {
      set((state) => {
        state.chatMessages = [];
      });
    },

    setProcessing: (status, operation = null) => {
      set((state) => {
        // Handle both old (boolean) and new (string status, operation) signatures
        if (typeof status === 'boolean') {
          state.operationStatus = status ? 'processing' : 'idle';
        } else {
          state.operationStatus = status as AIOperationStatus;
        }
        if (operation !== undefined) {
          state.currentOperation = operation;
        }
      });
    },

    setCurrentOperation: (operation) => {
      set((state) => {
        state.currentOperation = operation;
      });
    },
  }))
);

// AI Quick Actions for UI
export const AI_QUICK_ACTIONS = [
  {
    id: 'proofread',
    label: '智能校对',
    labelEn: 'Proofread',
    icon: 'CheckCircle',
    description: '检查语法、拼写、一致性',
    descriptionEn: 'Check grammar, spelling, consistency',
    capability: 'proofread' as AICapability,
    requiresSelection: false,
  },
  {
    id: 'summarize',
    label: '生成摘要',
    labelEn: 'Summarize',
    icon: 'FileText',
    description: '提取核心内容生成摘要',
    descriptionEn: 'Extract key points and generate summary',
    capability: 'summarize' as AICapability,
    requiresSelection: false,
  },
  {
    id: 'translate',
    label: '翻译文档',
    labelEn: 'Translate',
    icon: 'Languages',
    description: '翻译为目标语言',
    descriptionEn: 'Translate to target language',
    capability: 'translate' as AICapability,
    requiresSelection: false,
  },
  {
    id: 'rewrite',
    label: '改写风格',
    labelEn: 'Rewrite',
    icon: 'Wand2',
    description: '转换文档风格',
    descriptionEn: 'Transform writing style',
    capability: 'rewrite' as AICapability,
    requiresSelection: false,
  },
  {
    id: 'merge',
    label: '智能整合',
    labelEn: 'Merge Docs',
    icon: 'GitMerge',
    description: '整合多个文档内容',
    descriptionEn: 'Merge multiple documents',
    capability: 'merge' as AICapability,
    requiresSelection: true,
    minSelection: 2,
  },
  {
    id: 'compare',
    label: '版本对比',
    labelEn: 'Compare',
    icon: 'GitCompare',
    description: '对比文档差异',
    descriptionEn: 'Compare document differences',
    capability: 'compare' as AICapability,
    requiresSelection: true,
    minSelection: 2,
    maxSelection: 2,
  },
  {
    id: 'structure',
    label: '结构分析',
    labelEn: 'Analyze',
    icon: 'Network',
    description: '分析文档结构生成图谱',
    descriptionEn: 'Analyze structure and generate graph',
    capability: 'structure' as AICapability,
    requiresSelection: false,
  },
];

// Supported languages for translation
export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'zh-CN', name: '简体中文', flag: '🇨🇳' },
  { code: 'zh-TW', name: '繁體中文', flag: '🇹🇼' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'pt', name: 'Português', flag: '🇵🇹' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
];
