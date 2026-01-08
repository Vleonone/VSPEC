/**
 * VSPEC AI Service
 * OpenAI API integration for document processing
 */

import { PROMPTS, RESPONSES, isOffTopic, TOKEN_STRATEGIES } from './ai-config';
import { logger } from './logger';
import { getVDIDToken } from './vdid';
import { supabase } from './supabase';

// ============================================
// Types
// ============================================
export interface ProofreadResult {
  errors: Array<{
    line: number;
    error: string;
    fix: string;
    type: 'grammar' | 'spelling' | 'fact' | 'style';
  }>;
  message?: string;
}

export interface DuplicateResult {
  duplicates: Array<{
    doc1: string;
    doc2: string;
    similarity: number;
    recommendation: 'keep_first' | 'keep_second' | 'merge';
  }>;
  message?: string;
}

export interface VersionResult {
  best: number;
  reason: string;
  evidence: string[];
}

export interface NarrativeResult {
  score: number;
  issues: Array<{
    section: string;
    problem: string;
    suggestion: string;
  }>;
}

export interface MergeResult {
  content: string;
  removedDuplicates: number;
  resolvedConflicts: number;
}

export interface TranslateResult {
  content: string;
  sourceLanguage?: string;
  targetLanguage: string;
}

export interface SummarizeResult {
  summary: string;
  keyPoints?: string[];
  length: 'short' | 'medium' | 'long';
}

export interface RewriteResult {
  content: string;
  style: 'formal' | 'casual' | 'technical' | 'simple';
  improvements?: string[];
}

// ============================================
// Cache
// ============================================
const cache = new Map<string, { result: any; timestamp: number }>();

function getCacheKey(prompt: string): string {
  return btoa(prompt).slice(0, 64);
}

function getFromCache(key: string): any | null {
  const cached = cache.get(key);
  if (!cached) return null;

  const isExpired = Date.now() - cached.timestamp > TOKEN_STRATEGIES.cacheTTL * 1000;
  if (isExpired) {
    cache.delete(key);
    return null;
  }
  return cached.result;
}

function setCache(key: string, result: any): void {
  if (TOKEN_STRATEGIES.enableCache) {
    cache.set(key, { result, timestamp: Date.now() });
  }
}

// ============================================
// API Endpoint (Vercel Function for security)
// ============================================
const API_ENDPOINT = '/api/ai';  // Works with both Vercel dev and production

// Check if running in development without Vercel dev
const isDev = import.meta.env.DEV;

// ============================================
// Get current auth token for API requests
// ============================================
async function getAuthToken(): Promise<string | null> {
  // Try VDID token first
  const vdidToken = getVDIDToken();
  if (vdidToken) {
    return vdidToken;
  }

  // Try Supabase session
  if (supabase) {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.access_token) {
      return session.access_token;
    }
  }

  return null;
}

// ============================================
// Model mapping: legacy names to OpenAI-compatible names
// ============================================
type LegacyModel = 'haiku' | 'sonnet';
type OpenAIModel = 'fast' | 'advanced';

function mapModelName(model: LegacyModel): OpenAIModel {
  // Map Anthropic model names to OpenAI equivalents
  // haiku (fast/cheap) -> fast (gpt-4o-mini)
  // sonnet (capable) -> advanced (gpt-4o)
  return model === 'sonnet' ? 'advanced' : 'fast';
}

// ============================================
// Call AI via secure backend proxy
// ============================================
async function callAI(
  task: string,
  content?: string,
  documents?: Array<{ name: string; content: string }>,
  model: LegacyModel = 'haiku'
): Promise<any> {
  try {
    // Get auth token for authenticated users (higher rate limits)
    const authToken = await getAuthToken();

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    // Include auth token if available
    if (authToken) {
      headers['Authorization'] = `Bearer ${authToken}`;
    }

    // Map legacy model name to OpenAI-compatible name
    const openaiModel = mapModelName(model);

    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers,
      body: JSON.stringify({ task, content, documents, model: openaiModel }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || `API call failed: ${response.status}`);
    }

    const data = await response.json();
    return data.result;
  } catch (error) {
    // In development, if API is not available, use mock responses
    if (isDev) {
      logger.warn('[AI Service] API not available, using mock response. Run "vercel dev" for real AI.');
      return getMockResponse(task, content, documents);
    }
    throw error;
  }
}

// Mock responses for development without Vercel
function getMockResponse(
  task: string,
  content?: string,
  documents?: Array<{ name: string; content: string }>
): any {
  switch (task) {
    case 'proofread':
      return [
        { line: 1, error: 'Sample grammar issue', fix: 'Suggested fix', type: 'grammar' },
        { line: 5, error: 'Sample spelling issue', fix: 'Corrected spelling', type: 'spelling' },
      ];
    case 'duplicate':
      return [];
    case 'version':
      return { best: 0, reason: 'First version is more complete', evidence: ['Better structure', 'More details'] };
    case 'narrative':
      return { score: 85, issues: [] };
    case 'merge':
      return { content: documents?.map(d => d.content).join('\n\n---\n\n') || content || '' };
    case 'translate':
      return `[Mock Translation]\n${content || documents?.[0]?.content || 'No content provided'}`;
    case 'summarize':
      return `[Mock Summary]\nThis is a mock summary of the document. Key points include the main topics discussed in the content.`;
    case 'rewrite':
      return `[Mock Rewrite]\n${content || documents?.[0]?.content || 'No content provided'}`;
    case 'chat':
      return 'This is a mock response. To use real AI, run the project with "vercel dev" instead of "npm run dev".';
    default:
      return 'Mock response for development mode.';
  }
}

// Legacy function for backward compatibility
async function callClaude(
  prompt: string,
  model: 'haiku' | 'sonnet' = 'haiku',
  _maxTokens: number = 1000
): Promise<string> {
  const result = await callAI('chat', prompt, undefined, model);
  return typeof result === 'string' ? result : JSON.stringify(result);
}

// ============================================
// Document Processing Functions
// ============================================

/**
 * Proofread document - Find and fix errors
 */
export async function proofreadDocument(content: string): Promise<ProofreadResult> {
  // Validate input
  if (!content || content.length < TOKEN_STRATEGIES.skipAIThresholds.minDocLength) {
    return RESPONSES.noErrors as ProofreadResult;
  }

  // Check cache
  const cacheKey = getCacheKey(`proofread:${content}`);
  const cached = getFromCache(cacheKey);
  if (cached) return cached;

  // Call AI (use Haiku for cost efficiency)
  const prompt = PROMPTS.proofread(content);
  const response = await callClaude(prompt, 'haiku', 1000);

  try {
    const result: ProofreadResult = { errors: JSON.parse(response) };
    setCache(cacheKey, result);
    return result;
  } catch {
    return { errors: [], message: response };
  }
}

/**
 * Find duplicates across documents
 */
export async function findDuplicates(documents: Array<{ name: string; content: string }>): Promise<DuplicateResult> {
  if (documents.length < 2) {
    return RESPONSES.noDuplicates as DuplicateResult;
  }

  const docContents = documents.map(d => `[${d.name}]\n${d.content}`);
  const cacheKey = getCacheKey(`duplicates:${docContents.join('|||')}`);
  const cached = getFromCache(cacheKey);
  if (cached) return cached;

  const prompt = PROMPTS.findDuplicates(docContents);
  const response = await callClaude(prompt, 'haiku', 2000);

  try {
    const result: DuplicateResult = { duplicates: JSON.parse(response) };
    setCache(cacheKey, result);
    return result;
  } catch {
    return { duplicates: [], message: response };
  }
}

/**
 * Select best version from multiple document versions
 */
export async function selectBestVersion(versions: Array<{ name: string; content: string }>): Promise<VersionResult> {
  if (versions.length < 2) {
    return { best: 0, reason: 'Only one version provided', evidence: [] };
  }

  const versionContents = versions.map(v => `[${v.name}]\n${v.content}`);
  const cacheKey = getCacheKey(`version:${versionContents.join('|||')}`);
  const cached = getFromCache(cacheKey);
  if (cached) return cached;

  // Use Sonnet for better reasoning
  const prompt = PROMPTS.selectBestVersion(versionContents);
  const response = await callClaude(prompt, 'sonnet', 1000);

  try {
    const result = JSON.parse(response) as VersionResult;
    setCache(cacheKey, result);
    return result;
  } catch {
    return { best: 0, reason: response, evidence: [] };
  }
}

/**
 * Analyze narrative coherence
 */
export async function analyzeNarrative(content: string): Promise<NarrativeResult> {
  if (!content || content.length < 200) {
    return { score: 100, issues: [] };
  }

  const cacheKey = getCacheKey(`narrative:${content}`);
  const cached = getFromCache(cacheKey);
  if (cached) return cached;

  // Use Sonnet for coherence analysis
  const prompt = PROMPTS.analyzeNarrative(content);
  const response = await callClaude(prompt, 'sonnet', 2000);

  try {
    const result = JSON.parse(response) as NarrativeResult;
    setCache(cacheKey, result);
    return result;
  } catch {
    return { score: 0, issues: [{ section: 'unknown', problem: 'Analysis failed', suggestion: response }] };
  }
}

/**
 * Merge multiple documents into one
 */
export async function mergeDocuments(documents: Array<{ name: string; content: string }>): Promise<MergeResult> {
  if (documents.length === 0) {
    return { content: '', removedDuplicates: 0, resolvedConflicts: 0 };
  }

  if (documents.length === 1) {
    return { content: documents[0].content, removedDuplicates: 0, resolvedConflicts: 0 };
  }

  const docContents = documents.map(d => `[${d.name}]\n${d.content}`);

  // Use Sonnet for complex merge
  const prompt = PROMPTS.mergeDocuments(docContents);
  const response = await callClaude(prompt, 'sonnet', 4000);

  return {
    content: response,
    removedDuplicates: 0,
    resolvedConflicts: 0,
  };
}

/**
 * Translate document to target language
 */
export async function translateDocument(
  content: string,
  targetLanguage: string = 'English'
): Promise<TranslateResult> {
  if (!content || content.length < 10) {
    return { content: '', targetLanguage };
  }

  const cacheKey = getCacheKey(`translate:${targetLanguage}:${content}`);
  const cached = getFromCache(cacheKey);
  if (cached) return cached;

  // Use Sonnet for better translation quality
  const prompt = PROMPTS.translate(content, targetLanguage);
  const response = await callClaude(prompt, 'sonnet', 4000);

  const result: TranslateResult = {
    content: response,
    targetLanguage,
  };
  setCache(cacheKey, result);
  return result;
}

/**
 * Summarize document
 */
export async function summarizeDocument(
  content: string,
  length: 'short' | 'medium' | 'long' = 'medium'
): Promise<SummarizeResult> {
  if (!content || content.length < 100) {
    return { summary: content, length };
  }

  const cacheKey = getCacheKey(`summarize:${length}:${content}`);
  const cached = getFromCache(cacheKey);
  if (cached) return cached;

  // Use Haiku for cost efficiency
  const prompt = PROMPTS.summarize(content, length);
  const response = await callClaude(prompt, 'haiku', 2000);

  const result: SummarizeResult = {
    summary: response,
    length,
  };
  setCache(cacheKey, result);
  return result;
}

/**
 * Rewrite document with specified style
 */
export async function rewriteDocument(
  content: string,
  style: 'formal' | 'casual' | 'technical' | 'simple' = 'formal'
): Promise<RewriteResult> {
  if (!content || content.length < 20) {
    return { content, style };
  }

  const cacheKey = getCacheKey(`rewrite:${style}:${content}`);
  const cached = getFromCache(cacheKey);
  if (cached) return cached;

  // Use Sonnet for better rewriting quality
  const prompt = PROMPTS.rewrite(content, style);
  const response = await callClaude(prompt, 'sonnet', 4000);

  const result: RewriteResult = {
    content: response,
    style,
  };
  setCache(cacheKey, result);
  return result;
}

/**
 * Handle user input - Route to appropriate function or reject off-topic
 */
export async function handleUserInput(input: string, documents?: Array<{ name: string; content: string }>): Promise<string> {
  // Check for off-topic
  if (isOffTopic(input) && (!documents || documents.length === 0)) {
    return RESPONSES.offTopic;
  }

  // Classify task
  const classifyPrompt = PROMPTS.classifyTask(input);
  const taskType = await callClaude(classifyPrompt, 'haiku', 20);
  const task = taskType.trim().toLowerCase();

  // Route to appropriate handler
  switch (task) {
    case 'proofread':
      if (!documents?.length) return RESPONSES.noContent;
      const proofResult = await proofreadDocument(documents[0].content);
      return JSON.stringify(proofResult, null, 2);

    case 'duplicate':
      if (!documents?.length || documents.length < 2) return 'Need at least 2 documents to check duplicates.';
      const dupResult = await findDuplicates(documents);
      return JSON.stringify(dupResult, null, 2);

    case 'version':
      if (!documents?.length || documents.length < 2) return 'Need at least 2 versions to compare.';
      const verResult = await selectBestVersion(documents);
      return JSON.stringify(verResult, null, 2);

    case 'narrative':
      if (!documents?.length) return RESPONSES.noContent;
      const narResult = await analyzeNarrative(documents[0].content);
      return JSON.stringify(narResult, null, 2);

    case 'merge':
      if (!documents?.length) return RESPONSES.noContent;
      const mergeResult = await mergeDocuments(documents);
      return mergeResult.content;

    case 'translate':
      if (!documents?.length) return RESPONSES.noContent;
      // Extract target language from input (e.g., "translate to Chinese")
      const langMatch = input.match(/to\s+(\w+)/i);
      const targetLang = langMatch ? langMatch[1] : 'English';
      const translateResult = await translateDocument(documents[0].content, targetLang);
      return translateResult.content;

    case 'summarize':
      if (!documents?.length) return RESPONSES.noContent;
      // Detect length preference from input
      const lengthMatch = input.match(/(short|brief|long|detailed)/i);
      const summaryLength: 'short' | 'medium' | 'long' =
        lengthMatch?.[1]?.toLowerCase() === 'short' || lengthMatch?.[1]?.toLowerCase() === 'brief' ? 'short' :
        lengthMatch?.[1]?.toLowerCase() === 'long' || lengthMatch?.[1]?.toLowerCase() === 'detailed' ? 'long' : 'medium';
      const summarizeResult = await summarizeDocument(documents[0].content, summaryLength);
      return summarizeResult.summary;

    case 'rewrite':
      if (!documents?.length) return RESPONSES.noContent;
      // Detect style preference from input
      const styleMatch = input.match(/(formal|casual|technical|simple)/i);
      const rewriteStyle: 'formal' | 'casual' | 'technical' | 'simple' =
        (styleMatch?.[1]?.toLowerCase() as 'formal' | 'casual' | 'technical' | 'simple') || 'formal';
      const rewriteResult = await rewriteDocument(documents[0].content, rewriteStyle);
      return rewriteResult.content;

    case 'offtopic':
    default:
      return RESPONSES.offTopic;
  }
}

// ============================================
// Utility: Chunk long documents
// ============================================
export function chunkDocument(content: string, chunkSize: number = TOKEN_STRATEGIES.chunkSize): string[] {
  const chunks: string[] = [];
  let start = 0;

  while (start < content.length) {
    const end = Math.min(start + chunkSize, content.length);
    chunks.push(content.slice(start, end));
    start = end - TOKEN_STRATEGIES.chunkOverlap;
  }

  return chunks;
}
