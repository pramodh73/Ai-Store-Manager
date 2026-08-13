import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, Sparkles, AlertCircle, X, ShoppingBag, 
  ArrowRight, ShieldCheck 
} from 'lucide-react';
import { DashboardSummary, UserProfile } from './types';
import { api } from './services/api';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { ProductDeepDiveModal } from './components/ProductDeepDiveModal';
import { DemoTourGuide } from './components/DemoTourGuide';
import { AccountProfileModal } from './components/AccountProfileModal';
import { DashboardOverview } from './pages/DashboardOverview';
import { ProductsPage } from './pages/ProductsPage';
import { ReviewIntelligencePage } from './pages/ReviewIntelligencePage';
import { InventoryPage } from './pages/InventoryPage';
import { PricingIntelligencePage } from './pages/PricingIntelligencePage';
import { MarketingPage } from './pages/MarketingPage';
import { AIManagerChatPage } from './pages/AIManagerChatPage';

export function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [dashboardData, setDashboardData] = useState<DashboardSummary | null>(null);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modals state
  const [accountModalOpen, setAccountModalOpen] = useState(false);

  // Toast notifications for simulated actions
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // 8-Step Hackathon Demo Tour Guide
  const [tourOpen, setTourOpen] = useState(false);
  const [tourStep, setTourStep] = useState(1);

  // Refresh dashboard and user profile
  const refreshDashboard = () => {
    setLoading(true);
    Promise.all([
      api.getDashboard(),
      api.getUserProfile()
    ])
      .then(([dash, user]) => {
        setDashboardData(dash);
        setCurrentUser(user);
      })
      .catch((err) => console.error('Data load error:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    refreshDashboard();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  const handleUserChange = (newUser: UserProfile) => {
    setCurrentUser(newUser);
    refreshDashboard();
  };

  const handleSwitchStore = async (storeName: string) => {
    try {
      const updated = await api.updateUserProfile({ active_store: storeName });
      setCurrentUser(updated);
      showToast(`Active store switched to "${storeName}"`);
      refreshDashboard();
    } catch (err) {
      console.error(err);
      showToast("Failed to switch store.");
    }
  };

  const handleExecuteAction = async (actionType: string, productId: string, payload: any = {}) => {
    try {
      const res = await api.executeAction(actionType, productId, payload);
      showToast(res.message);
      // Refresh dashboard state dynamically
      refreshDashboard();
      if (actionType === 'PROMOTE_PRODUCT') {
        setActiveTab('marketing');
      }
    } catch (err) {
      console.error('Action execution error:', err);
      showToast("Action applied to store configuration.");
    }
  };

  const handleTourStepSelect = (step: number) => {
    setTourStep(step);
    switch (step) {
      case 1:
      case 2:
        setActiveTab('overview');
        setSelectedProductId(null);
        break;
      case 3:
      case 4:
        setActiveTab('products');
        setSelectedProductId('prod_run_01');
        break;
      case 5:
        setActiveTab('reviews');
        setSelectedProductId(null);
        break;
      case 6:
        setActiveTab('inventory');
        setSelectedProductId(null);
        break;
      case 7:
        setActiveTab('chat');
        setSelectedProductId(null);
        break;
      case 8:
        setActiveTab('marketing');
        setSelectedProductId(null);
        break;
      default:
        setActiveTab('overview');
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f8fafc] text-slate-900 font-sans selection:bg-brand-500 selection:text-white">
      {/* Top Navigation Bar */}
      <Navbar
        onOpenChat={() => setActiveTab('chat')}
        unreadAlertsCount={dashboardData?.alerts.length || 3}
        onNavigate={(tab) => {
          setActiveTab(tab);
          setSelectedProductId(null);
        }}
        onSearchChange={(term) => {
          setSearchTerm(term);
          if (term && activeTab !== 'products') {
            setActiveTab('products');
          }
        }}
        currentUser={currentUser}
        onOpenAccountModal={() => setAccountModalOpen(true)}
        onSwitchStore={handleSwitchStore}
      />

      {/* Main Body Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onTabChange={(tab) => {
            setActiveTab(tab);
            setSelectedProductId(null);
          }}
          onStartDemoGuide={() => {
            setTourOpen(true);
            handleTourStepSelect(1);
          }}
        />

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            {loading && !dashboardData ? (
              <div className="flex h-96 flex-col items-center justify-center space-y-4">
                <div className="h-10 w-10 animate-spin rounded-full border-3 border-brand-500 border-t-transparent" />
                <p className="text-sm font-semibold text-slate-500">
                  AI Store Manager analyzing store transactions, competitor benchmarks, and review signals...
                </p>
              </div>
            ) : (
              <>
                {activeTab === 'overview' && dashboardData && (
                  <DashboardOverview
                    data={dashboardData}
                    onExecuteAction={handleExecuteAction}
                    onInvestigateProduct={(pId) => setSelectedProductId(pId)}
                    onNavigateTab={(tab) => setActiveTab(tab)}
                  />
                )}

                {activeTab === 'products' && (
                  <ProductsPage
                    onSelectProduct={(pId) => setSelectedProductId(pId)}
                    searchTerm={searchTerm}
                  />
                )}

                {activeTab === 'reviews' && (
                  <ReviewIntelligencePage
                    onInvestigateProduct={(pId) => setSelectedProductId(pId)}
                  />
                )}

                {activeTab === 'inventory' && (
                  <InventoryPage
                    onExecuteAction={handleExecuteAction}
                  />
                )}

                {activeTab === 'pricing' && (
                  <PricingIntelligencePage
                    onExecuteAction={handleExecuteAction}
                    onInvestigateProduct={(pId) => setSelectedProductId(pId)}
                  />
                )}

                {activeTab === 'marketing' && (
                  <MarketingPage />
                )}

                {activeTab === 'chat' && (
                  <AIManagerChatPage
                    onExecuteAction={handleExecuteAction}
                    onSelectProduct={(pId) => setSelectedProductId(pId)}
                    onNavigateTab={(tab) => setActiveTab(tab)}
                  />
                )}
              </>
            )}
          </div>
        </main>
      </div>

      {/* Product AI Deep Dive Drawer / Modal */}
      <ProductDeepDiveModal
        productId={selectedProductId}
        onClose={() => setSelectedProductId(null)}
        onExecuteAction={handleExecuteAction}
      />

      {/* Seller Account & Store Settings Modal */}
      <AccountProfileModal
        isOpen={accountModalOpen}
        onClose={() => setAccountModalOpen(false)}
        currentUser={currentUser}
        onUserChange={handleUserChange}
        onShowToast={showToast}
      />

      {/* Interactive Hackathon Demo Tour Guide Widget */}
      <DemoTourGuide
        currentStep={tourStep}
        isOpen={tourOpen}
        onClose={() => setTourOpen(false)}
        onStepSelect={handleTourStepSelect}
      />

      {/* Floating Action Success Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-900/95 px-4 py-3 text-xs font-semibold text-white shadow-2xl backdrop-blur-md animate-fade-in">
          <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
          <span className="leading-snug max-w-sm">{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="ml-2 text-emerald-300 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
