import React from 'react';
import { ReceiptText, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { isActive } from '../utils/formatters';
import { Route } from '../utils/router';
import { usesWhatsApp } from '../utils/whatsapp';

export const Wordmark: React.FC = () => (
  <span className="flex items-center gap-2 whitespace-nowrap font-sign text-[17px] leading-none sm:text-xl">
    <svg viewBox="0 0 64 24" className="hidden w-12 min-[375px]:block sm:w-14" aria-hidden="true">
      <rect x="0" y="10" width="64" height="4" rx="2" fill="#3B0D2A" />
      <rect x="10" y="1" width="12" height="22" rx="5" fill="#C4231C" />
      <rect x="25" y="0" width="14" height="24" rx="6" fill="#3B0D2A" />
      <rect x="42" y="1" width="12" height="22" rx="5" fill="#C4231C" />
    </svg>
    The Joint Khebab
  </span>
);

export const Header: React.FC<{ route: Route }> = ({ route }) => {
  const { cartCount, setIsCartOpen, orders } = useStore();
  const activeOrders = usesWhatsApp ? 0 : orders.filter((order) => isActive(order.status)).length;
  const onOrders = route.page === 'orders' || route.page === 'order';

  return (
    <header className="sticky top-0 z-30 bg-kiosk">
      <div className="page flex h-16 items-center justify-between gap-2">
        <a href="#/" className="flex min-h-[44px] items-center rounded-lg">
          <Wordmark />
        </a>
        <nav className="-mr-2 flex items-center sm:gap-2" aria-label="Main">
          <a
            href="#/"
            aria-current={route.page === 'menu' ? 'page' : undefined}
            className="hidden min-h-[44px] items-center rounded-full px-4 font-bold hover:bg-onion/10 aria-[current=page]:underline aria-[current=page]:decoration-[3px] aria-[current=page]:underline-offset-8 md:flex"
          >
            Menu
          </a>
          <a
            href="#/orders"
            aria-current={onOrders ? 'page' : undefined}
            aria-label={activeOrders ? `Your orders, ${activeOrders} in progress` : 'Your orders'}
            className="relative flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full font-bold hover:bg-onion/10 aria-[current=page]:underline aria-[current=page]:decoration-[3px] aria-[current=page]:underline-offset-8 md:px-4"
          >
            <ReceiptText size={22} className="md:hidden" />
            <span className="hidden md:inline">Orders</span>
            {activeOrders > 0 && <span className="absolute right-1.5 top-1.5 h-3 w-3 rounded-full border-2 border-kiosk bg-pepper" />}
          </a>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full font-bold hover:bg-onion/10 md:bg-onion md:px-5 md:text-white md:hover:bg-onion-soft"
          >
            <span className="relative">
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute -right-2.5 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-pepper px-1 text-xs font-bold text-white md:hidden">
                  {cartCount}
                </span>
              )}
            </span>
            <span className="hidden md:inline">Cart{cartCount > 0 && ` (${cartCount})`}</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
