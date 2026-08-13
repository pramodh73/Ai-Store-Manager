import React, { useState, useEffect } from 'react';
import { 
  Boxes, AlertTriangle, CheckCircle, TrendingDown, Clock, 
  ArrowRight, ShieldCheck, Plus, PackageCheck 
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine 
} from 'recharts';
import { api } from '../services/api';

interface InventoryPageProps {
  onExecuteAction: (actionType: string, productId: string, payload: any) => void;
}

export const InventoryPage: React.FC<InventoryPageProps> = ({ onExecuteAction }) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getInventoryData()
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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'CRITICAL_STOCKOUT':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-[10px] font-bold text-rose-800 border border-rose-200">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            Critical Stockout
          </span>
        );
      case 'LOW_STOCK':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800 border border-amber-200">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            Low Stock
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Healthy
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Boxes className="h-5 w-5 text-indigo-600" />
          Inventory & Stockout Runway Intelligence
        </h1>
        <p className="text-xs text-slate-500">
          AI continuously projects sales velocity to predict exact stockout dates before revenue is lost.
        </p>
      </div>

      {/* Critical Stockout Hero Card */}
      {data.urgent_item && (
        <div className="rounded-2xl border border-rose-200 bg-gradient-to-r from-rose-50/90 via-white to-amber-50/50 p-5 shadow-card">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-100 text-rose-700 shrink-0">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-rose-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
                    🚨 Imminent Stockout Warning
                  </span>
                  <span className="text-xs font-bold text-slate-900">
                    {data.urgent_item.product_title}
                  </span>
                </div>
                <p className="text-xs text-slate-700 font-medium">
                  Current stock is <b>{data.urgent_item.current_stock} units</b>. At daily sales velocity of <b>{data.urgent_item.daily_sales} units/day</b>, inventory will be exhausted in approximately <b>{data.urgent_item.days_remaining} days</b>.
                </p>
                <p className="text-[11px] text-slate-500">
                  Supplier lead time is 4 days. Estimated revenue at risk: ₹52,000.
                </p>
              </div>
            </div>

            <button
              onClick={() => onExecuteAction('RESTOCK_ORDER', data.urgent_item.product_id, { units: 100 })}
              className="shrink-0 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm shadow-rose-500/20 hover:bg-rose-700 transition-colors flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              <span>Initiate Restock PO (100 Units)</span>
            </button>
          </div>
        </div>
      )}

      {/* Stock Burndown Visualization */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-subtle">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Projected Stock Burndown Curve — Wireless Earbuds Active ANC
            </h2>
            <p className="text-xs text-slate-500">
              Depletion projection at constant velocity (8.2 units/day)
            </p>
          </div>
          <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-100">
            Zero Stock on Day +2.2
          </span>
        </div>

        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.stock_burndown_projection} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="day" tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
              <YAxis tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} domain={[0, 20]} />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="rounded-xl border border-slate-200 bg-white p-2.5 shadow-popover text-xs">
                        <div className="font-bold text-slate-800">{label}</div>
                        <div className="text-rose-600 font-bold mt-0.5">
                          Projected Units: {payload[0].value}
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <ReferenceLine y={15} stroke="#f59e0b" strokeDasharray="3 3" label={{ value: 'Safety Threshold', fill: '#d97706', fontSize: 10, position: 'right' }} />
              <Line 
                type="monotone" 
                dataKey="projected_stock" 
                stroke="#e11d48" 
                strokeWidth={3} 
                dot={{ r: 4, fill: '#e11d48' }} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Full Catalog Inventory Matrix Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-subtle">
        <div className="p-4 border-b border-slate-100">
          <h2 className="text-sm font-bold text-slate-900">Inventory Status & Reorder Planner</h2>
          <p className="text-xs text-slate-500">Runway calculation for all catalog items</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              <tr>
                <th className="py-3 pl-4 pr-2">Product Title</th>
                <th className="px-3 py-3">Current Stock</th>
                <th className="px-3 py-3">Daily Velocity</th>
                <th className="px-3 py-3">Runway (Days)</th>
                <th className="px-3 py-3">Status</th>
                <th className="px-3 py-3">AI Verdict & Action</th>
                <th className="py-3 pr-4 pl-2 text-right">Quick Restock</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {data.items.map((item: any) => (
                <tr key={item.product_id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3 pl-4 pr-2 font-bold text-slate-900">
                    {item.product_title}
                  </td>
                  <td className="px-3 py-3 font-semibold text-slate-800">
                    {item.current_stock}
                  </td>
                  <td className="px-3 py-3 text-slate-600">
                    {item.daily_sales} / day
                  </td>
                  <td className="px-3 py-3">
                    <span className={`font-bold ${item.days_remaining <= 3 ? 'text-rose-600' : 'text-slate-800'}`}>
                      {item.days_remaining} days
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    {getStatusBadge(item.reorder_status)}
                  </td>
                  <td className="px-3 py-3 text-slate-600 text-[11px]">
                    {item.ai_verdict}
                  </td>
                  <td className="py-3 pr-4 pl-2 text-right">
                    {item.recommended_restock_units > 0 && (
                      <button
                        onClick={() => onExecuteAction('RESTOCK_ORDER', item.product_id, { units: item.recommended_restock_units })}
                        className="rounded-lg border border-brand-200 bg-brand-50 px-2.5 py-1 text-[11px] font-bold text-brand-700 hover:bg-brand-100 transition-colors"
                      >
                        + Restock {item.recommended_restock_units}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
