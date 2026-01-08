/**
 * VSPEC AI Strategy Specification
 *
 * Core Principles:
 * 1. 最高效率 - Maximum efficiency
 * 2. 最低成本 - Minimum cost
 * 3. 用户无感知限制 - User-transparent limits
 * 4. 绝不产生不准确结果 - Never produce inaccurate results
 */

import { logger } from '../../lib/logger';

// ============================================================
// 1. AI 能力边界定义 (Capability Definition)
// ============================================================

export const AI_CAPABILITIES = {
  // ✅ AI 可以做的事情
  CAN_DO: {
    // 文档分析
    GRAMMAR_CHECK: true,        // 语法检查
    STRUCTURE_ANALYSIS: true,   // 结构分析
    TERMINOLOGY_CONSISTENCY: true, // 术语一致性
    LOGIC_DETECTION: true,      // 逻辑问题检测
    DUPLICATE_DETECTION: true,  // 重复内容检测

    // 内容生成
    GENERATE_OUTLINE: true,     // 生成大纲
    GENERATE_SUMMARY: true,     // 生成摘要
    GENERATE_SECTION: true,     // 生成段落
    EXPAND_CONTENT: true,       // 扩展内容
    SIMPLIFY_CONTENT: true,     // 简化内容

    // 转换
    TRANSLATE: true,            // 翻译
    FORMALIZE: true,            // 正式化语气
    REWRITE: true,              // 重写
  },

  // ❌ AI 不做的事情 (拒绝并给出原因)
  CANNOT_DO: {
    CASUAL_CHAT: '我是专业文档助手，请提出与文档相关的问题',
    OFF_TOPIC: '请让我们聚焦于当前文档的改进',
    HARMFUL_CONTENT: '无法生成此类内容',
    REAL_TIME_INFO: '我无法获取实时信息，请提供具体内容',
    EXECUTE_CODE: '我只能帮助编写和分析代码，无法执行',
    PERSONAL_OPINIONS: '我提供客观的文档建议，不发表个人观点',
  }
};

// ============================================================
// 2. 字数限制策略 (Token/Word Limits)
// ============================================================

export const TOKEN_LIMITS = {
  // 按版本分层
  TIERS: {
    personal: {
      maxInputTokens: 4000,      // ~3000 字中文 / ~2000 words
      maxOutputTokens: 1000,     // 响应长度
      dailyLimit: 20,           // 每日次数
      queuePriority: 'low',
    },
    pro: {
      maxInputTokens: 16000,    // ~12000 字中文 / ~8000 words
      maxOutputTokens: 4000,
      dailyLimit: Infinity,
      queuePriority: 'normal',
    },
    team: {
      maxInputTokens: 32000,    // ~24000 字中文 / ~16000 words
      maxOutputTokens: 8000,
      dailyLimit: Infinity,
      queuePriority: 'high',
    }
  },

  // 中文字符 ≈ 1.5 tokens, 英文单词 ≈ 1.3 tokens
  ESTIMATE_TOKENS: (text: string): number => {
    const chineseChars = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
    const englishWords = (text.match(/[a-zA-Z]+/g) || []).length;
    const others = text.length - chineseChars - englishWords;
    return Math.ceil(chineseChars * 1.5 + englishWords * 1.3 + others * 0.5);
  }
};

// ============================================================
// 3. 预检查系统 (Pre-flight Check)
// ============================================================

export interface PreflightResult {
  canProcess: boolean;
  strategy: 'full' | 'chunked' | 'rejected';
  chunks?: number;
  estimatedTokens: number;
  warningMessage?: string;
  errorMessage?: string;
}

export function preflightCheck(
  content: string,
  userTier: 'personal' | 'pro' | 'team',
  operation: 'analyze' | 'generate' | 'transform'
): PreflightResult {
  const estimatedTokens = TOKEN_LIMITS.ESTIMATE_TOKENS(content);
  const limit = TOKEN_LIMITS.TIERS[userTier].maxInputTokens;

  // 情况 1: 在限制内，直接处理
  if (estimatedTokens <= limit) {
    return {
      canProcess: true,
      strategy: 'full',
      estimatedTokens,
    };
  }

  // 情况 2: 超出但可分块处理 (仅 Pro/Team)
  if (userTier !== 'personal' && estimatedTokens <= limit * 4) {
    const chunks = Math.ceil(estimatedTokens / limit);
    return {
      canProcess: true,
      strategy: 'chunked',
      chunks,
      estimatedTokens,
      warningMessage: `文档较长，将分 ${chunks} 部分处理，结果可能需要人工整合`,
    };
  }

  // 情况 3: Personal 用户超出限制
  if (userTier === 'personal' && estimatedTokens > limit) {
    const excessPercent = Math.round((estimatedTokens - limit) / limit * 100);
    return {
      canProcess: false,
      strategy: 'rejected',
      estimatedTokens,
      warningMessage: `文档超出 Personal 版限制 ${excessPercent}%`,
      errorMessage: `当前文档约 ${Math.round(estimatedTokens / 1.5)} 字，Personal 版支持约 ${Math.round(limit / 1.5)} 字。升级 PRO 可处理 4 倍长度的文档。`,
    };
  }

  // 情况 4: 文档过长，即使分块也无法保证准确性
  return {
    canProcess: false,
    strategy: 'rejected',
    estimatedTokens,
    errorMessage: '文档过长，为保证分析准确性，请先拆分为多个文档',
  };
}

// ============================================================
// 4. 分块处理策略 (Chunking Strategy)
// ============================================================

export interface ChunkConfig {
  maxChunkSize: number;
  overlapSize: number;      // 重叠部分，保持上下文连贯
  splitBy: 'heading' | 'paragraph' | 'sentence';
}

export function smartChunk(content: string, config: ChunkConfig): string[] {
  const chunks: string[] = [];

  // 优先按标题分块
  if (config.splitBy === 'heading') {
    const headingPattern = /^#{1,6}\s+.+$/gm;
    const sections = content.split(headingPattern);
    const headings = content.match(headingPattern) || [];

    let currentChunk = '';

    for (let i = 0; i < sections.length; i++) {
      const section = (headings[i - 1] || '') + sections[i];

      if (TOKEN_LIMITS.ESTIMATE_TOKENS(currentChunk + section) > config.maxChunkSize) {
        if (currentChunk) {
          chunks.push(currentChunk.trim());
        }
        currentChunk = section;
      } else {
        currentChunk += section;
      }
    }

    if (currentChunk.trim()) {
      chunks.push(currentChunk.trim());
    }
  }

  // 添加重叠上下文
  return chunks.map((chunk, index) => {
    if (index === 0) return chunk;

    // 添加前一个块的最后部分作为上下文
    const prevChunk = chunks[index - 1];
    const overlapText = prevChunk.slice(-config.overlapSize);
    return `[上文摘要: ${overlapText}...]\n\n${chunk}`;
  });
}

// ============================================================
// 5. 用户通知策略 (User Notification)
// ============================================================

export interface AINotification {
  type: 'info' | 'warning' | 'error' | 'limit';
  title: string;
  message: string;
  action?: {
    label: string;
    handler: () => void;
  };
  duration?: number; // 自动消失时间 (ms)
}

export const NOTIFICATION_TEMPLATES = {
  // 处理前通知
  BEFORE_PROCESS: {
    LARGE_DOCUMENT: (chunks: number): AINotification => ({
      type: 'info',
      title: '文档较长',
      message: `将分 ${chunks} 部分分析，预计需要 ${chunks * 5} 秒`,
      duration: 3000,
    }),

    NEAR_LIMIT: (percent: number): AINotification => ({
      type: 'warning',
      title: '接近使用限制',
      message: `今日已使用 ${percent}% AI 次数`,
      action: {
        label: '升级 PRO',
        handler: () => window.location.href = '/pricing',
      },
    }),

    OVER_LIMIT: (): AINotification => ({
      type: 'limit',
      title: '已达今日限制',
      message: 'Personal 版每日 20 次 AI 分析，升级 PRO 无限使用',
      action: {
        label: '升级 PRO',
        handler: () => window.location.href = '/pricing',
      },
    }),
  },

  // 处理中通知
  DURING_PROCESS: {
    CHUNKED_PROGRESS: (current: number, total: number): AINotification => ({
      type: 'info',
      title: '正在分析',
      message: `处理中 ${current}/${total} 部分...`,
    }),
  },

  // 处理后通知
  AFTER_PROCESS: {
    PARTIAL_RESULT: (): AINotification => ({
      type: 'warning',
      title: '部分结果',
      message: '由于文档较长，部分区域可能需要单独分析',
    }),

    CHUNKED_COMPLETE: (chunks: number): AINotification => ({
      type: 'info',
      title: '分析完成',
      message: `已处理 ${chunks} 个部分，请检查各部分结果`,
    }),
  },
};

// ============================================================
// 6. 成本控制策略 (Cost Control)
// ============================================================

export const COST_CONTROL = {
  // 模型选择策略
  MODEL_SELECTION: {
    // 简单任务用便宜模型
    simple: {
      tasks: ['grammar', 'spelling', 'formatting'],
      model: 'gpt-3.5-turbo',
      costPer1kTokens: 0.002,
    },
    // 复杂任务用强模型
    complex: {
      tasks: ['structure', 'logic', 'generate', 'rewrite'],
      model: 'gpt-4o-mini',
      costPer1kTokens: 0.01,
    },
    // 高级任务 (仅 Pro/Team)
    advanced: {
      tasks: ['full_analysis', 'long_generate'],
      model: 'gpt-4o',
      costPer1kTokens: 0.03,
    },
  },

  // 缓存策略
  CACHE: {
    enabled: true,
    ttl: 24 * 60 * 60 * 1000, // 24 小时
    keyStrategy: 'content_hash', // 内容哈希作为 key
    maxSize: 1000, // 最多缓存 1000 条结果
  },

  // 防抖策略 (避免频繁调用)
  DEBOUNCE: {
    autoAnalysis: 3000,  // 停止输入 3 秒后自动分析
    manualAction: 500,   // 手动操作防抖
  },

  // 批量处理优化
  BATCH: {
    enabled: true,
    maxWaitTime: 1000,   // 最多等待 1 秒收集请求
    maxBatchSize: 5,     // 最多合并 5 个请求
  },
};

// ============================================================
// 7. 空闲状态策略 (Idle Strategy)
// ============================================================

export const IDLE_STRATEGY = {
  // 用户活跃检测
  ACTIVITY_DETECTION: {
    idleThreshold: 30000,      // 30 秒无操作视为空闲
    events: ['keydown', 'mousemove', 'scroll', 'focus'],
  },

  // 空闲时行为
  WHEN_IDLE: {
    pauseAutoAnalysis: true,   // 暂停自动分析
    cancelPendingRequests: false, // 不取消进行中的请求
    reducePriority: true,      // 降低队列优先级
  },

  // 恢复活跃时
  WHEN_ACTIVE: {
    resumeAutoAnalysis: true,
    delayBeforeResume: 1000,   // 恢复后等待 1 秒再分析
  },

  // 页面不可见时
  WHEN_HIDDEN: {
    pauseAll: true,            // 暂停所有 AI 操作
    saveState: true,           // 保存当前状态
  },
};

// ============================================================
// 8. 错误处理策略 (Error Handling)
// ============================================================

export const ERROR_HANDLING = {
  // 重试策略
  RETRY: {
    maxRetries: 3,
    backoffMultiplier: 2,      // 指数退避
    initialDelay: 1000,        // 初始延迟 1 秒
    retryableErrors: [
      'RATE_LIMIT',
      'TIMEOUT',
      'NETWORK_ERROR',
      'SERVER_ERROR',
    ],
    nonRetryableErrors: [
      'INVALID_INPUT',
      'CONTENT_POLICY',
      'QUOTA_EXCEEDED',
    ],
  },

  // 降级策略
  FALLBACK: {
    // AI 服务不可用时
    serviceUnavailable: {
      action: 'local_check',   // 使用本地基础检查
      message: 'AI 服务暂时不可用，已启用基础检查',
    },
    // 超时时
    timeout: {
      action: 'partial_result', // 返回部分结果
      message: '处理超时，已返回部分结果',
    },
  },

  // 用户友好错误消息
  USER_MESSAGES: {
    RATE_LIMIT: '请求过于频繁，请稍后再试',
    TIMEOUT: '处理超时，请重试或缩短文档',
    NETWORK_ERROR: '网络连接失败，请检查网络',
    SERVER_ERROR: '服务器繁忙，请稍后再试',
    INVALID_INPUT: '输入内容无效，请检查后重试',
    CONTENT_POLICY: '内容无法处理，请修改后重试',
    QUOTA_EXCEEDED: '已达使用限制，请升级账户',
    UNKNOWN: '发生未知错误，请重试',
  },
};

// ============================================================
// 9. 请求队列管理 (Queue Management)
// ============================================================

interface QueueItem {
  id: string;
  priority: 'low' | 'normal' | 'high';
  userTier: 'personal' | 'pro' | 'team';
  operation: string;
  createdAt: number;
  estimatedTokens: number;
}

export class AIRequestQueue {
  private queue: QueueItem[] = [];
  private processing: boolean = false;
  private maxConcurrent: number = 3;
  private currentCount: number = 0;

  add(item: Omit<QueueItem, 'createdAt'>): string {
    const queueItem: QueueItem = {
      ...item,
      createdAt: Date.now(),
    };

    // 按优先级插入
    const insertIndex = this.queue.findIndex(
      existing => this.getPriorityValue(existing.priority) < this.getPriorityValue(item.priority)
    );

    if (insertIndex === -1) {
      this.queue.push(queueItem);
    } else {
      this.queue.splice(insertIndex, 0, queueItem);
    }

    this.process();
    return queueItem.id;
  }

  private getPriorityValue(priority: string): number {
    return { low: 1, normal: 2, high: 3 }[priority] || 1;
  }

  private async process(): Promise<void> {
    if (this.processing || this.currentCount >= this.maxConcurrent) return;

    const item = this.queue.shift();
    if (!item) return;

    this.currentCount++;

    try {
      // 处理请求...
    } finally {
      this.currentCount--;
      this.process(); // 继续处理下一个
    }
  }

  getPosition(id: string): number {
    return this.queue.findIndex(item => item.id === id);
  }

  cancel(id: string): boolean {
    const index = this.queue.findIndex(item => item.id === id);
    if (index > -1) {
      this.queue.splice(index, 1);
      return true;
    }
    return false;
  }
}

// ============================================================
// 10. 完整 AI 处理流程 (Full Processing Pipeline)
// ============================================================

export interface AIProcessResult {
  success: boolean;
  data?: any;
  error?: string;
  metadata: {
    tokensUsed: number;
    processingTime: number;
    model: string;
    cached: boolean;
    chunked: boolean;
  };
}

export async function processAIRequest(
  content: string,
  operation: 'analyze' | 'generate' | 'transform',
  userTier: 'personal' | 'pro' | 'team',
  options: Record<string, any> = {}
): Promise<AIProcessResult> {
  const startTime = Date.now();

  // Step 1: 预检查
  const preflight = preflightCheck(content, userTier, operation);

  if (!preflight.canProcess) {
    return {
      success: false,
      error: preflight.errorMessage,
      metadata: {
        tokensUsed: 0,
        processingTime: Date.now() - startTime,
        model: 'none',
        cached: false,
        chunked: false,
      },
    };
  }

  // Step 2: 通知用户 (如果需要)
  if (preflight.warningMessage) {
    // 发送通知
    logger.info('[AI Notification]', preflight.warningMessage);
  }

  // Step 3: 检查缓存
  const cacheKey = generateCacheKey(content, operation, options);
  const cached = await checkCache(cacheKey);
  if (cached) {
    return {
      success: true,
      data: cached,
      metadata: {
        tokensUsed: 0,
        processingTime: Date.now() - startTime,
        model: 'cache',
        cached: true,
        chunked: false,
      },
    };
  }

  // Step 4: 选择模型
  const model = selectModel(operation, preflight.estimatedTokens);

  // Step 5: 处理 (分块或完整)
  let result;
  if (preflight.strategy === 'chunked') {
    result = await processChunked(content, operation, model, preflight.chunks!);
  } else {
    result = await processFull(content, operation, model);
  }

  // Step 6: 缓存结果
  await saveCache(cacheKey, result);

  return {
    success: true,
    data: result,
    metadata: {
      tokensUsed: preflight.estimatedTokens,
      processingTime: Date.now() - startTime,
      model,
      cached: false,
      chunked: preflight.strategy === 'chunked',
    },
  };
}

// Helper functions (implementation stubs)
function generateCacheKey(content: string, operation: string, options: any): string {
  // 使用内容哈希 + 操作类型生成缓存键
  return `${hashContent(content)}_${operation}_${JSON.stringify(options)}`;
}

function hashContent(content: string): string {
  // 简单哈希实现
  let hash = 0;
  for (let i = 0; i < content.length; i++) {
    const char = content.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString(36);
}

async function checkCache(key: string): Promise<any | null> {
  // 检查缓存实现
  return null;
}

async function saveCache(key: string, data: any): Promise<void> {
  // 保存缓存实现
}

function selectModel(operation: string, tokens: number): string {
  // 根据操作和 token 数选择模型
  if (tokens < 1000 && ['grammar', 'spelling'].includes(operation)) {
    return COST_CONTROL.MODEL_SELECTION.simple.model;
  }
  if (tokens > 8000) {
    return COST_CONTROL.MODEL_SELECTION.advanced.model;
  }
  return COST_CONTROL.MODEL_SELECTION.complex.model;
}

async function processFull(content: string, operation: string, model: string): Promise<any> {
  // 完整处理实现
  return {};
}

async function processChunked(content: string, operation: string, model: string, chunks: number): Promise<any> {
  // 分块处理实现
  return {};
}

// ============================================================
// 导出配置汇总
// ============================================================

export const AI_CONFIG = {
  capabilities: AI_CAPABILITIES,
  tokenLimits: TOKEN_LIMITS,
  costControl: COST_CONTROL,
  idleStrategy: IDLE_STRATEGY,
  errorHandling: ERROR_HANDLING,
  notifications: NOTIFICATION_TEMPLATES,
};

export default AI_CONFIG;
