/**
 * VSPEC AI Proxy - Vercel Serverless Function
 * Keeps API key safe on server side
 * Using OpenAI API
 */

import type { VercelRequest, VercelResponse } from '@vercel/node';

// Tier-based rate limits
const TIER_LIMITS: Record<string, number> = {
  demo: 3,
  personal: 20,
  pro: 100,
  team: 500,
};

// Demo usage tracking (in production, use Redis/DB)
const demoUsageMap = new Map<string, { count: number; resetAt: number }>();

// Validate user tier from authorization header
function validateUserTier(authHeader: string | undefined): { tier: string; limit: number } {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { tier: 'demo', limit: TIER_LIMITS.demo };
  }

  try {
    const token = authHeader.replace('Bearer ', '');

    // Check if it's a valid token (non-empty)
    if (!token || token.length < 10) {
      return { tier: 'demo', limit: TIER_LIMITS.demo };
    }

    // Try to decode as JWT to check for subscription tier
    try {
      const parts = token.split('.');
      if (parts.length === 3) {
        const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString());
        const tier = payload?.subscription?.tier || 'personal';
        return { tier, limit: TIER_LIMITS[tier] || TIER_LIMITS.personal };
      }
    } catch {
      // Not a JWT, could be VDID OAuth token or Supabase token
    }

    // For non-JWT tokens (VDID, etc.), grant personal tier
    // In production, you would validate the token against the auth provider
    return { tier: 'personal', limit: TIER_LIMITS.personal };
  } catch {
    return { tier: 'demo', limit: TIER_LIMITS.demo };
  }
}

// Check and update demo usage
function checkDemoUsage(clientIp: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const resetPeriod = 24 * 60 * 60 * 1000; // 24 hours

  let usage = demoUsageMap.get(clientIp);
  if (!usage || now >= usage.resetAt) {
    usage = { count: 0, resetAt: now + resetPeriod };
    demoUsageMap.set(clientIp, usage);
  }

  if (usage.count >= TIER_LIMITS.demo) {
    return { allowed: false, remaining: 0 };
  }

  usage.count++;
  return { allowed: true, remaining: TIER_LIMITS.demo - usage.count };
}

// System prompt - Document processing only
const SYSTEM_PROMPT = `You are VSPEC AI, a document processing specialist.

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

// Allowed origins for CORS
const ALLOWED_ORIGINS = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
  'https://vspec.app',
  'https://www.vspec.app',
  'https://vspec.vercel.app',
];

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // CORS headers
  const origin = req.headers.origin || '';
  if (ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only POST allowed
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Get API key from environment (safe, never exposed to browser)
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'API key not configured' });
  }

  // Validate user tier and enforce rate limits
  const authHeader = req.headers.authorization as string | undefined;
  const { tier, limit } = validateUserTier(authHeader);
  const clientIp = (req.headers['x-forwarded-for'] as string)?.split(',')[0] || 'unknown';

  // Demo users have strict limits
  if (tier === 'demo') {
    const { allowed, remaining } = checkDemoUsage(clientIp);
    if (!allowed) {
      return res.status(403).json({
        error: 'Demo limit reached',
        message: 'You have used all 3 free AI analyses. Sign up to continue.',
        upgrade_url: '/signup'
      });
    }
    res.setHeader('X-Demo-Remaining', remaining.toString());
  }

  res.setHeader('X-User-Tier', tier);
  res.setHeader('X-Rate-Limit', limit.toString());

  try {
    const { task, content, documents, model = 'fast' } = req.body || {};

    // Log incoming request for debugging
    console.log('[AI API] Request:', { task, model, hasContent: !!content, docsCount: documents?.length || 0 });

    // Validate input
    if (!task) {
      console.log('[AI API] Error: Task is required');
      return res.status(400).json({ error: 'Task is required', received: { task, content: !!content, documents: !!documents } });
    }

    // Build prompt based on task
    const prompt = buildPrompt(task, content, documents);
    if (!prompt) {
      console.log('[AI API] Error: Invalid task or missing content for task:', task);
      return res.status(400).json({
        error: 'Invalid task or missing content',
        task,
        hint: 'For proofread/narrative: provide content. For duplicate/version/merge: provide documents array.'
      });
    }

    // Select model - OpenAI models
    // gpt-4o-mini: fast and cheap, good for most tasks
    // gpt-4o: more capable, for complex tasks
    // Accept both old names (haiku/sonnet) and new names (fast/advanced)
    const isAdvanced = model === 'advanced' || model === 'sonnet';
    const modelId = isAdvanced ? 'gpt-4o' : 'gpt-4o-mini';
    const maxTokens = isAdvanced ? 4000 : 1000;

    // Call OpenAI API
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: modelId,
        max_tokens: maxTokens,
        temperature: 0,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: prompt }
        ],
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      const errorMessage = error.error?.message || 'OpenAI API error';

      // Handle specific OpenAI error types with user-friendly messages
      if (errorMessage.includes('insufficient_quota') || errorMessage.includes('billing')) {
        return res.status(503).json({
          error: 'AI service temporarily unavailable',
          message: 'The AI service is experiencing high demand. Please try again later.',
          retryable: true
        });
      }

      if (response.status === 429) {
        return res.status(429).json({
          error: 'Rate limit exceeded',
          message: 'Too many requests. Please wait a moment and try again.',
          retryable: true
        });
      }

      return res.status(response.status).json({
        error: errorMessage
      });
    }

    const data = await response.json();
    const result = data.choices?.[0]?.message?.content || '';

    // Try to parse as JSON if possible
    try {
      return res.status(200).json({ result: JSON.parse(result) });
    } catch {
      return res.status(200).json({ result });
    }

  } catch (error: any) {
    console.error('AI API Error:', error);
    return res.status(500).json({ error: error.message || 'Internal error' });
  }
}

// Build prompt based on task type
function buildPrompt(
  task: string,
  content?: string,
  documents?: Array<{ name: string; content: string }>
): string | null {

  switch (task) {
    case 'proofread':
      if (!content && !documents?.length) return null;
      const text = content || documents![0].content;
      return `Fix errors in this text. Output ONLY the corrections as JSON array:
[{"line":N,"error":"...","fix":"...","type":"grammar|spelling|fact|style"}]

Text:
${text}`;

    case 'duplicate':
      if (!documents || documents.length < 2) return null;
      return `Find duplicate/similar content across these documents. Output JSON:
[{"doc1":"name:line","doc2":"name:line","similarity":N,"recommendation":"keep_first|keep_second|merge"}]

Documents:
${documents.map((d, i) => `[${d.name || `Doc${i + 1}`}]\n${d.content}`).join('\n\n')}`;

    case 'version':
      if (!documents || documents.length < 2) return null;
      return `Compare these document versions. Select the best one with evidence.
Output: {"best":N,"reason":"...","evidence":["..."]}

Versions:
${documents.map((d, i) => `[${d.name || `V${i + 1}`}]\n${d.content}`).join('\n\n')}`;

    case 'narrative':
      if (!content && !documents?.length) return null;
      const doc = content || documents![0].content;
      return `Analyze document coherence. Output JSON:
{"score":N,"issues":[{"section":"...","problem":"...","suggestion":"..."}]}

Document:
${doc}`;

    case 'merge':
      if (!documents || documents.length < 1) return null;
      return `Merge these documents into one coherent document. Remove duplicates, resolve conflicts.
Output the merged content directly, no explanations.

Documents:
${documents.map((d, i) => `[${d.name || `Doc${i + 1}`}]\n${d.content}`).join('\n\n')}`;

    case 'translate':
      if (!content && !documents?.length) return null;
      const translateText = content || documents![0].content;
      // Extract target language from options or default to English
      const targetLang = (documents?.[0] as any)?.targetLang || 'English';
      return `Translate this document to ${targetLang}.
Preserve formatting, structure, and technical terms. Output ONLY the translated text.

Document:
${translateText}`;

    case 'summarize':
      if (!content && !documents?.length) return null;
      const summarizeText = content || documents![0].content;
      const length = (documents?.[0] as any)?.length || 'medium';
      const lengthGuide: Record<string, string> = {
        short: '2-3 sentences',
        medium: '1-2 paragraphs',
        long: '3-4 paragraphs with key points'
      };
      return `Summarize this document in ${lengthGuide[length] || lengthGuide.medium}.
Focus on key points, conclusions, and action items. Output ONLY the summary.

Document:
${summarizeText}`;

    case 'rewrite':
      if (!content && !documents?.length) return null;
      const rewriteText = content || documents![0].content;
      const style = (documents?.[0] as any)?.style || 'formal';
      const styleGuide: Record<string, string> = {
        formal: 'professional, formal tone suitable for business documents',
        casual: 'conversational, friendly tone',
        technical: 'precise, technical language with proper terminology',
        simple: 'simple, easy-to-understand language avoiding jargon'
      };
      return `Rewrite this document with ${styleGuide[style] || styleGuide.formal}.
Improve clarity, flow, and readability while preserving the meaning. Output ONLY the rewritten text.

Document:
${rewriteText}`;

    case 'chat':
      if (!content) return null;
      // Check if off-topic
      const docKeywords = ['document', 'doc', 'file', 'text', 'proofread', 'check', 'error', 'duplicate', 'merge', 'version', 'narrative', 'analyze', 'fix', 'correct', 'compare', 'translate', 'summarize', 'rewrite'];
      const hasDocKeyword = docKeywords.some(k => content.toLowerCase().includes(k));
      if (!hasDocKeyword && content.includes('?')) {
        return null; // Will return off-topic response
      }
      return content;

    default:
      return null;
  }
}
