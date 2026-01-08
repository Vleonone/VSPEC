/**
 * useSubscription Hook
 * 管理用户订阅状态和 Tier 相关功能权限
 */

import { useState, useEffect, useCallback } from 'react';
import { TOKEN_LIMITS } from '../ai/AIStrategy';

// 订阅层级类型
export type SubscriptionTier = 'demo' | 'personal' | 'pro' | 'team';

// 订阅状态接口
export interface SubscriptionState {
  tier: SubscriptionTier;
  limits: {
    maxInputTokens: number;
    maxOutputTokens: number;
    dailyLimit: number;
    queuePriority: string;
  };
  usage: {
    dailyCount: number;
    lastReset: number;
  };
  expiresAt?: number; // Timestamp when subscription expires
  startedAt?: number; // Timestamp when subscription started
}

// 默认 Demo 限制 - 提高限制减少弹窗频率
const DEMO_LIMITS = {
  maxInputTokens: 4000,
  maxOutputTokens: 1000,
  dailyLimit: 20,
  queuePriority: 'normal',
};

const STORAGE_KEY = 'vspec_subscription';
const USAGE_KEY = 'vspec_ai_usage';

export function useSubscription() {
  const [subscription, setSubscription] = useState<SubscriptionState>(() => {
    // 从 localStorage 恢复状态
    const stored = localStorage.getItem(STORAGE_KEY);
    const usage = localStorage.getItem(USAGE_KEY);

    // 检查用户是否已登录/注册
    const vdidUser = localStorage.getItem('vdid_user');
    const authMethod = localStorage.getItem('auth_method');
    const isAuthenticated = !!vdidUser || !!authMethod;

    // 已登录用户默认为 personal 层级，未登录为 demo
    let tier: SubscriptionTier = isAuthenticated ? 'personal' : 'demo';
    let limits = isAuthenticated ? TOKEN_LIMITS.TIERS.personal : DEMO_LIMITS;

    if (stored) {
      try {
        const data = JSON.parse(stored);
        const storedTier = data.tier || 'demo';
        // 只有当存储的 tier 不是 demo 时才使用它（避免覆盖已认证用户的状态）
        // 或者用户未认证时使用存储的值
        if (!isAuthenticated || storedTier !== 'demo') {
          tier = storedTier;
          if (tier !== 'demo' && TOKEN_LIMITS.TIERS[tier as keyof typeof TOKEN_LIMITS.TIERS]) {
            limits = TOKEN_LIMITS.TIERS[tier as keyof typeof TOKEN_LIMITS.TIERS];
          }
        }
      } catch {
        // 使用默认值
      }
    }

    let usageData = { dailyCount: 0, lastReset: Date.now() };
    if (usage) {
      try {
        usageData = JSON.parse(usage);
        // 检查是否需要重置每日计数
        const now = Date.now();
        const oneDayMs = 24 * 60 * 60 * 1000;
        if (now - usageData.lastReset >= oneDayMs) {
          usageData = { dailyCount: 0, lastReset: now };
        }
      } catch {
        // 使用默认值
      }
    }

    return { tier, limits, usage: usageData };
  });

  // 持久化状态
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ tier: subscription.tier }));
    localStorage.setItem(USAGE_KEY, JSON.stringify(subscription.usage));
  }, [subscription]);

  // 检查是否可以使用 AI
  const canUseAI = useCallback((): { allowed: boolean; reason?: string } => {
    const { tier, limits, usage } = subscription;

    if (usage.dailyCount >= limits.dailyLimit) {
      if (tier === 'demo') {
        return {
          allowed: false,
          reason: `Demo 版每日限制 ${limits.dailyLimit} 次 AI 分析，请注册账户继续使用`
        };
      }
      if (tier === 'personal') {
        return {
          allowed: false,
          reason: `Personal 版每日限制 ${limits.dailyLimit} 次，升级 PRO 无限使用`
        };
      }
    }

    return { allowed: true };
  }, [subscription]);

  // 增加使用计数
  const incrementUsage = useCallback(() => {
    setSubscription(prev => ({
      ...prev,
      usage: {
        ...prev.usage,
        dailyCount: prev.usage.dailyCount + 1,
      },
    }));
  }, []);

  // 获取剩余次数
  const getRemainingCount = useCallback((): number => {
    const { limits, usage } = subscription;
    if (limits.dailyLimit === Infinity) return Infinity;
    return Math.max(0, limits.dailyLimit - usage.dailyCount);
  }, [subscription]);

  // 获取使用百分比
  const getUsagePercent = useCallback((): number => {
    const { limits, usage } = subscription;
    if (limits.dailyLimit === Infinity) return 0;
    return Math.round((usage.dailyCount / limits.dailyLimit) * 100);
  }, [subscription]);

  // 检查功能权限
  const hasFeature = useCallback((feature: string): boolean => {
    const { tier } = subscription;

    const featureMatrix: Record<string, SubscriptionTier[]> = {
      'batch_process': ['pro', 'team'],
      'export_pdf': ['personal', 'pro', 'team'],
      'export_all': ['pro', 'team'],
      'cloud_sync': ['personal', 'pro', 'team'],
      'team_collab': ['team'],
      'priority_queue': ['pro', 'team'],
      'advanced_ai': ['pro', 'team'],
      'unlimited_ai': ['pro', 'team'],
    };

    const allowedTiers = featureMatrix[feature];
    if (!allowedTiers) return true; // 未定义的功能默认允许

    return allowedTiers.includes(tier);
  }, [subscription]);

  // 升级订阅 (模拟)
  const upgradeTier = useCallback((newTier: SubscriptionTier, months: number = 1) => {
    const limits = newTier === 'demo'
      ? DEMO_LIMITS
      : TOKEN_LIMITS.TIERS[newTier as keyof typeof TOKEN_LIMITS.TIERS] || DEMO_LIMITS;

    const now = Date.now();
    const expiresAt = newTier === 'demo' ? undefined : now + (months * 30 * 24 * 60 * 60 * 1000);

    setSubscription(prev => ({
      ...prev,
      tier: newTier,
      limits,
      startedAt: newTier !== 'demo' ? now : undefined,
      expiresAt,
    }));
  }, []);

  // 获取到期日期字符串
  const getExpirationDate = useCallback((): string | null => {
    if (!subscription.expiresAt) return null;
    return new Date(subscription.expiresAt).toLocaleDateString();
  }, [subscription.expiresAt]);

  // 获取剩余天数
  const getDaysRemaining = useCallback((): number | null => {
    if (!subscription.expiresAt) return null;
    const remaining = subscription.expiresAt - Date.now();
    return Math.max(0, Math.ceil(remaining / (24 * 60 * 60 * 1000)));
  }, [subscription.expiresAt]);

  // 检查是否即将到期 (7天内)
  const isExpiringSoon = useCallback((): boolean => {
    const days = getDaysRemaining();
    return days !== null && days <= 7 && days > 0;
  }, [getDaysRemaining]);

  // 检查是否已过期
  const isExpired = useCallback((): boolean => {
    if (!subscription.expiresAt) return false;
    return Date.now() > subscription.expiresAt;
  }, [subscription.expiresAt]);

  return {
    // 状态
    tier: subscription.tier,
    limits: subscription.limits,
    usage: subscription.usage,
    expiresAt: subscription.expiresAt,
    startedAt: subscription.startedAt,

    // 计算属性
    isDemo: subscription.tier === 'demo',
    isPersonal: subscription.tier === 'personal',
    isPro: subscription.tier === 'pro' || subscription.tier === 'team',
    isTeam: subscription.tier === 'team',

    // 方法
    canUseAI,
    incrementUsage,
    getRemainingCount,
    getUsagePercent,
    hasFeature,
    upgradeTier,
    getExpirationDate,
    getDaysRemaining,
    isExpiringSoon,
    isExpired,
  };
}

export default useSubscription;
