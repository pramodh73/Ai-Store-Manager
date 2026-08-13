import React, { useState, useEffect } from 'react';
import { 
  X, User, Store, Plus, Check, ShieldCheck, Mail, Building, 
  Sparkles, ArrowRight, UserPlus, RefreshCw, KeyRound 
} from 'lucide-react';
import { UserProfile } from '../types';
import { api } from '../services/api';

interface AccountProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile | null;
  onUserChange: (user: UserProfile) => void;
  onShowToast: (msg: string) => void;
}

export const AccountProfileModal: React.FC<AccountProfileModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onUserChange,
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'create' | 'switch' | 'addStore'>('profile');
  
  // Profile edit form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [activeStore, setActiveStore] = useState('');
  const [role, setRole] = useState('Store Owner');
  const [currency, setCurrency] = useState('INR');

  // Create new account form state
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newStoreName, setNewStoreName] = useState('');
  const [newCategory, setNewCategory] = useState('E-Commerce & Retail');

  // Add store form state
  const [addedStoreName, setAddedStoreName] = useState('');

  // Accounts list for switching
  const [accounts, setAccounts] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name);
      setEmail(currentUser.email);
      setActiveStore(currentUser.active_store);
      setRole(currentUser.role);
      setCurrency(currentUser.currency);
    }
  }, [currentUser, isOpen]);

  useEffect(() => {
    if (isOpen) {
      api.getAllAccounts()
        .then((accs) => setAccounts(accs))
        .catch((err) => console.error(err));
    }
  }, [isOpen, activeTab]);

  if (!isOpen) return null;

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updated = await api.updateUserProfile({
        name,
        email,
        active_store: activeStore,
        role,
        currency
      });
      onUserChange(updated);
      onShowToast(`Profile updated: ${updated.name} (${updated.active_store})`);
      onClose();
    } catch (err) {
      console.error(err);
      onShowToast("Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newStoreName.trim()) {
      onShowToast("Please enter your name and store name.");
      return;
    }
    setLoading(true);
    try {
      const created = await api.registerUser({
        name: newName,
        email: newEmail || `${newName.toLowerCase().replace(/\s+/g, '')}@store.com`,
        password: newPassword,
        store_name: newStoreName,
        category: newCategory
      });
      onUserChange(created);
      onShowToast(`🎉 Welcome ${created.name}! Your account for "${created.active_store}" is active.`);
      // Reset form
      setNewName('');
      setNewEmail('');
      setNewPassword('');
      setNewStoreName('');
      onClose();
    } catch (err) {
      console.error(err);
      onShowToast("Failed to create account.");
    } finally {
      setLoading(false);
    }
  };

  const handleSwitchAccount = async (userId: string) => {
    setLoading(true);
    try {
      const switched = await api.switchAccount(userId);
      onUserChange(switched);
      onShowToast(`Switched account to ${switched.name} (${switched.active_store})`);
      onClose();
    } catch (err) {
      console.error(err);
      onShowToast("Failed to switch account.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddStore = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!addedStoreName.trim()) return;
    setLoading(true);
    try {
      const updated = await api.addNewStore(addedStoreName.trim());
      onUserChange(updated);
      onShowToast(`Added new storefront: "${addedStoreName}"`);
      setAddedStoreName('');
      onClose();
    } catch (err) {
      console.error(err);
      onShowToast("Failed to add store.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-fade-in">
      <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-600 text-white shadow-sm">
            <User className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Seller Account & Store Settings</h2>
            <p className="text-xs text-slate-500">
              Create your own seller account or manage storefront profiles
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-b border-slate-100 pb-3">
          <button
            onClick={() => setActiveTab('profile')}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === 'profile'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
            }`}
          >
            My Profile & Store
          </button>
          <button
            onClick={() => setActiveTab('create')}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors flex items-center gap-1 ${
              activeTab === 'create'
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-brand-50 text-brand-700 hover:bg-brand-100'
            }`}
          >
            <UserPlus className="h-3.5 w-3.5" />
            <span>Create My Account</span>
          </button>
          <button
            onClick={() => setActiveTab('switch')}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors flex items-center gap-1 ${
              activeTab === 'switch'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
            }`}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Switch Account ({accounts.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('addStore')}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors flex items-center gap-1 ${
              activeTab === 'addStore'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Storefront</span>
          </button>
        </div>

        {/* Tab 1: Edit Profile */}
        {activeTab === 'profile' && (
          <form onSubmit={handleUpdateProfile} className="mt-4 space-y-3.5">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Seller Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2 text-xs text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2 text-xs text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Role
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2 text-xs text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
                >
                  <option value="Store Owner">Store Owner / Founder</option>
                  <option value="E-Commerce Manager">E-Commerce Manager</option>
                  <option value="Operations Director">Operations Director</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Active Storefront
                </label>
                <input
                  type="text"
                  value={activeStore}
                  onChange={(e) => setActiveStore(e.target.value)}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2 text-xs text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Store Currency
                </label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2 text-xs text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
                >
                  <option value="INR">₹ INR (Indian Rupee)</option>
                  <option value="USD">$ USD (US Dollar)</option>
                  <option value="EUR">€ EUR (Euro)</option>
                  <option value="GBP">£ GBP (British Pound)</option>
                </select>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-brand-700 disabled:opacity-50"
              >
                {loading ? 'Saving...' : 'Save Profile Changes'}
              </button>
            </div>
          </form>
        )}

        {/* Tab 2: Create New Account */}
        {activeTab === 'create' && (
          <form onSubmit={handleCreateAccount} className="mt-4 space-y-3.5">
            <div className="rounded-2xl border border-brand-100 bg-brand-50/70 p-3.5 text-xs text-brand-900 leading-relaxed">
              <div className="font-bold flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-brand-600" />
                <span>Create Your Own Personal Seller Account</span>
              </div>
              <p className="mt-1 text-[11px] text-slate-600">
                Replace the demo account with your own custom name and store brand. All AI analytics and briefings will personalize to you.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Alex Vance"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2 text-xs text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Work Email *
                </label>
                <input
                  type="email"
                  placeholder="e.g. alex@mystore.com"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2 text-xs text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Store Brand Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Vance Electronics Direct"
                  value={newStoreName}
                  onChange={(e) => setNewStoreName(e.target.value)}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2 text-xs text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Store Category
                </label>
                <input
                  type="text"
                  placeholder="e.g. Electronics, Apparel, Footwear"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2 text-xs text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Password / Passcode (Optional)
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2 text-xs text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-card hover:from-brand-700 hover:to-indigo-700 disabled:opacity-50 flex items-center gap-1.5"
              >
                <Check className="h-3.5 w-3.5" />
                <span>{loading ? 'Creating...' : 'Create Account & Connect Store'}</span>
              </button>
            </div>
          </form>
        )}

        {/* Tab 3: Switch Accounts */}
        {activeTab === 'switch' && (
          <div className="mt-4 space-y-3">
            <p className="text-xs text-slate-500">
              Select an account to switch active seller context:
            </p>
            <div className="space-y-2">
              {accounts.map((acc) => {
                const isCurrent = currentUser?.id === acc.id;
                return (
                  <div
                    key={acc.id}
                    className={`flex items-center justify-between rounded-2xl border p-3.5 transition-all ${
                      isCurrent
                        ? 'border-brand-300 bg-brand-50/50 shadow-subtle'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 font-bold text-white text-xs">
                        {acc.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-900">{acc.name}</span>
                          {isCurrent && (
                            <span className="rounded-full bg-emerald-100 px-2 py-0.2 text-[9px] font-bold text-emerald-800">
                              Active
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-0.5">
                          <Store className="h-3 w-3 text-slate-400" />
                          <span>{acc.active_store}</span>
                          <span>•</span>
                          <span>{acc.email}</span>
                        </div>
                      </div>
                    </div>

                    {!isCurrent && (
                      <button
                        onClick={() => handleSwitchAccount(acc.id)}
                        disabled={loading}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-brand-600 hover:bg-brand-50 shadow-subtle transition-colors"
                      >
                        Switch
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 4: Add Storefront */}
        {activeTab === 'addStore' && (
          <form onSubmit={handleAddStore} className="mt-4 space-y-3.5">
            <p className="text-xs text-slate-500">
              Add a new multi-channel store or secondary brand under your active seller account:
            </p>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                New Storefront Name *
              </label>
              <input
                type="text"
                placeholder="e.g. Velocity Athletics Official"
                value={addedStoreName}
                onChange={(e) => setAddedStoreName(e.target.value)}
                required
                className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2 text-xs text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading || !addedStoreName.trim()}
                className="rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-brand-700 disabled:opacity-50"
              >
                {loading ? 'Adding...' : 'Add & Switch to Store'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
