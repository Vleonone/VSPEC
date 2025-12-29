/**
 * Admin Authentication Utilities
 * Separated from AdminLogin component to avoid static/dynamic import conflicts
 */

// Check if admin is authenticated
export function isAdminAuthenticated(): boolean {
  const authenticated = sessionStorage.getItem('vspec_admin_authenticated');
  const authTime = sessionStorage.getItem('vspec_admin_auth_time');

  if (!authenticated || !authTime) {
    return false;
  }

  // Session expires after 4 hours
  const fourHours = 4 * 60 * 60 * 1000;
  if (Date.now() - parseInt(authTime) > fourHours) {
    sessionStorage.removeItem('vspec_admin_authenticated');
    sessionStorage.removeItem('vspec_admin_auth_time');
    sessionStorage.removeItem('vspec_admin_token');
    return false;
  }

  return true;
}

// Logout admin
export function logoutAdmin(): void {
  sessionStorage.removeItem('vspec_admin_authenticated');
  sessionStorage.removeItem('vspec_admin_auth_time');
  sessionStorage.removeItem('vspec_admin_token');
}

// Get admin token for API calls
export function getAdminToken(): string | null {
  if (!isAdminAuthenticated()) {
    return null;
  }
  return sessionStorage.getItem('vspec_admin_token');
}
