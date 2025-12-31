import { supabase } from '../../lib/supabase';

/**
 * 🔐 安全登出工具函数
 * 强制清理所有与项目相关的敏感数据，防止隐私残留
 */
export const clearAllUserData = async (): Promise<number> => {
  // 1. 定义需要清理的敏感 Key 前缀 (覆盖两种命名风格，以及常用的 Zustand store)
  const SENSITIVE_PREFIXES = [
    'auth_', 'auth-',
    'vdid_', 'vdid-',
    'vspec_', 'vspec-',
    'user_', 'user-',
    'workspace-',
    'document-',
    'ai-',
    'template-',
    'sb-', // Supabase 默认有时候会用 sb- 开头
  ];

  // 2. 清理 localStorage
  const localKeysToRemove: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && SENSITIVE_PREFIXES.some(prefix => key.startsWith(prefix))) {
      localKeysToRemove.push(key);
    }
  }
  localKeysToRemove.forEach(key => localStorage.removeItem(key));

  // 3. 清理 sessionStorage (敏感的临时数据常驻留在此)
  const sessionKeysToRemove: string[] = [];
  for (let i = 0; i < sessionStorage.length; i++) {
    const key = sessionStorage.key(i);
    if (key && SENSITIVE_PREFIXES.some(prefix => key.startsWith(prefix))) {
      sessionKeysToRemove.push(key);
    }
  }
  sessionKeysToRemove.forEach(key => sessionStorage.removeItem(key));

  // 4. 清理 Supabase session (服务端/Edge状态)
  try {
    await supabase.auth.signOut();
  } catch (error) {
    // 静默失败，通常是因为 session 已经过期或网络问题，不影响本地清理
    if (import.meta.env.DEV) console.warn('[Security] Supabase signOut warning:', error);
  }

  const totalCleared = localKeysToRemove.length + sessionKeysToRemove.length;

  // 仅在开发环境打印日志
  if (import.meta.env.DEV) {
    console.log(`[Security] Cleared ${totalCleared} sensitive keys (Local + Session).`);
  }

  return totalCleared;
};
