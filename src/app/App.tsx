import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Suspense, lazy, useEffect, useState } from 'react';
import { VspecRules } from './components/system/VspecRules';
import OnboardingController from './components/onboarding/OnboardingController';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AdminRoute } from './components/AdminRoute';
import { CookieConsentBanner } from './components/CookieConsentBanner';

// Critical path - load immediately
import LandingPageNew from './pages/LandingPageNew';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import NotFound from './pages/NotFound';
import AppEntry, { isPWAStandalone } from './pages/AppEntry';

// Smart route that redirects PWA standalone users to app entry
function SmartLandingRoute() {
  const [isStandalone, setIsStandalone] = useState<boolean | null>(null);

  useEffect(() => {
    // Check if PWA standalone mode
    setIsStandalone(isPWAStandalone());
  }, []);

  // Still checking
  if (isStandalone === null) {
    return null;
  }

  // PWA standalone mode - go directly to app entry (which handles auth)
  if (isStandalone) {
    return <Navigate to="/app" replace />;
  }

  // Normal browser - show landing page
  return <LandingPageNew />;
}

// Auth callback pages
const AuthCallbackPage = lazy(() => import('./pages/AuthCallbackPage'));
const VerifyEmailPage = lazy(() => import('./pages/VerifyEmailPage'));

// Lazy load heavy pages
const Dashboard = lazy(() => import('./pages/Dashboard'));
// EditorPage removed - replaced by NewWorkspace
const CanvasPage = lazy(() => import('./pages/CanvasPage'));
const CollaborationPage = lazy(() => import('./pages/CollaborationPage'));
const ExplorePage = lazy(() => import('./pages/ExplorePage'));
const UserPublicProfile = lazy(() => import('./pages/UserPublicProfile'));
const VDIDCallbackPage = lazy(() => import('./pages/VDIDCallbackPage'));
const Docs = lazy(() => import('./pages/Docs'));
const Pricing = lazy(() => import('./pages/Pricing'));
const Contact = lazy(() => import('./pages/Contact'));

// Lazy load tools & features
const PaymentIntegration = lazy(() => import('./components/PaymentIntegration'));
const PaymentProviderSetup = lazy(() => import('./components/PaymentProviderSetup'));
const APIDocumentationSystem = lazy(() => import('./components/APIDocumentationSystem'));
const TemplateMarketplace = lazy(() => import('./components/TemplateMarketplace'));
const CharacterShowcase = lazy(() => import('./pages/CharacterShowcase'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));
const DocumentsPage = lazy(() => import('./pages/DocumentsPage'));
const NewWorkspace = lazy(() => import('./pages/NewWorkspace'));

// Lazy load admin pages
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminUsers = lazy(() => import('./pages/admin/AdminUsers'));
const AdminSubscriptions = lazy(() => import('./pages/admin/AdminSubscriptions'));
const AdminContent = lazy(() => import('./pages/admin/AdminContent'));
const AdminAnalytics = lazy(() => import('./pages/admin/AdminAnalytics'));
const AdminSystem = lazy(() => import('./pages/admin/AdminSystem'));
const AdminMaintenance = lazy(() => import('./pages/admin/AdminMaintenance'));

// Lazy load legal pages
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Changelog = lazy(() => import('./pages/Changelog'));
const PublishedDoc = lazy(() => import('./pages/PublishedDoc'));

// Loading fallback component
function PageLoader() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'var(--color-bg-base, #FAFAFA)',
    }}>
      <div style={{
        width: '40px',
        height: '40px',
        border: '3px solid #E5E7EB',
        borderTopColor: '#7C85ED',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
      }} />
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <VspecRules enableDevMode={false}>
        <div style={{ fontFamily: 'var(--font-sans)' }}>
          <BrowserRouter>
            <OnboardingController />
            <CookieConsentBanner />
            <Suspense fallback={<PageLoader />}>
              <Routes>
                {/* PWA Entry Point - minimal splash screen */}
                <Route path="/app" element={<AppEntry />} />

                {/* Critical path - no lazy loading */}
                <Route path="/" element={<SmartLandingRoute />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signin" element={<Navigate to="/login" replace />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />

                {/* Auth callbacks */}
                <Route path="/auth/vdid/callback" element={<VDIDCallbackPage />} />
                <Route path="/auth/callback" element={<AuthCallbackPage />} />
                <Route path="/verify-email" element={<VerifyEmailPage />} />

                {/* Protected Routes */}
                <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="/workspace" element={<ProtectedRoute><NewWorkspace /></ProtectedRoute>} />
                <Route path="/documents" element={<ProtectedRoute><DocumentsPage /></ProtectedRoute>} />
                <Route path="/collaboration" element={<ProtectedRoute><CollaborationPage /></ProtectedRoute>} />

                {/* Public pages */}
                <Route path="/explore" element={<ExplorePage />} />
                <Route path="/docs" element={<Docs />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/@:username" element={<UserPublicProfile />} />

                {/* Tools - Protected */}
                <Route path="/canvas" element={<ProtectedRoute><CanvasPage /></ProtectedRoute>} />

                {/* Core Features */}
                <Route path="/api-docs" element={<APIDocumentationSystem />} />
                <Route path="/templates" element={<TemplateMarketplace />} />

                {/* Settings */}
                <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
                <Route path="/payment-setup" element={<PaymentIntegration />} />
                <Route path="/payment-config" element={<PaymentProviderSetup />} />
                <Route path="/character" element={<CharacterShowcase />} />

                {/* Legal & Info */}
                <Route path="/terms" element={<TermsOfService />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/changelog" element={<Changelog />} />

                {/* Published Documents */}
                <Route path="/d/:slug" element={<PublishedDoc />} />

                {/* Admin Login */}
                <Route path="/admin-login" element={<AdminLogin />} />

                {/* Admin Routes */}
                <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="users" element={<AdminUsers />} />
                  <Route path="subscriptions" element={<AdminSubscriptions />} />
                  <Route path="content" element={<AdminContent />} />
                  <Route path="analytics" element={<AdminAnalytics />} />
                  <Route path="system" element={<AdminSystem />} />
                  <Route path="maintenance" element={<AdminMaintenance />} />
                </Route>

                {/* 404 */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </div>
      </VspecRules>
    </ErrorBoundary>
  );
}
