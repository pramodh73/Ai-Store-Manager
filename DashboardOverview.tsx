import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid 
} from 'recharts';
import { Sparkles, TrendingUp, AlertCircle, Calendar } from 'lucide-react';
import { DashboardSummary } from '../types';
import { KPICards } from '../components/KPICards';
import { TodayBriefingCard } from '../components/TodayBriefingCard';
import { StoreHealthScoreCard } from '../components/StoreHealthScoreCard';
import { AIAlertsList } from '../components/AIAlertsList';

interface DashboardOverviewProps {
  data: DashboardSummary;
  onExecuteAction: (actionType: string, productId: string, payload: any) => void;
  onInvestigateProduct: (productId: string) => void;
  onNavigateTab: (tab: string) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  data,
  onExecuteAction,
  onInvestigateProduct,
  onNavigateTab,
}) => {
  // Format Indian Rupee
  const formatINR = (val: number) => `₹${val.toLocaleString('en-IN')}`;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* 6 Key KPI Cards */}
      <KPICards 
        data={data} 
        onSelectHealthCard={() => onNavigateTab('overview')} 
      />

      {/* Proactive Morning Store Briefing (Hero Component) */}
      <TodayBriefingCard
        briefing={data.briefing}
        onExecuteAction={onExecuteAction}
        onInvestigateProduct={onInvestigateProduct}
      />

      {/* Store Health Diagnostic Score & Breakdown */}
      <StoreHealthScoreCard
        health={data.store_health}
        onNavigateTab={onNavigateTab}
      />

      {/* AI Problem-Cause-Recommendation Attention Alerts */}
      <AIAlertsList
        alerts={data.alerts}
        onInvestigate={onInvestigateProduct}
        onExecuteAction={onExecuteAction}
      />

      {/* 30-Day Sales & Conversion Trend Chart with AI Event Annotations */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-subtle">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4 mb-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-brand-600" />
              30-Day Store Revenue & AI Anomaly Tracking
            </h2>
            <p className="text-xs text-slate-500">
              Daily revenue fluctuation with highlighted competitive and inventory triggers
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Calendar className="h-3.5 w-3.5" />
            <span>30-Day Rolling Window</span>
          </div>
        </div>

        {/* Chart */}
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.recent_sales_trend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0c8be8" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#0c8be8" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis 
                dataKey="date" 
                tickLine={false} 
                axisLine={{ stroke: '#e2e8f0' }} 
                tick={{ fill: '#94a3b8', fontSize: 10 }}
                tickFormatter={(d) => d.slice(5)}
              />
              <YAxis 
                tickLine={false} 
                axisLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 10 }}
                tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`}
              />
              <Tooltip 
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    const item = payload[0].payload;
                    return (
                      <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-popover text-xs">
                        <div className="font-bold text-slate-800">{label}</div>
                        <div className="text-brand-600 font-extrabold text-sm mt-0.5">
                          Revenue: {formatINR(item.revenue)}
                        </div>
                        <div className="text-slate-500 text-[11px] mt-0.5">
                          Orders: {item.orders} | Conversion: {(item.conversion_rate * 100).toFixed(1)}%
                        </div>
                        {item.ai_event && (
                          <div className="mt-2 rounded-lg bg-amber-50 p-1.5 text-[10px] font-semibold text-amber-800 border border-amber-200 flex items-start gap-1">
                            <Sparkles className="h-3 w-3 shrink-0 mt-0.5 text-amber-600" />
                            <span>AI Signal: {item.ai_event}</span>
                          </div>
                        )}
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#0c8be8" 
                strokeWidth={2.5} 
                fillOpacity={1} 
                fill="url(#revenueGradient)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* AI Event Markers Bar */}
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 pt-3 border-t border-slate-100 text-xs">
          <div className="flex items-center gap-2 text-[11px] text-slate-600">
            <span className="h-2 w-2 rounded-full bg-rose-500 shrink-0" />
            <span>Day 23: Competitor Running Shoe Price Drop (-12%)</span>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-slate-600">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
            <span>Day 26: Smart Watch Pro viral surge (+31%)</span>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-slate-600">
            <span className="h-2 w-2 rounded-full bg-amber-500 shrink-0" />
            <span>Day 28: Wireless Earbuds low stock threshold (under 20 units)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
