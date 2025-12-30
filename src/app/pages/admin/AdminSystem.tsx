/**
 * AdminSystem - System monitoring and logs page
 */

import { useState } from 'react';
import { AdminHeader } from '../../components/admin/AdminHeader';
import {
  Server,
  Database,
  Cloud,
  Shield,
  AlertCircle,
  CheckCircle,
  Clock,
  Activity,
  Search,
  Filter,
  RefreshCw
} from 'lucide-react';

// Mock system status
const systemStatus = [
  { name: 'API Server', status: 'healthy', uptime: '99.98%', responseTime: '45ms', icon: Server },
  { name: 'Database', status: 'healthy', uptime: '99.95%', responseTime: '12ms', icon: Database },
  { name: 'CDN', status: 'healthy', uptime: '100%', responseTime: '8ms', icon: Cloud },
  { name: 'Auth Service', status: 'warning', uptime: '99.2%', responseTime: '78ms', icon: Shield },
];

// Mock error logs
const errorLogs = [
  { id: 1, level: 'error', message: 'Payment processing failed: Card declined', source: 'stripe-webhook', timestamp: '2024-12-27 10:45:23', count: 3 },
  { id: 2, level: 'warning', message: 'Rate limit exceeded for IP 192.168.1.100', source: 'api-gateway', timestamp: '2024-12-27 10:42:15', count: 12 },
  { id: 3, level: 'error', message: 'Database connection timeout', source: 'db-pool', timestamp: '2024-12-27 10:38:45', count: 1 },
  { id: 4, level: 'info', message: 'Scheduled backup completed successfully', source: 'backup-service', timestamp: '2024-12-27 10:30:00', count: 1 },
  { id: 5, level: 'warning', message: 'High memory usage detected (85%)', source: 'monitor', timestamp: '2024-12-27 10:25:12', count: 5 },
  { id: 6, level: 'error', message: 'Email delivery failed: Invalid recipient', source: 'email-service', timestamp: '2024-12-27 10:20:33', count: 2 },
];

// Mock metrics
const systemMetrics = {
  cpuUsage: 42,
  memoryUsage: 68,
  diskUsage: 35,
  activeConnections: 234,
};

export function AdminSystem() {
  const [logFilter, setLogFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLogs = errorLogs.filter(log => {
    const matchesFilter = logFilter === 'all' || log.level === logFilter;
    const matchesSearch = log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.source.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getLogLevelBadge = (level: string) => {
    switch (level) {
      case 'error':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
            <AlertCircle className="w-3 h-3" />
            Error
          </span>
        );
      case 'warning':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">
            <AlertCircle className="w-3 h-3" />
            Warning
          </span>
        );
      case 'info':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
            <CheckCircle className="w-3 h-3" />
            Info
          </span>
        );
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'bg-green-500';
      case 'warning':
        return 'bg-yellow-500';
      case 'critical':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <>
      <AdminHeader
        title="System"
        subtitle="Monitor system health and view error logs"
      />

      <div className="p-8 space-y-8">
        {/* System Status */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">Service Status</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {systemStatus.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.name}
                  className="bg-white rounded-xl border border-gray-200 p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-gray-600" />
                    </div>
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(service.status)}`} />
                  </div>
                  <h4 className="font-medium text-gray-900">{service.name}</h4>
                  <div className="mt-2 space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Uptime</span>
                      <span className="font-medium text-gray-900">{service.uptime}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Response</span>
                      <span className="font-medium text-gray-900">{service.responseTime}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* System Metrics */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-gray-900">System Metrics</h3>
            <button
              className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Refresh metrics"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-500">CPU Usage</span>
                <span className="text-sm font-medium text-gray-900">{systemMetrics.cpuUsage}%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#7C85ED] rounded-full"
                  style={{ width: `${systemMetrics.cpuUsage}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-500">Memory</span>
                <span className="text-sm font-medium text-gray-900">{systemMetrics.memoryUsage}%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${systemMetrics.memoryUsage > 80 ? 'bg-red-500' : 'bg-green-500'}`}
                  style={{ width: `${systemMetrics.memoryUsage}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-500">Disk</span>
                <span className="text-sm font-medium text-gray-900">{systemMetrics.diskUsage}%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500 rounded-full"
                  style={{ width: `${systemMetrics.diskUsage}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-500">Active Connections</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{systemMetrics.activeConnections}</p>
            </div>
          </div>
        </div>

        {/* Error Logs */}
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">Recent Logs</h3>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search logs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-64 pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#7C85ED] focus:border-transparent"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-gray-400" />
                  <select
                    value={logFilter}
                    onChange={(e) => setLogFilter(e.target.value)}
                    className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#7C85ED] focus:border-transparent"
                  >
                    <option value="all">All Levels</option>
                    <option value="error">Errors</option>
                    <option value="warning">Warnings</option>
                    <option value="info">Info</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {filteredLogs.map((log) => (
              <div key={log.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    {getLogLevelBadge(log.level)}
                    <div>
                      <p className="text-sm text-gray-900 font-mono">{log.message}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-gray-500">
                          Source: {log.source}
                        </span>
                        <span className="text-xs text-gray-400">|</span>
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {log.timestamp}
                        </span>
                        {log.count > 1 && (
                          <>
                            <span className="text-xs text-gray-400">|</span>
                            <span className="text-xs bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">
                              x{log.count}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminSystem;
