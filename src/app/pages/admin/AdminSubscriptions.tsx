/**
 * AdminSubscriptions - Subscription management page
 */

import { useState } from 'react';
import { AdminHeader } from '../../components/admin/AdminHeader';
import { StatsCard } from '../../components/admin/StatsCard';
import {
  CreditCard,
  DollarSign,
  TrendingUp,
  Users,
  Search,
  Filter,
  MoreVertical,
  RefreshCw,
  XCircle,
  CheckCircle,
  Plus,
  X,
  Edit2,
  Trash2,
  Calendar,
  Gift
} from 'lucide-react';

interface Subscription {
  id: number;
  user: string;
  email: string;
  plan: 'Pro' | 'Team' | 'Enterprise';
  amount: number;
  status: 'active' | 'cancelled' | 'past_due' | 'trial';
  nextBilling: string;
  paymentMethod: string;
  startDate: string;
}

// Mock subscription data
const initialSubscriptions: Subscription[] = [
  { id: 1, user: 'Sarah Johnson', email: 'sarah@startup.io', plan: 'Team', amount: 49, status: 'active', nextBilling: '2025-01-15', paymentMethod: 'Visa ****4242', startDate: '2024-06-15' },
  { id: 2, user: 'Alex Wilson', email: 'alex@design.io', plan: 'Team', amount: 49, status: 'active', nextBilling: '2025-01-10', paymentMethod: 'Mastercard ****5555', startDate: '2024-05-10' },
  { id: 3, user: 'Emily Davis', email: 'emily@agency.co', plan: 'Pro', amount: 19, status: 'active', nextBilling: '2025-01-22', paymentMethod: 'Visa ****1234', startDate: '2024-07-22' },
  { id: 4, user: 'David Lee', email: 'david@corp.net', plan: 'Pro', amount: 19, status: 'cancelled', nextBilling: '-', paymentMethod: '-', startDate: '2024-03-01' },
  { id: 5, user: 'Anna Martinez', email: 'anna@studio.co', plan: 'Team', amount: 49, status: 'past_due', nextBilling: '2024-12-28', paymentMethod: 'Visa ****9876', startDate: '2024-04-28' },
];

const stats = {
  totalMRR: 15420,
  activeSubscriptions: 523,
  churnRate: 2.3,
  avgRevenue: 29.5,
};

const planPrices = {
  Pro: 19,
  Team: 49,
  Enterprise: 199
};

export function AdminSubscriptions() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(initialSubscriptions);
  const [searchQuery, setSearchQuery] = useState('');
  const [planFilter, setPlanFilter] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showActionMenu, setShowActionMenu] = useState<number | null>(null);
  const [selectedSubscription, setSelectedSubscription] = useState<Subscription | null>(null);
  const [showToast, setShowToast] = useState<string | null>(null);

  // Form state for add/edit
  const [formData, setFormData] = useState({
    user: '',
    email: '',
    plan: 'Pro' as 'Pro' | 'Team' | 'Enterprise',
    status: 'active' as 'active' | 'cancelled' | 'past_due' | 'trial',
    duration: 1, // months
    paymentMethod: 'Admin Grant'
  });

  const filteredSubscriptions = subscriptions.filter(sub => {
    const matchesSearch = sub.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         sub.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPlan = planFilter === 'all' || sub.plan.toLowerCase() === planFilter;
    return matchesSearch && matchesPlan;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
            <CheckCircle className="w-3 h-3" />
            Active
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
            <XCircle className="w-3 h-3" />
            Cancelled
          </span>
        );
      case 'past_due':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
            <RefreshCw className="w-3 h-3" />
            Past Due
          </span>
        );
      case 'trial':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
            <Gift className="w-3 h-3" />
            Trial
          </span>
        );
      default:
        return null;
    }
  };

  const handleAddSubscription = () => {
    if (!formData.user || !formData.email) {
      setShowToast('Please fill in all required fields');
      setTimeout(() => setShowToast(null), 3000);
      return;
    }

    const startDate = new Date();
    const nextBilling = new Date();
    nextBilling.setMonth(nextBilling.getMonth() + formData.duration);

    const newSubscription: Subscription = {
      id: Date.now(),
      user: formData.user,
      email: formData.email,
      plan: formData.plan,
      amount: planPrices[formData.plan],
      status: formData.status,
      nextBilling: nextBilling.toISOString().split('T')[0],
      paymentMethod: formData.paymentMethod,
      startDate: startDate.toISOString().split('T')[0]
    };

    setSubscriptions([newSubscription, ...subscriptions]);
    setShowAddModal(false);
    setFormData({
      user: '',
      email: '',
      plan: 'Pro',
      status: 'active',
      duration: 1,
      paymentMethod: 'Admin Grant'
    });
    setShowToast('Subscription added successfully');
    setTimeout(() => setShowToast(null), 3000);
  };

  const handleEditSubscription = () => {
    if (!selectedSubscription) return;

    const nextBilling = new Date();
    nextBilling.setMonth(nextBilling.getMonth() + formData.duration);

    const updatedSubscriptions = subscriptions.map(sub => {
      if (sub.id === selectedSubscription.id) {
        return {
          ...sub,
          user: formData.user,
          email: formData.email,
          plan: formData.plan,
          amount: planPrices[formData.plan],
          status: formData.status,
          nextBilling: formData.status === 'cancelled' ? '-' : nextBilling.toISOString().split('T')[0],
          paymentMethod: formData.paymentMethod
        };
      }
      return sub;
    });

    setSubscriptions(updatedSubscriptions);
    setShowEditModal(false);
    setSelectedSubscription(null);
    setShowToast('Subscription updated successfully');
    setTimeout(() => setShowToast(null), 3000);
  };

  const handleCancelSubscription = (sub: Subscription) => {
    const updatedSubscriptions = subscriptions.map(s => {
      if (s.id === sub.id) {
        return { ...s, status: 'cancelled' as const, nextBilling: '-' };
      }
      return s;
    });
    setSubscriptions(updatedSubscriptions);
    setShowActionMenu(null);
    setShowToast(`Subscription for ${sub.user} cancelled`);
    setTimeout(() => setShowToast(null), 3000);
  };

  const handleReactivateSubscription = (sub: Subscription) => {
    const nextBilling = new Date();
    nextBilling.setMonth(nextBilling.getMonth() + 1);

    const updatedSubscriptions = subscriptions.map(s => {
      if (s.id === sub.id) {
        return { ...s, status: 'active' as const, nextBilling: nextBilling.toISOString().split('T')[0] };
      }
      return s;
    });
    setSubscriptions(updatedSubscriptions);
    setShowActionMenu(null);
    setShowToast(`Subscription for ${sub.user} reactivated`);
    setTimeout(() => setShowToast(null), 3000);
  };

  const handleExtendSubscription = (sub: Subscription, months: number) => {
    const currentBilling = sub.nextBilling !== '-' ? new Date(sub.nextBilling) : new Date();
    currentBilling.setMonth(currentBilling.getMonth() + months);

    const updatedSubscriptions = subscriptions.map(s => {
      if (s.id === sub.id) {
        return { ...s, nextBilling: currentBilling.toISOString().split('T')[0], status: 'active' as const };
      }
      return s;
    });
    setSubscriptions(updatedSubscriptions);
    setShowActionMenu(null);
    setShowToast(`Extended subscription for ${sub.user} by ${months} month(s)`);
    setTimeout(() => setShowToast(null), 3000);
  };

  const handleDeleteSubscription = (sub: Subscription) => {
    setSubscriptions(subscriptions.filter(s => s.id !== sub.id));
    setShowActionMenu(null);
    setShowToast(`Subscription for ${sub.user} deleted`);
    setTimeout(() => setShowToast(null), 3000);
  };

  const openEditModal = (sub: Subscription) => {
    setSelectedSubscription(sub);
    setFormData({
      user: sub.user,
      email: sub.email,
      plan: sub.plan,
      status: sub.status,
      duration: 1,
      paymentMethod: sub.paymentMethod
    });
    setShowEditModal(true);
    setShowActionMenu(null);
  };

  return (
    <>
      <AdminHeader
        title="Subscriptions"
        subtitle="Manage customer subscriptions and billing"
      />

      <div className="p-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Monthly Recurring Revenue"
            value={`$${stats.totalMRR.toLocaleString()}`}
            change={18.2}
            changeLabel="vs last month"
            icon={DollarSign}
          />
          <StatsCard
            title="Active Subscriptions"
            value={stats.activeSubscriptions}
            change={8.3}
            changeLabel="vs last month"
            icon={Users}
            iconColor="#10B981"
            iconBgColor="rgba(16, 185, 129, 0.1)"
          />
          <StatsCard
            title="Churn Rate"
            value={`${stats.churnRate}%`}
            change={-0.5}
            changeLabel="vs last month"
            icon={TrendingUp}
            iconColor="#F59E0B"
            iconBgColor="rgba(245, 158, 11, 0.1)"
          />
          <StatsCard
            title="Avg Revenue per User"
            value={`$${stats.avgRevenue}`}
            change={5.2}
            changeLabel="vs last month"
            icon={CreditCard}
            iconColor="#8B5CF6"
            iconBgColor="rgba(139, 92, 246, 0.1)"
          />
        </div>

        {/* Filters & Add Button */}
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by user or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#7C85ED] focus:border-transparent"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <select
                value={planFilter}
                onChange={(e) => setPlanFilter(e.target.value)}
                className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#7C85ED] focus:border-transparent"
              >
                <option value="all">All Plans</option>
                <option value="pro">Pro</option>
                <option value="team">Team</option>
                <option value="enterprise">Enterprise</option>
              </select>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-[#7C85ED] text-white rounded-lg text-sm font-medium hover:bg-[#6B74DC] transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Subscription
            </button>
          </div>
        </div>

        {/* Subscriptions Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Plan
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Next Billing
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Payment Method
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredSubscriptions.map((sub) => (
                <tr key={sub.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-gray-900">{sub.user}</p>
                      <p className="text-sm text-gray-500">{sub.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      sub.plan === 'Team' ? 'bg-blue-100 text-blue-700' :
                      sub.plan === 'Enterprise' ? 'bg-amber-100 text-amber-700' :
                      'bg-purple-100 text-purple-700'
                    }`}>
                      {sub.plan}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">
                    ${sub.amount}/mo
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(sub.status)}
                  </td>
                  <td className="px-6 py-4 text-gray-500 text-sm">
                    {sub.nextBilling}
                  </td>
                  <td className="px-6 py-4 text-gray-500 text-sm">
                    {sub.paymentMethod}
                  </td>
                  <td className="px-6 py-4 text-right relative">
                    <button
                      onClick={() => setShowActionMenu(showActionMenu === sub.id ? null : sub.id)}
                      className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                      aria-label="More actions"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>

                    {/* Action Menu */}
                    {showActionMenu === sub.id && (
                      <div className="absolute right-6 top-12 z-50 w-48 bg-white rounded-xl shadow-lg border border-gray-200 py-1">
                        <button
                          onClick={() => openEditModal(sub)}
                          className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        >
                          <Edit2 className="w-4 h-4" />
                          Edit Subscription
                        </button>
                        {sub.status === 'cancelled' ? (
                          <button
                            onClick={() => handleReactivateSubscription(sub)}
                            className="w-full flex items-center gap-2 px-4 py-2 text-sm text-green-600 hover:bg-gray-50"
                          >
                            <CheckCircle className="w-4 h-4" />
                            Reactivate
                          </button>
                        ) : (
                          <button
                            onClick={() => handleCancelSubscription(sub)}
                            className="w-full flex items-center gap-2 px-4 py-2 text-sm text-orange-600 hover:bg-gray-50"
                          >
                            <XCircle className="w-4 h-4" />
                            Cancel Subscription
                          </button>
                        )}
                        <button
                          onClick={() => handleExtendSubscription(sub, 1)}
                          className="w-full flex items-center gap-2 px-4 py-2 text-sm text-blue-600 hover:bg-gray-50"
                        >
                          <Calendar className="w-4 h-4" />
                          Extend 1 Month
                        </button>
                        <button
                          onClick={() => handleExtendSubscription(sub, 12)}
                          className="w-full flex items-center gap-2 px-4 py-2 text-sm text-blue-600 hover:bg-gray-50"
                        >
                          <Gift className="w-4 h-4" />
                          Extend 1 Year
                        </button>
                        <div className="border-t border-gray-100 my-1" />
                        <button
                          onClick={() => handleDeleteSubscription(sub)}
                          className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-gray-50"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Subscription Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Add Subscription</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  User Name *
                </label>
                <input
                  type="text"
                  value={formData.user}
                  onChange={(e) => setFormData({ ...formData, user: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#7C85ED] focus:border-transparent"
                  placeholder="Enter user name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#7C85ED] focus:border-transparent"
                  placeholder="Enter email address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Plan
                </label>
                <select
                  value={formData.plan}
                  onChange={(e) => setFormData({ ...formData, plan: e.target.value as 'Pro' | 'Team' | 'Enterprise' })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#7C85ED] focus:border-transparent"
                >
                  <option value="Pro">Pro - $19/mo</option>
                  <option value="Team">Team - $49/mo</option>
                  <option value="Enterprise">Enterprise - $199/mo</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as 'active' | 'trial' })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#7C85ED] focus:border-transparent"
                >
                  <option value="active">Active</option>
                  <option value="trial">Trial</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Duration (Months)
                </label>
                <select
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#7C85ED] focus:border-transparent"
                >
                  <option value={1}>1 Month</option>
                  <option value={3}>3 Months</option>
                  <option value={6}>6 Months</option>
                  <option value={12}>12 Months (1 Year)</option>
                  <option value={24}>24 Months (2 Years)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Payment Method
                </label>
                <input
                  type="text"
                  value={formData.paymentMethod}
                  onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#7C85ED] focus:border-transparent"
                  placeholder="e.g., Admin Grant, Visa ****1234"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddSubscription}
                className="flex-1 px-4 py-2 bg-[#7C85ED] text-white rounded-lg text-sm font-medium hover:bg-[#6B74DC] transition-colors"
              >
                Add Subscription
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Subscription Modal */}
      {showEditModal && selectedSubscription && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Edit Subscription</h2>
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setSelectedSubscription(null);
                }}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  User Name
                </label>
                <input
                  type="text"
                  value={formData.user}
                  onChange={(e) => setFormData({ ...formData, user: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#7C85ED] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#7C85ED] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Plan
                </label>
                <select
                  value={formData.plan}
                  onChange={(e) => setFormData({ ...formData, plan: e.target.value as 'Pro' | 'Team' | 'Enterprise' })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#7C85ED] focus:border-transparent"
                >
                  <option value="Pro">Pro - $19/mo</option>
                  <option value="Team">Team - $49/mo</option>
                  <option value="Enterprise">Enterprise - $199/mo</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as 'active' | 'cancelled' | 'past_due' | 'trial' })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#7C85ED] focus:border-transparent"
                >
                  <option value="active">Active</option>
                  <option value="trial">Trial</option>
                  <option value="past_due">Past Due</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Extend Duration
                </label>
                <select
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#7C85ED] focus:border-transparent"
                >
                  <option value={0}>No Extension</option>
                  <option value={1}>+1 Month</option>
                  <option value={3}>+3 Months</option>
                  <option value={6}>+6 Months</option>
                  <option value={12}>+12 Months</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Payment Method
                </label>
                <input
                  type="text"
                  value={formData.paymentMethod}
                  onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#7C85ED] focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setSelectedSubscription(null);
                }}
                className="flex-1 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleEditSubscription}
                className="flex-1 px-4 py-2 bg-[#7C85ED] text-white rounded-lg text-sm font-medium hover:bg-[#6B74DC] transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-green-400" />
          {showToast}
        </div>
      )}

      {/* Click outside to close action menu */}
      {showActionMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowActionMenu(null)}
        />
      )}
    </>
  );
}

export default AdminSubscriptions;
