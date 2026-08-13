import React from 'react';
import { 
  LayoutDashboard, ShoppingBag, MessageSquareHeart, Boxes, 
  CircleDollarSign, Megaphone, Bot, Sparkles, TrendingUp, HelpCircle
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onStartDemoGuide?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeTab, 
  onTabChange,
  onStartDemoGuide 
}) => {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard, badge: 'Live' },
    { id: 'products', label: 'Products', icon: ShoppingBag, badge: '28' },
    { id: 'reviews', label: 'Customer Voice', icon: MessageSquareHeart, badge: '⚠️ +32%' },
    { id: 'inventory', label: 'Inventory', icon: Boxes, badge: '1 Alert' },
    { id: 'pricing', label: 'Pricing', icon: CircleDollarSign, badge: '4 Gap' },
    { id: 'marketing', label: 'Marketing', icon: Megaphone, badge: 'Hot' },
    { id: 'chat', label: 'AI Manager', icon: Bot, badge: 'AI' },
  ];

  return (
    <aside className="w-64 border-r border-slate-200/80 bg-white/70 flex flex-col justify-between p-4 backdrop-blur-sm select-none">
      <div className="space-y-6">
        {/* Section Label */}
        <div>
          <div className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            Intelligence Modules
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-brand-50 text-brand-700 shadow-sm border border-brand-200/70'
                      : 'text-slate-600 hover:bg-slate-100/70 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`h-4 w-4 transition-transform duration-200 group-hover:scale-110 ${
                      isActive ? 'text-brand-600' : 'text-slate-400 group-hover:text-slate-600'
                    }`} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      isActive
                        ? 'bg-brand-600 text-white'
                        : item.badge.includes('Alert') || item.badge.includes('+32%')
                        ? 'bg-rose-100 text-rose-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Demo Quick Guide Box */}
        <div className="rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-50/90 to-sky-50/50 p-3.5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold text-brand-900">
            <Sparkles className="h-4 w-4 text-brand-600" />
            <span>Hackathon Demo Flow</span>
          </div>
          <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
            Follow the 8-step journey: Problem ➔ Root Cause ➔ AI Action.
          </p>
          <button
            onClick={onStartDemoGuide}
            className="mt-2.5 w-full rounded-lg bg-brand-600 py-1.5 text-center text-[11px] font-bold text-white shadow-sm hover:bg-brand-700 transition-colors"
          >
            ⚡ Start 3-Min Tour
          </button>
        </div>
      </div>

      {/* Bottom Mission Card */}
      <div className="pt-4 border-t border-slate-100">
        <div className="rounded-xl bg-slate-900 p-3 text-white">
          <div className="flex items-center gap-2">
            <Bot className="h-4 w-4 text-brand-400" />
            <span className="text-xs font-bold tracking-tight">AI Co-Pilot</span>
          </div>
          <p className="mt-1 text-[11px] text-slate-300 italic leading-snug">
            "Your store has data. Your AI Store Manager turns it into decisions."
          </p>
        </div>
      </div>
    </aside>
  );
};
