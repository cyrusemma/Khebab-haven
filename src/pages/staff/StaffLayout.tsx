import React from 'react';
import { ChartNoAxesColumn, ClipboardList, Settings, Store, UtensilsCrossed } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Route } from '../../utils/router';
import { StaffOrders } from './StaffOrders';
import { StaffMenu } from './StaffMenu';
import { StaffSales } from './StaffSales';
import { StaffSettings } from './StaffSettings';

type Section = Extract<Route, { page: 'staff' }>['section'];

const SECTIONS: { id: Section; label: string; icon: typeof Store; View: React.FC }[] = [
  { id: 'orders', label: 'Orders', icon: ClipboardList, View: StaffOrders },
  { id: 'menu', label: 'Menu', icon: UtensilsCrossed, View: StaffMenu },
  { id: 'sales', label: 'Sales', icon: ChartNoAxesColumn, View: StaffSales },
  { id: 'settings', label: 'Settings', icon: Settings, View: StaffSettings }
];

export const StaffLayout: React.FC<{ section: Section }> = ({ section }) => {
  const { orders } = useStore();
  const waiting = orders.filter((order) => order.status === 'PENDING').length;
  const { View } = SECTIONS.find((s) => s.id === section)!;

  const links = SECTIONS.map(({ id, label, icon: Icon }) => (
    <a
      key={id}
      href={`#/staff/${id}`}
      aria-current={section === id ? 'page' : undefined}
      className="relative flex min-h-[56px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl text-sm font-semibold text-white/85 hover:text-white focus-visible:outline-white aria-[current=page]:text-kiosk md:min-h-[44px] md:flex-none md:flex-row md:gap-2 md:px-4 md:text-base md:aria-[current=page]:bg-white/10"
    >
      <Icon size={20} aria-hidden="true" />
      {label}
      {id === 'orders' && waiting > 0 && (
        <span className="absolute right-[calc(50%-1.75rem)] top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-pepper px-1 text-xs font-bold text-white md:static">
          {waiting}
          <span className="sr-only"> waiting</span>
        </span>
      )}
    </a>
  ));

  return (
    <>
      <header className="sticky top-0 z-30 bg-onion text-white">
        <div className="page flex h-16 max-w-7xl items-center justify-between gap-4">
          <span className="font-sign text-lg">Staff area</span>
          <nav aria-label="Staff" className="hidden gap-1 md:flex">
            {links}
          </nav>
          <a href="#/" className="flex min-h-[44px] items-center gap-2 rounded-full px-2 font-semibold hover:underline focus-visible:outline-white">
            <Store size={20} aria-hidden="true" /> Customer site
          </a>
        </div>
      </header>
      <main className="page max-w-7xl flex-1 pb-28 pt-6 md:pb-16 md:pt-10">
        <View />
      </main>
      <nav aria-label="Staff" className="fixed inset-x-0 bottom-0 z-30 flex bg-onion px-2 pb-[env(safe-area-inset-bottom)] md:hidden">
        {links}
      </nav>
    </>
  );
};
