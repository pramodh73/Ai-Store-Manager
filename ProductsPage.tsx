import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, Search, Filter, Star, Sparkles, AlertTriangle, 
  ArrowUpDown, ChevronRight, Boxes, Percent, CheckCircle
} from 'lucide-react';
import { Product } from '../types';
import { api } from '../services/api';

interface ProductsPageProps {
  onSelectProduct: (productId: string) => void;
  searchTerm?: string;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ 
  onSelectProduct,
  searchTerm: externalSearch = ''
}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [localSearch, setLocalSearch] = useState('');

  const categories = ['All', 'Footwear', 'Electronics', 'Apparel', 'Accessories'];
  const statuses = ['All', 'PERFORMING_WELL', 'NEEDS_ATTENTION', 'CRITICAL'];

  const search = externalSearch || localSearch;

  useEffect(() => {
    setLoading(true);
    api.getProducts({
      category: selectedCategory,
      status: selectedStatus,
      search: search
    })
      .then((data) => setProducts(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [selectedCategory, selectedStatus, search]);

  const formatINR = (val: number) => `₹${val.toLocaleString('en-IN')}`;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PERFORMING_WELL':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Performing Well
          </span>
        );
      case 'NEEDS_ATTENTION':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold text-amber-700 border border-amber-200">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            Needs Attention
          </span>
        );
      case 'CRITICAL':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-[10px] font-bold text-rose-700 border border-rose-200">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            Critical Stock
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-brand-600" />
            Product Catalog Intelligence
          </h1>
          <p className="text-xs text-slate-500">
            Continuous health tracking across all {products.length} active SKUs. Click any product for AI root-cause analysis.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white pl-8 pr-3 py-1.5 text-xs text-slate-800 focus:border-brand-500 focus:outline-none shadow-subtle"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-3">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-3 py-1 text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white border border-slate-200/80 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-medium">Status:</span>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-subtle focus:border-brand-500 focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="PERFORMING_WELL">🟢 Performing Well</option>
            <option value="NEEDS_ATTENTION">🟡 Needs Attention</option>
            <option value="CRITICAL">🔴 Critical</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              <tr>
                <th className="py-3.5 pl-4 pr-2">Product</th>
                <th className="px-3 py-3.5">Category</th>
                <th className="px-3 py-3.5">Price</th>
                <th className="px-3 py-3.5">7d Sales</th>
                <th className="px-3 py-3.5">7d Revenue</th>
                <th className="px-3 py-3.5">Rating</th>
                <th className="px-3 py-3.5">Inventory</th>
                <th className="px-3 py-3.5">Conv. Rate</th>
                <th className="px-3 py-3.5">AI Status</th>
                <th className="py-3.5 pr-4 pl-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {loading ? (
                <tr>
                  <td colSpan={10} className="py-12 text-center text-xs text-slate-400">
                    Loading products...
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-12 text-center text-xs text-slate-400">
                    No products matched your search criteria.
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => onSelectProduct(p.id)}
                    className="hover:bg-brand-50/40 cursor-pointer transition-colors group"
                  >
                    {/* Title + Thumbnail */}
                    <td className="py-3 pl-4 pr-2">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.image_url}
                          alt={p.title}
                          className="h-10 w-10 rounded-xl object-cover border border-slate-200 shrink-0"
                        />
                        <div>
                          <div className="font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
                            {p.title}
                          </div>
                          {p.tags.includes('size_guide_added') && (
                            <span className="text-[10px] text-emerald-600 font-semibold">
                              ✓ Size Guide Active
                            </span>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-3 py-3 text-slate-500">{p.category}</td>

                    {/* Price */}
                    <td className="px-3 py-3 font-bold text-slate-900">{formatINR(p.price)}</td>

                    {/* 7d Sales */}
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1">
                        <span className="font-semibold text-slate-800">{p.sales_7d}</span>
                        <span className={`text-[10px] font-bold ${
                          p.sales_trend_pct > 0 ? 'text-emerald-600' : 'text-rose-600'
                        }`}>
                          {p.sales_trend_pct > 0 ? `+${p.sales_trend_pct}%` : `${p.sales_trend_pct}%`}
                        </span>
                      </div>
                    </td>

                    {/* 7d Revenue */}
                    <td className="px-3 py-3 font-bold text-slate-900">{formatINR(p.revenue_7d)}</td>

                    {/* Rating */}
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1 text-slate-800">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        <span>{p.rating}</span>
                        <span className="text-[10px] text-slate-400">({p.review_count})</span>
                      </div>
                    </td>

                    {/* Inventory */}
                    <td className="px-3 py-3">
                      <span className={`font-bold ${p.inventory < 20 ? 'text-rose-600' : 'text-slate-800'}`}>
                        {p.inventory}
                      </span>
                    </td>

                    {/* Conversion */}
                    <td className="px-3 py-3 font-semibold text-slate-700">
                      {(p.conversion_rate * 100).toFixed(1)}%
                    </td>

                    {/* AI Status */}
                    <td className="px-3 py-3">
                      {getStatusBadge(p.status)}
                    </td>

                    {/* Inspect Button */}
                    <td className="py-3 pr-4 pl-2 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProduct(p.id);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 shadow-subtle group-hover:border-brand-400 group-hover:text-brand-600 transition-colors"
                      >
                        <Sparkles className="h-3 w-3" />
                        <span>AI Deep Dive</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
