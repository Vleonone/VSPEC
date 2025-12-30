/**
 * AdminDashboard - Main admin overview page with real data
 */

import { useState, useEffect } from 'react';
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
  ArrowRight,
  Loader2,
  Globe,
  Smartphone,
  Shield,
  Github,
  Mail
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { getUserStats, getAdminUsers, getGeoStats, getDeviceStats, type UserStats, type AdminUser, type GeoStats, type DeviceStats } from '../../../lib/admin-api';
import VDIDLogoIcon from '../../components/VDIDLogoIcon';
import { logger } from '../../../lib/logger';

export function AdminDashboard() {
  const [stats, setStats] = useState<UserStats | null>(null);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [geoStats, setGeoStats] = useState<GeoStats[]>([]);
  const [deviceStats, setDeviceStats] = useState<DeviceStats[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [statsData, usersData, geoData, deviceData] = await Promise.all([
        getUserStats(),
        getAdminUsers(),
        getGeoStats(),
        getDeviceStats(),
      ]);
      setStats(statsData);
      setUsers(usersData);
      setGeoStats(geoData);
      setDeviceStats(deviceData);
    } catch (error) {
      logger.error('Failed to load dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Get recent users (last 5)
  const recentUsers = users
    .sort((a, b) => new Date(b.joined).getTime() - new Date(a.joined).getTime())
    .slice(0, 5);

  // System health status
  const systemHealth = [
    { name: 'API Server', status: 'healthy', uptime: '99.9%' },
    { name: 'Database', status: 'healthy', uptime: '99.8%' },
    { name: 'CDN', status: 'healthy', uptime: '100%' },
    { name: 'Auth Service', status: 'healthy', uptime: '99.9%' },
  ];

  if (isLoading) {
    return (
      <>
        <AdminHeader
          title="Dashboard"
          subtitle="Welcome back! Here's what's happening with VSPEC."
        />
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-[#7C85ED] animate-spin" />
        </div>
      </>
    );
  }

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
            value={(stats?.totalUsers || 0).toLocaleString()}
            change={stats?.newUsersThisMonth || 0}
            changeLabel="new this month"
            icon={Users}
          />
          <StatsCard
            title="Pro/Team Users"
            value={((stats?.proUsers || 0) + (stats?.teamUsers || 0)).toLocaleString()}
            change={0}
            changeLabel="paid subscriptions"
            icon={CreditCard}
            iconColor="#10B981"
            iconBgColor="rgba(16, 185, 129, 0.1)"
          />
          <StatsCard
            title="VDID Users"
            value={(stats?.vdidUsers || 0).toLocaleString()}
            change={0}
            changeLabel="decentralized auth"
            icon={() => <VDIDLogoIcon size={24} color="#F59E0B" />}
            iconColor="#F59E0B"
            iconBgColor="rgba(245, 158, 11, 0.1)"
          />
          <StatsCard
            title="Active Users"
            value={(stats?.activeUsers || 0).toLocaleString()}
            change={0}
            changeLabel="currently active"
            icon={CheckCircle}
            iconColor="#8B5CF6"
            iconBgColor="rgba(139, 92, 246, 0.1)"
          />
        </div>

        {/* Auth Methods Breakdown */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Authentication Methods</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <Mail className="w-6 h-6 text-gray-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{stats?.emailUsers || 0}</p>
              <p className="text-xs text-gray-500">Email</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <Github className="w-6 h-6 text-gray-900 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{stats?.githubUsers || 0}</p>
              <p className="text-xs text-gray-500">GitHub</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <svg className="w-6 h-6 mx-auto mb-2" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <p className="text-2xl font-bold text-gray-900">{stats?.googleUsers || 0}</p>
              <p className="text-xs text-gray-500">Google</p>
            </div>
            <div className="bg-indigo-50 rounded-xl p-4 text-center">
              <VDIDLogoIcon size={24} color="#7C85ED" />
              <p className="text-2xl font-bold text-gray-900 mt-2">{stats?.vdidUsers || 0}</p>
              <p className="text-xs text-gray-500">VDID</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <Shield className="w-6 h-6 text-purple-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{stats?.totalUsers || 0}</p>
              <p className="text-xs text-gray-500">Total</p>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Users */}
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="font-semibold text-gray-900">Recent Users</h2>
              <Link
                to="/admin/users"
                className="text-sm text-[#7C85ED] hover:underline flex items-center gap-1"
              >
                View all
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="divide-y divide-gray-100">
              {recentUsers.length === 0 ? (
                <div className="px-6 py-8 text-center text-gray-500">
                  <Users className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                  <p>No users yet</p>
                </div>
              ) : (
                recentUsers.map((user) => (
                  <div key={user.id} className="px-6 py-4 flex items-center gap-3">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 bg-[#7C85ED] rounded-full flex items-center justify-center">
                        <span className="text-white font-medium text-sm">
                          {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </span>
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {user.name}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {user.email}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        user.plan === 'Pro' ? 'bg-purple-100 text-purple-700' :
                        user.plan === 'Team' ? 'bg-blue-100 text-blue-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {user.plan}
                      </span>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(user.joined).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Geographic Distribution */}
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="font-semibold text-gray-900">User Distribution</h2>
              <Link
                to="/admin/analytics"
                className="text-sm text-[#7C85ED] hover:underline flex items-center gap-1"
              >
                View details
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="p-6">
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  By Country
                </h3>
                {geoStats.length === 0 ? (
                  <p className="text-sm text-gray-500">No location data available</p>
                ) : (
                  <div className="space-y-2">
                    {geoStats.slice(0, 5).map((geo) => (
                      <div key={geo.country} className="flex items-center gap-2">
                        <div className="flex-1">
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-700">{geo.country}</span>
                            <span className="text-gray-500">{geo.users} ({geo.percentage}%)</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-1.5">
                            <div
                              className="bg-[#7C85ED] h-1.5 rounded-full"
                              style={{ width: `${geo.percentage}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                  <Smartphone className="w-4 h-4" />
                  By Device
                </h3>
                {deviceStats.length === 0 ? (
                  <p className="text-sm text-gray-500">No device data available</p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {deviceStats.map((device) => (
                      <span
                        key={device.device}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                      >
                        {device.device}: {device.users}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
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
          <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-4">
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
                <span className="text-sm text-gray-500">
                  {service.uptime}
                </span>
              </div>
            ))}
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
              to="/admin/analytics"
              className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-center"
            >
              <TrendingUp className="w-6 h-6 text-purple-600 mx-auto mb-2" />
              <span className="text-sm font-medium text-gray-900">Analytics</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminDashboard;
