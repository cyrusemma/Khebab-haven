import React from 'react';
import { useStore } from '../../context/StoreContext';

export const AdminSidebar: React.FC = () => {
  const { activeView, setActiveView, setCurrentRole, settings, orders } = useStore();

  const activeOrdersCount = orders.filter(
    (o) => o.status === 'PENDING' || o.status === 'ACCEPTED' || o.status === 'PREPARING'
  ).length;

  const navItems = [
    {
      id: 'admin-dashboard',
      label: 'Dashboard',
      icon: 'dashboard'
    },
    {
      id: 'admin-orders',
      label: 'Orders',
      icon: 'list_alt',
      badge: activeOrdersCount > 0 ? activeOrdersCount : undefined
    },
    {
      id: 'admin-menu',
      label: 'Inventory',
      icon: 'inventory_2'
    },
    {
      id: 'admin-settings',
      label: 'Settings',
      icon: 'settings'
    }
  ];

  return (
    <aside className="hidden md:flex flex-col h-screen fixed left-0 top-0 z-40 bg-surface-container-low border-r border-outline-variant w-64 pt-20">
      {/* Seller Header */}
      <div className="px-6 py-4 flex items-center gap-4 border-b border-outline-variant/30">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUw56UmIe1jt92LGtv5suxAktuGORBEG0f1yVJRzaMQXiEnrZctqpLRl7OwNJWOx3Q6XtZRc35BW_6NPbzRkkD1im9nH3Wn4moICTkbd5A9tpi_elDf02G-lohtyKjHBEvWNTzyHVsWhW9NKToyJkwUpTWDDlhFcYFL-fqoFHxBW58EyRgojDgg1xi7p4Wy8piWNXfuwOW6ZXOadUvqb76cN2oVG2Jq_6pmvP7yKYvbxVGsT-gy55y"
          alt="Seller Portal Chef"
          className="w-12 h-12 rounded-full object-cover border-2 border-primary-container"
        />
        <div>
          <div className="font-headline-md text-headline-md text-primary text-sm font-bold">Seller Portal</div>
          <div className="font-label-sm text-label-sm text-on-surface-variant">Branch: {settings.branchName}</div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="mt-6 flex-1 px-2 space-y-1">
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as typeof activeView)}
              className={`w-full text-left rounded-lg px-4 py-3 flex items-center justify-between font-label-sm text-label-sm transition-all duration-200 ${
                isActive
                  ? 'bg-primary-container text-on-primary-container font-bold translate-x-1 shadow-sm'
                  : 'text-on-surface-variant hover:bg-surface-variant hover:text-on-surface'
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
                >
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </div>
              {item.badge !== undefined && (
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    isActive ? 'bg-surface-container-lowest text-primary' : 'bg-primary-container text-on-primary-container'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer / Switch back to Customer */}
      <div className="p-4 border-t border-outline-variant/30">
        <button
          onClick={() => {
            setCurrentRole('customer');
            setActiveView('home');
          }}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-outline-variant text-on-surface hover:text-primary hover:bg-surface-variant transition-colors text-xs font-button-text"
        >
          <span className="material-symbols-outlined text-[18px]">storefront</span>
          <span>View Customer App</span>
        </button>
      </div>
    </aside>
  );
};
