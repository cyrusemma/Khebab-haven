import React, { useEffect, useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { BRAND } from './data/initialData';
import { parseRoute, Route, useHash } from './utils/router';
import { CartSheet } from './components/CartSheet';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProductSheet } from './components/ProductSheet';
import { Toasts } from './components/Toasts';
import { CheckoutPage } from './pages/CheckoutPage';
import { MenuPage } from './pages/MenuPage';
import { OrderPage } from './pages/OrderPage';
import { OrdersPage } from './pages/OrdersPage';
import { StaffLayout } from './pages/staff/StaffLayout';

const TITLES: Record<Route['page'], string> = {
  menu: `${BRAND} | Charcoal-grilled khebabs at KNUST`,
  checkout: `Checkout | ${BRAND}`,
  orders: `Your orders | ${BRAND}`,
  order: `Your order | ${BRAND}`,
  staff: `Staff area | ${BRAND}`
};

const OfflineNotice: React.FC = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  useEffect(() => {
    const update = () => setIsOnline(navigator.onLine);
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);
  if (isOnline) return null;
  return (
    <p role="status" className="bg-onion px-4 py-2 text-center text-sm font-semibold text-white">
      You’re offline. You can still look through the menu.
    </p>
  );
};

const Pages: React.FC = () => {
  const hash = useHash();
  const route = parseRoute(hash);
  const { setIsCartOpen, setSelectedProduct, clearToasts } = useStore();

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsCartOpen(false);
    setSelectedProduct(null);
    clearToasts();
    document.title = TITLES[parseRoute(hash).page];
  }, [hash, setIsCartOpen, setSelectedProduct, clearToasts]);

  if (route.page === 'staff') return <StaffLayout section={route.section} />;

  return (
    <>
      <Header route={route} />
      <main className="flex-1">
        {route.page === 'menu' && <MenuPage />}
        {route.page === 'checkout' && <CheckoutPage />}
        {route.page === 'orders' && <OrdersPage />}
        {route.page === 'order' && <OrderPage id={route.id} />}
      </main>
      {route.page !== 'checkout' && <Footer />}
      <CartSheet />
      <ProductSheet />
    </>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <div className="flex min-h-dvh flex-col">
        <OfflineNotice />
        <Pages />
        <Toasts />
      </div>
    </StoreProvider>
  );
}
