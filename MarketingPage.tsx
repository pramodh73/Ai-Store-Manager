import React, { useState, useEffect } from 'react';
import { 
  Megaphone, Sparkles, TrendingUp, Star, Boxes, 
  ArrowRight, Check, Target, Zap 
} from 'lucide-react';
import { api } from '../services/api';
import { CampaignKit } from '../types';
import { AICampaignModal } from '../components/AICampaignModal';

export const MarketingPage: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [campaignKit, setCampaignKit] = useState<CampaignKit | null>(null);
  const [generatingFor, setGeneratingFor] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    api.getMarketingOpportunities()
      .then((res) => setData(res))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleGenerateCampaign = (productId: string) => {
    setGeneratingFor(productId);
    api.generateCampaign(productId)
      .then((kit) => setCampaignKit(kit))
      .catch((err) => console.error(err))
      .finally(() => setGeneratingFor(null));
  };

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
          <Megaphone className="h-5 w-5 text-indigo-600" />
          Marketing Opportunities & AI Ad Generator
        </h1>
        <p className="text-xs text-slate-500">
          AI discovers high-margin, trending products with ready inventory and generates complete ad campaigns in seconds.
        </p>
      </div>

      {/* Top Hero Candidate Pick: Smart Watch Pro */}
      {data.top_candidate && (
        <div className="rounded-2xl border border-brand-200 bg-gradient-to-br from-brand-50/90 via-white to-indigo-50/60 p-6 shadow-card ai-glow-border">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-gradient-to-r from-brand-600 to-indigo-600 px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                  🎯 Top Promotion Candidate
                </span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  Readiness Score: {data.top_candidate.readiness_score}/100
                </span>
              </div>

              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {data.top_candidate.product_title}
                </h2>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {data.ai_rationale}
                </p>
              </div>

              {/* Key Signal Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 text-xs">
                <div className="rounded-xl border border-slate-200 bg-white p-2.5 shadow-subtle">
                  <div className="text-[10px] font-semibold text-slate-400">Sales Growth</div>
                  <div className="text-sm font-bold text-emerald-600">+{data.top_candidate.sales_growth_pct}% 7d</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-2.5 shadow-subtle">
                  <div className="text-[10px] font-semibold text-slate-400">Rating</div>
                  <div className="text-sm font-bold text-slate-900 flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {data.top_candidate.rating} ⭐
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-2.5 shadow-subtle">
                  <div className="text-[10px] font-semibold text-slate-400">Stock Readiness</div>
                  <div className="text-sm font-bold text-slate-900">{data.top_candidate.inventory} Units</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-2.5 shadow-subtle">
                  <div className="text-[10px] font-semibold text-slate-400">Current Price</div>
                  <div className="text-sm font-bold text-brand-600">{formatINR(data.top_candidate.price)}</div>
                </div>
              </div>
            </div>

            {/* Action */}
            <div className="shrink-0 flex flex-col items-center gap-2">
              <button
                onClick={() => handleGenerateCampaign(data.top_candidate.product_id)}
                disabled={generatingFor === data.top_candidate.product_id}
                className="w-full sm:w-56 rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 py-3 px-4 text-xs font-bold text-white shadow-card hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
              >
                <Sparkles className="h-4 w-4" />
                <span>
                  {generatingFor === data.top_candidate.product_id ? 'Generating...' : '⚡ Generate Campaign Kit'}
                </span>
              </button>
              <span className="text-[11px] text-slate-400 font-medium">
                Generates Ad, Instagram & Email copy
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Other Promotion Candidates */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-subtle">
        <h2 className="text-sm font-bold text-slate-900 mb-3">
          All Ranked Promotion Candidates
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {data.all_candidates.map((cand: any) => (
            <div
              key={cand.product_id}
              className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 shadow-subtle hover:bg-white hover:shadow-card transition-all duration-200"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-bold text-slate-400 uppercase text-[10px]">{cand.category}</span>
                  <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold text-brand-700">
                    Score: {cand.readiness_score}
                  </span>
                </div>
                <h3 className="font-bold text-slate-900 text-xs">{cand.product_title}</h3>
                <div className="mt-2 space-y-1">
                  {cand.key_reasons.map((r: string, idx: number) => (
                    <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-600">
                      <Check className="h-3 w-3 text-emerald-600 shrink-0" />
                      <span>{r}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-2.5 border-t border-slate-200/60 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">{formatINR(cand.price)}</span>
                <button
                  onClick={() => handleGenerateCampaign(cand.product_id)}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-brand-600 hover:bg-brand-50 transition-colors"
                >
                  Generate Ads
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Campaign Kit Output Modal */}
      <AICampaignModal
        campaign={campaignKit}
        onClose={() => setCampaignKit(null)}
      />
    </div>
  );
};
