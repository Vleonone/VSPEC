/**
 * AdminSidebar - Navigation sidebar for admin dashboard
 */

import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  CreditCard,
  FileText,
  BarChart3,
  Settings,
  Wrench,
  ArrowLeft
} from 'lucide-react';
import VspecLogo from '../VspecLogo';

interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { path: '/admin', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
  { path: '/admin/users', label: 'Users', icon: <Users className="w-5 h-5" /> },
  { path: '/admin/subscriptions', label: 'Subscriptions', icon: <CreditCard className="w-5 h-5" /> },
  { path: '/admin/content', label: 'Content', icon: <FileText className="w-5 h-5" /> },
  { path: '/admin/analytics', label: 'Analytics', icon: <BarChart3 className="w-5 h-5" /> },
  { path: '/admin/system', label: 'System', icon: <Settings className="w-5 h-5" /> },
  { path: '/admin/maintenance', label: 'Maintenance', icon: <Wrench className="w-5 h-5" /> },
];

export function AdminSidebar() {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/admin') {
      return location.pathname === '/admin';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <aside className="w-64 bg-gray-900 min-h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <VspecLogo size={40} variant="white" disableClick />
          <div>
            <h1 className="text-white font-bold text-lg">VSPEC</h1>
            <p className="text-gray-500 text-xs">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/admin'}
            className={() =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive(item.path)
                  ? 'bg-[#7C85ED] text-white'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`
            }
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Back to Dashboard */}
      <div className="p-4 border-t border-gray-800">
        <NavLink
          to="/dashboard"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-400 hover:bg-gray-800 hover:text-white transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </NavLink>
      </div>
    </aside>
  );
}

export default AdminSidebar;
