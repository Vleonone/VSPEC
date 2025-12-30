/**
 * Cookie Consent Banner
 *
 * 正确的逻辑:
 * 1. 只在公共页面显示（首页、Pricing、Docs等）
 * 2. 不在已登录的应用页面显示（Dashboard、Editor、Settings等）
 * 3. 首次访问任何公共页面时显示
 * 4. 用户接受/拒绝后，存储到 localStorage，不再显示
 */

import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import VspecLogo from './VspecLogo';

// 公共页面列表（需要显示 Cookie Consent 的页面）
const PUBLIC_PAGES = [
  '/',
  '/pricing',
  '/docs',
  '/faq',
  '/contact',
  '/features',
  '/changelog',
  '/explore',
  '/privacy',
  '/terms',
  '/about',
];

// 应用页面（不显示 Cookie Consent）
const APP_PAGES = [
  '/dashboard',
  '/workspace',
  '/documents',
  '/settings',
  '/collaboration',
  '/canvas',
  '/login',
  '/signup',
  '/callback',
];

export function CookieConsentBanner() {
  const [show, setShow] = useState(false);
  const location = useLocation();

  // 检查当前页面是否为公共页面
  const isPublicPage = () => {
    const path = location.pathname;

    // 检查是否为应用页面（排除）
    if (APP_PAGES.some(appPage => path.startsWith(appPage))) {
      return false;
    }

    // 检查是否为公共页面
    if (PUBLIC_PAGES.includes(path)) {
      return true;
    }

    // 检查是否为公共页面的子路径（如 /docs/xxx）
    if (PUBLIC_PAGES.some(publicPage => path.startsWith(publicPage + '/'))) {
      return true;
    }

    // 默认不显示（如用户个人页面 /user/xxx 等）
    return false;
  };

  useEffect(() => {
    // 检查是否已经处理过 Cookie consent
    const cookieConsent = localStorage.getItem('vspec_cookie_consent');

    // 只在公共页面且未处理过时显示
    if (!cookieConsent && isPublicPage()) {
      // 延迟显示，避免页面加载时立即弹出
      const timer = setTimeout(() => setShow(true), 1500);
      return () => clearTimeout(timer);
    }
  }, [location.pathname]);

  const handleAccept = () => {
    localStorage.setItem('vspec_cookie_consent', 'accepted');
    localStorage.setItem('vspec_cookie_consent_date', new Date().toISOString());
    setShow(false);
  };

  const handleDecline = () => {
    localStorage.setItem('vspec_cookie_consent', 'declined');
    localStorage.setItem('vspec_cookie_consent_date', new Date().toISOString());
    setShow(false);
  };

  const handleClose = () => {
    // 关闭但不记录选择，下次访问还会显示
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 z-[1001]"
          style={{
            background: 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.98) 100%)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderTop: '1px solid rgba(124, 133, 237, 0.15)',
            boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.08)'
          }}
        >
          <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-4">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div
                  className="flex items-center justify-center flex-shrink-0"
                  style={{ width: 36, height: 36 }}
                >
                  <VspecLogo size={32} variant="color" />
                </div>
                <div>
                  <h4 style={{
                    fontSize: '14px',
                    fontWeight: 600,
                    color: '#1F2937',
                    fontFamily: 'Inter, sans-serif',
                    marginBottom: 4
                  }}>
                    We use cookies
                  </h4>
                  <p style={{
                    fontSize: '13px',
                    color: '#6B7280',
                    fontFamily: 'Inter, sans-serif',
                    lineHeight: 1.5,
                    maxWidth: 500
                  }}>
                    We use cookies to improve your experience, analyze site traffic, and personalize content.
                    By clicking "Accept", you consent to our use of cookies.{' '}
                    <Link to="/privacy" style={{ color: '#6C63FF', textDecoration: 'underline' }}>
                      Learn more
                    </Link>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 w-full md:w-auto">
                <button
                  onClick={handleDecline}
                  className="flex-1 md:flex-none px-5 py-2.5 rounded-lg text-sm font-medium transition-colors hover:bg-gray-50"
                  style={{
                    background: 'transparent',
                    border: '1px solid #E5E7EB',
                    color: '#6B7280',
                    fontFamily: 'Inter, sans-serif'
                  }}
                >
                  Decline
                </button>
                <button
                  onClick={handleAccept}
                  className="flex-1 md:flex-none px-5 py-2.5 rounded-lg text-sm font-medium transition-colors hover:opacity-90"
                  style={{
                    background: 'linear-gradient(135deg, #6C63FF 0%, #6366F1 100%)',
                    border: 'none',
                    color: '#FFFFFF',
                    fontFamily: 'Inter, sans-serif',
                    boxShadow: '0 2px 8px rgba(124, 133, 237, 0.3)'
                  }}
                >
                  Accept Cookies
                </button>
                <button
                  onClick={handleClose}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                  title="Close"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default CookieConsentBanner;
