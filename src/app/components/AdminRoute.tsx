/**
 * AdminRoute - Route protection component for admin pages
 * Uses simple password authentication
 */

import { Navigate } from 'react-router-dom';
import { isAdminAuthenticated } from '../pages/admin/AdminLogin';

interface AdminRouteProps {
  children: React.ReactNode;
}

export function AdminRoute({ children }: AdminRouteProps) {
  // Check if admin is authenticated via password
  if (!isAdminAuthenticated()) {
    return <Navigate to="/admin-login" replace />;
  }

  return <>{children}</>;
}

export default AdminRoute;
