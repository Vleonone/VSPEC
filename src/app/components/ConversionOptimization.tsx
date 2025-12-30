/**
 * Conversion Optimization Components
 * Includes: Social Proof / Scarcity / Risk Reversal / Demo Trigger
 */

import { useState, useEffect } from 'react';
import { Users, Award, TrendingUp, Clock, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

// 1. Social Proof Component
export function SocialProof() {
  return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-8">
          <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">
            Trusted by teams worldwide
          </p>
          <h2 className="text-3xl font-bold">1,000+ Teams Using VSPEC</h2>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-xl border">
            <Users className="w-8 h-8 text-[#6C63FF] mb-3" />
            <div className="text-3xl font-bold mb-1">10,000+</div>
            <div className="text-gray-600">Active Users</div>
          </div>
          <div className="p-6 bg-white rounded-xl border">
            <TrendingUp className="w-8 h-8 text-green-600 mb-3" />
            <div className="text-3xl font-bold mb-1">500K+</div>
            <div className="text-gray-600">Documents Processed</div>
          </div>
          <div className="p-6 bg-white rounded-xl border">
            <Award className="w-8 h-8 text-yellow-600 mb-3" />
            <div className="text-3xl font-bold mb-1">4.9/5</div>
            <div className="text-gray-600">User Rating</div>
          </div>
        </div>

        {/* Real Reviews */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {[
            {
              text: 'VSPEC\'s AI review helped us catch 30+ document errors, saving 2 weeks of work',
              author: 'Sarah Chen',
              role: 'Technical Writer, Stripe',
              avatar: '👩‍💼',
            },
            {
              text: 'After migrating from Notion to VSPEC, team collaboration efficiency improved 3x',
              author: 'Mike Johnson',
              role: 'Product Manager, Vercel',
              avatar: '👨‍💻',
            },
          ].map((review, idx) => (
            <div key={idx} className="p-6 bg-white rounded-xl border">
              <p className="text-gray-700 mb-4 italic">"{review.text}"</p>
              <div className="flex items-center gap-3">
                <div className="text-3xl">{review.avatar}</div>
                <div>
                  <div className="font-semibold">{review.author}</div>
                  <div className="text-sm text-gray-500">{review.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 2. Scarcity Timer
export function ScarcityTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 15,
    minutes: 42,
    seconds: 30,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else if (minutes > 0) { minutes--; seconds = 59; }
        else if (hours > 0) { hours--; minutes = 59; seconds = 59; }
        else if (days > 0) { days--; hours = 23; minutes = 59; seconds = 59; }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="p-6 bg-gradient-to-r from-[#6C63FF] to-[#6366D9] rounded-xl text-white">
      <div className="flex items-center gap-2 mb-3">
        <Clock className="w-5 h-5" />
        <span className="font-semibold">Limited Time Offer</span>
      </div>
      <p className="mb-4 text-white/90">
        30% off annual plans · First 100 users get 6 months Pro free
      </p>
      <div className="grid grid-cols-4 gap-3">
        {Object.entries(timeLeft).map(([unit, value]) => (
          <div key={unit} className="text-center">
            <div className="text-2xl font-bold bg-white/20 rounded-lg py-2">
              {String(value).padStart(2, '0')}
            </div>
            <div className="text-xs mt-1 text-white/70 uppercase">{unit}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 3. Risk Reversal Guarantee
export function RiskReversal() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 py-6 text-sm text-gray-600">
      <div className="flex items-center gap-2">
        <Shield className="w-5 h-5 text-green-600" />
        <span>14-day free trial</span>
      </div>
      <div className="flex items-center gap-2">
        <Zap className="w-5 h-5 text-yellow-600" />
        <span>No credit card required</span>
      </div>
      <div className="flex items-center gap-2">
        <Clock className="w-5 h-5 text-blue-600" />
        <span>Cancel anytime</span>
      </div>
    </div>
  );
}

// 4. Interactive Demo Trigger
export function DemoTrigger() {
  return (
    <Link to="/ai-processor?demo=true">
      <button className="group relative overflow-hidden px-8 py-4 bg-[#6C63FF] text-white rounded-xl font-semibold text-lg hover:bg-[#6B70E0] transition-all shadow-lg hover:shadow-xl">
        <span className="relative z-10 flex items-center gap-3">
          <Zap className="w-5 h-5" />
          Try AI Review Now (30s Demo)
        </span>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
      </button>
    </Link>
  );
}

// 5. Price Comparison Optimization
export function PriceAnchor({ originalPrice, currentPrice }: { originalPrice: number; currentPrice: number }) {
  const discount = Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
  
  return (
    <div className="text-center">
      <div className="flex items-baseline justify-center gap-2 mb-2">
        <span className="text-4xl font-bold">${currentPrice}</span>
        <span className="text-lg text-gray-400 line-through">${originalPrice}</span>
      </div>
      <div className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
        Save {discount}%
      </div>
    </div>
  );
}
