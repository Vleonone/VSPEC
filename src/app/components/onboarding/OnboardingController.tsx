/**
 * Onboarding Controller
 * Unified onboarding system across Dashboard + Workspace
 */

import { useLocation } from 'react-router-dom';

export default function OnboardingController() {
  const location = useLocation();

  const isPublicPage = location.pathname === '/' ||
                       location.pathname === '/login' ||
                       location.pathname === '/signup' ||
                       location.pathname.startsWith('/docs') ||
                       location.pathname.startsWith('/pricing');

  if (isPublicPage) {
    return null;
  }

  // Future onboarding features can be added here
  return null;
}
