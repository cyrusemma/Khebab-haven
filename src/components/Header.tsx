import React from 'react';
import { ReceiptText, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { isActive } from '../utils/formatters';
import { Route } from '../utils/router';
import { usesWhatsApp } from '../utils/whatsapp';

export const Wordmark: React.FC = () => (
  <span className="flex items-center gap-2 whitespace-nowrap text-lg font-bold leading-none tracking-tight sm:text-xl">
    <svg viewBox="0 0 24 40" className="h-8 fill-ember" aria-hidden="true">
      <rect x="11" width="2" height="40" rx="1" />
      <rect y="7" width="24" height="7.5" rx="3.75" />
      <rect x="2" y="16.25" width="20" height="7.5" rx="3.75" />
      <rect x="4" y="25.5" width="16" height="7.5" rx="3.75" />
    </svg>
    The Joint Khebab
  </span>
);

export const Header: React.FC<{ route: Route }> = ({ route }) => {
  const { cartCount, setIsCartOpen, orders } = useStore();
  const activeOrders = usesWhatsApp ? 0 : orders.filter((order) => isActive(order.status)).length;
  const onOrders = route.page === 'orders' || route.page === 'order';

  return (
    <header className="sticky top-0 z-30 border-b border-ink-line bg-white">
      <div className="page flex h-16 items-center justify-between gap-2">
        <a href="#/" className="flex min-h-[44px] items-center rounded-lg">
          <Wordmark />
        </a>
        <nav className="-mr-2 flex items-center sm:gap-2" aria-label="Main">
          <a
            href="#/"
            aria-current={route.page === 'menu' ? 'page' : undefined}
            className="hidden min-h-[44px] items-center rounded-full px-4 font-semibold hover:bg-ink-wash aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:decoration-ember aria-[current=page]:underline-offset-8 md:flex"
          >
            Menu
          </a>
          <a
            href="#/orders"
            aria-current={onOrders ? 'page' : undefined}
            aria-label={activeOrders ? `Your orders, ${activeOrders} in progress` : 'Your orders'}
            className="relative flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full font-semibold hover:bg-ink-wash aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:decoration-ember aria-[current=page]:underline-offset-8 md:px-4"
          >
            <ReceiptText size={22} className="md:hidden" />
            <span className="hidden md:inline">Orders</span>
            {activeOrders > 0 && <span className="absolute right-1.5 top-1.5 h-3 w-3 rounded-full border-2 border-white bg-ember" />}
          </a>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full font-semibold hover:bg-ink-wash md:bg-ink md:px-5 md:text-white md:hover:bg-ink-soft"
          >
            <span className="relative">
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute -right-2.5 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-ember px-1 text-xs font-bold text-white md:hidden">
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
