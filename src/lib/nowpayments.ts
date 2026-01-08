/**
 * NOWPayments Cryptocurrency Payment Integration
 * 支持多种加密货币支付 - BTC, ETH, USDT, etc.
 *
 * 注意: 所有 API 调用都通过服务端代理 (/api/nowpayments)
 * API Key 不会暴露在前端代码中
 */

import { logger } from './logger';

// ============================================
// Types
// ============================================
export interface NOWPaymentInvoice {
  invoice_url: string;
  payment_id: string;
  order_id: string;
}

export interface NOWPaymentStatus {
  payment_id: string;
  payment_status: 'waiting' | 'confirming' | 'confirmed' | 'sending' | 'partially_paid' | 'finished' | 'failed' | 'refunded' | 'expired';
  pay_address: string;
  price_amount: number;
  price_currency: string;
  pay_amount: number;
  actually_paid: number;
  pay_currency: string;
  order_id: string;
  order_description: string;
  purchase_id: string;
  created_at: string;
  updated_at: string;
}

export interface EstimatedPrice {
  estimated_amount: number;
  rate: number;
}

// ============================================
// Configuration
// ============================================
const API_BASE_URL = '/api/nowpayments';

// Product definitions (must match server-side)
export const PRODUCTS = {
  'pro-monthly': {
    id: 'pro-monthly',
    name: 'VSPEC Pro Monthly',
    description: 'Monthly subscription',
    price: 29,
    currency: 'USD',
  },
  'pro-annual': {
    id: 'pro-annual',
    name: 'VSPEC Pro Annual',
    description: 'Annual subscription - Save 17%',
    price: 290,
    currency: 'USD',
  },
  'lifetime': {
    id: 'lifetime',
    name: 'VSPEC Lifetime',
    description: 'One-time payment, forever access',
    price: 499,
    currency: 'USD',
  },
} as const;

export type ProductId = keyof typeof PRODUCTS;

// Supported cryptocurrencies
export const SUPPORTED_CRYPTOS = [
  { id: 'btc', name: 'Bitcoin', symbol: 'BTC', icon: '₿' },
  { id: 'eth', name: 'Ethereum', symbol: 'ETH', icon: 'Ξ' },
  { id: 'usdt', name: 'Tether', symbol: 'USDT', icon: '₮' },
  { id: 'usdc', name: 'USD Coin', symbol: 'USDC', icon: '$' },
  { id: 'ltc', name: 'Litecoin', symbol: 'LTC', icon: 'Ł' },
  { id: 'doge', name: 'Dogecoin', symbol: 'DOGE', icon: 'Ð' },
  { id: 'sol', name: 'Solana', symbol: 'SOL', icon: '◎' },
  { id: 'matic', name: 'Polygon', symbol: 'MATIC', icon: '⬡' },
];

// ============================================
// API Functions (via server proxy)
// ============================================

/**
 * Check API status
 */
export async function checkApiStatus(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/status`);
    const data = await response.json();
    return data.message === 'OK';
  } catch (error) {
    logger.error('NOWPayments API status check failed:', error);
    return false;
  }
}

/**
 * Get available currencies
 */
export async function getAvailableCurrencies(): Promise<string[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/currencies`);
    const data = await response.json();
    return data.currencies || [];
  } catch (error) {
    logger.error('Failed to get currencies:', error);
    return [];
  }
}

/**
 * Get minimum payment amount for a currency
 */
export async function getMinimumAmount(
  currencyFrom: string,
  currencyTo: string = 'usd'
): Promise<number> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/min-amount?currency_from=${currencyFrom}&currency_to=${currencyTo}`
    );
    const data = await response.json();
    return data.min_amount || 0;
  } catch (error) {
    logger.error('Failed to get minimum amount:', error);
    return 0;
  }
}

/**
 * Get estimated price in cryptocurrency
 */
export async function getEstimatedPrice(
  amount: number,
  currencyFrom: string = 'usd',
  currencyTo: string
): Promise<EstimatedPrice | null> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/estimate?amount=${amount}&currency_from=${currencyFrom}&currency_to=${currencyTo}`
    );
    const data = await response.json();
    return {
      estimated_amount: data.estimated_amount,
      rate: amount / data.estimated_amount,
    };
  } catch (error) {
    logger.error('Failed to get estimated price:', error);
    return null;
  }
}

/**
 * Create a payment invoice
 */
export async function createInvoice(
  productId: ProductId,
  options?: {
    userId?: string;
    email?: string;
    payCurrency?: string;
  }
): Promise<NOWPaymentInvoice | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/invoice`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        productId,
        userId: options?.userId,
        email: options?.email,
        payCurrency: options?.payCurrency,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      logger.error('Invoice creation failed:', error);
      return null;
    }

    return await response.json();
  } catch (error) {
    logger.error('Failed to create invoice:', error);
    return null;
  }
}

/**
 * Get payment status
 */
export async function getPaymentStatus(paymentId: string): Promise<NOWPaymentStatus | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/payment/${paymentId}`);

    if (!response.ok) {
      return null;
    }

    return await response.json();
  } catch (error) {
    logger.error('Failed to get payment status:', error);
    return null;
  }
}

// ============================================
// Checkout Functions
// ============================================

/**
 * Open NOWPayments checkout for a product
 */
export async function openCryptoCheckout(
  productId: ProductId,
  options?: {
    userId?: string;
    email?: string;
    preferredCrypto?: string;
  }
): Promise<string | null> {
  const invoice = await createInvoice(productId, {
    userId: options?.userId,
    email: options?.email,
    payCurrency: options?.preferredCrypto,
  });

  if (invoice?.invoice_url) {
    // Open in new window
    window.open(invoice.invoice_url, '_blank', 'width=600,height=800');
    return invoice.invoice_url;
  }

  return null;
}

/**
 * Get checkout URL without opening
 */
export async function getCheckoutUrl(
  productId: ProductId,
  options?: {
    userId?: string;
    preferredCrypto?: string;
  }
): Promise<string | null> {
  const invoice = await createInvoice(productId, {
    userId: options?.userId,
    payCurrency: options?.preferredCrypto,
  });

  return invoice?.invoice_url || null;
}

// ============================================
// Utility Functions
// ============================================

/**
 * Format crypto amount with appropriate decimals
 */
export function formatCryptoAmount(amount: number, currency: string): string {
  const decimals = ['btc', 'eth'].includes(currency.toLowerCase()) ? 8 : 2;
  return amount.toFixed(decimals);
}

/**
 * Check if NOWPayments is available
 * (Always true now since we use server-side API)
 */
export function isConfigured(): boolean {
  return true;
}

/**
 * Get product by ID
 */
export function getProduct(productId: ProductId) {
  return PRODUCTS[productId];
}

/**
 * Get all products
 */
export function getAllProducts() {
  return Object.values(PRODUCTS);
}
