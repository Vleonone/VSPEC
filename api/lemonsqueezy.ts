/**
 * LemonSqueezy API Proxy & Webhook Handler
 * Vercel Serverless Function
 */

import type { VercelRequest, VercelResponse } from '@vercel/node';
import crypto from 'crypto';

// LemonSqueezy API configuration
const LEMON_SQUEEZY_API_KEY = process.env.LEMONSQUEEZY_API_KEY || '';
const LEMON_SQUEEZY_WEBHOOK_SECRET = process.env.LEMONSQUEEZY_WEBHOOK_SECRET || '';
const LEMON_SQUEEZY_API_URL = 'https://api.lemonsqueezy.com/v1';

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

// Verify LemonSqueezy webhook signature
function verifyWebhookSignature(payload: string, signature: string): boolean {
  if (!LEMON_SQUEEZY_WEBHOOK_SECRET) return false;

  const hmac = crypto.createHmac('sha256', LEMON_SQUEEZY_WEBHOOK_SECRET);
  const digest = hmac.update(payload).digest('hex');

  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(digest)
  );
}

// LemonSqueezy API helper
async function lemonSqueezyRequest(
  endpoint: string,
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE' = 'GET',
  body?: object
): Promise<any> {
  const response = await fetch(`${LEMON_SQUEEZY_API_URL}${endpoint}`, {
    method,
    headers: {
      'Authorization': `Bearer ${LEMON_SQUEEZY_API_KEY}`,
      'Accept': 'application/vnd.api+json',
      'Content-Type': 'application/vnd.api+json',
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.errors?.[0]?.detail || 'LemonSqueezy API error');
  }

  return response.json();
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  setCorsHeaders(req, res);

  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { url } = req;
  const path = url?.split('?')[0]?.replace('/api/lemonsqueezy', '') || '';

  try {
    // ============================================
    // Webhook Handler
    // ============================================
    if (path === '/webhook' && req.method === 'POST') {
      const signature = req.headers['x-signature'] as string;
      const rawBody = JSON.stringify(req.body);

      // Verify signature in production
      if (process.env.NODE_ENV === 'production') {
        if (!signature || !verifyWebhookSignature(rawBody, signature)) {
          return res.status(401).json({ error: 'Invalid signature' });
        }
      }

      const event = req.body;
      const eventName = event.meta?.event_name;
      const data = event.data?.attributes;

      console.log(`LemonSqueezy webhook: ${eventName}`, data);

      // Handle different events
      switch (eventName) {
        case 'order_created':
          // 订单创建 - 用户完成支付
          await handleOrderCreated({
            orderId: event.data.id,
            email: data.user_email,
            userId: data.custom_data?.user_id,
            productId: data.first_order_item?.product_id,
            variantId: data.first_order_item?.variant_id,
            total: data.total,
            status: data.status,
          });
          break;

        case 'subscription_created':
          // 订阅创建
          await handleSubscriptionCreated({
            subscriptionId: event.data.id,
            customerId: data.customer_id,
            email: data.user_email,
            userId: data.custom_data?.user_id,
            productId: data.product_id,
            variantId: data.variant_id,
            status: data.status,
            endsAt: data.ends_at,
          });
          break;

        case 'subscription_updated':
          // 订阅更新 (续费、更改计划等)
          await handleSubscriptionUpdated({
            subscriptionId: event.data.id,
            status: data.status,
            endsAt: data.ends_at,
          });
          break;

        case 'subscription_cancelled':
          // 订阅取消
          await handleSubscriptionCancelled({
            subscriptionId: event.data.id,
            endsAt: data.ends_at,
          });
          break;

        case 'subscription_payment_success':
          // 订阅续费成功
          await handlePaymentSuccess({
            subscriptionId: event.data.id,
            customerId: data.customer_id,
          });
          break;

        case 'subscription_payment_failed':
          // 订阅续费失败
          await handlePaymentFailed({
            subscriptionId: event.data.id,
            customerId: data.customer_id,
          });
          break;

        default:
          console.log(`Unhandled event: ${eventName}`);
      }

      return res.status(200).json({ received: true });
    }

    // ============================================
    // Get Subscription
    // ============================================
    if (path === '/subscription' && req.method === 'GET') {
      const { userId } = req.query;

      if (!userId) {
        return res.status(400).json({ error: 'userId is required' });
      }

      // TODO: 从数据库查询用户的订阅信息
      // const subscription = await db.subscriptions.findByUserId(userId);

      // 临时返回 mock 数据
      return res.status(200).json({
        id: 'sub_mock',
        status: 'active',
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        productId: 'pro',
        variantId: 'monthly',
        customerEmail: 'user@example.com',
      });
    }

    // ============================================
    // Cancel Subscription
    // ============================================
    if (path === '/cancel' && req.method === 'POST') {
      const { subscriptionId } = req.body;

      if (!subscriptionId) {
        return res.status(400).json({ error: 'subscriptionId is required' });
      }

      // Cancel via LemonSqueezy API
      await lemonSqueezyRequest(`/subscriptions/${subscriptionId}`, 'DELETE');

      return res.status(200).json({ success: true });
    }

    // ============================================
    // Get Customer Portal URL
    // ============================================
    if (path === '/portal' && req.method === 'GET') {
      const { customerId } = req.query;

      if (!customerId) {
        return res.status(400).json({ error: 'customerId is required' });
      }

      // Get customer portal URL from LemonSqueezy
      const customer = await lemonSqueezyRequest(`/customers/${customerId}`);
      const portalUrl = customer.data?.attributes?.urls?.customer_portal;

      if (!portalUrl) {
        return res.status(404).json({ error: 'Customer portal not available' });
      }

      return res.status(200).json({ url: portalUrl });
    }

    // ============================================
    // Create Checkout Session (API方式)
    // ============================================
    if (path === '/checkout' && req.method === 'POST') {
      const { variantId, email, userId, discountCode } = req.body;

      if (!variantId) {
        return res.status(400).json({ error: 'variantId is required' });
      }

      const storeId = process.env.LEMONSQUEEZY_STORE_ID;

      const checkoutData: any = {
        data: {
          type: 'checkouts',
          attributes: {
            checkout_data: {
              email,
              custom: userId ? { user_id: userId } : undefined,
              discount_code: discountCode,
            },
          },
          relationships: {
            store: { data: { type: 'stores', id: storeId } },
            variant: { data: { type: 'variants', id: variantId } },
          },
        },
      };

      const checkout = await lemonSqueezyRequest('/checkouts', 'POST', checkoutData);
      const checkoutUrl = checkout.data?.attributes?.url;

      return res.status(200).json({ url: checkoutUrl });
    }

    // Not found
    return res.status(404).json({ error: 'Not found' });

  } catch (error: any) {
    console.error('LemonSqueezy API error:', error);
    return res.status(500).json({ error: error.message || 'Internal error' });
  }
}

// ============================================
// Webhook Event Handlers
// ============================================

async function handleOrderCreated(data: {
  orderId: string;
  email: string;
  userId?: string;
  productId: string;
  variantId: string;
  total: number;
  status: string;
}) {
  console.log('Order created:', data);

  // TODO: 实现订单处理逻辑
  // 1. 在数据库中创建订单记录
  // 2. 如果是一次性付款 (Lifetime), 直接激活用户Pro权限
  // 3. 发送确认邮件

  // Example with Supabase:
  // await supabase.from('orders').insert({
  //   lemon_order_id: data.orderId,
  //   user_id: data.userId,
  //   email: data.email,
  //   product_id: data.productId,
  //   variant_id: data.variantId,
  //   total: data.total,
  //   status: data.status,
  // });

  // if (data.productId === 'lifetime') {
  //   await supabase.from('users').update({ plan: 'pro', plan_expires: null }).eq('id', data.userId);
  // }
}

async function handleSubscriptionCreated(data: {
  subscriptionId: string;
  customerId: string;
  email: string;
  userId?: string;
  productId: string;
  variantId: string;
  status: string;
  endsAt?: string;
}) {
  console.log('Subscription created:', data);

  // TODO: 实现订阅创建逻辑
  // 1. 在数据库中创建订阅记录
  // 2. 更新用户的 plan 状态
  // 3. 发送欢迎邮件

  // Example:
  // await supabase.from('subscriptions').insert({
  //   lemon_subscription_id: data.subscriptionId,
  //   lemon_customer_id: data.customerId,
  //   user_id: data.userId,
  //   email: data.email,
  //   product_id: data.productId,
  //   variant_id: data.variantId,
  //   status: data.status,
  //   current_period_end: data.endsAt,
  // });

  // await supabase.from('users').update({ plan: 'pro' }).eq('id', data.userId);
}

async function handleSubscriptionUpdated(data: {
  subscriptionId: string;
  status: string;
  endsAt?: string;
}) {
  console.log('Subscription updated:', data);

  // TODO: 更新订阅状态
  // await supabase.from('subscriptions').update({
  //   status: data.status,
  //   current_period_end: data.endsAt,
  // }).eq('lemon_subscription_id', data.subscriptionId);
}

async function handleSubscriptionCancelled(data: {
  subscriptionId: string;
  endsAt?: string;
}) {
  console.log('Subscription cancelled:', data);

  // TODO: 处理订阅取消
  // 注意: 订阅取消后用户仍可使用到 endsAt 日期
  // await supabase.from('subscriptions').update({
  //   status: 'cancelled',
  //   current_period_end: data.endsAt,
  // }).eq('lemon_subscription_id', data.subscriptionId);
}

async function handlePaymentSuccess(data: {
  subscriptionId: string;
  customerId: string;
}) {
  console.log('Payment success:', data);

  // TODO: 续费成功处理
  // 通常 LemonSqueezy 会自动更新订阅状态
  // 这里可以发送续费成功通知邮件
}

async function handlePaymentFailed(data: {
  subscriptionId: string;
  customerId: string;
}) {
  console.log('Payment failed:', data);

  // TODO: 续费失败处理
  // 1. 发送提醒邮件
  // 2. 可以显示应用内提示
  // 注意: LemonSqueezy 会自动重试收款
}
