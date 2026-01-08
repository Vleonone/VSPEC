/**
 * LemonSqueezy Payment Integration
 * 简单快速的支付集成 - 零审核即开即用
 */

import { logger } from './logger';

// ============================================
// Types
// ============================================
export interface LemonSqueezyCheckout {
  storeId: string;
  variantId: string;
  email?: string;
  customData?: Record<string, string>;
}

export interface LemonSqueezyProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  interval?: 'month' | 'year';
  variantId: string;
}

export interface LemonSqueezySubscription {
  id: string;
  status: 'active' | 'cancelled' | 'expired' | 'on_trial' | 'paused' | 'past_due';
  currentPeriodEnd: string;
  productId: string;
  variantId: string;
  customerEmail: string;
}

// ============================================
// Configuration
// ============================================
const LEMON_SQUEEZY_STORE_ID = import.meta.env.VITE_LEMONSQUEEZY_STORE_ID || '';

// Product Variant IDs - 在 LemonSqueezy Dashboard 创建产品后填入
export const PRODUCTS = {
  pro_monthly: {
    id: 'pro-monthly',
    name: 'VSPEC Pro',
    description: 'Monthly subscription',
    price: 29,
    interval: 'month' as const,
    variantId: import.meta.env.VITE_LEMONSQUEEZY_PRO_MONTHLY_VARIANT_ID || '',
  },
  pro_annual: {
    id: 'pro-annual',
    name: 'VSPEC Pro (Annual)',
    description: 'Annual subscription - Save 17%',
    price: 290,
    interval: 'year' as const,
    variantId: import.meta.env.VITE_LEMONSQUEEZY_PRO_ANNUAL_VARIANT_ID || '',
  },
  lifetime: {
    id: 'lifetime',
    name: 'VSPEC Lifetime',
    description: 'One-time payment, forever access',
    price: 499,
    variantId: import.meta.env.VITE_LEMONSQUEEZY_LIFETIME_VARIANT_ID || '',
  },
};

// ============================================
// Checkout Functions
// ============================================

/**
 * Generate LemonSqueezy checkout URL
 * 简单方式: 直接跳转到 LemonSqueezy 托管的结账页面
 */
export function getCheckoutUrl(
  product: keyof typeof PRODUCTS,
  options?: {
    email?: string;
    userId?: string;
    discountCode?: string;
  }
): string {
  const variant = PRODUCTS[product];
  if (!variant.variantId) {
    logger.warn(`LemonSqueezy variant ID not configured for ${product}`);
    return '#';
  }

  // LemonSqueezy Checkout URL format
  const baseUrl = `https://${LEMON_SQUEEZY_STORE_ID}.lemonsqueezy.com/checkout/buy/${variant.variantId}`;

  const params = new URLSearchParams();

  // Pre-fill email
  if (options?.email) {
    params.set('checkout[email]', options.email);
  }

  // Custom data (will be included in webhooks)
  if (options?.userId) {
    params.set('checkout[custom][user_id]', options.userId);
  }

  // Discount code
  if (options?.discountCode) {
    params.set('checkout[discount_code]', options.discountCode);
  }

  const queryString = params.toString();
  return queryString ? `${baseUrl}?${queryString}` : baseUrl;
}

/**
 * Open LemonSqueezy checkout overlay
 * 需要在页面加载 LemonSqueezy JS SDK
 */
export function openCheckoutOverlay(
  product: keyof typeof PRODUCTS,
  options?: {
    email?: string;
    userId?: string;
    discountCode?: string;
    onSuccess?: () => void;
  }
): void {
  const url = getCheckoutUrl(product, options);

  // 检查是否加载了 LemonSqueezy JS
  if (typeof window !== 'undefined' && (window as any).LemonSqueezy) {
    (window as any).LemonSqueezy.Url.Open(url);
  } else {
    // Fallback: 新窗口打开
    window.open(url, '_blank', 'width=500,height=800');
  }
}

/**
 * Initialize LemonSqueezy JS SDK
 * 在 App 入口调用一次
 */
export function initLemonSqueezy(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') {
      reject(new Error('LemonSqueezy can only be initialized in browser'));
      return;
    }

    // 检查是否已加载
    if ((window as any).LemonSqueezy) {
      resolve();
      return;
    }

    // 动态加载 LemonSqueezy JS
    const script = document.createElement('script');
    script.src = 'https://app.lemonsqueezy.com/js/lemon.js';
    script.defer = true;
    script.onload = () => {
      (window as any).LemonSqueezy?.Setup?.({
        eventHandler: (event: any) => {
          // 处理支付事件
          if (event.event === 'Checkout.Success') {
            logger.info('Payment successful:', event.data);
            // 可以触发自定义事件或回调
            window.dispatchEvent(new CustomEvent('lemonsqueezy:success', { detail: event.data }));
          }
        }
      });
      resolve();
    };
    script.onerror = () => reject(new Error('Failed to load LemonSqueezy JS'));

    document.head.appendChild(script);
  });
}

// ============================================
// API Functions (通过后端代理调用)
// ============================================

const API_ENDPOINT = import.meta.env.PROD
  ? '/api/lemonsqueezy'
  : 'http://localhost:3001/api/lemonsqueezy';

/**
 * Get subscription status for a user
 */
export async function getSubscription(userId: string): Promise<LemonSqueezySubscription | null> {
  try {
    const response = await fetch(`${API_ENDPOINT}/subscription?userId=${userId}`);
    if (!response.ok) {
      return null;
    }
    return await response.json();
  } catch (error) {
    logger.error('Failed to get subscription:', error);
    return null;
  }
}

/**
 * Cancel subscription
 */
export async function cancelSubscription(subscriptionId: string): Promise<boolean> {
  try {
    const response = await fetch(`${API_ENDPOINT}/cancel`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subscriptionId }),
    });
    return response.ok;
  } catch (error) {
    logger.error('Failed to cancel subscription:', error);
    return false;
  }
}

/**
 * Create customer portal link
 * 用户可以在这里管理订阅、查看发票等
 */
export async function getCustomerPortalUrl(customerId: string): Promise<string | null> {
  try {
    const response = await fetch(`${API_ENDPOINT}/portal?customerId=${customerId}`);
    if (!response.ok) {
      return null;
    }
    const data = await response.json();
    return data.url;
  } catch (error) {
    logger.error('Failed to get customer portal URL:', error);
    return null;
  }
}
