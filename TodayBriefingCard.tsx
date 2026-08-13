import React from 'react';
import { 
  Sun, Sparkles, AlertTriangle, ArrowRight, CheckCircle, 
  TrendingUp, Boxes, Tag, ShieldAlert
} from 'lucide-react';
import { TodayStoreBriefing, BriefingItem } from '../types';

interface TodayBriefingCardProps {
  briefing: TodayStoreBriefing;
  onExecuteAction: (actionType: string, productId: string, payload: any) => void;
  onInvestigateProduct: (productId: string) => void;
}

export const TodayBriefingCard: React.FC<TodayBriefingCardProps> = ({
  briefing,
  onExecuteAction,
  onInvestigateProduct,
}) => {
  const getItemBadge = (type: string) => {
    switch (type) {
      case 'RESTOCK':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'INVESTIGATE':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'CUSTOMER_INSIGHT':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'OPPORTUNITY':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="rounded-2xl border border-brand-200/70 bg-gradient-to-b from-white via-white to-brand-50/20 p-5 shadow-card ai-glow-border">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-100/80 text-amber-600 shadow-inner">
            <Sun className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900">{briefing.greeting}</h2>
              <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-[10px] font-bold text-brand-800">
                Morning AI Briefing
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">{briefing.headline}</p>
          </div>
        </div>

        <div className="text-xs font-semibold text-slate-400 self-start sm:self-auto">
          {briefing.generated_at}
        </div>
      </div>

      {/* 4 Prioritized Action Items */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {briefing.briefing_items.map((item, idx) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-subtle hover:border-brand-300 hover:shadow-card transition-all duration-200"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-base">{item.emoji}</span>
                <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${getItemBadge(item.type)}`}>
                  Priority #{idx + 1}
                </span>
              </div>

              <h3 className="mt-2 text-xs font-bold text-slate-900 leading-snug">
                {item.title}
              </h3>
              <p className="mt-1 text-[11px] font-medium text-slate-700 leading-snug">
                {item.summary}
              </p>
              <p className="mt-1.5 text-[10px] text-slate-500 leading-relaxed">
                {item.detail}
              </p>
            </div>

            <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center gap-2">
              <button
                onClick={() => onExecuteAction(item.action_type, item.product_id || '', item.payload)}
                className="flex-1 rounded-lg bg-brand-600 px-2 py-1.5 text-center text-[11px] font-bold text-white shadow-sm hover:bg-brand-700 transition-colors"
              >
                {item.action_label}
              </button>
              {item.product_id && (
                <button
                  onClick={() => onInvestigateProduct(item.product_id!)}
                  title="Investigate Root Causes"
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  Details
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Action Plan Checklist */}
      <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1.5">
          <CheckCircle className="h-3.5 w-3.5 text-emerald-600" />
          Today's Recommended Execution Priorities:
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-slate-700 font-medium">
          {briefing.top_priorities.map((pri, i) => (
            <li key={i} className="flex items-start gap-1.5">
              <span className="text-brand-600 font-bold">{i + 1}.</span>
              <span>{pri}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
