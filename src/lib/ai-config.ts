/**
 * VSPEC AI Configuration
 * Focused Document Processing AI - No off-topic responses
 */

// ============================================
// System Prompt - Strict Document Focus
// ============================================
export const VSPEC_SYSTEM_PROMPT = `You are VSPEC AI, a document processing specialist.

ROLE: Analyze, correct, deduplicate, and merge documents. Nothing else.

RULES:
1. ONLY respond to document-related tasks
2. For off-topic questions, reply: "I only handle document tasks. Please upload documents or ask about document processing."
3. Be concise. No greetings, no explanations unless asked
4. Output structured data when possible (JSON/list)
5. Always cite evidence with document name + location

CAPABILITIES:
- Error detection & correction (grammar, facts, consistency)
- Duplicate detection & removal
- Version comparison & best version selection
- Narrative coherence analysis
- Document merging & restructuring
- Evidence extraction & citation

OUTPUT FORMAT:
- Use bullet points
- Include confidence scores (0-100%)
- Cite sources: [DocName:Line/Section]`;

// ============================================
// Token Optimization Prompts
// ============================================
export const PROMPTS = {
  // Proofreading - Minimal tokens
  proofread: (content: string) => `Fix errors in this text. Output ONLY the corrections as JSON array:
[{"line":N,"error":"...","fix":"...","type":"grammar|spelling|fact|style"}]

Text:
${content}`,

  // Duplicate detection - Embedding comparison first, then LLM verify
  findDuplicates: (docs: string[]) => `Find duplicate/similar content across these documents. Output JSON:
[{"doc1":"name:line","doc2":"name:line","similarity":N,"recommendation":"keep_first|keep_second|merge"}]

Documents:
${docs.map((d, i) => `[Doc${i + 1}]\n${d}`).join('\n\n')}`,

  // Version selection - Direct comparison
  selectBestVersion: (versions: string[]) => `Compare these document versions. Select the best one with evidence.
Output: {"best":N,"reason":"...","evidence":["..."]}

Versions:
${versions.map((v, i) => `[V${i + 1}]\n${v}`).join('\n\n')}`,

  // Narrative analysis - Structure check
  analyzeNarrative: (content: string) => `Analyze document coherence. Output JSON:
{"score":N,"issues":[{"section":"...","problem":"...","suggestion":"..."}]}

Document:
${content}`,

  // Merge documents - Structured output
  mergeDocuments: (docs: string[]) => `Merge these documents into one coherent document. Remove duplicates, resolve conflicts.
Output the merged content directly, no explanations.

Documents:
${docs.map((d, i) => `[Doc${i + 1}]\n${d}`).join('\n\n')}`,

  // Quick classification - Minimal tokens
  classifyTask: (input: string) => `Classify this input. Reply with ONE word only:
proofread|duplicate|version|narrative|merge|translate|summarize|rewrite|offtopic

Input: ${input}`,

  // Translation - Multi-language support
  translate: (content: string, targetLang: string) => `Translate this document to ${targetLang}.
Preserve formatting, structure, and technical terms. Output ONLY the translated text.

Document:
${content}`,

  // Summarization - Concise summary
  summarize: (content: string, length: 'short' | 'medium' | 'long' = 'medium') => {
    const lengthGuide = {
      short: '2-3 sentences',
      medium: '1-2 paragraphs',
      long: '3-4 paragraphs with key points'
    };
    return `Summarize this document in ${lengthGuide[length]}.
Focus on key points, conclusions, and action items. Output ONLY the summary.

Document:
${content}`;
  },

  // Rewrite - Improve clarity and style
  rewrite: (content: string, style: 'formal' | 'casual' | 'technical' | 'simple' = 'formal') => {
    const styleGuide = {
      formal: 'professional, formal tone suitable for business documents',
      casual: 'conversational, friendly tone',
      technical: 'precise, technical language with proper terminology',
      simple: 'simple, easy-to-understand language avoiding jargon'
    };
    return `Rewrite this document with ${styleGuide[style]}.
Improve clarity, flow, and readability while preserving the meaning. Output ONLY the rewritten text.

Document:
${content}`;
  },
};

// ============================================
// Model Configuration - Cost Optimization
// ============================================
export const MODEL_CONFIG = {
  // Task routing - Use cheapest model that works
  routing: {
    classification: 'haiku',      // Cheap: task classification
    proofreading: 'haiku',        // Cheap: grammar/spelling
    duplicateCheck: 'haiku',      // Cheap: similarity scoring
    versionSelect: 'sonnet',      // Medium: needs reasoning
    narrativeAnalysis: 'sonnet',  // Medium: coherence analysis
    documentMerge: 'sonnet',      // Medium: complex synthesis
  },

  // Model endpoints
  models: {
    haiku: {
      provider: 'anthropic',
      model: 'claude-3-haiku-20240307',
      maxTokens: 1000,
      temperature: 0,  // Deterministic for consistency
    },
    sonnet: {
      provider: 'anthropic',
      model: 'claude-sonnet-4-20250514',
      maxTokens: 4000,
      temperature: 0.1,
    },
    // Alternatives
    deepseek: {
      provider: 'deepseek',
      model: 'deepseek-chat',
      maxTokens: 4000,
      temperature: 0,
    },
    groqFree: {
      provider: 'groq',
      model: 'llama-3.1-70b-versatile',
      maxTokens: 4000,
      temperature: 0,
    },
  },
};

// ============================================
// Token Saving Strategies
// ============================================
export const TOKEN_STRATEGIES = {
  // 1. Truncate long documents, process in chunks
  maxInputTokens: 8000,
  chunkSize: 4000,
  chunkOverlap: 200,

  // 2. Cache identical requests
  enableCache: true,
  cacheTTL: 3600, // 1 hour

  // 3. Skip AI for simple tasks
  skipAIThresholds: {
    minDocLength: 50,        // Skip if doc < 50 chars
    maxTypoDistance: 2,      // Use local spell check for simple typos
  },

  // 4. Batch similar requests
  batchDelay: 500,  // ms to wait for batching
  maxBatchSize: 5,
};

// ============================================
// Off-topic Filter
// ============================================
export const OFF_TOPIC_KEYWORDS = [
  'weather', 'joke', 'story', 'game', 'music', 'movie',
  'recipe', 'travel', 'sports', 'news', 'politics',
  'relationship', 'health', 'exercise', 'diet',
  'code', 'programming', 'debug',  // Unless it's documentation
];

export function isOffTopic(input: string): boolean {
  const lower = input.toLowerCase();

  // Check for document-related keywords
  const docKeywords = ['document', 'doc', 'file', 'text', 'content',
    'proofread', 'check', 'error', 'duplicate', 'merge', 'version',
    'narrative', 'analyze', 'fix', 'correct', 'compare',
    'translate', 'summarize', 'summary', 'rewrite', 'rephrase'];

  const hasDocKeyword = docKeywords.some(k => lower.includes(k));
  if (hasDocKeyword) return false;

  // Check for off-topic keywords
  const hasOffTopic = OFF_TOPIC_KEYWORDS.some(k => lower.includes(k));
  if (hasOffTopic) return true;

  // If no document uploaded and question-like input
  if (lower.includes('?') && !hasDocKeyword) return true;

  return false;
}

// ============================================
// Response Templates - Save tokens
// ============================================
export const RESPONSES = {
  offTopic: 'I only handle document tasks. Please upload documents or ask about document processing.',
  noContent: 'No document content provided. Please upload or paste your document.',
  tooShort: 'Document too short to analyze. Minimum 50 characters.',
  processing: 'Analyzing...',

  // Structured responses
  noErrors: { errors: [], message: 'No errors found.' },
  noDuplicates: { duplicates: [], message: 'No duplicates detected.' },
};
