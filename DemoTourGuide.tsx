import React from 'react';
import { 
  Sparkles, CheckCircle2, ChevronRight, X, ArrowRight, Play, Award 
} from 'lucide-react';

interface DemoTourGuideProps {
  currentStep: number;
  isOpen: boolean;
  onClose: () => void;
  onStepSelect: (step: number) => void;
}

export const DemoTourGuide: React.FC<DemoTourGuideProps> = ({
  currentStep,
  isOpen,
  onClose,
  onStepSelect,
}) => {
  if (!isOpen) return null;

  const steps = [
    {
      num: 1,
      title: "Store Health Overview (82/100)",
      desc: "Observe the 82/100 multi-factor store health score and the morning executive briefing.",
      targetTab: "overview"
    },
    {
      num: 2,
      title: "Spot AI Sales Alert (-23%)",
      desc: "Detect the anomaly: 'Black Running Shoes sales dropped 23% over 7 days'.",
      targetTab: "overview"
    },
    {
      num: 3,
      title: "Root-Cause Investigation",
      desc: "Open Black Running Shoes deep dive: Competitor price drop (-12%) + sizing complaint surge.",
      targetTab: "products",
      productId: "prod_run_01"
    },
    {
      num: 4,
      title: "Take Recommended Action",
      desc: "Click 'Apply Recommended Price ₹2,199' to restore competitive margin & volume.",
      targetTab: "products"
    },
    {
      num: 5,
      title: "Customer Voice Intelligence",
      desc: "Inspect review sentiment: 'Sizing complaints increased 32% in last 30 days'.",
      targetTab: "reviews"
    },
    {
      num: 6,
      title: "Inventory Stockout Runway",
      desc: "View Wireless Earbuds ANC running out in 2.2 days and trigger a 100-unit PO.",
      targetTab: "inventory"
    },
    {
      num: 7,
      title: "Ask AI Manager Priorities",
      desc: "Ask 'What should I focus on today?' to receive prioritized actionable briefing.",
      targetTab: "chat"
    },
    {
      num: 8,
      title: "AI Marketing Campaign Generator",
      desc: "Ask 'Which product should I promote?' and generate instant ad copy for Smart Watch Pro.",
      targetTab: "marketing"
    }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-40 max-w-md w-full animate-fade-in">
      <div className="rounded-3xl border border-brand-200 bg-white/95 p-5 shadow-2xl backdrop-blur-md">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-tr from-brand-600 to-indigo-600 text-white shadow-sm">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-slate-900">Hackathon 3-Minute Demo Guide</h3>
              <p className="text-[10px] text-slate-500">Step {currentStep} of 8: Problem ➔ Root Cause ➔ Action</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-400 hover:text-slate-700"
          >
            <X className="h-3 w-3" />
          </button>
        </div>

        {/* Current Active Step Highlight */}
        <div className="rounded-2xl bg-brand-50/80 border border-brand-100 p-3.5 mb-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-700">
              Step {currentStep}: {steps[currentStep - 1]?.title}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-700 font-medium leading-snug">
            {steps[currentStep - 1]?.desc}
          </p>
        </div>

        {/* Step Navigation Dots */}
        <div className="flex items-center justify-between gap-1 pt-1">
          <div className="flex items-center gap-1">
            {steps.map((s) => (
              <button
                key={s.num}
                onClick={() => onStepSelect(s.num)}
                className={`h-2 rounded-full transition-all ${
                  currentStep === s.num
                    ? 'w-6 bg-brand-600'
                    : currentStep > s.num
                    ? 'w-2 bg-emerald-500'
                    : 'w-2 bg-slate-200'
                }`}
                title={`Step ${s.num}: ${s.title}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            {currentStep > 1 && (
              <button
                onClick={() => onStepSelect(currentStep - 1)}
                className="rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50"
              >
                Back
              </button>
            )}
            <button
              onClick={() => onStepSelect(currentStep < 8 ? currentStep + 1 : 1)}
              className="rounded-lg bg-brand-600 px-3 py-1 text-[11px] font-bold text-white shadow-sm hover:bg-brand-700 flex items-center gap-1"
            >
              <span>{currentStep < 8 ? 'Next Step' : 'Restart Tour'}</span>
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
