import React, { useState, useEffect } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { TopAppBar } from './components/common/TopAppBar';
import { BottomNavBar } from './components/common/BottomNavBar';
import { AdminSidebar } from './components/common/AdminSidebar';
import { ToastContainer } from './components/common/ToastContainer';
import { PWAInstallBanner } from './components/common/PWAInstallBanner';
import { CartDrawer } from './components/customer/CartDrawer';
import { ProductDetailsModal } from './components/customer/ProductDetailsModal';

import { HomePage } from './pages/customer/HomePage';
import { MenuPage } from './pages/customer/MenuPage';
import { CheckoutPage } from './pages/customer/CheckoutPage';
import { TrackOrderPage } from './pages/customer/TrackOrderPage';
import { ProfileOrdersPage } from './pages/customer/ProfileOrdersPage';

import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminOrdersPage } from './pages/admin/AdminOrdersPage';
import { AdminMenuPage } from './pages/admin/AdminMenuPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';

const AppContent: React.FC = () => {
  const {
    activeView,
    currentRole,
    selectedProductForModal,
    setSelectedProductForModal,
    settings
  } = useStore();

  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const renderCurrentView = () => {
    // Admin Views
    if (currentRole === 'admin') {
      switch (activeView) {
        case 'admin-orders':
          return <AdminOrdersPage />;
        case 'admin-menu':
          return <AdminMenuPage />;
        case 'admin-settings':
          return <AdminSettingsPage />;
        case 'admin-dashboard':
        default:
          return <AdminDashboardPage />;
      }
    }

    // Customer Views
    switch (activeView) {
      case 'menu':
        return <MenuPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'track':
        return <TrackOrderPage />;
      case 'orders':
        return <ProfileOrdersPage />;
      case 'profile':
        return <ProfileOrdersPage />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col selection:bg-primary-container selection:text-on-primary-container">
      {/* Offline Status Warning Bar */}
      {!isOnline && (
        <div className="bg-error-container text-on-error-container text-xs px-4 py-1.5 text-center font-bold sticky top-0 z-50 flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-sm">wifi_off</span>
          <span>You are currently offline. Cached menu is available. Live transactions will sync when connected.</span>
        </div>
      )}

      {/* Store Closed Banner (Customer view only) */}
      {!settings.isOpen && currentRole === 'customer' && (
        <div className="bg-secondary-container/20 border-b border-secondary-container/30 text-secondary text-xs px-4 py-2 text-center font-bold sticky top-16 z-30 flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-sm">nightlight</span>
          <span>{settings.closureMessage} (Menu browsing active)</span>
        </div>
      )}

      {/* Top App Bar Header */}
      <TopAppBar />

      {/* Main Layout Body */}
      <div className={`flex flex-1 ${currentRole === 'admin' ? 'md:pl-64' : ''}`}>
        {/* Desktop Admin Sidebar when in Seller Portal */}
        {currentRole === 'admin' && <AdminSidebar />}

        {/* View Canvas with smooth page switch animation */}
        <main
          key={`${currentRole}-${activeView}`}
          className="flex-1 w-full flex flex-col page-enter-anim"
        >
          {renderCurrentView()}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      {activeView !== 'checkout' && <BottomNavBar />}

      {/* Cart Slide-out Drawer & Floating Cart Button */}
      <CartDrawer />

      {/* Product Customization Modal / Bottom Sheet */}
      <ProductDetailsModal
        product={selectedProductForModal}
        onClose={() => setSelectedProductForModal(null)}
      />

      {/* Toast Notification Container */}
      <ToastContainer />

      {/* PWA Install Prompt Banner */}
      <PWAInstallBanner />
    </div>
  );
};

export function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}

export default App;
