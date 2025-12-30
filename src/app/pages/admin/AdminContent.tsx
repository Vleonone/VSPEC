/**
 * AdminContent - Content moderation page
 */

import { useState } from 'react';
import { AdminHeader } from '../../components/admin/AdminHeader';
import {
  FileText,
  Flag,
  CheckCircle,
  XCircle,
  Eye,
  AlertTriangle,
  Clock,
  Search,
  Filter
} from 'lucide-react';

// Mock reported content
const mockReports = [
  { id: 1, title: 'API Documentation Guide', author: 'john@example.com', reason: 'Spam/Advertising', status: 'pending', reportedAt: '2024-12-26', reportedBy: 'user1@email.com' },
  { id: 2, title: 'Getting Started Tutorial', author: 'sarah@startup.io', reason: 'Copyright Violation', status: 'pending', reportedAt: '2024-12-25', reportedBy: 'user2@email.com' },
  { id: 3, title: 'Internal Team Notes', author: 'mike@company.com', reason: 'Inappropriate Content', status: 'reviewed', reportedAt: '2024-12-24', reportedBy: 'user3@email.com' },
  { id: 4, title: 'Product Roadmap 2025', author: 'emily@agency.co', reason: 'Misinformation', status: 'dismissed', reportedAt: '2024-12-23', reportedBy: 'user4@email.com' },
  { id: 5, title: 'Integration Guide', author: 'alex@design.io', reason: 'Spam/Advertising', status: 'pending', reportedAt: '2024-12-22', reportedBy: 'user5@email.com' },
];

const contentStats = {
  pendingReviews: 12,
  reviewedToday: 8,
  totalReports: 156,
  avgResponseTime: '2.5h',
};

export function AdminContent() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredReports = mockReports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || report.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">
            <Clock className="w-3 h-3" />
            Pending
          </span>
        );
      case 'reviewed':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
            <CheckCircle className="w-3 h-3" />
            Reviewed
          </span>
        );
      case 'dismissed':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
            <XCircle className="w-3 h-3" />
            Dismissed
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <AdminHeader
        title="Content Moderation"
        subtitle="Review reported content and manage publications"
      />

      <div className="p-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{contentStats.pendingReviews}</p>
                <p className="text-sm text-gray-500">Pending Reviews</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{contentStats.reviewedToday}</p>
                <p className="text-sm text-gray-500">Reviewed Today</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Flag className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{contentStats.totalReports}</p>
                <p className="text-sm text-gray-500">Total Reports</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{contentStats.avgResponseTime}</p>
                <p className="text-sm text-gray-500">Avg Response Time</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by title or author..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="reviewed">Reviewed</option>
                <option value="dismissed">Dismissed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Reports List */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="divide-y divide-gray-200">
            {filteredReports.map((report) => (
              <div key={report.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                      <FileText className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{report.title}</h3>
                      <p className="text-sm text-gray-500 mt-0.5">By: {report.author}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-xs text-gray-400">
                          Reported: {new Date(report.reportedAt).toLocaleDateString()}
                        </span>
                        <span className="text-xs text-gray-400">|</span>
                        <span className="text-xs text-gray-400">
                          Reason: {report.reason}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {getStatusBadge(report.status)}
                    <button
                      className="p-2 text-gray-400 hover:text-[#6C63FF] hover:bg-gray-100 rounded-lg transition-colors"
                      aria-label="View content"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                    {report.status === 'pending' && (
                      <>
                        <button
                          className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          aria-label="Approve"
                        >
                          <CheckCircle className="w-5 h-5" />
                        </button>
                        <button
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          aria-label="Remove"
                        >
                          <XCircle className="w-5 h-5" />
                        </button>
                      </>
                    )}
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

export default AdminContent;
