import React, { useState, useEffect } from 'react';
import { 
  MessageSquareHeart, ThumbsUp, ThumbsDown, AlertTriangle, 
  Sparkles, Star, Tag, CheckCircle2, TrendingUp, Filter 
} from 'lucide-react';
import { api } from '../services/api';

interface ReviewIntelligencePageProps {
  onInvestigateProduct?: (productId: string) => void;
}

export const ReviewIntelligencePage: React.FC<ReviewIntelligencePageProps> = ({
  onInvestigateProduct
}) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [sentimentFilter, setSentimentFilter] = useState('ALL');

  useEffect(() => {
    setLoading(true);
    api.getReviewsData()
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

  const filteredSnippets = sentimentFilter === 'ALL'
    ? data.representative_snippets
    : data.representative_snippets.filter((s: any) => s.type === sentimentFilter);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <MessageSquareHeart className="h-5 w-5 text-rose-500" />
          Customer Voice & Review Intelligence
        </h1>
        <p className="text-xs text-slate-500">
          AI continuously summarizes 150+ customer reviews into actionable product quality signals.
        </p>
      </div>

      {/* Hero Emerging Issue Alert Banner */}
      <div className="rounded-2xl border border-rose-200 bg-gradient-to-r from-rose-50 via-white to-amber-50 p-4.5 shadow-subtle">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-100 text-rose-700 shrink-0">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-bold text-white uppercase">
                  Emerging Issue Spike
                </span>
                <span className="text-xs font-bold text-rose-700">
                  {data.emerging_issue.trend_badge}
                </span>
              </div>
              <h2 className="text-sm font-bold text-slate-900 mt-1">
                {data.emerging_issue.title} — {data.emerging_issue.category_affected}
              </h2>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                {data.emerging_issue.description}
              </p>
            </div>
          </div>

          <button
            onClick={() => onInvestigateProduct && onInvestigateProduct('prod_run_01')}
            className="self-start sm:self-center shrink-0 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-slate-800 transition-colors"
          >
            Investigate Footwear Sizing
          </button>
        </div>
      </div>

      {/* Top Sentiment Cards & Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Sentiment Distribution Card */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4.5 shadow-subtle flex flex-col justify-between">
          <div className="text-xs font-bold text-slate-900 mb-3">
            Overall Sentiment Score
          </div>
          <div className="flex items-center gap-4">
            <div className="text-3xl font-black text-emerald-600">
              {data.sentiment_distribution.positive}%
            </div>
            <div className="text-xs text-slate-500">
              <div className="font-semibold text-slate-800">Positive Sentiment</div>
              <div>From {data.total_reviews} verified reviews</div>
            </div>
          </div>

          {/* Bar ratio */}
          <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-slate-100">
            <div style={{ width: `${data.sentiment_distribution.positive}%` }} className="bg-emerald-500" />
            <div style={{ width: `${data.sentiment_distribution.neutral}%` }} className="bg-amber-400" />
            <div style={{ width: `${data.sentiment_distribution.negative}%` }} className="bg-rose-500" />
          </div>

          <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500 font-semibold">
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Pos {data.sentiment_distribution.positive}%</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-400" /> Neu {data.sentiment_distribution.neutral}%</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-rose-500" /> Neg {data.sentiment_distribution.negative}%</span>
          </div>
        </div>

        {/* What Customers Like */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4.5 shadow-subtle">
          <div className="flex items-center justify-between text-xs font-bold text-slate-900 mb-2">
            <span className="flex items-center gap-1.5 text-emerald-700">
              <ThumbsUp className="h-3.5 w-3.5" /> What Customers Love
            </span>
          </div>
          <div className="space-y-2 mt-3">
            {data.customers_like.slice(0, 4).map((item: any, i: number) => (
              <div key={i} className="flex items-center justify-between text-xs rounded-xl bg-emerald-50/50 p-2 border border-emerald-100">
                <span className="font-semibold text-slate-800">{item.topic}</span>
                <span className="text-[11px] font-bold text-emerald-700">{item.sentiment_pct}% Pos</span>
              </div>
            ))}
          </div>
        </div>

        {/* What Customers Dislike */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4.5 shadow-subtle">
          <div className="flex items-center justify-between text-xs font-bold text-slate-900 mb-2">
            <span className="flex items-center gap-1.5 text-rose-700">
              <ThumbsDown className="h-3.5 w-3.5" /> Recurring Pain Points
            </span>
          </div>
          <div className="space-y-2 mt-3">
            {data.customers_dislike.map((item: any, i: number) => (
              <div key={i} className="flex items-center justify-between text-xs rounded-xl bg-rose-50/50 p-2 border border-rose-100">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-slate-800">{item.topic}</span>
                  {item.trend && (
                    <span className="rounded bg-rose-200/60 px-1 py-0.2 text-[9px] font-bold text-rose-800">
                      {item.trend}
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-bold text-slate-500">{item.mention_count} mentions</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Representative Customer Voice Snippets */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-subtle">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900">Representative Customer Review Snippets</h2>
            <p className="text-xs text-slate-500">AI-clustered representative feedback across key products</p>
          </div>

          <div className="flex items-center gap-1.5">
            {['ALL', 'POSITIVE', 'NEGATIVE'].map((tab) => (
              <button
                key={tab}
                onClick={() => setSentimentFilter(tab)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                  sentimentFilter === tab
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredSnippets.map((snip: any, idx: number) => (
            <div
              key={idx}
              className={`rounded-xl border p-3.5 text-xs shadow-subtle ${
                snip.type === 'POSITIVE'
                  ? 'border-emerald-100 bg-emerald-50/30'
                  : 'border-rose-100 bg-rose-50/30'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-bold text-slate-900">{snip.product}</span>
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="h-3 w-3 fill-amber-400" />
                  <span className="font-bold text-slate-800 text-[11px]">{snip.rating}.0</span>
                </div>
              </div>
              <p className="text-slate-700 italic leading-relaxed">
                "{snip.text}"
              </p>
              <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400 pt-2 border-t border-slate-200/50">
                <span>Buyer: {snip.customer}</span>
                <span className="font-semibold text-brand-600">Aspect: {snip.aspect}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
