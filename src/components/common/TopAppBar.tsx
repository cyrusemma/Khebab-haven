import React from 'react';
import { useStore } from '../../context/StoreContext';

export const TopAppBar: React.FC = () => {
  const {
    cartCount,
    setIsCartDrawerOpen,
    activeView,
    setActiveView,
    currentRole,
    setCurrentRole,
    settings
  } = useStore();

  const handleNavClick = (view: 'home' | 'menu' | 'orders' | 'profile') => {
    setCurrentRole('customer');
    setActiveView(view);
  };

  const handleRoleToggle = () => {
    if (currentRole === 'customer') {
      setCurrentRole('admin');
      setActiveView('admin-dashboard');
    } else {
      setCurrentRole('customer');
      setActiveView('home');
    }
  };

  return (
    <header className="fixed top-0 w-full z-50 flex justify-between items-center px-container-margin-mb md:px-container-margin-dt h-16 bg-surface-container-low border-b border-outline-variant backdrop-blur-md">
      {/* Left: Location indicator & Logo */}
      <div className="flex items-center gap-3">
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.branchAddress || 'P3 Hostel, KNUST, Kumasi')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 cursor-pointer bg-surface-variant/70 hover:bg-surface-variant text-primary font-bold px-2.5 py-1 rounded-full border border-outline-variant/60 transition-all hover:border-primary/40 hover:scale-105"
          title={`View on Google Maps: ${settings.branchAddress}`}
        >
          <span className="material-symbols-outlined text-primary text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
            location_on
          </span>
          <span className="font-label-sm text-xs text-on-surface hidden md:block">
            {settings.branchName}
          </span>
          <span className="material-symbols-outlined text-[13px] text-on-surface-variant hidden lg:inline">
            open_in_new
          </span>
        </a>

        {/* Brand Name */}
        <div
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2 cursor-pointer ml-1"
        >
          <img
            src="/logo.png"
            alt="Khebab Haven Logo"
            className="h-8 w-8 rounded-lg object-cover border border-outline-variant/50 hidden sm:block"
            onError={(e) => {
              // Fallback if logo not yet loaded
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
          <h1 className="font-display-lg-mobile text-[22px] md:font-display-lg md:text-[28px] text-primary-container font-extrabold tracking-tight leading-none">
            Khebab Haven
          </h1>
        </div>
      </div>

      {/* Center: Desktop Navigation (When in customer mode) */}
      {currentRole === 'customer' && (
        <nav className="hidden md:flex items-center gap-8 font-label-sm text-label-sm">
          <button
            onClick={() => handleNavClick('home')}
            className={`transition-colors duration-200 hover:text-primary ${
              activeView === 'home' ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-on-surface-variant font-medium'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick('menu')}
            className={`transition-colors duration-200 hover:text-primary ${
              activeView === 'menu' ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-on-surface-variant font-medium'
            }`}
          >
            Menu
          </button>
          <button
            onClick={() => handleNavClick('orders')}
            className={`transition-colors duration-200 hover:text-primary ${
              activeView === 'orders' || activeView === 'track' ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-on-surface-variant font-medium'
            }`}
          >
            Orders & Tracking
          </button>
          <button
            onClick={() => handleNavClick('profile')}
            className={`transition-colors duration-200 hover:text-primary ${
              activeView === 'profile' ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-on-surface-variant font-medium'
            }`}
          >
            Profile
          </button>
        </nav>
      )}

      {/* Right: Switch Portal & Cart Button */}
      <div className="flex items-center gap-3 md:gap-4">
        {/* Quick Role Switcher Pill */}
        <button
          onClick={handleRoleToggle}
          className={`px-3 py-1.5 rounded-full text-xs font-button-text transition-all duration-200 flex items-center gap-1.5 border ${
            currentRole === 'admin'
              ? 'bg-primary-container text-on-primary-container border-primary-container shadow-sm'
              : 'bg-surface-container-high text-on-surface-variant border-outline-variant hover:text-on-surface'
          }`}
          title="Switch between Customer Ordering and Seller Portal"
        >
          <span className="material-symbols-outlined text-[16px]">
            {currentRole === 'admin' ? 'storefront' : 'admin_panel_settings'}
          </span>
          <span className="hidden sm:inline">
            {currentRole === 'admin' ? 'Seller Portal' : 'Admin'}
          </span>
        </button>

        {/* Cart Icon Trigger */}
        <button
          onClick={() => setIsCartDrawerOpen(true)}
          className="relative p-2 rounded-full hover:bg-surface-container transition-colors text-primary hover:text-primary-container"
          aria-label="Open Cart"
        >
          <span className="material-symbols-outlined text-[24px]">shopping_cart</span>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-primary-container text-on-primary-container rounded-full min-w-[20px] h-5 px-1 flex items-center justify-center font-bold text-[11px] fire-glow-sm animate-pulse">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
