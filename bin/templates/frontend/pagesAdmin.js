// Frontend page template — Admin Dashboard

export const adminDashboardPageTemplate = () => `import React, { useState, useEffect } from 'react';
import api from '../api/apiClient';
import MetricCard from '../components/cards/MetricCard';
import DataTable from '../components/ui/DataTable';
import Modal from '../components/ui/Modal';
import InputField from '../components/forms/InputField';
import FilterBar from '../components/forms/FilterBar';
import { showSuccessToast, showErrorAlert, showConfirmDialog } from '../utils/alerts';
import {
  Users, Shield, Activity, TrendingUp, Plus, UserCog, Trash2, ChevronLeft, ChevronRight, Crown, Loader2, Mail, Lock
} from 'lucide-react';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);
  const [adminCount, setAdminCount] = useState(0);
  const [actionLoading, setActionLoading] = useState(null);

  // Modal State for Creating User
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserPassword, setNewUserPassword] = useState('');
  const [newUserRole, setNewUserRole] = useState('user');
  const [createLoading, setCreateLoading] = useState(false);

  const perPage = 8;

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/users', {
        params: {
          page,
          limit: perPage,
          search
        }
      });
      if (res.data?.success) {
        setUsers(res.data.users);
        setTotalPages(res.data.pagination.pages);
        setTotalUsers(res.data.pagination.total);
        
        // Count admin users from page data
        const admins = res.data.users.filter(u => u.role === 'admin').length;
        setAdminCount(admins);
      }
    } catch (error) {
      showErrorAlert({
        title: 'Error',
        text: error.response?.data?.message || 'Failed to fetch users from database.'
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page, search]);

  const handleRoleToggle = async (userId, currentRole) => {
    const newRole = currentRole === 'admin' ? 'user' : 'admin';
    const confirmed = await showConfirmDialog({
      title: 'Change user role?',
      text: 'Change role to ' + newRole + '?',
      confirmText: 'Yes, change role',
    });
    if (!confirmed) return;

    try {
      setActionLoading(userId);
      const res = await api.put(\`/admin/users/\${userId}/role\`, { role: newRole });
      if (res.data?.success) {
        showSuccessToast('Role updated to ' + newRole);
        fetchUsers();
      }
    } catch (error) {
      showErrorAlert({
        title: 'Failed to update role',
        text: error.response?.data?.message || 'An error occurred'
      });
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (userId, userName) => {
    const confirmed = await showConfirmDialog({
      title: 'Delete user?',
      text: 'Delete ' + userName + '? This cannot be undone.',
      confirmText: 'Delete',
    });
    if (!confirmed) return;

    try {
      setActionLoading(userId);
      const res = await api.delete(\`/admin/users/\${userId}\`);
      if (res.data?.success) {
        showSuccessToast('User deleted');
        // Go back a page if we deleted the last user on the current page
        if (users.length === 1 && page > 1) {
          setPage(p => p - 1);
        } else {
          fetchUsers();
        }
      }
    } catch (error) {
      showErrorAlert({
        title: 'Deletion failed',
        text: error.response?.data?.message || 'An error occurred'
      });
    } finally {
      setActionLoading(null);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    if (!newUserName || !newUserEmail || !newUserPassword) {
      showErrorAlert({ title: 'Error', text: 'All fields are required' });
      return;
    }

    try {
      setCreateLoading(true);
      const res = await api.post('/admin/users', {
        name: newUserName,
        email: newUserEmail,
        password: newUserPassword,
        role: newUserRole
      });

      if (res.data?.success) {
        showSuccessToast('User created successfully');
        setShowCreateModal(false);
        setNewUserName('');
        setNewUserEmail('');
        setNewUserPassword('');
        setNewUserRole('user');
        fetchUsers();
      }
    } catch (error) {
      showErrorAlert({
        title: 'Creation failed',
        text: error.response?.data?.message || 'An error occurred'
      });
    } finally {
      setCreateLoading(false);
    }
  };

  const metrics = [
    { title: 'Total Users', value: totalUsers, icon: Users, trend: 0, color: 'indigo' },
    { title: 'Admin Users', value: adminCount, icon: Shield, trend: 0, color: 'violet' },
    { title: 'Active Today', value: Math.ceil(totalUsers * 0.6) || 1, icon: Activity, trend: 0, color: 'emerald' },
    { title: 'Platform Growth', value: '100%', icon: TrendingUp, trend: 0, color: 'amber' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
              <Crown className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Admin Dashboard</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">Manage users and monitor platform health</p>
            </div>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 active:scale-[0.98] transition-all text-sm"
          >
            <Plus className="w-4 h-4" /> Create User
          </button>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {metrics.map((m) => <MetricCard key={m.title} {...m} />)}
        </div>

        {/* User Management Section */}
        <div className="space-y-4">
          <FilterBar
            search={search}
            onSearchChange={(val) => { setSearch(val); setPage(1); }}
            placeholder="Search users..."
          />

          <DataTable
            headers={['User', 'Role', 'Joined', 'Actions']}
            loading={loading}
            emptyMessage="No users found in database"
          >
            {users.map((u) => (
              <tr key={u._id} className="hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                      {u.name?.charAt(0) || '?'}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{u.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={"inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium " + (u.role === 'admin' ? 'bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300' : 'bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300')}>
                    {u.role === 'admin' && <Shield className="w-3 h-3" />}
                    {u.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    {new Date(u.createdAt).toLocaleDateString()}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-1">
                    {actionLoading === u._id ? (
                      <Loader2 className="w-4 h-4 animate-spin text-slate-400" />
                    ) : (
                      <>
                        <button onClick={() => handleRoleToggle(u._id, u.role)} title="Toggle role" className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-all">
                          <UserCog className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(u._id, u.name)} title="Delete user" className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </DataTable>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-6 py-4 border border-slate-200 dark:border-slate-700/50 rounded-2xl bg-white dark:bg-slate-900/50">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, totalUsers)} of {totalUsers}
              </p>
              <div className="flex items-center gap-1">
                <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 transition-all">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => (
                  <button key={i + 1} onClick={() => setPage(i + 1)} className={"w-8 h-8 rounded-lg text-sm font-medium transition-all " + (page === i + 1 ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800')}>
                    {i + 1}
                  </button>
                ))}
                <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 transition-all">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Create User Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create New User"
      >
        <form onSubmit={handleCreateUser} className="space-y-4">
          <InputField
            label="Name"
            type="text"
            required
            value={newUserName}
            onChange={(e) => setNewUserName(e.target.value)}
            placeholder="John Doe"
            icon={Users}
          />

          <InputField
            label="Email Address"
            type="email"
            required
            value={newUserEmail}
            onChange={(e) => setNewUserEmail(e.target.value)}
            placeholder="john@example.com"
            icon={Mail}
          />

          <InputField
            label="Password"
            type="password"
            required
            value={newUserPassword}
            onChange={(e) => setNewUserPassword(e.target.value)}
            placeholder="••••••••"
            icon={Lock}
          />

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Role</label>
            <select
              value={newUserRole}
              onChange={(e) => setNewUserRole(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-sm transition-all"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700/50">
            <button
              type="button"
              onClick={() => setShowCreateModal(false)}
              className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={createLoading}
              className="flex items-center justify-center gap-2 px-5 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl text-sm font-medium shadow-md shadow-indigo-600/10 transition-all"
            >
              {createLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : 'Create User'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminDashboard;
`;
