export interface CompetitorBenchmark {
  name: string;
  price: number;
  rating: number;
  shipping_days: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  active_store: string;
  stores: string[];
  currency: string;
  created_at: string;
}

export interface RegisterAccountRequest {
  name: string;
  email: string;
  password?: string;
  store_name: string;
  category?: string;
}

export interface Product {
  id: string;
  title: string;
  category: string;
  price: number;
  cost_price: number;
  inventory: number;
  daily_sales_velocity: number;
  rating: number;
  review_count: number;
  conversion_rate: number;
  sales_7d: number;
  revenue_7d: number;
  sales_trend_pct: number;
  status: 'PERFORMING_WELL' | 'NEEDS_ATTENTION' | 'CRITICAL';
  image_url: string;
  competitor_avg_price: number;
  competitor_lowest_price: number;
  competitor_highest_price: number;
  competitors: CompetitorBenchmark[];
  top_complaint?: string;
  top_positive?: string;
  tags: string[];
}

export interface Review {
  id: string;
  product_id: string;
  product_title: string;
  rating: number;
  customer_name: string;
  date: string;
  title: string;
  comment: string;
  sentiment: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';
  aspect_tags: string[];
  verified_purchase: boolean;
}

export interface DailyMetric {
  date: string;
  revenue: number;
  orders: number;
  pageviews: number;
  conversion_rate: number;
  aov: number;
  ai_event?: string | null;
}

export interface AIAlert {
  id: string;
  priority: 'HIGH' | 'MEDIUM' | 'OPPORTUNITY';
  product_id?: string;
  product_title?: string;
  badge_title: string;
  problem: string;
  root_causes: string[];
  likely_reason_summary: string;
  recommended_actions: string[];
  impact_metric: string;
  action_type: string;
  action_payload: Record<string, any>;
  created_at: string;
  is_resolved?: boolean;
}

export interface StoreHealthScore {
  overall_score: number;
  grade: string;
  sales_performance: number;
  customer_satisfaction: number;
  inventory_health: number;
  pricing_competitiveness: number;
  product_performance: number;
  ai_narrative: string;
  strengths: string[];
  weaknesses: string[];
}

export interface BriefingItem {
  id: string;
  type: 'RESTOCK' | 'INVESTIGATE' | 'CUSTOMER_INSIGHT' | 'OPPORTUNITY';
  emoji: string;
  title: string;
  summary: string;
  detail: string;
  action_label: string;
  action_type: string;
  product_id?: string;
  payload: Record<string, any>;
}

export interface TodayStoreBriefing {
  greeting: string;
  headline: string;
  briefing_items: BriefingItem[];
  top_priorities: string[];
  generated_at: string;
}

export interface PricingOpportunity {
  product_id: string;
  product_title: string;
  current_price: number;
  competitor_avg: number;
  competitor_min: number;
  competitor_max: number;
  price_gap_pct: number;
  recommended_price_min: number;
  recommended_price_max: number;
  sales_impact_estimate: string;
  rationale: string;
}

export interface InventoryItemStatus {
  product_id: string;
  product_title: string;
  current_stock: number;
  daily_sales: number;
  days_remaining: number;
  reorder_status: 'CRITICAL_STOCKOUT' | 'LOW_STOCK' | 'HEALTHY' | 'OVERSTOCKED';
  recommended_restock_units: number;
  lead_time_days: number;
  ai_verdict: string;
}

export interface CampaignKit {
  product_id: string;
  product_title: string;
  campaign_title: string;
  hook: string;
  promotional_copy: string;
  instagram_caption: string;
  ad_headline: string;
  ad_description: string;
  call_to_action: string;
  target_audience: string;
  suggested_discount?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  suggested_actions?: Array<{
    label: string;
    action_type: string;
    product_id?: string;
    payload?: any;
    prompt?: string;
    path?: string;
  }>;
  referenced_products?: Product[];
}

export interface DashboardSummary {
  store_name: string;
  period: string;
  total_revenue: number;
  revenue_growth_pct: number;
  total_orders: number;
  orders_growth_pct: number;
  conversion_rate: number;
  conversion_rate_delta_pct: number;
  average_order_value: number;
  aov_growth_pct: number;
  total_active_products: number;
  store_health: StoreHealthScore;
  briefing: TodayStoreBriefing;
  alerts: AIAlert[];
  recent_sales_trend: DailyMetric[];
}

export interface ProductAnalysis {
  product: Product;
  status_text: string;
  problem_headline: string;
  supporting_factors: Array<{
    label: string;
    value: string;
    subtext: string;
    sentiment: 'good' | 'bad' | 'neutral';
  }>;
  ai_recommendation: string;
  suggested_action?: {
    label: string;
    action_type: string;
    suggested_price?: number;
    units?: number;
    product_id?: string;
    path?: string;
  };
  pricing_analysis?: any;
  inventory_analysis?: any;
  reviews_summary?: any;
}
