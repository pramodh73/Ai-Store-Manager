import React from 'react';
import { 
  AlertCircle, AlertTriangle, Sparkles, ArrowRight, Check, 
  HelpCircle, ChevronRight, Zap
} from 'lucide-react';
import { AIAlert } from '../types';

interface AIAlertsListProps {
  alerts: AIAlert[];
  onInvestigate: (productId: string) => void;
  onExecuteAction: (actionType: string, productId: string, payload: any) => void;
}

export const AIAlertsList: React.FC<AIAlertsListProps> = ({
  alerts,
  onInvestigate,
  onExecuteAction,
}) => {
  const getSeverityBadge = (priority: string) => {
    switch (priority) {
      case 'HIGH':
        return {
          badge: 'bg-rose-100 text-rose-800 border-rose-200',
          dot: 'bg-rose-500',
          cardBorder: 'border-rose-200 hover:border-rose-300',
          label: '🔴 High Priority Alert',
          accent: 'from-rose-50/40 to-transparent'
        };
      case 'MEDIUM':
        return {
          badge: 'bg-amber-100 text-amber-800 border-amber-200',
          dot: 'bg-amber-500',
          cardBorder: 'border-amber-200 hover:border-amber-300',
          label: '🟠 Attention Required',
          accent: 'from-amber-50/40 to-transparent'
        };
      case 'OPPORTUNITY':
        return {
          badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          dot: 'bg-emerald-500',
          cardBorder: 'border-emerald-200 hover:border-emerald-300',
          label: '🟡 Growth Opportunity',
          accent: 'from-emerald-50/40 to-transparent'
        };
      default:
        return {
          badge: 'bg-slate-100 text-slate-800 border-slate-200',
          dot: 'bg-slate-500',
          cardBorder: 'border-slate-200',
          label: 'Notice',
          accent: 'from-slate-50 to-transparent'
        };
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Zap className="h-4 w-4 text-amber-500 fill-amber-500" />
            AI Attention Required & Opportunities
          </h2>
          <p className="text-xs text-slate-500">
            Explainable root causes identified automatically from your store data
          </p>
        </div>
        <span className="text-[11px] font-semibold text-brand-600 bg-brand-50 px-2.5 py-1 rounded-full border border-brand-100">
          {alerts.length} Active Insights
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3.5">
        {alerts.map((alert) => {
          const config = getSeverityBadge(alert.priority);
          return (
            <div
              key={alert.id}
              className={`relative rounded-2xl border ${config.cardBorder} bg-gradient-to-r ${config.accent} bg-white p-5 shadow-subtle hover:shadow-card transition-all duration-200`}
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                {/* Left Content */}
                <div className="space-y-3 flex-1">
                  {/* Top Bar with Badge & Impact Metric */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${config.badge}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
                      {config.label}
                    </span>
                    <span className="text-xs font-bold text-slate-800">
                      {alert.product_title}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                      {alert.impact_metric}
                    </span>
                  </div>

                  {/* Problem & Reason */}
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {alert.problem}
                    </h3>
                    <div className="mt-1.5 rounded-xl bg-slate-50/80 p-3 border border-slate-100">
                      <div className="text-[11px] font-bold text-slate-700 flex items-center gap-1 mb-1">
                        <span>🔍 Likely Reason:</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed font-normal">
                        {alert.likely_reason_summary}
                      </p>
                      
                      {/* Supporting Causes */}
                      <div className="mt-2 space-y-1">
                        {alert.root_causes.map((rc, idx) => (
                          <div key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-500">
                            <span className="text-brand-500 font-bold">•</span>
                            <span>{rc}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Recommended Actions */}
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Recommended Actions:
                    </div>
                    <ul className="space-y-1">
                      {alert.recommended_actions.map((act, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                          <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Action Trigger Buttons */}
                <div className="flex lg:flex-col items-center gap-2 shrink-0 self-end lg:self-center">
                  {alert.product_id && (
                    <button
                      onClick={() => onInvestigate(alert.product_id!)}
                      className="w-full lg:w-44 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-subtle hover:bg-slate-50 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <span>Investigate Details</span>
                      <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                    </button>
                  )}

                  <button
                    onClick={() => onExecuteAction(alert.action_type, alert.product_id || '', alert.action_payload)}
                    className="w-full lg:w-44 rounded-xl bg-brand-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm shadow-brand-500/20 hover:bg-brand-700 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Take Recommended Action</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
