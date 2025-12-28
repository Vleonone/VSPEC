/**
 * AdminAnalytics - Analytics and metrics page
 */

import { AdminHeader } from '../../components/admin/AdminHeader';
import { StatsCard } from '../../components/admin/StatsCard';
import {
  Users,
  Eye,
  FileText,
  Clock,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

// Mock analytics data
const overviewStats = {
  pageViews: 234567,
  uniqueVisitors: 45678,
  avgSessionDuration: '4m 32s',
  bounceRate: 42.3,
};

const topPages = [
  { path: '/dashboard', views: 12453, change: 12.5 },
  { path: '/docs', views: 8934, change: -3.2 },
  { path: '/editor', views: 7234, change: 8.7 },
  { path: '/templates', views: 5678, change: 15.3 },
  { path: '/pricing', views: 4321, change: 5.1 },
];

const userActivity = [
  { hour: '00:00', users: 234 },
  { hour: '04:00', users: 156 },
  { hour: '08:00', users: 567 },
  { hour: '12:00', users: 1234 },
  { hour: '16:00', users: 987 },
  { hour: '20:00', users: 756 },
];

const conversionFunnel = [
  { stage: 'Visitors', count: 45678, percentage: 100 },
  { stage: 'Sign Ups', count: 3456, percentage: 7.6 },
  { stage: 'Active Users', count: 2847, percentage: 6.2 },
  { stage: 'Paid Users', count: 523, percentage: 1.1 },
];

export function AdminAnalytics() {
  return (
    <>
      <AdminHeader
        title="Analytics"
        subtitle="Track usage statistics and conversion metrics"
      />

      <div className="p-8 space-y-8">
        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Page Views"
            value={overviewStats.pageViews.toLocaleString()}
            change={15.3}
            changeLabel="vs last month"
            icon={Eye}
          />
          <StatsCard
            title="Unique Visitors"
            value={overviewStats.uniqueVisitors.toLocaleString()}
            change={8.7}
            changeLabel="vs last month"
            icon={Users}
            iconColor="#10B981"
            iconBgColor="rgba(16, 185, 129, 0.1)"
          />
          <StatsCard
            title="Avg Session Duration"
            value={overviewStats.avgSessionDuration}
            change={12.1}
            changeLabel="vs last month"
            icon={Clock}
            iconColor="#F59E0B"
            iconBgColor="rgba(245, 158, 11, 0.1)"
          />
          <StatsCard
            title="Bounce Rate"
            value={`${overviewStats.bounceRate}%`}
            change={-2.5}
            changeLabel="vs last month"
            icon={TrendingUp}
            iconColor="#8B5CF6"
            iconBgColor="rgba(139, 92, 246, 0.1)"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* User Activity Chart (Placeholder) */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">User Activity (24h)</h3>
            <div className="h-64 flex items-end justify-between gap-2">
              {userActivity.map((data, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full bg-[#7C85ED] rounded-t-lg transition-all hover:bg-[#6B74DC]"
                    style={{ height: `${(data.users / 1234) * 200}px` }}
                  />
                  <span className="text-xs text-gray-500">{data.hour}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Conversion Funnel */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Conversion Funnel</h3>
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
          </div>
        </div>

        {/* Top Pages */}
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="font-semibold text-gray-900">Top Pages</h3>
          </div>
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Page
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Views
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Change
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {topPages.map((page, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-4 h-4 text-gray-600" />
                      </div>
                      <span className="font-medium text-gray-900">{page.path}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-900">
                    {page.views.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className={`flex items-center gap-1 ${page.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {page.change >= 0 ? (
                        <ArrowUpRight className="w-4 h-4" />
                      ) : (
                        <ArrowDownRight className="w-4 h-4" />
                      )}
                      <span className="text-sm font-medium">
                        {Math.abs(page.change)}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default AdminAnalytics;
