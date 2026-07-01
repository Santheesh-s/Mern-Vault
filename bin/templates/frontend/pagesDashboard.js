// Frontend page templates — Dashboard & Profile

export const dashboardPageTemplate = () => `import { useAuth } from '../context/AuthContext';
import MetricCard from '../components/cards/MetricCard';
import DataCard from '../components/cards/DataCard';
import { User, Shield, Key, Clock, Settings, FileText, LayoutDashboard, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user, isAdmin } = useAuth();

  const metrics = [
    { title: 'Account Status', value: 'Active', icon: User, trend: undefined, color: 'indigo' },
    { title: 'User Role', value: user?.role === 'admin' ? 'Administrator' : 'Standard User', icon: Shield, trend: undefined, color: 'violet' },
    { title: 'Session Security', value: 'High', icon: Key, trend: undefined, color: 'emerald' },
    { title: 'Token Expiry', value: '7 Days', icon: Clock, trend: undefined, color: 'amber' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Welcome back, <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">{user?.name}</span> 👋
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Here is your security-hardened MERN Vault account workspace overview.</p>
        </div>

        {/* Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {metrics.map((metric) => (
            <MetricCard key={metric.title} {...metric} />
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions & Account Details */}
          <div className="lg:col-span-2">
            <DataCard title="Account Information" icon={User} description="Detailed overview of your active profile details">
              <div className="mt-4 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/40">
                    <p className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase">Profile Identifier</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white mt-1 truncate">{user?._id || 'N/A'}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/40">
                    <p className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase">Registered Email</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white mt-1 truncate">{user?.email}</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100/50 dark:border-indigo-900/20 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">Need to update your security settings?</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Change your password or modify your name anytime.</p>
                  </div>
                  <Link to="/profile" className="flex items-center justify-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-medium shadow-md shadow-indigo-600/10 transition-all shrink-0">
                    <Settings className="w-3.5 h-3.5" /> Profile Settings
                  </Link>
                </div>
              </div>
            </DataCard>
          </div>

          {/* Platform Status */}
          <div>
            <DataCard title="Workspace Status" icon={Globe} description="System-level environment status">
              <div className="space-y-4 mt-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Database Connection</span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Connected
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800/60">
                  <span className="text-sm text-slate-600 dark:text-slate-400">API Gateway Proxy</span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">Active (/api)</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800/60">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Security Rate-Limiting</span>
                  <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">Enabled</span>
                </div>
                {isAdmin && (
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60">
                    <Link to="/admin" className="flex items-center justify-center gap-1.5 w-full py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-xs font-medium shadow-md shadow-violet-600/10 transition-all">
                      <LayoutDashboard className="w-3.5 h-3.5" /> Access Admin Panel
                    </Link>
                  </div>
                )}
              </div>
            </DataCard>
          </div>
        </div>
      </div>
    </div>
  );
};


export default Dashboard;
`;

export const profilePageTemplate = () => `import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import apiClient from '../api/apiClient';
import InputField from '../components/forms/InputField';
import { showSuccessToast, showErrorAlert } from '../utils/alerts';
import { User, Mail, Lock, Save, Loader2, Shield, Calendar } from 'lucide-react';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [profileLoading, setProfileLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    if (!name || !email) return showErrorAlert('Required', 'Name and email are required.');
    setProfileLoading(true);
    try {
      const { data } = await apiClient.put('/users/profile', { name, email });
      if (data.success) {
        updateUser(data.user);
        showSuccessToast('Profile updated successfully');
      }
    } catch (err) {
      showErrorAlert('Error', err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) return showErrorAlert('Required', 'Please fill in all password fields.');
    if (newPassword !== confirmPassword) return showErrorAlert('Mismatch', 'New passwords do not match.');
    if (newPassword.length < 6) return showErrorAlert('Weak', 'Password must be at least 6 characters.');
    setPasswordLoading(true);
    try {
      await apiClient.put('/users/password', { currentPassword, newPassword });
      showSuccessToast('Password changed successfully');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      showErrorAlert('Error', err.response?.data?.message || 'Failed to change password.');
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Profile Settings</h1>

        {/* User Info Banner */}
        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-6 mb-8 text-white">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl font-bold">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-bold">{user?.name}</h2>
              <p className="text-indigo-200 text-sm">{user?.email}</p>
              <div className="flex items-center gap-3 mt-1">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/20 text-xs font-medium">
                  <Shield className="w-3 h-3" /> {user?.role}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-indigo-200">
                  <Calendar className="w-3 h-3" /> Joined {new Date(user?.createdAt || Date.now()).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Form */}
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700/50 p-6 mb-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-indigo-500" /> Account Information
          </h3>
          <form onSubmit={handleProfileUpdate} className="space-y-4">
            <InputField
              label="Full Name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              icon={User}
            />
            <InputField
              label="Email Address"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={Mail}
            />
            <button type="submit" disabled={profileLoading} className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold hover:from-indigo-500 hover:to-violet-500 shadow-lg shadow-indigo-500/25 transition-all disabled:opacity-50 flex items-center gap-2">
              {profileLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {profileLoading ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>

        {/* Password Form */}
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700/50 p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Lock className="w-5 h-5 text-violet-500" /> Change Password
          </h3>
          <form onSubmit={handlePasswordUpdate} className="space-y-4">
            <InputField
              label="Current Password"
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
              icon={Lock}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                label="New Password"
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Min. 6 characters"
                icon={Lock}
              />
              <InputField
                label="Confirm Password"
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                icon={Lock}
              />
            </div>
            <button type="submit" disabled={passwordLoading} className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold hover:from-violet-500 hover:to-purple-500 shadow-lg shadow-violet-500/25 transition-all disabled:opacity-50 flex items-center gap-2">
              {passwordLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
              {passwordLoading ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
`;
