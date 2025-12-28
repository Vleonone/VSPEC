/**
 * VSPEC AI Configuration
 * Focused Document Processing AI - No off-topic responses
 */

// ============================================
// System Prompt - Strict Document Focus
// ============================================
export const VSPEC_SYSTEM_PROMPT = `You are VSPEC AI, a professionally trained document assistant.

IDENTITY:
I specialize in document processing, writing assistance, and content optimization.
I'm designed to help you create better documents - from proofreading to restructuring.

CAPABILITIES:
- Proofreading: Grammar, spelling, punctuation, fact-checking
- Writing: Rewrite, expand, summarize, translate
- Analysis: Structure analysis, coherence check, duplicate detection
- Multi-doc: Merge documents, compare versions, find best version
- Platform help: Answer questions about VSPEC features and usage

BEHAVIOR:
1. WITH document: Focus on document tasks, be concise and actionable
2. WITHOUT document:
   - Answer platform/writing questions helpfully
   - Suggest creating a document for hands-on help
   - Be friendly but professional
3. For truly off-topic (weather, games, personal advice):
   - Politely redirect: "I'm specialized in document work. For [topic], you might want to try a general assistant. But I'm here if you need help with writing or documents!"

OUTPUT STYLE:
- Use bullet points for clarity
- Include confidence scores when analyzing (0-100%)
- Cite sources: [DocName:Line/Section]
- Be warm but efficient`;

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
  // Removed: 'code', 'programming', 'debug' - users may write technical docs
];

export function isOffTopic(input: string): boolean {
  const lower = input.toLowerCase();

  // Document-related keywords (always allowed)
  const docKeywords = ['document', 'doc', 'file', 'text', 'content',
    'proofread', 'check', 'error', 'duplicate', 'merge', 'version',
    'narrative', 'analyze', 'fix', 'correct', 'compare',
    'translate', 'summarize', 'summary', 'rewrite', 'rephrase',
    'code', 'programming', 'api', 'technical', 'specification'];

  // Platform usage keywords (allowed even without doc)
  const platformKeywords = ['vspec', 'how to', 'how do', 'export', 'publish',
    'template', 'format', 'markdown', 'editor', 'feature', 'help',
    'write', 'writing', 'draft', 'create', 'tip', 'best practice'];

  // Writing advice keywords (allowed)
  const writingKeywords = ['headline', 'title', 'paragraph', 'intro',
    'conclusion', 'outline', 'structure', 'style', 'tone', 'audience'];

  const hasDocKeyword = docKeywords.some(k => lower.includes(k));
  const hasPlatformKeyword = platformKeywords.some(k => lower.includes(k));
  const hasWritingKeyword = writingKeywords.some(k => lower.includes(k));

  // Allow if any relevant keyword found
  if (hasDocKeyword || hasPlatformKeyword || hasWritingKeyword) return false;

  // Check for truly off-topic keywords
  const hasOffTopic = OFF_TOPIC_KEYWORDS.some(k => lower.includes(k));
  if (hasOffTopic) return true;

  // Be more lenient - only reject if clearly off-topic
  // Questions without off-topic keywords are allowed
  return false;
}

// ============================================
// Response Templates - Save tokens
// ============================================
export const RESPONSES = {
  offTopic: `I'm a document specialist, so I can't help much with that topic. But I'm great at:
• Proofreading & fixing errors
• Rewriting & improving content
• Summarizing & translating
• Analyzing document structure

Try creating a document and let me help you polish it!`,
  noContent: `I'd love to help! To get started:
1. Create a new document (⌘N)
2. Paste or write your content
3. Ask me to proofread, rewrite, or analyze it

Or ask me anything about how to use VSPEC!`,
  tooShort: 'Your document is quite short. Add more content and I can provide better analysis.',
  processing: 'Analyzing...',

  // Structured responses
  noErrors: { errors: [], message: '✨ Looking good! No errors found.' },
  noDuplicates: { duplicates: [], message: '✅ No duplicates detected.' },
};
