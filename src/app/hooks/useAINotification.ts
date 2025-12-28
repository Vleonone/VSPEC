/**
 * useAINotification Hook
 * 统一管理 AI 相关通知和消息
 */

import { useState, useCallback, useRef } from 'react';
import { NOTIFICATION_TEMPLATES, PreflightResult, AINotification } from '../ai/AIStrategy';

// 通知队列项
interface NotificationQueueItem extends AINotification {
  id: string;
  createdAt: number;
}

// 通知配置
const DEFAULT_DURATION = 5000; // 5 秒
const MAX_NOTIFICATIONS = 3; // 最多同时显示 3 个

export function useAINotification() {
  const [notifications, setNotifications] = useState<NotificationQueueItem[]>([]);
  const idCounter = useRef(0);

  // 生成唯一 ID
  const generateId = useCallback(() => {
    idCounter.current += 1;
    return `ai-notification-${idCounter.current}-${Date.now()}`;
  }, []);

  // 添加通知
  const addNotification = useCallback((notification: AINotification) => {
    const id = generateId();
    const item: NotificationQueueItem = {
      ...notification,
      id,
      createdAt: Date.now(),
    };

    setNotifications(prev => {
      // 限制通知数量
      const updated = [...prev, item].slice(-MAX_NOTIFICATIONS);
      return updated;
    });

    // 自动移除
    const duration = notification.duration || DEFAULT_DURATION;
    if (duration > 0) {
      setTimeout(() => {
        removeNotification(id);
      }, duration);
    }

    return id;
  }, [generateId]);

  // 移除通知
  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  // 清空所有通知
  const clearAll = useCallback(() => {
    setNotifications([]);
  }, []);

  // ============================================================
  // Preflight 相关通知
  // ============================================================

  // 显示 Preflight 检查结果通知
  const showPreflightNotification = useCallback((preflight: PreflightResult) => {
    // 分块处理通知
    if (preflight.strategy === 'chunked' && preflight.chunks) {
      const notification = NOTIFICATION_TEMPLATES.BEFORE_PROCESS.LARGE_DOCUMENT(preflight.chunks);
      return addNotification(notification);
    }

    // 警告消息
    if (preflight.warningMessage) {
      return addNotification({
        type: 'warning',
        title: '处理提示',
        message: preflight.warningMessage,
        duration: 5000,
      });
    }

    // 错误消息
    if (preflight.errorMessage) {
      return addNotification({
        type: 'error',
        title: '无法处理',
        message: preflight.errorMessage,
        action: {
          label: '升级 PRO',
          handler: () => window.location.href = '/pricing',
        },
      });
    }

    return null;
  }, [addNotification]);

  // ============================================================
  // 使用限制相关通知
  // ============================================================

  // 显示使用限制警告
  const showLimitWarning = useCallback((usage: number, limit: number) => {
    const percent = Math.round((usage / limit) * 100);

    if (percent >= 100) {
      const notification = NOTIFICATION_TEMPLATES.BEFORE_PROCESS.OVER_LIMIT();
      return addNotification(notification);
    }

    if (percent >= 80) {
      const notification = NOTIFICATION_TEMPLATES.BEFORE_PROCESS.NEAR_LIMIT(percent);
      return addNotification(notification);
    }

    return null;
  }, [addNotification]);

  // ============================================================
  // 处理进度通知
  // ============================================================

  // 显示分块处理进度
  const showChunkedProgress = useCallback((current: number, total: number) => {
    const notification = NOTIFICATION_TEMPLATES.DURING_PROCESS.CHUNKED_PROGRESS(current, total);
    return addNotification({
      ...notification,
      duration: 0, // 进度通知不自动消失
    });
  }, [addNotification]);

  // 显示处理完成
  const showProcessComplete = useCallback((chunked: boolean, chunks?: number) => {
    if (chunked && chunks) {
      const notification = NOTIFICATION_TEMPLATES.AFTER_PROCESS.CHUNKED_COMPLETE(chunks);
      return addNotification(notification);
    }

    return addNotification({
      type: 'info',
      title: '分析完成',
      message: '文档分析已完成',
      duration: 3000,
    });
  }, [addNotification]);

  // ============================================================
  // 错误处理通知
  // ============================================================

  // 显示错误通知
  const showError = useCallback((error: string, retryable: boolean = false) => {
    return addNotification({
      type: 'error',
      title: '处理失败',
      message: error,
      action: retryable ? {
        label: '重试',
        handler: () => {}, // 由调用方覆盖
      } : undefined,
      duration: retryable ? 0 : 5000,
    });
  }, [addNotification]);

  // 显示成功通知
  const showSuccess = useCallback((message: string) => {
    return addNotification({
      type: 'info',
      title: '成功',
      message,
      duration: 3000,
    });
  }, [addNotification]);

  // ============================================================
  // 升级提示
  // ============================================================

  // 显示升级提示
  const showUpgradePrompt = useCallback((reason: string) => {
    const messages: Record<string, { title: string; message: string }> = {
      'document_too_large': {
        title: '文档超出限制',
        message: '当前文档过长，升级 PRO 可处理 4 倍长度的文档',
      },
      'daily_limit': {
        title: '已达今日限制',
        message: 'Personal 版每日 20 次 AI 分析，升级 PRO 无限使用',
      },
      'feature_locked': {
        title: '功能受限',
        message: '此功能仅限 PRO 用户使用',
      },
      'batch_blocked': {
        title: '批量处理',
        message: '批量文档处理仅限 PRO 用户',
      },
      'export_blocked': {
        title: '导出受限',
        message: '高级导出功能仅限 PRO 用户',
      },
    };

    const config = messages[reason] || {
      title: '升级 PRO',
      message: '解锁更多高级功能',
    };

    return addNotification({
      type: 'limit',
      title: config.title,
      message: config.message,
      action: {
        label: '升级 PRO',
        handler: () => window.location.href = '/pricing',
      },
      duration: 0, // 不自动消失
    });
  }, [addNotification]);

  return {
    // 当前通知列表
    notifications,

    // 基础方法
    addNotification,
    removeNotification,
    clearAll,

    // Preflight 相关
    showPreflightNotification,

    // 使用限制相关
    showLimitWarning,

    // 处理进度相关
    showChunkedProgress,
    showProcessComplete,

    // 错误/成功
    showError,
    showSuccess,

    // 升级提示
    showUpgradePrompt,
  };
}

export default useAINotification;
