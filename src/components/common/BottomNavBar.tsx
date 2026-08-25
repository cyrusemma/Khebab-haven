import React from 'react';
import { useStore } from '../../context/StoreContext';

export const BottomNavBar: React.FC = () => {
  const { activeView, setActiveView, currentRole, orders } = useStore();

  const activeOrdersCount = orders.filter(
    (o) => o.status === 'PENDING' || o.status === 'ACCEPTED' || o.status === 'PREPARING' || o.status === 'ALMOST_READY' || o.status === 'READY'
  ).length;

  if (currentRole === 'admin') {
    return (
      <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center py-2 px-4 md:hidden bg-surface-container border-t border-outline-variant backdrop-blur-md shadow-lg rounded-t-xl">
        <button
          onClick={() => setActiveView('admin-dashboard')}
          className={`flex flex-col items-center justify-center p-2 rounded-lg transition-transform ${
            activeView === 'admin-dashboard'
              ? 'text-primary-container font-bold scale-95'
              : 'text-on-surface-variant opacity-60 hover:opacity-100'
          }`}
        >
          <span
            className="material-symbols-outlined mb-0.5"
            style={{ fontVariationSettings: activeView === 'admin-dashboard' ? "'FILL' 1" : "'FILL' 0" }}
          >
            dashboard
          </span>
          <span className="font-label-sm text-[11px]">Overview</span>
        </button>

        <button
          onClick={() => setActiveView('admin-orders')}
          className={`flex flex-col items-center justify-center p-2 rounded-lg transition-transform relative ${
            activeView === 'admin-orders'
              ? 'text-primary-container font-bold scale-95'
              : 'text-on-surface-variant opacity-60 hover:opacity-100'
          }`}
        >
          <span
            className="material-symbols-outlined mb-0.5"
            style={{ fontVariationSettings: activeView === 'admin-orders' ? "'FILL' 1" : "'FILL' 0" }}
          >
            list_alt
          </span>
          <span className="font-label-sm text-[11px]">Orders</span>
          {activeOrdersCount > 0 && (
            <span className="absolute top-1 right-3 w-2 h-2 rounded-full bg-primary-container animate-ping" />
          )}
        </button>

        <button
          onClick={() => setActiveView('admin-menu')}
          className={`flex flex-col items-center justify-center p-2 rounded-lg transition-transform ${
            activeView === 'admin-menu'
              ? 'text-primary-container font-bold scale-95'
              : 'text-on-surface-variant opacity-60 hover:opacity-100'
          }`}
        >
          <span
            className="material-symbols-outlined mb-0.5"
            style={{ fontVariationSettings: activeView === 'admin-menu' ? "'FILL' 1" : "'FILL' 0" }}
          >
            inventory_2
          </span>
          <span className="font-label-sm text-[11px]">Inventory</span>
        </button>

        <button
          onClick={() => setActiveView('admin-settings')}
          className={`flex flex-col items-center justify-center p-2 rounded-lg transition-transform ${
            activeView === 'admin-settings'
              ? 'text-primary-container font-bold scale-95'
              : 'text-on-surface-variant opacity-60 hover:opacity-100'
          }`}
        >
          <span
            className="material-symbols-outlined mb-0.5"
            style={{ fontVariationSettings: activeView === 'admin-settings' ? "'FILL' 1" : "'FILL' 0" }}
          >
            settings
          </span>
          <span className="font-label-sm text-[11px]">Settings</span>
        </button>
      </nav>
    );
  }

  return (
    <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center py-2 px-4 md:hidden bg-surface-container border-t border-outline-variant backdrop-blur-md shadow-lg rounded-t-xl">
      <button
        onClick={() => setActiveView('home')}
        className={`flex flex-col items-center justify-center p-2 rounded-lg transition-transform ${
          activeView === 'home'
            ? 'text-primary-container font-bold scale-95'
            : 'text-on-surface-variant opacity-60 hover:opacity-100'
        }`}
      >
        <span
          className="material-symbols-outlined mb-0.5"
          style={{ fontVariationSettings: activeView === 'home' ? "'FILL' 1" : "'FILL' 0" }}
        >
          home
        </span>
        <span className="font-label-sm text-[11px]">Home</span>
      </button>

      <button
        onClick={() => setActiveView('menu')}
        className={`flex flex-col items-center justify-center p-2 rounded-lg transition-transform ${
          activeView === 'menu'
            ? 'text-primary-container font-bold scale-95'
            : 'text-on-surface-variant opacity-60 hover:opacity-100'
        }`}
      >
        <span
          className="material-symbols-outlined mb-0.5"
          style={{ fontVariationSettings: activeView === 'menu' ? "'FILL' 1" : "'FILL' 0" }}
        >
          restaurant_menu
        </span>
        <span className="font-label-sm text-[11px]">Menu</span>
      </button>

      <button
        onClick={() => setActiveView('orders')}
        className={`flex flex-col items-center justify-center p-2 rounded-lg transition-transform relative ${
          activeView === 'orders' || activeView === 'track'
            ? 'text-primary-container font-bold scale-95'
            : 'text-on-surface-variant opacity-60 hover:opacity-100'
        }`}
      >
        <span
          className="material-symbols-outlined mb-0.5"
          style={{ fontVariationSettings: activeView === 'orders' || activeView === 'track' ? "'FILL' 1" : "'FILL' 0" }}
        >
          receipt_long
        </span>
        <span className="font-label-sm text-[11px]">Orders</span>
        {activeOrdersCount > 0 && (
          <span className="absolute top-1.5 right-3 w-2 h-2 rounded-full bg-primary-container animate-pulse" />
        )}
      </button>

      <button
        onClick={() => setActiveView('profile')}
        className={`flex flex-col items-center justify-center p-2 rounded-lg transition-transform ${
          activeView === 'profile'
            ? 'text-primary-container font-bold scale-95'
            : 'text-on-surface-variant opacity-60 hover:opacity-100'
        }`}
      >
        <span
          className="material-symbols-outlined mb-0.5"
          style={{ fontVariationSettings: activeView === 'profile' ? "'FILL' 1" : "'FILL' 0" }}
        >
          person
        </span>
        <span className="font-label-sm text-[11px]">Profile</span>
      </button>
    </nav>
  );
};
