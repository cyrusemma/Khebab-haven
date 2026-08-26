export type OrderStatus =
  | 'PENDING'
  | 'ACCEPTED'
  | 'PREPARING'
  | 'ALMOST_READY'
  | 'READY'
  | 'COMPLETED'
  | 'CANCELLED';

export type SpiceLevel = 'mild' | 'medium' | 'hot';

export interface ProductExtra {
  id: string;
  name: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  category: 'chicken' | 'beef' | 'sausage' | 'gizzard' | 'mixed' | 'combos' | 'drinks' | 'sides';
  description: string;
  basePrice: number;
  image: string;
  imageAlt?: string;
  isAvailable: boolean;
  isPopular?: boolean;
  isSpecial?: boolean;
  prepTimeMinutes?: number;
  availableSpiceLevels?: SpiceLevel[];
  availableExtras?: ProductExtra[];
}

export interface CartItemOption {
  spiceLevel: SpiceLevel;
  selectedExtras: ProductExtra[];
  specialInstructions?: string;
}

export interface CartItem {
  id: string; // unique item instance id in cart
  productId: string;
  product: Product;
  quantity: number;
  unitPrice: number; // base price + extras price
  totalPrice: number;
  options: CartItemOption;
}

export type OrderType = 'delivery' | 'pickup';

export type PaymentMethod = 'momo' | 'card' | 'cash';

export interface OrderCustomerInfo {
  name: string;
  phone: string;
  deliveryAddress?: string;
  notes?: string;
}

export interface Order {
  id: string;
  orderNumber: string; // e.g. KH-4829
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  orderType: OrderType;
  paymentMethod: PaymentMethod;
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED';
  customer: OrderCustomerInfo;
  createdAt: string;
  updatedAt: string;
  estimatedDeliveryMinutes?: number;
  statusHistory: {
    status: OrderStatus;
    timestamp: string;
    note?: string;
  }[];
}

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  avatar: string;
  rewardPoints: number;
  branch: string;
}

export interface BusinessSettings {
  isOpen: boolean;
  openingTime: string; // e.g. "16:00"
  closingTime: string; // e.g. "02:00"
  closureMessage: string;
  deliveryFee: number;
  branchName: string;
  branchAddress: string;
  googleMapsUrl?: string;
  isSoundEnabled: boolean;
}

export interface ToastNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  orderId?: string;
}
