# VSPEC AI Strategy

> Core Principles: Maximum Efficiency, Minimum Cost, Never Inaccurate

---

## Design Philosophy

```
1. 最高效率 - Maximum efficiency
2. 最低成本 - Minimum cost
3. 用户无感知限制 - User-transparent limits
4. 绝不产生不准确结果 - Never produce inaccurate results
```

---

## AI Capability Boundaries

### What AI Can Do

| Category | Capability | Description |
|----------|------------|-------------|
| Analysis | Grammar check | Spelling, punctuation, syntax |
| Analysis | Structure analysis | Document organization, flow |
| Analysis | Terminology consistency | Consistent term usage |
| Analysis | Logic detection | Contradictions, gaps |
| Analysis | Duplicate detection | Redundant content |
| Generation | Outline | Document structure from topic |
| Generation | Summary | Condensed version |
| Generation | Section | Paragraph from context |
| Generation | Expand | Elaborate on content |
| Generation | Simplify | Plain language version |
| Transform | Translate | Multi-language conversion |
| Transform | Formalize | Professional tone |
| Transform | Rewrite | Alternative phrasing |

### What AI Cannot Do

| Request | Response |
|---------|----------|
| Casual chat | "I'm a professional document assistant, please ask document-related questions" |
| Off-topic | "Let's focus on improving the current document" |
| Harmful content | "Cannot generate this type of content" |
| Real-time info | "I cannot access real-time information, please provide specific content" |
| Execute code | "I can only help write and analyze code, not execute it" |
| Personal opinions | "I provide objective document suggestions, not personal views" |

---

## Token Limits by Tier

| Tier | Input Limit | ~Chinese Chars | ~English Words | Daily Limit | Priority |
|------|-------------|----------------|----------------|-------------|----------|
| Personal | 4,000 tokens | 3,000 字 | 2,000 words | 20 | Low |
| PRO | 16,000 tokens | 12,000 字 | 8,000 words | Unlimited | Normal |
| Team | 32,000 tokens | 24,000 字 | 16,000 words | Unlimited | High |

### Token Estimation Formula

```typescript
function estimateTokens(text: string): number {
  const chineseChars = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
  const englishWords = (text.match(/[a-zA-Z]+/g) || []).length;
  const others = text.length - chineseChars - englishWords;
  return Math.ceil(chineseChars * 1.5 + englishWords * 1.3 + others * 0.5);
}
```

---

## Preflight Check System

**Principle: Reject rather than return inaccurate results**

```
Request Received
       ↓
Estimate Token Count
       ↓
├── ≤ Limit → Process fully (full)
├── > Limit but ≤ 4x (Pro/Team) → Chunk processing (chunked)
├── > Limit (Personal) → Reject + Upgrade prompt
└── Too long (any tier) → Reject + Suggest split document
```

### Preflight Results

| Strategy | Condition | Action |
|----------|-----------|--------|
| `full` | Within limit | Process entire document |
| `chunked` | 1-4x limit (Pro/Team) | Split and process with overlap |
| `rejected` | Over limit (Personal) | Show limit with upgrade CTA |
| `rejected` | Over 4x limit (any) | Suggest manual document split |

---

## Chunking Strategy

When document exceeds limit but can still be processed:

### Split Priority

1. **By Heading** - Maintain semantic integrity
2. **By Paragraph** - Fallback for no headings
3. **By Sentence** - Last resort

### Overlap Context

```typescript
function smartChunk(content: string, config: ChunkConfig): string[] {
  // Each chunk includes overlap from previous chunk
  // Prevents context loss at boundaries

  return chunks.map((chunk, index) => {
    if (index === 0) return chunk;
    const prevChunk = chunks[index - 1];
    const overlapText = prevChunk.slice(-config.overlapSize);
    return `[Previous context: ${overlapText}...]\n\n${chunk}`;
  });
}
```

---

## User Notification Strategy

### Before Processing

| Scenario | Notification |
|----------|--------------|
| Large document | "Will analyze in X parts, ~Y seconds" |
| Near daily limit | "Used X% of daily AI quota" + [Upgrade PRO] |
| At limit | "Daily limit reached" + [Upgrade PRO] |

### During Processing

| Scenario | Notification |
|----------|--------------|
| Chunked progress | "Processing X/Y parts..." |

### After Processing

| Scenario | Notification |
|----------|--------------|
| Partial result | "Some areas may need separate analysis" |
| Chunked complete | "Processed X parts, please review each" |

---

## Cost Control

### Model Selection

| Task Type | Model | Cost/1K tokens |
|-----------|-------|----------------|
| Simple (grammar, spelling) | gpt-3.5-turbo | $0.002 |
| Complex (structure, logic) | gpt-4o-mini | $0.01 |
| Advanced (full analysis) | gpt-4o | $0.03 |

### Optimization Strategies

| Strategy | Implementation | Benefit |
|----------|----------------|---------|
| Caching | 24-hour TTL, content hash key | Avoid duplicate calls |
| Debounce | 3s after typing stops | Reduce frivolous calls |
| Batching | 1s window, max 5 requests | Combine similar requests |
| Model routing | Task-based selection | Use cheap model when possible |

---

## Idle State Management

### Activity Detection

```typescript
const IDLE_CONFIG = {
  idleThreshold: 30000,  // 30 seconds no activity
  events: ['keydown', 'mousemove', 'scroll', 'focus']
};
```

### State Behaviors

| State | Action |
|-------|--------|
| Idle (30s) | Pause auto-analysis, reduce queue priority |
| Active again | Wait 1s, then resume analysis |
| Page hidden | Pause all AI ops, save state |

---

## Error Handling

### Retry Strategy

```typescript
const RETRY_CONFIG = {
  maxRetries: 3,
  backoffMultiplier: 2,      // Exponential backoff
  initialDelay: 1000,        // Start at 1 second

  retryable: ['RATE_LIMIT', 'TIMEOUT', 'NETWORK_ERROR', 'SERVER_ERROR'],
  nonRetryable: ['INVALID_INPUT', 'CONTENT_POLICY', 'QUOTA_EXCEEDED']
};
```

### Fallback Strategy

| Error | Fallback | Message |
|-------|----------|---------|
| Service unavailable | Local basic check | "AI service unavailable, using basic check" |
| Timeout | Partial result | "Processing timeout, returning partial result" |

### User-Friendly Messages

| Error Code | User Message |
|------------|--------------|
| RATE_LIMIT | "Too many requests, please wait" |
| TIMEOUT | "Processing timeout, please retry or shorten document" |
| NETWORK_ERROR | "Network connection failed, please check network" |
| SERVER_ERROR | "Server busy, please retry later" |
| QUOTA_EXCEEDED | "Usage limit reached, please upgrade account" |

---

## Request Queue Management

### Priority System

```
Team users    → High priority    → Processed first
PRO users     → Normal priority  → Standard queue
Personal users → Low priority    → Background queue
```

### Queue Configuration

```typescript
const QUEUE_CONFIG = {
  maxConcurrent: 3,      // Max simultaneous requests
  queueTimeout: 60000,   // 60 second queue timeout
  priorityWeights: {
    high: 3,
    normal: 2,
    low: 1
  }
};
```

---

## Full Processing Pipeline

```
┌─────────────────────────────────────────────────────────────┐
│                    AI Processing Flow                        │
├─────────────────────────────────────────────────────────────┤
│  1. Preflight Check                                          │
│     └── Estimate tokens, determine strategy                  │
│                                                              │
│  2. User Notification (if needed)                            │
│     └── Show chunking notice, limit warning                  │
│                                                              │
│  3. Cache Check                                              │
│     └── Return cached result if available                    │
│                                                              │
│  4. Model Selection                                          │
│     └── Choose model based on task and token count           │
│                                                              │
│  5. Processing                                               │
│     ├── Full: Single API call                                │
│     └── Chunked: Multiple calls with context overlap         │
│                                                              │
│  6. Cache Result                                             │
│     └── Store with content hash key                          │
│                                                              │
│  7. Return Result                                            │
│     └── Include metadata (tokens, time, model, cached)       │
└─────────────────────────────────────────────────────────────┘
```

---

## Implementation Reference

See [src/app/ai/AIStrategy.ts](../src/app/ai/AIStrategy.ts) for TypeScript implementation.

---

*Document Version: 1.0*
