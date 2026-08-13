import React, { useState } from 'react';
import { 
  Bot, Search, Bell, Sparkles, Store, ChevronDown, CheckCircle2, AlertTriangle, 
  User, Plus, UserPlus, Settings 
} from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  onOpenChat: () => void;
  unreadAlertsCount?: number;
  onNavigate: (tab: string) => void;
  onSearchChange?: (term: string) => void;
  currentUser: UserProfile | null;
  onOpenAccountModal: () => void;
  onSwitchStore?: (store: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onOpenChat, 
  unreadAlertsCount = 3, 
  onNavigate,
  onSearchChange,
  currentUser,
  onOpenAccountModal,
  onSwitchStore
}) => {
  const [storeOpen, setStoreOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const stores = currentUser?.stores || ['Apex Gear Co.', 'UrbanStyle Direct'];
  const selectedStore = currentUser?.active_store || 'Apex Gear Co.';
  const userName = currentUser?.name || 'Rahul Sharma';
  const userRole = currentUser?.role || 'Store Owner';
  const initials = userName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    if (onSearchChange) onSearchChange(e.target.value);
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200/80 bg-white/90 px-6 backdrop-blur-md">
      {/* Brand & Store Selector */}
      <div className="flex items-center gap-6">
        <div 
          onClick={() => onNavigate('overview')}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-600 to-brand-400 text-white shadow-sm shadow-brand-500/20 group-hover:scale-105 transition-transform">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold tracking-tight text-slate-900 text-lg">AI Store Manager</span>
              <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-600 border border-brand-200">
                PRO
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-5 w-px bg-slate-200" />

        {/* Store Selector */}
        <div className="relative">
          <button
            onClick={() => setStoreOpen(!storeOpen)}
            className="flex items-center gap-2 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <Store className="h-3.5 w-3.5 text-slate-500" />
            <span>{selectedStore}</span>
            <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <ChevronDown className="h-3 w-3 text-slate-400" />
          </button>

          {storeOpen && (
            <div className="absolute left-0 mt-2 w-52 rounded-xl border border-slate-200 bg-white p-1.5 shadow-popover z-50 animate-fade-in">
              <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Active Storefronts
              </div>
              {stores.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    if (onSwitchStore) onSwitchStore(s);
                    setStoreOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs text-left ${
                    selectedStore === s ? 'bg-brand-50 text-brand-700 font-medium' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="truncate">{s}</span>
                  {selectedStore === s && <CheckCircle2 className="h-3.5 w-3.5 text-brand-600 shrink-0" />}
                </button>
              ))}
              
              <div className="mt-1 border-t border-slate-100 pt-1">
                <button
                  onClick={() => {
                    setStoreOpen(false);
                    onOpenAccountModal();
                  }}
                  className="flex w-full items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold text-brand-600 hover:bg-brand-50 transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add / Manage Stores</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Global Search & AI Actions */}
      <div className="flex items-center gap-3">
        {/* Search Input */}
        <div className="relative hidden md:block w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search products, alerts, feedback..."
            value={searchTerm}
            onChange={handleSearch}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 pl-9 pr-4 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none transition-all"
          />
        </div>

        {/* AI Employee Status Badge */}
        <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 border border-emerald-200/80">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>AI Manager Active</span>
        </div>

        {/* Quick Ask AI Button */}
        <button
          onClick={onOpenChat}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm shadow-brand-500/20 hover:from-brand-700 hover:to-brand-600 transition-all hover:scale-[1.02]"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Ask AI Manager</span>
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
          >
            <Bell className="h-4 w-4" />
            {unreadAlertsCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                {unreadAlertsCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-slate-200 bg-white p-3 shadow-popover z-50 animate-fade-in">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2">
                <span className="text-xs font-bold text-slate-900">AI Priority Notifications</span>
                <span className="text-[10px] font-medium text-brand-600 cursor-pointer" onClick={() => onNavigate('overview')}>View All</span>
              </div>
              <div className="space-y-2">
                <div 
                  onClick={() => { onNavigate('inventory'); setNotifOpen(false); }}
                  className="p-2 rounded-xl bg-rose-50/60 border border-rose-100 hover:bg-rose-50 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-rose-700">
                    <AlertTriangle className="h-3.5 w-3.5" /> Stockout Risk: Wireless Earbuds
                  </div>
                  <p className="text-[11px] text-slate-600 mt-0.5">Estimated 2.2 days remaining. Restock 100 units recommended.</p>
                </div>
                <div 
                  onClick={() => { onNavigate('products'); setNotifOpen(false); }}
                  className="p-2 rounded-xl bg-amber-50/60 border border-amber-100 hover:bg-amber-50 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-800">
                    <AlertTriangle className="h-3.5 w-3.5" /> Sales Drop: Running Shoes (-23%)
                  </div>
                  <p className="text-[11px] text-slate-600 mt-0.5">Competitor price drop + sizing complaints detected.</p>
                </div>
                <div 
                  onClick={() => { onNavigate('marketing'); setNotifOpen(false); }}
                  className="p-2 rounded-xl bg-brand-50/60 border border-brand-100 hover:bg-brand-50 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-brand-700">
                    <Sparkles className="h-3.5 w-3.5" /> Opportunity: Smart Watch Pro (+31%)
                  </div>
                  <p className="text-[11px] text-slate-600 mt-0.5">High rating + inventory available. Ready for ad campaign.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Account Avatar & Switcher */}
        <div 
          onClick={onOpenAccountModal}
          className="flex items-center gap-2 pl-2 border-l border-slate-200 cursor-pointer group hover:opacity-80 transition-opacity"
          title="Click to switch or create your account"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-slate-900 to-slate-700 font-bold text-white text-xs shadow-sm ring-2 ring-transparent group-hover:ring-brand-500/50 transition-all">
            {initials}
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-xs font-semibold text-slate-800 leading-none group-hover:text-brand-600 transition-colors flex items-center gap-1">
              <span>{userName}</span>
              <Settings className="h-3 w-3 text-slate-400 group-hover:text-brand-600" />
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">{userRole}</div>
          </div>
        </div>
      </div>
    </header>
  );
};
