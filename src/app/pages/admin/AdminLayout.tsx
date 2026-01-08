/**
 * AdminLayout - Main layout wrapper for admin pages
 */

import { Outlet } from 'react-router-dom';
import { AdminSidebar } from '../../components/admin/AdminSidebar';

export function AdminLayout() {
  return (
    <div
      className="flex min-h-screen bg-gray-50"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
