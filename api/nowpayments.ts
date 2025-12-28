/**
 * NOWPayments API Proxy & Webhook Handler
 * Vercel Serverless Function
 *
 * 处理加密货币支付的服务端逻辑
 * API Key 保存在服务端，不暴露给客户端
 */

import type { VercelRequest, VercelResponse } from '@vercel/node';
import crypto from 'crypto';

// ============================================
// Configuration (Server-side only)
// ============================================
const NOWPAYMENTS_API_KEY = process.env.NOWPAYMENTS_API_KEY || '';
const NOWPAYMENTS_IPN_SECRET = process.env.NOWPAYMENTS_IPN_SECRET || '';
const API_BASE_URL = 'https://api.nowpayments.io/v1';

// Product definitions
const PRODUCTS = {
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

// CORS headers
const ALLOWED_ORIGINS = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
  'https://vspec.app',
  'https://www.vspec.app',
  'https://vspec.vercel.app',
];

function setCorsHeaders(req: VercelRequest, res: VercelResponse) {
  const origin = req.headers.origin || '';
  if (ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

// ============================================
// NOWPayments API Helper
// ============================================
async function nowPaymentsRequest(
  endpoint: string,
  method: 'GET' | 'POST' = 'GET',
  body?: object
): Promise<any> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    headers: {
      'x-api-key': NOWPAYMENTS_API_KEY,
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'NOWPayments API error');
  }

  return response.json();
}

// ============================================
// Verify IPN Signature
// ============================================
function verifyIPNSignature(payload: string, signature: string): boolean {
  if (!NOWPAYMENTS_IPN_SECRET) return false;

  const hmac = crypto.createHmac('sha512', NOWPAYMENTS_IPN_SECRET);
  const digest = hmac.update(payload).digest('hex');

  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(digest)
  );
}

// ============================================
// Main Handler
// ============================================
export default async function handler(req: VercelRequest, res: VercelResponse) {
  setCorsHeaders(req, res);

  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { url } = req;
  const path = url?.split('?')[0]?.replace('/api/nowpayments', '') || '';

  try {
    // ============================================
    // Check API Status
    // ============================================
    if (path === '/status' && req.method === 'GET') {
      const status = await nowPaymentsRequest('/status');
      return res.status(200).json(status);
    }

    // ============================================
    // Get Available Currencies
    // ============================================
    if (path === '/currencies' && req.method === 'GET') {
      const currencies = await nowPaymentsRequest('/currencies');
      return res.status(200).json(currencies);
    }

    // ============================================
    // Get Estimated Price
    // ============================================
    if (path === '/estimate' && req.method === 'GET') {
      const { amount, currency_from, currency_to } = req.query;

      if (!amount || !currency_to) {
        return res.status(400).json({ error: 'amount and currency_to are required' });
      }

      const estimate = await nowPaymentsRequest(
        `/estimate?amount=${amount}&currency_from=${currency_from || 'usd'}&currency_to=${currency_to}`
      );

      return res.status(200).json(estimate);
    }

    // ============================================
    // Get Minimum Amount
    // ============================================
    if (path === '/min-amount' && req.method === 'GET') {
      const { currency_from, currency_to } = req.query;

      if (!currency_from) {
        return res.status(400).json({ error: 'currency_from is required' });
      }

      const minAmount = await nowPaymentsRequest(
        `/min-amount?currency_from=${currency_from}&currency_to=${currency_to || 'usd'}`
      );

      return res.status(200).json(minAmount);
    }

    // ============================================
    // Create Invoice (Checkout)
    // ============================================
    if (path === '/invoice' && req.method === 'POST') {
      const { productId, userId, email, payCurrency } = req.body;

      if (!productId) {
        return res.status(400).json({ error: 'productId is required' });
      }

      const product = PRODUCTS[productId as keyof typeof PRODUCTS];
      if (!product) {
        return res.status(400).json({ error: 'Invalid product' });
      }

      const orderId = `${productId}-${userId || 'guest'}-${Date.now()}`;
      const baseUrl = req.headers.origin || 'https://vspec.app';

      const invoice = await nowPaymentsRequest('/invoice', 'POST', {
        price_amount: product.price,
        price_currency: product.currency,
        pay_currency: payCurrency,
        order_id: orderId,
        order_description: `${product.name} - ${product.description}`,
        success_url: `${baseUrl}/dashboard?payment=success&order=${orderId}`,
        cancel_url: `${baseUrl}/pricing?payment=cancelled`,
        ipn_callback_url: `${baseUrl}/api/nowpayments/webhook`,
      });

      return res.status(200).json({
        invoice_url: invoice.invoice_url,
        payment_id: invoice.id,
        order_id: orderId,
      });
    }

    // ============================================
    // Get Payment Status
    // ============================================
    if (path.startsWith('/payment/') && req.method === 'GET') {
      const paymentId = path.replace('/payment/', '');

      if (!paymentId) {
        return res.status(400).json({ error: 'paymentId is required' });
      }

      const payment = await nowPaymentsRequest(`/payment/${paymentId}`);
      return res.status(200).json(payment);
    }

    // ============================================
    // Webhook Handler (IPN)
    // ============================================
    if (path === '/webhook' && req.method === 'POST') {
      const signature = req.headers['x-nowpayments-sig'] as string;
      const rawBody = JSON.stringify(req.body);

      // Verify signature in production
      if (process.env.NODE_ENV === 'production') {
        if (!signature || !verifyIPNSignature(rawBody, signature)) {
          console.error('Invalid IPN signature');
          return res.status(401).json({ error: 'Invalid signature' });
        }
      }

      const payment = req.body;
      const { payment_status, order_id, payment_id, actually_paid, pay_amount } = payment;

      console.log(`NOWPayments webhook: ${payment_status}`, {
        order_id,
        payment_id,
        actually_paid,
        pay_amount,
      });

      // Handle different payment statuses
      switch (payment_status) {
        case 'waiting':
          // 等待支付
          console.log(`Payment ${payment_id} waiting for funds`);
          break;

        case 'confirming':
          // 确认中 (区块链确认)
          console.log(`Payment ${payment_id} confirming on blockchain`);
          break;

        case 'confirmed':
          // 已确认，等待发送
          console.log(`Payment ${payment_id} confirmed`);
          break;

        case 'sending':
          // 正在发送到商家钱包
          console.log(`Payment ${payment_id} sending to merchant`);
          break;

        case 'finished':
          // 支付完成
          console.log(`Payment ${payment_id} finished successfully`);
          await handlePaymentSuccess({
            orderId: order_id,
            paymentId: payment_id,
            amount: actually_paid,
          });
          break;

        case 'partially_paid':
          // 部分支付
          console.log(`Payment ${payment_id} partially paid: ${actually_paid}/${pay_amount}`);
          break;

        case 'failed':
          // 支付失败
          console.log(`Payment ${payment_id} failed`);
          await handlePaymentFailed({ orderId: order_id, paymentId: payment_id });
          break;

        case 'refunded':
          // 已退款
          console.log(`Payment ${payment_id} refunded`);
          break;

        case 'expired':
          // 已过期
          console.log(`Payment ${payment_id} expired`);
          break;

        default:
          console.log(`Unknown payment status: ${payment_status}`);
      }

      return res.status(200).json({ received: true });
    }

    // ============================================
    // Get Products
    // ============================================
    if (path === '/products' && req.method === 'GET') {
      return res.status(200).json(PRODUCTS);
    }

    // Not found
    return res.status(404).json({ error: 'Not found' });

  } catch (error: any) {
    console.error('NOWPayments API error:', error);
    return res.status(500).json({ error: error.message || 'Internal error' });
  }
}

// ============================================
// Webhook Event Handlers
// ============================================

async function handlePaymentSuccess(data: {
  orderId: string;
  paymentId: string;
  amount: number;
}) {
  console.log('Payment success:', data);

  // TODO: 实现支付成功逻辑
  // 1. 解析 orderId 获取产品和用户信息
  // 2. 在数据库中记录支付
  // 3. 更新用户订阅状态
  // 4. 发送确认邮件

  // Example with Supabase:
  // const [productId, userId] = data.orderId.split('-');
  //
  // await supabase.from('payments').insert({
  //   nowpayments_id: data.paymentId,
  //   order_id: data.orderId,
  //   user_id: userId,
  //   amount: data.amount,
  //   status: 'completed',
  // });
  //
  // if (productId === 'lifetime') {
  //   await supabase.from('users').update({
  //     plan: 'pro',
  //     plan_type: 'lifetime',
  //   }).eq('id', userId);
  // } else if (productId === 'pro-annual') {
  //   const expiresAt = new Date();
  //   expiresAt.setFullYear(expiresAt.getFullYear() + 1);
  //   await supabase.from('users').update({
  //     plan: 'pro',
  //     plan_type: 'annual',
  //     plan_expires: expiresAt.toISOString(),
  //   }).eq('id', userId);
  // } else if (productId === 'pro-monthly') {
  //   const expiresAt = new Date();
  //   expiresAt.setMonth(expiresAt.getMonth() + 1);
  //   await supabase.from('users').update({
  //     plan: 'pro',
  //     plan_type: 'monthly',
  //     plan_expires: expiresAt.toISOString(),
  //   }).eq('id', userId);
  // }
}

async function handlePaymentFailed(data: {
  orderId: string;
  paymentId: string;
}) {
  console.log('Payment failed:', data);

  // TODO: 实现支付失败逻辑
  // 1. 记录失败的支付尝试
  // 2. 可选: 发送提醒邮件

  // Example:
  // await supabase.from('payments').insert({
  //   nowpayments_id: data.paymentId,
  //   order_id: data.orderId,
  //   status: 'failed',
  // });
}
