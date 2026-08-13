import React, { useState } from 'react';
import { 
  X, Sparkles, Copy, Check, Megaphone, Camera, Globe, 
  Tag, Target, ArrowRight 
} from 'lucide-react';
import { CampaignKit } from '../types';

interface AICampaignModalProps {
  campaign: CampaignKit | null;
  onClose: () => void;
}

export const AICampaignModal: React.FC<AICampaignModalProps> = ({ campaign, onClose }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!campaign) return null;

  const copyText = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-fade-in">
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-600 text-white shadow-sm">
            <Megaphone className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900">AI Generated Marketing Kit</h2>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                Ready to Launch
              </span>
            </div>
            <p className="text-xs text-slate-500">
              High-converting creative assets for {campaign.product_title}
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {/* Campaign Title & Hook */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Campaign Name & Hook
            </div>
            <h3 className="mt-1 text-sm font-bold text-slate-900">
              {campaign.campaign_title}
            </h3>
            <p className="mt-1 text-xs italic text-brand-700 font-medium">
              "{campaign.hook}"
            </p>
          </div>

          {/* Promotional Copy Box */}
          <div className="rounded-2xl border border-slate-200 p-4 relative group">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-brand-600" />
                Storefront & Email Copy
              </span>
              <button
                onClick={() => copyText(campaign.promotional_copy, 'promo')}
                className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
              >
                {copiedKey === 'promo' ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                <span>{copiedKey === 'promo' ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              {campaign.promotional_copy}
            </p>
          </div>

          {/* Instagram Post Box */}
          <div className="rounded-2xl border border-slate-200 p-4 relative">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Camera className="h-3.5 w-3.5 text-pink-600" />
                Instagram Caption & Hashtags
              </span>
              <button
                onClick={() => copyText(campaign.instagram_caption, 'insta')}
                className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
              >
                {copiedKey === 'insta' ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                <span>{copiedKey === 'insta' ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
            <p className="text-xs text-slate-700 whitespace-pre-line leading-relaxed font-sans">
              {campaign.instagram_caption}
            </p>
          </div>

          {/* Paid Ads Headline & Meta Description */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Google / Meta Ad Headline
              </div>
              <div className="mt-1 text-xs font-bold text-slate-900">
                {campaign.ad_headline}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Call to Action
              </div>
              <div className="mt-1 text-xs font-bold text-brand-600">
                {campaign.call_to_action}
              </div>
            </div>
          </div>

          {/* Target Audience */}
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/40 p-3 text-xs text-slate-600">
            <span className="font-bold text-slate-800">Target Audience: </span>
            {campaign.target_audience}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
          <button
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors"
          >
            Close
          </button>
          <button
            onClick={() => {
              copyText(`${campaign.ad_headline}\n\n${campaign.promotional_copy}\n\n${campaign.instagram_caption}`, 'all');
            }}
            className="rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-brand-700 transition-colors flex items-center gap-1.5"
          >
            {copiedKey === 'all' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copiedKey === 'all' ? 'Entire Kit Copied!' : 'Copy Full Campaign Kit'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
