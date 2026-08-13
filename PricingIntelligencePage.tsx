import React, { useState, useEffect } from 'react';
import { 
  CircleDollarSign, TrendingUp, TrendingDown, Sparkles, 
  ArrowRight, Check, AlertTriangle, ShieldCheck, Scale 
} from 'lucide-react';
import { api } from '../services/api';

interface PricingIntelligencePageProps {
  onExecuteAction: (actionType: string, productId: string, payload: any) => void;
  onInvestigateProduct?: (productId: string) => void;
}

export const PricingIntelligencePage: React.FC<PricingIntelligencePageProps> = ({
  onExecuteAction,
  onInvestigateProduct,
}) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getPricingData()
      .then((res) => setData(res))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return (
      <div className="flex h-72 items-center justify-center space-y-3">
        <div className="h-8 w-8 animate-spin rounded-full border-3 border-brand-500 border-t-transparent" />
      </div>
    );
  }

  const formatINR = (val: number) => `₹${val.toLocaleString('en-IN')}`;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <CircleDollarSign className="h-5 w-5 text-emerald-600" />
          Pricing Competitiveness & Elasticity Intelligence
        </h1>
        <p className="text-xs text-slate-500">
          AI continuously benchmarks market prices against Amazon & Flipkart competitors to detect margin and conversion opportunities.
        </p>
      </div>

      {/* AI Key Finding Summary Box */}
      <div className="rounded-2xl border border-brand-200 bg-gradient-to-r from-brand-50/80 to-indigo-50/50 p-4.5 shadow-subtle">
        <div className="flex items-start gap-3">
          <Sparkles className="h-5 w-5 text-brand-600 shrink-0 mt-0.5" />
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-brand-900">
              AI Market Pricing Assessment
            </div>
            <p className="mt-1 text-xs text-slate-700 leading-relaxed font-medium">
              {data.key_finding}
            </p>
          </div>
        </div>
      </div>

      {/* Pricing Opportunities List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Scale className="h-4 w-4 text-slate-600" />
            High-Impact Price Test Recommendations
          </h2>
          <span className="text-xs text-slate-500 font-semibold">
            {data.opportunities.length} Items with Price Gap &gt; 5%
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5">
          {data.opportunities.map((opp: any) => (
            <div
              key={opp.product_id}
              className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-subtle hover:shadow-card transition-all duration-200"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Left details */}
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-[10px] font-bold text-rose-700 border border-rose-200">
                      +{opp.price_gap_pct}% Price Gap
                    </span>
                    <h3 className="text-sm font-bold text-slate-900">
                      {opp.product_title}
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs pt-1">
                    <div className="rounded-xl bg-slate-50 p-2.5">
                      <div className="text-[10px] font-semibold text-slate-400">Your Current Price</div>
                      <div className="text-sm font-bold text-slate-900">{formatINR(opp.current_price)}</div>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-2.5">
                      <div className="text-[10px] font-semibold text-slate-400">Competitor Average</div>
                      <div className="text-sm font-bold text-slate-700">{formatINR(opp.competitor_avg)}</div>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-2.5">
                      <div className="text-[10px] font-semibold text-slate-400">Competitor Range</div>
                      <div className="text-xs font-semibold text-slate-600 mt-0.5">
                        {formatINR(opp.competitor_min)} – {formatINR(opp.competitor_max)}
                      </div>
                    </div>
                    <div className="rounded-xl bg-brand-50 p-2.5 border border-brand-100">
                      <div className="text-[10px] font-bold text-brand-700">Recommended Test</div>
                      <div className="text-sm font-black text-brand-800">
                        {formatINR(opp.recommended_price_min)} – {formatINR(opp.recommended_price_max)}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-normal pt-1">
                    <span className="font-semibold text-slate-800">AI Rationale: </span>
                    {opp.rationale}
                  </p>

                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                    <TrendingUp className="h-3.5 w-3.5" />
                    <span>Projected Outcome: {opp.sales_impact_estimate}</span>
                  </div>
                </div>

                {/* Right Action */}
                <div className="shrink-0 flex flex-col items-center gap-2 self-end lg:self-center">
                  <button
                    onClick={() => onExecuteAction('UPDATE_PRICE', opp.product_id, { price: opp.recommended_price_max })}
                    className="w-full lg:w-48 rounded-xl bg-brand-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-brand-700 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>Apply {formatINR(opp.recommended_price_max)}</span>
                  </button>

                  {onInvestigateProduct && (
                    <button
                      onClick={() => onInvestigateProduct(opp.product_id)}
                      className="w-full lg:w-48 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
                    >
                      Investigate Product
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Category Benchmark Summary */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-subtle">
        <h2 className="text-sm font-bold text-slate-900 mb-3">Category Price Index Benchmark</h2>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
          {data.competitor_price_trends.map((cat: any, i: number) => (
            <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/60 p-3">
              <div className="font-bold text-slate-800">{cat.category}</div>
              <div className="mt-1 flex items-center justify-between text-slate-600">
                <span>Our Avg: {formatINR(cat.our_avg)}</span>
                <span className={`font-bold text-[11px] ${cat.gap_pct > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                  {cat.gap_pct > 0 ? `+${cat.gap_pct}%` : `${cat.gap_pct}%`}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
