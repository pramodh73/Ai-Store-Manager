import React, { useState, useEffect } from 'react';
import { 
  X, Sparkles, AlertTriangle, TrendingDown, TrendingUp, Check, 
  IndianRupee, Star, Boxes, Percent, ShieldCheck, ArrowRight, Layers
} from 'lucide-react';
import { ProductAnalysis, Product } from '../types';
import { api } from '../services/api';

interface ProductDeepDiveModalProps {
  productId: string | null;
  onClose: () => void;
  onExecuteAction: (actionType: string, productId: string, payload: any) => void;
}

export const ProductDeepDiveModal: React.FC<ProductDeepDiveModalProps> = ({
  productId,
  onClose,
  onExecuteAction,
}) => {
  const [analysis, setAnalysis] = useState<ProductAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [customPrice, setCustomPrice] = useState<number>(2199);

  useEffect(() => {
    if (!productId) return;
    setLoading(true);
    api.getProductAnalysis(productId)
      .then((data) => {
        setAnalysis(data);
        if (data.pricing_analysis?.recommended_price) {
          setCustomPrice(data.pricing_analysis.recommended_price);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [productId]);

  if (!productId) return null;

  const formatINR = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-fade-in">
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-900 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {loading ? (
          <div className="flex h-72 flex-col items-center justify-center space-y-3">
            <div className="h-8 w-8 animate-spin rounded-full border-3 border-brand-500 border-t-transparent" />
            <p className="text-xs font-semibold text-slate-500">AI Agent analyzing multi-factor store data...</p>
          </div>
        ) : analysis ? (
          <div className="space-y-6">
            {/* Header Product Info */}
            <div className="flex flex-col sm:flex-row items-start gap-4 border-b border-slate-100 pb-5">
              <img
                src={analysis.product.image_url}
                alt={analysis.product.title}
                className="h-20 w-20 rounded-2xl object-cover border border-slate-200 shadow-sm shrink-0"
              />
              <div className="space-y-1 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {analysis.product.category}
                  </span>
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    analysis.product.status === 'PERFORMING_WELL'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : analysis.product.status === 'CRITICAL'
                      ? 'bg-rose-50 text-rose-700 border border-rose-200'
                      : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}>
                    {analysis.status_text}
                  </span>
                </div>

                <h1 className="text-lg font-bold text-slate-900">
                  {analysis.product.title}
                </h1>

                {/* Quick stats ribbon */}
                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-600">
                  <span className="font-bold text-slate-900 text-sm">
                    {formatINR(analysis.product.price)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <b>{analysis.product.rating}</b> ({analysis.product.review_count} reviews)
                  </span>
                  <span className="flex items-center gap-1">
                    <Boxes className="h-3.5 w-3.5 text-slate-400" />
                    <b>{analysis.product.inventory}</b> in stock
                  </span>
                  <span className="flex items-center gap-1">
                    <Percent className="h-3.5 w-3.5 text-slate-400" />
                    Conv: <b>{(analysis.product.conversion_rate * 100).toFixed(1)}%</b>
                  </span>
                </div>
              </div>
            </div>

            {/* AI Diagnosis Problem Headline */}
            <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-r from-amber-50/90 to-amber-100/40 p-4 shadow-subtle">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                <span>AI Performance Diagnosis</span>
              </div>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {analysis.problem_headline}
              </p>
            </div>

            {/* Why Did This Happen? Multi-Factor Root Causes */}
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-brand-600" />
                <span>Why is this happening? Supporting Diagnostic Signals:</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {analysis.supporting_factors.map((factor, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-3 shadow-subtle flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-[11px] font-semibold text-slate-500">
                        {factor.label}
                      </div>
                      <div className={`mt-0.5 text-base font-bold ${
                        factor.sentiment === 'bad' ? 'text-rose-600' : factor.sentiment === 'good' ? 'text-emerald-600' : 'text-slate-900'
                      }`}>
                        {factor.value}
                      </div>
                    </div>
                    <div className="mt-1 text-[11px] text-slate-600 leading-snug">
                      {factor.subtext}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Competitor Benchmarking Matrix */}
            {analysis.product.competitors && analysis.product.competitors.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="text-xs font-bold text-slate-800 mb-2">
                  Competitor Pricing Benchmarks
                </div>
                <div className="divide-y divide-slate-100 text-xs">
                  <div className="flex justify-between py-1.5 font-bold text-slate-900 bg-brand-50/50 px-2 rounded-lg">
                    <span>Your Store: Apex Gear</span>
                    <span>{formatINR(analysis.product.price)}</span>
                  </div>
                  {analysis.product.competitors.map((comp, i) => (
                    <div key={i} className="flex justify-between py-1.5 text-slate-600 px-2">
                      <span>{comp.name} ({comp.rating}⭐)</span>
                      <span className="font-semibold text-slate-900">{formatINR(comp.price)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* AI Recommendation Box */}
            <div className="rounded-2xl border border-brand-200 bg-gradient-to-br from-brand-50/80 to-indigo-50/60 p-4.5 shadow-subtle">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-900">
                <Sparkles className="h-4 w-4 text-brand-600" />
                <span>AI Recommendation & Action Plan</span>
              </div>
              <p className="mt-1.5 text-xs text-slate-700 leading-relaxed font-medium">
                {analysis.ai_recommendation}
              </p>

              {/* Action Buttons */}
              <div className="mt-4 flex flex-wrap items-center gap-3 pt-3 border-t border-brand-200/60">
                {analysis.product.id === 'prod_run_01' ? (
                  <>
                    <button
                      onClick={() => {
                        onExecuteAction('UPDATE_PRICE', analysis.product.id, { price: 2199.0 });
                        onClose();
                      }}
                      className="rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-brand-700 transition-colors flex items-center gap-1.5"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Apply Recommended Price (₹2,199)
                    </button>
                    <button
                      onClick={() => {
                        onExecuteAction('ADD_SIZE_GUIDE', analysis.product.id, { note: 'Size guide published' });
                        onClose();
                      }}
                      className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      Publish Sizing Guide Banner
                    </button>
                  </>
                ) : analysis.product.id === 'prod_buds_03' ? (
                  <button
                    onClick={() => {
                      onExecuteAction('RESTOCK_ORDER', analysis.product.id, { units: 100 });
                      onClose();
                    }}
                    className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-rose-700 transition-colors flex items-center gap-1.5"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Place Restock PO for 100 Units
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      onExecuteAction('PROMOTE_PRODUCT', analysis.product.id, {});
                      onClose();
                    }}
                    className="rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-brand-700 transition-colors flex items-center gap-1.5"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Generate Campaign Kit
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};
