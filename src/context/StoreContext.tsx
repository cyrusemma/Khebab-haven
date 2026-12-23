import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  BusinessSettings,
  CartItem,
  CartItemOption,
  Order,
  OrderCustomerInfo,
  OrderStatus,
  OrderType,
  PaymentMethod,
  Product,
  ToastNotification,
  UserProfile
} from '../types';
import { EMPTY_USER, INITIAL_PRODUCTS, INITIAL_SETTINGS } from '../data/initialData';
import { sounds } from '../utils/audio';
import { isWithinHours } from '../utils/formatters';

interface StoreContextType {
  products: Product[];
  updateProduct: (id: string, changes: Partial<Pick<Product, 'isAvailable' | 'basePrice'>>) => void;
  addProduct: (product: Omit<Product, 'id'>) => void;

  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (product: Product, quantity: number, options: CartItemOption) => void;
  updateCartItemQuantity: (itemId: string, delta: number) => void;
  removeFromCart: (itemId: string) => void;

  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;

  orders: Order[];
  placeOrder: (customer: OrderCustomerInfo, orderType: OrderType, paymentMethod: PaymentMethod) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  reorder: (order: Order) => void;

  user: UserProfile;
  settings: BusinessSettings;
  updateSettings: (settings: BusinessSettings) => void;
  /** True when staff have ordering switched on and it is within opening hours. */
  isOpenNow: boolean;

  toasts: ToastNotification[];
  addToast: (message: string, type?: ToastNotification['type']) => void;
  removeToast: (id: string) => void;
  clearToasts: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const KEYS = {
  menuEdits: 'the_joint_khebab_menu_edits_v6',
  cart: 'the_joint_khebab_cart_v5',
  orders: 'the_joint_khebab_orders_v5',
  user: 'the_joint_khebab_user_v5',
  settings: 'the_joint_khebab_settings_v5'
};
const OLD_PRODUCTS_KEY = 'the_joint_khebab_products_v5';

const channel = 'BroadcastChannel' in window ? new BroadcastChannel('the_joint_khebab_sync_channel') : null;

function read<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage is full or blocked. The app still works until the tab closes.
  }
}

const newId = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 10)}`;

/**
 * Only staff edits are saved, not the whole menu. Otherwise a new price or item
 * in the code would never reach anyone who had visited before.
 */
interface MenuEdits {
  changes: Record<string, { basePrice?: number; isAvailable?: boolean }>;
  added: Product[];
}

function toMenuEdits(products: Product[]): MenuEdits {
  const edits: MenuEdits = { changes: {}, added: [] };
  for (const product of products) {
    const original = INITIAL_PRODUCTS.find((p) => p.id === product.id);
    if (!original) {
      edits.added.push(product);
      continue;
    }
    const change: MenuEdits['changes'][string] = {};
    if (product.basePrice !== original.basePrice) change.basePrice = product.basePrice;
    if (product.isAvailable !== original.isAvailable) change.isAvailable = product.isAvailable;
    if (Object.keys(change).length) edits.changes[product.id] = change;
  }
  return edits;
}

function loadProducts(): Product[] {
  const edits = read<MenuEdits | null>(KEYS.menuEdits, null) ?? toMenuEdits(read<Product[]>(OLD_PRODUCTS_KEY, []));
  return [...edits.added, ...INITIAL_PRODUCTS.map((product) => ({ ...product, ...edits.changes[product.id] }))];
}

function loadOrders(): Order[] {
  return read<Order[]>(KEYS.orders, [])
    .filter((order) => order.id !== 'ord-k4821') // sample order that earlier versions showed to everyone
    .map((order) => ((order.status as string) === 'ALMOST_READY' ? { ...order, status: 'PREPARING' } : order));
}

function loadUser(): UserProfile {
  const saved = { ...EMPTY_USER, ...read<Partial<UserProfile>>(KEYS.user, {}) };
  // Earlier versions signed every visitor in as this sample customer.
  if (saved.phone === '+233 55 123 4567') return EMPTY_USER;
  return { name: saved.name, phone: saved.phone, address: saved.address };
}

function loadSettings(): BusinessSettings {
  const saved = { ...INITIAL_SETTINGS, ...read<Partial<BusinessSettings>>(KEYS.settings, {}) };
  if (saved.closureMessage.startsWith('The grill is resting.')) saved.closureMessage = INITIAL_SETTINGS.closureMessage;
  return saved;
}

function priceItem(product: Product, quantity: number, options: CartItemOption, id = newId('item')): CartItem {
  const unitPrice = product.basePrice + options.selectedExtras.reduce((sum, extra) => sum + extra.price, 0);
  return { id, productId: product.id, product, quantity, unitPrice, totalPrice: unitPrice * quantity, options };
}

const optionsKey = (item: CartItem) =>
  JSON.stringify([
    item.productId,
    item.options.spiceLevel ?? '',
    item.options.selectedExtras.map((extra) => extra.id).sort(),
    item.options.specialInstructions ?? ''
  ]);

function mergeIntoCart(cart: CartItem[], incoming: CartItem[]): CartItem[] {
  const result = [...cart];
  for (const item of incoming) {
    const index = result.findIndex((existing) => optionsKey(existing) === optionsKey(item));
    if (index === -1) result.push(item);
    else result[index] = priceItem(item.product, result[index].quantity + item.quantity, item.options, result[index].id);
  }
  return result;
}

/** Bring cart lines up to date with the current menu: prices, names and sold-out state. */
function refreshCart(cart: CartItem[], products: Product[]): CartItem[] {
  return cart.flatMap((item) => {
    const product = products.find((p) => p.id === item.productId);
    return product ? [priceItem(product, item.quantity, item.options, item.id)] : [];
  });
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState(loadProducts);
  const [savedCart, setCart] = useState<CartItem[]>(() => read(KEYS.cart, []));
  const [orders, setOrders] = useState(loadOrders);
  const [user, setUser] = useState(loadUser);
  const [settings, setSettings] = useState(loadSettings);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const [now, setNow] = useState(() => new Date());

  const cart = refreshCart(savedCart, products);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
  const isOpenNow = settings.isOpen && isWithinHours(settings, now);

  useEffect(() => write(KEYS.menuEdits, toMenuEdits(products)), [products]);
  useEffect(() => write(KEYS.cart, savedCart), [savedCart]);
  useEffect(() => write(KEYS.orders, orders), [orders]);
  useEffect(() => write(KEYS.user, user), [user]);
  useEffect(() => write(KEYS.settings, settings), [settings]);
  useEffect(() => sounds.setMuted(!settings.isSoundEnabled), [settings.isSoundEnabled]);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(timer);
  }, []);

  const removeToast = useCallback((id: string) => setToasts((prev) => prev.filter((toast) => toast.id !== id)), []);

  const clearToasts = useCallback(() => setToasts([]), []);

  const addToast = useCallback(
    (message: string, type: ToastNotification['type'] = 'success') => {
      const id = newId('toast');
      setToasts((prev) => [...prev, { id, message, type }].slice(-2));
      setTimeout(() => removeToast(id), 5000);
    },
    [removeToast]
  );

  // Keep other tabs of this browser in step.
  useEffect(() => {
    if (!channel) return;
    const onMessage = ({ data }: MessageEvent) => {
      if (data?.type === 'orders') {
        setOrders(data.orders);
        if (data.message) addToast(data.message);
        if (data.sound === 'new') sounds.playOrderChime();
        if (data.sound === 'ready') sounds.playReadyFanfare();
      } else if (data?.type === 'products') setProducts(data.products);
      else if (data?.type === 'settings') setSettings(data.settings);
    };
    channel.addEventListener('message', onMessage);
    return () => channel.removeEventListener('message', onMessage);
  }, [addToast]);

  const saveProducts = (next: Product[]) => {
    setProducts(next);
    channel?.postMessage({ type: 'products', products: next });
  };

  const addToCart: StoreContextType['addToCart'] = (product, quantity, options) => {
    setCart(mergeIntoCart(cart, [priceItem(product, quantity, options)]));
    sounds.playPop();
  };

  const updateCartItemQuantity = (itemId: string, delta: number) =>
    setCart(
      cart.flatMap((item) => {
        if (item.id !== itemId) return [item];
        const quantity = item.quantity + delta;
        return quantity > 0 ? [priceItem(item.product, quantity, item.options, item.id)] : [];
      })
    );

  const placeOrder: StoreContextType['placeOrder'] = (customer, orderType, paymentMethod) => {
    const timestamp = new Date().toISOString();
    const deliveryFee = orderType === 'delivery' ? settings.deliveryFee : 0;
    const order: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: `TJ-${Math.floor(1000 + Math.random() * 9000)}`,
      items: cart,
      subtotal: cartSubtotal,
      deliveryFee,
      total: cartSubtotal + deliveryFee,
      status: 'PENDING',
      orderType,
      paymentMethod,
      paymentStatus: 'PENDING', // nothing is charged online
      customer,
      createdAt: timestamp,
      updatedAt: timestamp,
      statusHistory: [{ status: 'PENDING', timestamp }]
    };
    const next = [order, ...orders];
    setOrders(next);
    setCart([]);
    setUser({ name: customer.name, phone: customer.phone, address: customer.deliveryAddress ?? user.address });
    sounds.playSizzle();
    channel?.postMessage({ type: 'orders', orders: next, message: `New order ${order.orderNumber}`, sound: 'new' });
    return order;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    const timestamp = new Date().toISOString();
    const next = orders.map((order): Order =>
      order.id === orderId
        ? {
            ...order,
            status,
            paymentStatus: status === 'COMPLETED' ? 'PAID' : order.paymentStatus,
            updatedAt: timestamp,
            statusHistory: [...order.statusHistory, { status, timestamp }]
          }
        : order
    );
    setOrders(next);
    channel?.postMessage({ type: 'orders', orders: next, sound: status === 'READY' ? 'ready' : undefined });
  };

  const reorder = (order: Order) => {
    const items = refreshCart(order.items, products).filter((item) => item.product.isAvailable);
    const fresh = items.map((item) => ({ ...item, id: newId('item') }));
    setCart(mergeIntoCart(cart, fresh));
    if (items.length < order.items.length) addToast('Some items from that order are not available now.', 'warning');
    if (items.length) setIsCartOpen(true);
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        updateProduct: (id, changes) => saveProducts(products.map((p) => (p.id === id ? { ...p, ...changes } : p))),
        addProduct: (product) => saveProducts([{ ...product, id: newId('prod') }, ...products]),
        cart,
        cartCount,
        cartSubtotal,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateCartItemQuantity,
        removeFromCart: (itemId) => setCart(cart.filter((item) => item.id !== itemId)),
        selectedProduct,
        setSelectedProduct,
        orders,
        placeOrder,
        updateOrderStatus,
        reorder,
        user,
        settings,
        updateSettings: (next) => {
          setSettings(next);
          channel?.postMessage({ type: 'settings', settings: next });
        },
        isOpenNow,
        toasts,
        addToast,
        removeToast,
        clearToasts
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within a StoreProvider');
  return context;
};
