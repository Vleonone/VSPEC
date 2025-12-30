/**
 * Payment Integration Component - Cryptocurrency + Traditional Payment
 * Recommended: NOWPayments (Crypto) + Stripe (Card)
 */

import { useState } from 'react';
import { CreditCard, Wallet, Check, ExternalLink, Loader2 } from 'lucide-react';
import { logger } from '../../lib/logger';
import type { ReactElement } from 'react';

interface PaymentMethod {
  id: string;
  name: string;
  type: 'crypto' | 'card';
  provider: string;
  icon: ReactElement;
  setupTime: string;
  fees: string;
  apiDocs: string;
}

export default function PaymentIntegration() {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const paymentMethods: PaymentMethod[] = [
    {
      id: 'nowpayments',
      name: 'NOWPayments',
      type: 'crypto',
      provider: 'https://nowpayments.io',
      icon: <Wallet className="w-6 h-6" />,
      setupTime: '5 minutes',
      fees: '0.5% + network fee',
      apiDocs: 'https://documenter.getpostman.com/view/7907941/S1a32n38',
    },
    {
      id: 'stripe',
      name: 'Stripe',
      type: 'card',
      provider: 'https://stripe.com',
      icon: <CreditCard className="w-6 h-6" />,
      setupTime: '10 minutes (requires review)',
      fees: '2.9% + $0.30',
      apiDocs: 'https://stripe.com/docs/api',
    },
    {
      id: 'lemonsqueezy',
      name: 'Lemon Squeezy',
      type: 'card',
      provider: 'https://lemonsqueezy.com',
      icon: <CreditCard className="w-6 h-6" />,
      setupTime: 'Instant activation',
      fees: '5% + transaction fee',
      apiDocs: 'https://docs.lemonsqueezy.com',
    },
  ];

  const handlePayment = async (methodId: string) => {
    setSelectedMethod(methodId);
    setIsProcessing(true);

    // Simulate payment flow
    await new Promise(resolve => setTimeout(resolve, 2000));

    if (methodId === 'nowpayments') {
      // NOWPayments integration example
      logger.debug('NOWPayments API call example:');
      logger.debug(`
POST https://api.nowpayments.io/v1/payment
Headers:
  x-api-key: YOUR_API_KEY
Body:
{
  "price_amount": 29,
  "price_currency": "usd",
  "pay_currency": "btc",
  "order_id": "VSPEC-PRO-001",
  "order_description": "VSPEC Pro Monthly"
}
      `);
    } else if (methodId === 'stripe') {
      // Stripe integration example
      logger.debug('Stripe API call example:');
      logger.debug(`
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const session = await stripe.checkout.sessions.create({
  line_items: [{
    price: 'price_XXXXX', // Pro plan price ID
    quantity: 1,
  }],
  mode: 'subscription',
  success_url: 'https://vspec.app/success',
  cancel_url: 'https://vspec.app/pricing',
});
      `);
    }

    setIsProcessing(false);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
        Payment Integration Recommendations
      </h2>

      {/* Recommendation Cards */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {paymentMethods.map(method => (
          <div
            key={method.id}
            onClick={() => handlePayment(method.id)}
            className="p-6 border rounded-xl cursor-pointer hover:border-[#6C63FF] transition-all"
            style={{
              background: selectedMethod === method.id ? 'rgba(124, 133, 237, 0.05)' : 'white',
              borderColor: selectedMethod === method.id ? '#6C63FF' : '#E5E7EB',
            }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className="p-3 rounded-lg"
                  style={{
                    background:
                      method.type === 'crypto'
                        ? 'rgba(124, 133, 237, 0.1)'
                        : 'rgba(16, 185, 129, 0.1)',
                  }}
                >
                  {method.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{method.name}</h3>
                  <span
                    className="text-xs px-2 py-1 rounded-full"
                    style={{
                      background: method.type === 'crypto' ? '#6C63FF' : '#10B981',
                      color: 'white',
                    }}
                  >
                    {method.type === 'crypto' ? 'Cryptocurrency' : 'Credit Card'}
                  </span>
                </div>
              </div>
              {selectedMethod === method.id && (
                <Check className="w-5 h-5 text-[#6C63FF]" />
              )}
            </div>

            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Setup Time:</span>
                <span className="font-medium">{method.setupTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Fees:</span>
                <span className="font-medium">{method.fees}</span>
              </div>
            </div>

            <a
              href={method.apiDocs}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#6C63FF] text-sm font-medium flex items-center gap-1 hover:underline"
              onClick={e => e.stopPropagation()}
            >
              View API Docs
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        ))}
      </div>

      {/* Integration Code Example */}
      {selectedMethod && (
        <div className="p-6 bg-gray-900 rounded-xl text-white">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            {isProcessing && <Loader2 className="w-5 h-5 animate-spin" />}
            Integration Example Code
          </h3>
          <pre className="text-sm overflow-x-auto">
            <code>
              {selectedMethod === 'nowpayments' && `// NOWPayments - Crypto Payments
// 1. Register: https://nowpayments.io
// 2. Get API Key
// 3. Install SDK

npm install @nowpaymentsio/nowpayments-api-js

// 4. Create Payment
import NOWPayments from '@nowpaymentsio/nowpayments-api-js';

const nowPayments = new NOWPayments('YOUR_API_KEY');

const payment = await nowPayments.createPayment({
  price_amount: 29,
  price_currency: 'USD',
  pay_currency: 'BTC', // Supports BTC/ETH/USDT etc.
  order_id: \`VSPEC-\${userId}-\${Date.now()}\`,
  order_description: 'VSPEC Pro - Monthly',
  success_url: 'https://vspec.app/payment/success',
  cancel_url: 'https://vspec.app/pricing'
});

// 5. Redirect User
window.location.href = payment.invoice_url;

// Supported: BTC, ETH, USDT, BNB, LTC and 100+ more
`}
              {selectedMethod === 'stripe' && `// Stripe - Credit Card Payments
// 1. Register: https://stripe.com
// 2. Get Keys (Dashboard → Developers → API keys)
// 3. Install SDK

npm install stripe @stripe/stripe-js

// 4. Backend: Create Checkout Session
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const session = await stripe.checkout.sessions.create({
  line_items: [{
    price_data: {
      currency: 'usd',
      product_data: {
        name: 'VSPEC Pro',
        description: 'Monthly subscription',
      },
      unit_amount: 2900, // $29.00
      recurring: { interval: 'month' },
    },
    quantity: 1,
  }],
  mode: 'subscription',
  success_url: 'https://vspec.app/success?session_id={CHECKOUT_SESSION_ID}',
  cancel_url: 'https://vspec.app/pricing',
});

// 5. Frontend Redirect
import { loadStripe } from '@stripe/stripe-js';

const stripe = await loadStripe('pk_test_XXXXX');
await stripe.redirectToCheckout({ sessionId: session.id });

// Features: Auto invoices, subscription management, global payment methods
`}
              {selectedMethod === 'lemonsqueezy' && `// Lemon Squeezy - Simple & Fast
// 1. Sign up: https://lemonsqueezy.com
// 2. Create product → Get Variant ID
// 3. No SDK needed, use Checkout link directly

<a href="https://vspec.lemonsqueezy.com/checkout/buy/{VARIANT_ID}?checkout[email]=user@email.com">
  Buy VSPEC Pro
</a>

// Or use Overlay mode (no redirect)
<script src="https://assets.lemonsqueezy.com/lemon.js" defer></script>
<a href="https://vspec.lemonsqueezy.com/checkout/buy/{VARIANT_ID}" class="lemonsqueezy-button">
  Buy Now
</a>

// Webhook for payment notifications
app.post('/webhooks/lemonsqueezy', (req, res) => {
  const event = req.body;
  if (event.meta.event_name === 'order_created') {
    // Activate user Pro subscription
    activateSubscription(event.data.attributes.user_email);
  }
});

// Benefits: Zero verification, instant setup, built-in membership management
`}
            </code>
          </pre>
        </div>
      )}

      {/* Recommendations */}
      <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-xl">
        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
          💡 Recommended Setup
        </h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>
            <strong>Individual/Small Team:</strong> Lemon Squeezy (instant setup, no verification)
          </li>
          <li>
            <strong>Professional Team:</strong> Stripe + NOWPayments (global coverage)
          </li>
          <li>
            <strong>Crypto First:</strong> NOWPayments only (low fees, high privacy)
          </li>
          <li>
            <strong>Environment Variables:</strong>
            <code className="ml-2 px-2 py-1 bg-white rounded">
              STRIPE_SECRET_KEY / NOWPAYMENTS_API_KEY
            </code>
          </li>
        </ul>
      </div>
    </div>
  );
}
