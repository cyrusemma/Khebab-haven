export type OrderStatus = 'PENDING' | 'ACCEPTED' | 'PREPARING' | 'READY' | 'COMPLETED' | 'CANCELLED';

export type SpiceLevel = 'mild' | 'medium' | 'hot';

export type Category = 'beef' | 'chicken' | 'sausage' | 'gizzard' | 'combos' | 'sides' | 'drinks';

export interface ProductExtra {
  id: string;
  name: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  basePrice: number;
  /** Photo URL. Without one, the item is shown as a drawing. */
  image?: string;
  isAvailable: boolean;
  /** Empty or missing means the item has no spice choice. */
  availableSpiceLevels?: SpiceLevel[];
  availableExtras?: ProductExtra[];
}

export interface CartItemOption {
  spiceLevel?: SpiceLevel;
  selectedExtras: ProductExtra[];
  specialInstructions?: string;
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  options: CartItemOption;
}

export type OrderType = 'delivery' | 'pickup';

/** 'card' only appears on orders saved by earlier versions. */
export type PaymentMethod = 'momo' | 'cash' | 'card';

export interface OrderCustomerInfo {
  name: string;
  phone: string;
  deliveryAddress?: string;
  notes?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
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
  statusHistory: { status: OrderStatus; timestamp: string }[];
}

export interface UserProfile {
  name: string;
  phone: string;
  address: string;
}

export interface BusinessSettings {
  /** Staff switch. Customers can order when this is on and it is within opening hours. */
  isOpen: boolean;
  openingTime: string; // "16:00"
  closingTime: string; // "02:00", may be after midnight
  closureMessage: string;
  deliveryFee: number;
  branchName: string;
  branchAddress: string;
  googleMapsUrl?: string;
  isSoundEnabled: boolean;
}

export interface ToastNotification {
  id: string;
  message: string;
  type: 'success' | 'warning';
}
