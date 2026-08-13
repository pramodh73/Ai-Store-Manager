import React from 'react';
import { Sparkles, CheckCircle, AlertTriangle, ShieldCheck, ArrowRight } from 'lucide-react';
import { StoreHealthScore } from '../types';

interface StoreHealthScoreCardProps {
  health: StoreHealthScore;
  onNavigateTab?: (tab: string) => void;
}

export const StoreHealthScoreCard: React.FC<StoreHealthScoreCardProps> = ({ 
  health, 
  onNavigateTab 
}) => {
  const metrics = [
    { label: 'Sales Performance', score: health.sales_performance, color: 'bg-emerald-500', tab: 'overview' },
    { label: 'Customer Satisfaction', score: health.customer_satisfaction, color: 'bg-amber-500', tab: 'reviews' },
    { label: 'Inventory Health', score: health.inventory_health, color: 'bg-indigo-500', tab: 'inventory' },
    { label: 'Pricing Competitiveness', score: health.pricing_competitiveness, color: 'bg-rose-500', tab: 'pricing' },
    { label: 'Product Performance', score: health.product_performance, color: 'bg-brand-500', tab: 'products' },
  ];

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-subtle">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-50 text-brand-600 border border-brand-100">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">AI Store Health Diagnostic</h2>
            <p className="text-[11px] text-slate-500">Continuous 360° multi-factor store audit</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="text-right">
            <div className="text-2xl font-black text-brand-600 leading-none">
              {health.overall_score}<span className="text-xs text-slate-400 font-normal">/100</span>
            </div>
            <span className="inline-block rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200 mt-1">
              Status: {health.grade}
            </span>
          </div>
        </div>
      </div>

      {/* 5-Dimensional Metric Progress Bars */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-5 gap-4">
        {metrics.map((m, idx) => (
          <div 
            key={idx} 
            onClick={() => onNavigateTab && onNavigateTab(m.tab)}
            className="rounded-xl border border-slate-100 bg-slate-50/60 p-2.5 hover:bg-slate-100/80 cursor-pointer transition-colors"
          >
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-slate-700 truncate">{m.label}</span>
              <span className="font-bold text-slate-900">{m.score}</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className={`h-full rounded-full ${m.color} transition-all duration-500`}
                style={{ width: `${m.score}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* AI Diagnostic Commentary Narrative */}
      <div className="mt-4 rounded-xl border border-brand-100 bg-gradient-to-r from-brand-50/70 to-indigo-50/40 p-3.5">
        <div className="flex items-start gap-2.5">
          <Sparkles className="h-4 w-4 text-brand-600 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-700 leading-relaxed font-normal">
            <span className="font-bold text-slate-900">AI Assessment: </span>
            {health.ai_narrative}
          </p>
        </div>
      </div>
    </div>
  );
};
