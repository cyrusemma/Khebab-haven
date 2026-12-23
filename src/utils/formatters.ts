import { BusinessSettings, CartItem, OrderStatus, OrderType, PaymentMethod } from '../types';

/** GH₵5, or GH₵5.50 when there are pesewas. */
export function formatPrice(amount: number): string {
  return `GH₵${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true });
}

export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true });
}

/** "16:00" becomes "4pm", "16:30" becomes "4:30pm". */
export function formatClock(time: string): string {
  const [hours, minutes] = time.split(':').map(Number);
  const suffix = hours < 12 ? 'am' : 'pm';
  return `${hours % 12 || 12}${minutes ? `:${String(minutes).padStart(2, '0')}` : ''}${suffix}`;
}

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

/** Ghana is on UTC all year, so opening hours are compared in UTC whatever the phone's time zone. */
export function isWithinHours(settings: BusinessSettings, now: Date): boolean {
  const open = toMinutes(settings.openingTime);
  const close = toMinutes(settings.closingTime);
  const current = now.getUTCHours() * 60 + now.getUTCMinutes();
  if (open === close) return true;
  return open < close ? current >= open && current < close : current >= open || current < close;
}

export const SPICE_LABELS = { mild: 'Mild', medium: 'Medium', hot: 'Hot' } as const;

export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  momo: 'Mobile money',
  cash: 'Cash',
  card: 'Card'
};

export function describeOptions(item: CartItem): string {
  const { spiceLevel, selectedExtras } = item.options;
  const hasSpice = spiceLevel && item.product.availableSpiceLevels?.length;
  return [hasSpice ? `${SPICE_LABELS[spiceLevel]} spice` : '', ...selectedExtras.map((extra) => extra.name.toLowerCase())]
    .filter(Boolean)
    .join(', ');
}

export function statusLabel(status: OrderStatus, type: OrderType): string {
  switch (status) {
    case 'PENDING':
      return 'Waiting for the grill';
    case 'ACCEPTED':
      return 'Accepted';
    case 'PREPARING':
      return 'On the grill';
    case 'READY':
      return type === 'pickup' ? 'Ready to collect' : 'On its way';
    case 'COMPLETED':
      return type === 'pickup' ? 'Collected' : 'Delivered';
    case 'CANCELLED':
      return 'Cancelled';
  }
}

export function isActive(status: OrderStatus): boolean {
  return status !== 'COMPLETED' && status !== 'CANCELLED';
}
