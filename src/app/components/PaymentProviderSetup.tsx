/**
 * Lemon Squeezy + NOWPayments Integration Guide
 * Lemon Squeezy: Credit card payment (instant setup, zero review)
 * NOWPayments: Cryptocurrency payment (0.5% fee)
 */

import { useState } from 'react';
import { CreditCard, Wallet, Check, Zap, Globe, Lock } from 'lucide-react';
import type { ReactElement } from 'react';

interface PaymentProvider {
  id: string;
  name: string;
  type: 'card' | 'crypto';
  icon: ReactElement;
  fees: string;
  setup: string;
  apiUrl: string;
  docs: string;
}

export default function PaymentProviderSetup() {
  const [activeTab, setActiveTab] = useState<'lemon' | 'now'>('lemon');

  const providers: PaymentProvider[] = [
    {
      id: 'lemon-squeezy',
      name: 'Lemon Squeezy',
      type: 'card',
      icon: <CreditCard className="w-6 h-6" />,
      fees: '5% + 50¢ (includes tax processing)',
      setup: '5 min · Zero review · Instant setup',
      apiUrl: 'https://api.lemonsqueezy.com',
      docs: 'https://docs.lemonsqueezy.com',
    },
    {
      id: 'nowpayments',
      name: 'NOWPayments',
      type: 'crypto',
      icon: <Wallet className="w-6 h-6" />,
      fees: '0.5% + network fee',
      setup: '5 min · 200+ cryptocurrencies',
      apiUrl: 'https://api.nowpayments.io',
      docs: 'https://documenter.getpostman.com/view/7907941/S1a32n38',
    },
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Payment Integration Setup</h1>
      <p className="text-gray-600 mb-8">
        Recommended: Lemon Squeezy (Credit Card) + NOWPayments (Cryptocurrency)
      </p>

      {/* Tab Switch */}
      <div className="flex gap-4 mb-8 border-b">
        <button
          onClick={() => setActiveTab('lemon')}
          className={`pb-3 px-4 font-medium transition-all ${
            activeTab === 'lemon'
              ? 'border-b-2 border-[#7C85ED] text-[#7C85ED]'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <CreditCard className="w-5 h-5 inline mr-2" />
          Lemon Squeezy (Recommended)
        </button>
        <button
          onClick={() => setActiveTab('now')}
          className={`pb-3 px-4 font-medium transition-all ${
            activeTab === 'now'
              ? 'border-b-2 border-[#7C85ED] text-[#7C85ED]'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Wallet className="w-5 h-5 inline mr-2" />
          NOWPayments
        </button>
      </div>

      {/* Lemon Squeezy Configuration */}
      {activeTab === 'lemon' && (
        <div className="space-y-6">
          {/* Advantages */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <Zap className="w-6 h-6 text-green-600 mb-2" />
              <h3 className="font-semibold mb-1">Instant Setup</h3>
              <p className="text-sm text-gray-600">Zero review, available immediately after registration</p>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <Globe className="w-6 h-6 text-blue-600 mb-2" />
              <h3 className="font-semibold mb-1">Global Payments</h3>
              <p className="text-sm text-gray-600">135+ countries, 20+ currencies</p>
            </div>
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <Lock className="w-6 h-6 text-purple-600 mb-2" />
              <h3 className="font-semibold mb-1">Tax Automation</h3>
              <p className="text-sm text-gray-600">Auto handles VAT/GST</p>
            </div>
          </div>

          {/* Steps */}
          <div className="p-6 bg-white border rounded-xl">
            <h2 className="text-xl font-bold mb-4">Integration Steps</h2>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-[#7C85ED] text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Register Account</h3>
                  <a
                    href="https://app.lemonsqueezy.com/register"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    https://app.lemonsqueezy.com/register
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-[#7C85ED] text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                  2
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">Create Store and Product</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    Dashboard → Stores → New Store → Products → New Product
                  </p>
                  <div className="p-3 bg-gray-50 rounded border text-sm">
                    <div>Product Name: <code>VSPEC Pro Plan</code></div>
                    <div>Price: <code>$29/month</code> or <code>$290/year</code></div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-[#7C85ED] text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                  3
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">Get API Key</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    Settings → API → Create API Key
                  </p>
                  <div className="p-3 bg-gray-900 text-green-400 rounded font-mono text-sm">
                    LEMON_SQUEEZY_API_KEY=lemon_sk_xxxxxxxxxxxxxxxx
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-[#7C85ED] text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                  4
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">Integration Code</h3>
                  <pre className="p-4 bg-gray-900 text-white rounded overflow-x-auto text-sm">
{`// Create Checkout session
const response = await fetch('https://api.lemonsqueezy.com/v1/checkouts', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Accept': 'application/vnd.api+json',
    'Content-Type': 'application/vnd.api+json'
  },
  body: JSON.stringify({
    data: {
      type: 'checkouts',
      attributes: {
        checkout_data: {
          email: 'user@example.com',
          custom: {
            user_id: '12345'
          }
        }
      },
      relationships: {
        store: {
          data: {
            type: 'stores',
            id: 'YOUR_STORE_ID'
          }
        },
        variant: {
          data: {
            type: 'variants',
            id: 'YOUR_VARIANT_ID'
          }
        }
      }
    }
  })
});

const checkout = await response.json();
// Redirect to: checkout.data.attributes.url
window.location.href = checkout.data.attributes.url;`}
                  </pre>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-[#7C85ED] text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                  5
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">Configure Webhook</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    Settings → Webhooks → Create Webhook
                  </p>
                  <div className="p-3 bg-gray-50 rounded border text-sm space-y-2">
                    <div>Endpoint: <code>https://api.vspec.app/webhooks/lemon</code></div>
                    <div>Events: <code>order_created, subscription_created, subscription_payment_success</code></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Suggestions */}
          <div className="p-6 bg-blue-50 border border-blue-200 rounded-xl">
            <h3 className="font-semibold mb-3">💡 Pricing Strategy Tips</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-green-600 mt-0.5" />
                <span>Monthly: $29/mo (Low barrier to test, high conversion)</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-green-600 mt-0.5" />
                <span>Yearly: $290/yr (Equals $24.17/mo, save 17%)</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-green-600 mt-0.5" />
                <span>Lifetime: $499 one-time (Anchor price, show "Save $5000+")</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* NOWPayments Configuration */}
      {activeTab === 'now' && (
        <div className="space-y-6">
          {/* Advantages */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <Wallet className="w-6 h-6 text-purple-600 mb-2" />
              <h3 className="font-semibold mb-1">Ultra Low Fees</h3>
              <p className="text-sm text-gray-600">Only 0.5% + network fee</p>
            </div>
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <Globe className="w-6 h-6 text-green-600 mb-2" />
              <h3 className="font-semibold mb-1">200+ Currencies</h3>
              <p className="text-sm text-gray-600">BTC, ETH, USDT, SOL etc.</p>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <Zap className="w-6 h-6 text-blue-600 mb-2" />
              <h3 className="font-semibold mb-1">Instant Settlement</h3>
              <p className="text-sm text-gray-600">Auto convert to fiat</p>
            </div>
          </div>

          {/* Steps */}
          <div className="p-6 bg-white border rounded-xl">
            <h2 className="text-xl font-bold mb-4">Integration Steps</h2>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-[#7C85ED] text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Register NOWPayments</h3>
                  <a
                    href="https://nowpayments.io/register"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    https://nowpayments.io/register
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-[#7C85ED] text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                  2
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">Get API Key</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    Dashboard → Settings → API Keys
                  </p>
                  <div className="p-3 bg-gray-900 text-green-400 rounded font-mono text-sm">
                    NOWPAYMENTS_API_KEY=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-[#7C85ED] text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                  3
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">Create Payment Link</h3>
                  <pre className="p-4 bg-gray-900 text-white rounded overflow-x-auto text-sm">
{`// Create cryptocurrency payment
const response = await fetch('https://api.nowpayments.io/v1/payment', {
  method: 'POST',
  headers: {
    'x-api-key': 'YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    price_amount: 29,
    price_currency: 'usd',
    pay_currency: 'btc', // or 'eth', 'usdt', 'sol' etc.
    order_id: 'order_12345',
    order_description: 'VSPEC Pro - Monthly',
    ipn_callback_url: 'https://api.vspec.app/webhooks/nowpayments',
    success_url: 'https://vspec.app/payment/success',
    cancel_url: 'https://vspec.app/payment/cancel'
  })
});

const payment = await response.json();
// Redirect to: payment.invoice_url
window.location.href = payment.invoice_url;`}
                  </pre>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-[#7C85ED] text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                  4
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">Handle Webhook Callback</h3>
                  <pre className="p-4 bg-gray-900 text-white rounded overflow-x-auto text-sm">
{`// Webhook Handler (Node.js example)
app.post('/webhooks/nowpayments', async (req, res) => {
  const { payment_status, order_id, payment_id } = req.body;
  
  if (payment_status === 'finished') {
    // Payment successful, activate user subscription
    await activateSubscription(order_id);
  }
  
  res.status(200).send('OK');
});`}
                  </pre>
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Currencies */}
          <div className="p-6 bg-purple-50 border border-purple-200 rounded-xl">
            <h3 className="font-semibold mb-3">💡 Recommended Currencies</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600" />
                <span><strong>USDT</strong> (Stablecoin, most popular)</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600" />
                <span><strong>BTC</strong> (Mainstream, higher fees)</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600" />
                <span><strong>ETH</strong> (Mainstream, medium fees)</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600" />
                <span><strong>SOL</strong> (Fast, low fees)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
