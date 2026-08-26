import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Product,
  CartItem,
  CartItemOption,
  Order,
  OrderStatus,
  OrderType,
  PaymentMethod,
  OrderCustomerInfo,
  UserProfile,
  BusinessSettings,
  ToastNotification
} from '../types';
import {
  INITIAL_PRODUCTS,
  INITIAL_ORDERS,
  INITIAL_USER,
  INITIAL_BUSINESS_SETTINGS
} from '../data/initialData';
import { sounds } from '../utils/audio';

interface StoreContextType {
  // Products
  products: Product[];
  updateProductAvailability: (productId: string, isAvailable: boolean) => void;
  updateProductPrice: (productId: string, newPrice: number) => void;
  addProduct: (product: Omit<Product, 'id'>) => void;
  
  // Cart
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  addToCart: (product: Product, quantity: number, options: CartItemOption) => void;
  updateCartItemQuantity: (itemId: string, delta: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;

  // Selected Product for Customization Modal
  selectedProductForModal: Product | null;
  setSelectedProductForModal: (product: Product | null) => void;

  // Orders
  orders: Order[];
  activeOrder: Order | null;
  setActiveOrder: (order: Order | null) => void;
  placeOrder: (
    customer: OrderCustomerInfo,
    orderType: OrderType,
    paymentMethod: PaymentMethod
  ) => Promise<Order>;
  updateOrderStatus: (orderId: string, newStatus: OrderStatus, note?: string) => void;
  reorder: (order: Order) => void;

  // Profile & Settings
  user: UserProfile;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  settings: BusinessSettings;
  updateSettings: (settings: Partial<BusinessSettings>) => void;

  // App Role & Active Views
  activeView: 'home' | 'menu' | 'checkout' | 'track' | 'orders' | 'profile' | 'admin-dashboard' | 'admin-orders' | 'admin-menu' | 'admin-settings';
  setActiveView: (view: StoreContextType['activeView']) => void;
  trackingOrderId: string | null;
  setTrackingOrderId: (id: string | null) => void;
  currentRole: 'customer' | 'admin';
  setCurrentRole: (role: 'customer' | 'admin') => void;

  // Notifications & Toasts
  toasts: ToastNotification[];
  addToast: (toast: Omit<ToastNotification, 'id' | 'timestamp'>) => void;
  removeToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const STORAGE_KEYS = {
  PRODUCTS: 'the_joint_khebab_products_v5',
  CART: 'the_joint_khebab_cart_v5',
  ORDERS: 'the_joint_khebab_orders_v5',
  USER: 'the_joint_khebab_user_v5',
  SETTINGS: 'the_joint_khebab_settings_v5',
};

// Cross-tab broadcast channel
const syncChannel = typeof window !== 'undefined' && 'BroadcastChannel' in window
  ? new BroadcastChannel('the_joint_khebab_sync_channel')
  : null;

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial state from localStorage or defaults
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CART);
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USER);
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });

  const [settings, setSettings] = useState<BusinessSettings>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return saved ? JSON.parse(saved) : INITIAL_BUSINESS_SETTINGS;
  });

  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);
  const [activeView, setActiveView] = useState<StoreContextType['activeView']>('home');
  const [trackingOrderId, setTrackingOrderId] = useState<string | null>('ord-k4821');
  const [currentRole, setCurrentRole] = useState<'customer' | 'admin'>('customer');
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  // Sync settings sound toggle with audio synthesizer
  useEffect(() => {
    sounds.setMuted(!settings.isSoundEnabled);
  }, [settings.isSoundEnabled]);

  // Persist states to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }, [settings]);

  // Toast Helper
  const addToast = useCallback((toast: Omit<ToastNotification, 'id' | 'timestamp'>) => {
    const newToast: ToastNotification = {
      ...toast,
      id: 'toast-' + Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toISOString()
    };
    setToasts((prev) => [newToast, ...prev].slice(0, 5));

    // Auto dismiss after 4 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Broadcast sync listener across browser tabs
  useEffect(() => {
    if (!syncChannel) return;

    const handleMessage = (event: MessageEvent) => {
      const { type, payload } = event.data || {};
      if (type === 'SYNC_ORDERS') {
        setOrders(payload.orders);
        if (payload.toast) {
          addToast(payload.toast);
        }
        if (payload.sound === 'orderReady') {
          sounds.playReadyFanfare();
        } else if (payload.sound === 'orderChime') {
          sounds.playOrderChime();
        }
      } else if (type === 'SYNC_PRODUCTS') {
        setProducts(payload);
      } else if (type === 'SYNC_SETTINGS') {
        setSettings(payload);
      }
    };

    syncChannel.addEventListener('message', handleMessage);
    return () => {
      syncChannel.removeEventListener('message', handleMessage);
    };
  }, [addToast]);

  // Cart Calculations
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);

  // Cart Operations
  const addToCart = (product: Product, quantity: number, options: CartItemOption) => {
    if (!product.isAvailable || !settings.isOpen) {
      addToast({
        title: 'Item Unavailable',
        message: 'This item is currently sold out or the grill is closed.',
        type: 'warning'
      });
      return;
    }

    const extrasTotal = options.selectedExtras.reduce((sum, ext) => sum + ext.price, 0);
    const unitPrice = product.basePrice + extrasTotal;
    const totalPrice = unitPrice * quantity;

    // Check if an identical item exists (same product and same options)
    const existingIndex = cart.findIndex((item) => {
      const sameProduct = item.productId === product.id;
      const sameSpice = item.options.spiceLevel === options.spiceLevel;
      const sameExtras =
        item.options.selectedExtras.length === options.selectedExtras.length &&
        item.options.selectedExtras.every((e) =>
          options.selectedExtras.some((se) => se.id === e.id)
        );
      return sameProduct && sameSpice && sameExtras;
    });

    if (existingIndex > -1) {
      const updatedCart = [...cart];
      const existing = updatedCart[existingIndex];
      const newQty = existing.quantity + quantity;
      updatedCart[existingIndex] = {
        ...existing,
        quantity: newQty,
        totalPrice: existing.unitPrice * newQty
      };
      setCart(updatedCart);
    } else {
      const newItem: CartItem = {
        id: 'cart-item-' + Math.random().toString(36).substring(2, 9),
        productId: product.id,
        product,
        quantity,
        unitPrice,
        totalPrice,
        options
      };
      setCart([...cart, newItem]);
    }

    sounds.playPop();
    addToast({
      title: 'Added to Order',
      message: `${quantity}x ${product.name} added to your cart.`,
      type: 'success'
    });
  };

  const updateCartItemQuantity = (itemId: string, delta: number) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.id === itemId) {
            const newQty = item.quantity + delta;
            if (newQty <= 0) return null;
            return {
              ...item,
              quantity: newQty,
              totalPrice: item.unitPrice * newQty
            };
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
    sounds.playPop();
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
    sounds.playPop();
  };

  const clearCart = () => {
    setCart([]);
  };

  // Product Operations (Admin)
  const updateProductAvailability = (productId: string, isAvailable: boolean) => {
    setProducts((prev) => {
      const updated = prev.map((p) => (p.id === productId ? { ...p, isAvailable } : p));
      syncChannel?.postMessage({ type: 'SYNC_PRODUCTS', payload: updated });
      return updated;
    });
    addToast({
      title: 'Menu Updated',
      message: `Product availability has been ${isAvailable ? 'enabled' : 'disabled'}.`,
      type: 'info'
    });
  };

  const updateProductPrice = (productId: string, newPrice: number) => {
    setProducts((prev) => {
      const updated = prev.map((p) => (p.id === productId ? { ...p, basePrice: newPrice } : p));
      syncChannel?.postMessage({ type: 'SYNC_PRODUCTS', payload: updated });
      return updated;
    });
    addToast({
      title: 'Price Updated',
      message: `Product price updated to GH₵${newPrice}.`,
      type: 'success'
    });
  };

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: 'prod-' + Math.random().toString(36).substring(2, 9)
    };
    setProducts((prev) => {
      const updated = [newProduct, ...prev];
      syncChannel?.postMessage({ type: 'SYNC_PRODUCTS', payload: updated });
      return updated;
    });
    addToast({
      title: 'New Product Added',
      message: `${newProduct.name} is now on the menu.`,
      type: 'success'
    });
  };

  // Orders Operations
  const placeOrder = async (
    customer: OrderCustomerInfo,
    orderType: OrderType,
    paymentMethod: PaymentMethod
  ): Promise<Order> => {
    if (cart.length === 0) {
      throw new Error('Cart is empty');
    }

    const subtotal = cartSubtotal;
    const deliveryFee = orderType === 'delivery' ? settings.deliveryFee : 0;
    const total = subtotal + deliveryFee;

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `KH-${randomSuffix}`;

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber,
      items: [...cart],
      subtotal,
      deliveryFee,
      total,
      status: 'PENDING',
      orderType,
      paymentMethod,
      paymentStatus: paymentMethod === 'cash' ? 'PENDING' : 'PAID',
      customer,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      estimatedDeliveryMinutes: orderType === 'delivery' ? 25 : 15,
      statusHistory: [
        {
          status: 'PENDING',
          timestamp: new Date().toISOString(),
          note: 'Order placed via PWA'
        }
      ]
    };

    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    clearCart();
    setTrackingOrderId(newOrder.id);
    setActiveView('track');

    // Add reward points (1 pt per 1 GHS spent)
    setUser((prev) => ({
      ...prev,
      rewardPoints: prev.rewardPoints + Math.round(total)
    }));

    sounds.playSizzle();
    sounds.playOrderChime();

    addToast({
      title: 'Order Placed!',
      message: `Your order #${newOrder.orderNumber} is received. The grill is warming up.`,
      type: 'success',
      orderId: newOrder.id
    });

    // Broadcast new order to Seller Portal in other windows/tabs
    syncChannel?.postMessage({
      type: 'SYNC_ORDERS',
      payload: {
        orders: updatedOrders,
        toast: {
          title: '🔥 New Order Received!',
          message: `${customer.name} placed order #${orderNumber} for GH₵${total}`,
          type: 'warning'
        },
        sound: 'orderChime'
      }
    });

    return newOrder;
  };

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus, note?: string) => {
    let targetOrderNumber = '';
    const updatedOrders = orders.map((ord) => {
      if (ord.id === orderId) {
        targetOrderNumber = ord.orderNumber;
        return {
          ...ord,
          status: newStatus,
          updatedAt: new Date().toISOString(),
          statusHistory: [
            ...ord.statusHistory,
            {
              status: newStatus,
              timestamp: new Date().toISOString(),
              note: note || `Status transitioned to ${newStatus}`
            }
          ]
        };
      }
      return ord;
    });

    setOrders(updatedOrders);

    let soundToPlay: 'orderChime' | 'orderReady' | undefined = 'orderChime';
    if (newStatus === 'READY') {
      soundToPlay = 'orderReady';
      sounds.playReadyFanfare();
    } else {
      sounds.playOrderChime();
    }

    const toastMsg = {
      title: `Order #${targetOrderNumber} Updated`,
      message: `Status is now: ${newStatus}`,
      type: 'info' as const,
      orderId
    };

    addToast(toastMsg);

    // Sync across all tabs immediately
    syncChannel?.postMessage({
      type: 'SYNC_ORDERS',
      payload: {
        orders: updatedOrders,
        toast: toastMsg,
        sound: soundToPlay
      }
    });
  };

  const reorder = (order: Order) => {
    const newItems: CartItem[] = order.items.map((item) => ({
      ...item,
      id: 'cart-item-' + Math.random().toString(36).substring(2, 9)
    }));

    setCart([...cart, ...newItems]);
    setIsCartDrawerOpen(true);
    sounds.playPop();
    addToast({
      title: 'Items Reordered',
      message: `${order.items.length} items added back to your cart.`,
      type: 'success'
    });
  };

  const updateUserProfile = (profileUpdate: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...profileUpdate }));
    addToast({
      title: 'Profile Updated',
      message: 'Your profile changes have been saved.',
      type: 'success'
    });
  };

  const updateSettings = (settingsUpdate: Partial<BusinessSettings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...settingsUpdate };
      syncChannel?.postMessage({ type: 'SYNC_SETTINGS', payload: updated });
      return updated;
    });
    addToast({
      title: 'Settings Saved',
      message: 'Store settings have been updated.',
      type: 'info'
    });
  };

  const activeOrder = orders.find((o) => o.id === trackingOrderId) || orders[0] || null;

  return (
    <StoreContext.Provider
      value={{
        products,
        updateProductAvailability,
        updateProductPrice,
        addProduct,
        cart,
        cartCount,
        cartSubtotal,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        addToCart,
        updateCartItemQuantity,
        removeFromCart,
        clearCart,
        selectedProductForModal,
        setSelectedProductForModal,
        orders,
        activeOrder,
        setActiveOrder: (ord) => setTrackingOrderId(ord ? ord.id : null),
        placeOrder,
        updateOrderStatus,
        reorder,
        user,
        updateUserProfile,
        settings,
        updateSettings,
        activeView,
        setActiveView,
        trackingOrderId,
        setTrackingOrderId,
        currentRole,
        setCurrentRole,
        toasts,
        addToast,
        removeToast
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
