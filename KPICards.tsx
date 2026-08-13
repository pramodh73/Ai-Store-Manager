import React from 'react';
import { 
  TrendingUp, TrendingDown, IndianRupee, ShoppingCart, 
  Percent, Package, Activity, Sparkles 
} from 'lucide-react';
import { DashboardSummary } from '../types';

interface KPICardsProps {
  data: DashboardSummary;
  onSelectHealthCard?: () => void;
}

export const KPICards: React.FC<KPICardsProps> = ({ data, onSelectHealthCard }) => {
  const formatINR = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const cards = [
    {
      title: 'Total Revenue (7d)',
      value: formatINR(data.total_revenue),
      growth: `+${data.revenue_growth_pct}%`,
      isPositive: true,
      subtext: 'vs previous 7 days',
      icon: IndianRupee,
      iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    },
    {
      title: 'Total Orders (7d)',
      value: data.total_orders.toLocaleString(),
      growth: `+${data.orders_growth_pct}%`,
      isPositive: true,
      subtext: '183 orders/day avg',
      icon: ShoppingCart,
      iconBg: 'bg-brand-50 text-brand-600 border-brand-100',
    },
    {
      title: 'Conversion Rate',
      value: `${(data.conversion_rate * 100).toFixed(1)}%`,
      growth: `${data.conversion_rate_delta_pct}%`,
      isPositive: false,
      subtext: 'Footwear drop detected',
      icon: Percent,
      iconBg: 'bg-amber-50 text-amber-600 border-amber-100',
    },
    {
      title: 'Average Order Value',
      value: formatINR(data.average_order_value),
      growth: `+${data.aov_growth_pct}%`,
      isPositive: true,
      subtext: 'Strong bundle lift',
      icon: Activity,
      iconBg: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    },
    {
      title: 'Active Products',
      value: `${data.total_active_products} SKUs`,
      growth: '4 Categories',
      isPositive: true,
      subtext: '92% healthy stock',
      icon: Package,
      iconBg: 'bg-slate-100 text-slate-700 border-slate-200',
    },
    {
      title: 'Store Health Score',
      value: `${data.store_health.overall_score}/100`,
      growth: data.store_health.grade,
      isPositive: true,
      subtext: 'Click for breakdown',
      icon: Sparkles,
      iconBg: 'bg-gradient-to-tr from-brand-500 to-indigo-600 text-white border-brand-300',
      isHealthScore: true,
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
      {cards.map((c, idx) => {
        const Icon = c.icon;
        return (
          <div
            key={idx}
            onClick={c.isHealthScore ? onSelectHealthCard : undefined}
            className={`rounded-2xl border border-slate-200/80 bg-white p-4 shadow-subtle transition-all duration-200 hover:shadow-card hover:-translate-y-0.5 ${
              c.isHealthScore ? 'cursor-pointer ring-1 ring-brand-400/50 bg-gradient-to-b from-white to-brand-50/30' : ''
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-tight text-slate-500 truncate">
                {c.title}
              </span>
              <div className={`flex h-7 w-7 items-center justify-center rounded-lg border ${c.iconBg}`}>
                <Icon className="h-3.5 w-3.5" />
              </div>
            </div>

            <div className="mt-2.5">
              <div className="text-xl font-bold tracking-tight text-slate-900 truncate">
                {c.value}
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-[11px]">
                <span className={`inline-flex items-center font-bold ${
                  c.isPositive ? 'text-emerald-600' : 'text-rose-600'
                }`}>
                  {c.isPositive ? <TrendingUp className="h-3 w-3 mr-0.5" /> : <TrendingDown className="h-3 w-3 mr-0.5" />}
                  {c.growth}
                </span>
                <span className="text-slate-400 truncate text-[10px]">{c.subtext}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
