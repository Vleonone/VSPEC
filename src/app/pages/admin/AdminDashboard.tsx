/**
 * AdminDashboard - Main admin overview page
 */

import { AdminHeader } from '../../components/admin/AdminHeader';
import { StatsCard } from '../../components/admin/StatsCard';
import {
  Users,
  CreditCard,
  FileText,
  DollarSign,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

// Mock data for demo
const stats = {
  totalUsers: 2847,
  activeSubscriptions: 523,
  totalDocuments: 12453,
  monthlyRevenue: 15420,
  userGrowth: 12.5,
  subscriptionGrowth: 8.3,
  documentGrowth: 24.7,
  revenueGrowth: 18.2,
};

const recentActivity = [
  { id: 1, type: 'user', message: 'New user registered: john@example.com', time: '5 min ago', status: 'success' },
  { id: 2, type: 'subscription', message: 'Pro subscription activated: sarah@startup.io', time: '12 min ago', status: 'success' },
  { id: 3, type: 'error', message: 'Payment failed for user: mike@company.com', time: '23 min ago', status: 'error' },
  { id: 4, type: 'document', message: 'Document published: "API Documentation v2"', time: '1 hour ago', status: 'info' },
  { id: 5, type: 'subscription', message: 'Team plan upgraded from Pro', time: '2 hours ago', status: 'success' },
];

const systemHealth = [
  { name: 'API Server', status: 'healthy', uptime: '99.98%' },
  { name: 'Database', status: 'healthy', uptime: '99.95%' },
  { name: 'CDN', status: 'healthy', uptime: '100%' },
  { name: 'Auth Service', status: 'warning', uptime: '99.2%' },
];

export function AdminDashboard() {
  return (
    <>
      <AdminHeader
        title="Dashboard"
        subtitle="Welcome back! Here's what's happening with VSPEC."
      />

      <div className="p-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Users"
            value={stats.totalUsers.toLocaleString()}
            change={stats.userGrowth}
            changeLabel="vs last month"
            icon={Users}
          />
          <StatsCard
            title="Active Subscriptions"
            value={stats.activeSubscriptions.toLocaleString()}
            change={stats.subscriptionGrowth}
            changeLabel="vs last month"
            icon={CreditCard}
            iconColor="#10B981"
            iconBgColor="rgba(16, 185, 129, 0.1)"
          />
          <StatsCard
            title="Total Documents"
            value={stats.totalDocuments.toLocaleString()}
            change={stats.documentGrowth}
            changeLabel="vs last month"
            icon={FileText}
            iconColor="#F59E0B"
            iconBgColor="rgba(245, 158, 11, 0.1)"
          />
          <StatsCard
            title="Monthly Revenue"
            value={`$${stats.monthlyRevenue.toLocaleString()}`}
            change={stats.revenueGrowth}
            changeLabel="vs last month"
            icon={DollarSign}
            iconColor="#8B5CF6"
            iconBgColor="rgba(139, 92, 246, 0.1)"
          />
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="font-semibold text-gray-900">Recent Activity</h2>
              <Link
                to="/admin/analytics"
                className="text-sm text-[#7C85ED] hover:underline flex items-center gap-1"
              >
                View all
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="divide-y divide-gray-100">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="px-6 py-4 flex items-start gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      activity.status === 'success'
                        ? 'bg-green-100'
                        : activity.status === 'error'
                        ? 'bg-red-100'
                        : 'bg-blue-100'
                    }`}
                  >
                    {activity.status === 'success' ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : activity.status === 'error' ? (
                      <AlertCircle className="w-4 h-4 text-red-600" />
                    ) : (
                      <TrendingUp className="w-4 h-4 text-blue-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900 truncate">
                      {activity.message}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* System Health */}
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="font-semibold text-gray-900">System Health</h2>
              <Link
                to="/admin/system"
                className="text-sm text-[#7C85ED] hover:underline flex items-center gap-1"
              >
                View details
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="p-6 space-y-4">
              {systemHealth.map((service) => (
                <div
                  key={service.name}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        service.status === 'healthy'
                          ? 'bg-green-500'
                          : service.status === 'warning'
                          ? 'bg-yellow-500'
                          : 'bg-red-500'
                      }`}
                    />
                    <span className="font-medium text-gray-900">
                      {service.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-500">
                      Uptime: {service.uptime}
                    </span>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full ${
                        service.status === 'healthy'
                          ? 'bg-green-100 text-green-700'
                          : service.status === 'warning'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {service.status.charAt(0).toUpperCase() + service.status.slice(1)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link
              to="/admin/users"
              className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-center"
            >
              <Users className="w-6 h-6 text-[#7C85ED] mx-auto mb-2" />
              <span className="text-sm font-medium text-gray-900">Manage Users</span>
            </Link>
            <Link
              to="/admin/subscriptions"
              className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-center"
            >
              <CreditCard className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <span className="text-sm font-medium text-gray-900">Subscriptions</span>
            </Link>
            <Link
              to="/admin/content"
              className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-center"
            >
              <FileText className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
              <span className="text-sm font-medium text-gray-900">Review Content</span>
            </Link>
            <Link
              to="/admin/system"
              className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-center"
            >
              <Clock className="w-6 h-6 text-purple-600 mx-auto mb-2" />
              <span className="text-sm font-medium text-gray-900">View Logs</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminDashboard;
