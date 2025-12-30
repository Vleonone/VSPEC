/**
 * AdminAnalytics - Analytics and metrics page with real data
 */

import { useState, useEffect } from 'react';
import { AdminHeader } from '../../components/admin/AdminHeader';
import { StatsCard } from '../../components/admin/StatsCard';
import {
  Users,
  Eye,
  FileText,
  Clock,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Loader2,
  RefreshCw,
  Globe,
  Smartphone
} from 'lucide-react';
import { getUserStats, getUserActivity, getGeoStats, getDeviceStats, type UserStats, type UserActivity, type GeoStats, type DeviceStats } from '../../../lib/admin-api';
import { logger } from '../../../lib/logger';

export function AdminAnalytics() {
  const [stats, setStats] = useState<UserStats | null>(null);
  const [activity, setActivity] = useState<UserActivity[]>([]);
  const [geoStats, setGeoStats] = useState<GeoStats[]>([]);
  const [deviceStats, setDeviceStats] = useState<DeviceStats[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [statsData, activityData, geoData, deviceData] = await Promise.all([
        getUserStats(),
        getUserActivity(30),
        getGeoStats(),
        getDeviceStats(),
      ]);
      setStats(statsData);
      setActivity(activityData);
      setGeoStats(geoData);
      setDeviceStats(deviceData);
    } catch (error) {
      logger.error('Failed to load analytics:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Calculate conversion funnel from real data
  const conversionFunnel = stats ? [
    { stage: 'Total Users', count: stats.totalUsers, percentage: 100 },
    { stage: 'Active Users', count: stats.activeUsers, percentage: stats.totalUsers > 0 ? Math.round((stats.activeUsers / stats.totalUsers) * 100) : 0 },
    { stage: 'Pro Users', count: stats.proUsers, percentage: stats.totalUsers > 0 ? Math.round((stats.proUsers / stats.totalUsers) * 100) : 0 },
    { stage: 'Team Users', count: stats.teamUsers, percentage: stats.totalUsers > 0 ? Math.round((stats.teamUsers / stats.totalUsers) * 100) : 0 },
  ] : [];

  // Get recent activity for chart (last 7 days)
  const recentActivity = activity.slice(-7);
  const maxUsers = Math.max(...recentActivity.map(a => a.activeUsers), 1);

  if (isLoading) {
    return (
      <>
        <AdminHeader
          title="Analytics"
          subtitle="Track usage statistics and conversion metrics"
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
        title="Analytics"
        subtitle="Track usage statistics and conversion metrics"
      />

      <div className="p-8 space-y-8">
        {/* Refresh Button */}
        <div className="flex justify-end">
          <button
            onClick={loadData}
            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh Data
          </button>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Users"
            value={(stats?.totalUsers || 0).toLocaleString()}
            change={stats?.newUsersThisMonth || 0}
            changeLabel="new this month"
            icon={Users}
          />
          <StatsCard
            title="Active Users"
            value={(stats?.activeUsers || 0).toLocaleString()}
            change={stats?.newUsersThisWeek || 0}
            changeLabel="new this week"
            icon={Eye}
            iconColor="#10B981"
            iconBgColor="rgba(16, 185, 129, 0.1)"
          />
          <StatsCard
            title="New Today"
            value={(stats?.newUsersToday || 0).toLocaleString()}
            change={0}
            changeLabel="registered today"
            icon={Clock}
            iconColor="#F59E0B"
            iconBgColor="rgba(245, 158, 11, 0.1)"
          />
          <StatsCard
            title="Pro/Team"
            value={((stats?.proUsers || 0) + (stats?.teamUsers || 0)).toLocaleString()}
            change={0}
            changeLabel="paid users"
            icon={TrendingUp}
            iconColor="#8B5CF6"
            iconBgColor="rgba(139, 92, 246, 0.1)"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* User Activity Chart */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">User Activity (Last 7 Days)</h3>
            <div className="h-64 flex items-end justify-between gap-2">
              {recentActivity.length === 0 ? (
                <div className="flex-1 flex items-center justify-center text-gray-500">
                  <p>No activity data yet</p>
                </div>
              ) : (
                recentActivity.map((data, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full bg-[#7C85ED] rounded-t-lg transition-all hover:bg-[#6B74DC] min-h-[4px]"
                      style={{ height: `${(data.activeUsers / maxUsers) * 200}px` }}
                      title={`${data.activeUsers} active users`}
                    />
                    <span className="text-xs text-gray-500">{data.date.slice(5)}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Conversion Funnel */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">User Funnel</h3>
            {conversionFunnel.length === 0 ? (
              <div className="h-64 flex items-center justify-center text-gray-500">
                <p>No data available</p>
              </div>
            ) : (
              <div className="space-y-4">
                {conversionFunnel.map((stage, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-900">{stage.stage}</span>
                      <span className="text-sm text-gray-500">
                        {stage.count.toLocaleString()} ({stage.percentage}%)
                      </span>
                    </div>
                    <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#7C85ED] rounded-full transition-all"
                        style={{ width: `${stage.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Geographic & Device Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Geographic Distribution */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Globe className="w-5 h-5 text-[#7C85ED]" />
              Geographic Distribution
            </h3>
            {geoStats.length === 0 ? (
              <div className="py-8 text-center text-gray-500">
                <Globe className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                <p>No location data available</p>
              </div>
            ) : (
              <div className="space-y-3">
                {geoStats.slice(0, 8).map((geo, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">{geo.country}</span>
                      <span className="text-sm text-gray-500">
                        {geo.users} ({geo.percentage}%)
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#7C85ED] rounded-full transition-all"
                        style={{ width: `${geo.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Device Distribution */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-[#7C85ED]" />
              Device Distribution
            </h3>
            {deviceStats.length === 0 ? (
              <div className="py-8 text-center text-gray-500">
                <Smartphone className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                <p>No device data available</p>
              </div>
            ) : (
              <div className="space-y-3">
                {deviceStats.map((device, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">{device.device}</span>
                      <span className="text-sm text-gray-500">
                        {device.users} ({device.percentage}%)
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-500 rounded-full transition-all"
                        style={{ width: `${device.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Auth Methods Breakdown */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Authentication Methods</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-gray-900">{stats?.emailUsers || 0}</p>
              <p className="text-sm text-gray-500">Email</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-gray-900">{stats?.githubUsers || 0}</p>
              <p className="text-sm text-gray-500">GitHub</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-gray-900">{stats?.googleUsers || 0}</p>
              <p className="text-sm text-gray-500">Google</p>
            </div>
            <div className="bg-indigo-50 rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-gray-900">{stats?.vdidUsers || 0}</p>
              <p className="text-sm text-gray-500">VDID</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminAnalytics;
