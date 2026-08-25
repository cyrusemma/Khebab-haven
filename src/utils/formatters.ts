import { OrderStatus } from '../types';

export function formatPrice(amount: number): string {
  return `GH₵ ${amount.toFixed(2)}`;
}

export function formatCompactPrice(amount: number): string {
  return `GH₵${amount}`;
}

export function formatTime(isoString: string): string {
  try {
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return 'Just now';
  }
}

export function formatDate(isoString: string): string {
  try {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  } catch {
    return 'Recent';
  }
}

export function getStatusDetails(status: OrderStatus): {
  label: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  icon: string;
  description: string;
} {
  switch (status) {
    case 'PENDING':
      return {
        label: 'Order Received',
        badgeBg: 'bg-error-container/20',
        badgeText: 'text-error',
        badgeBorder: 'border-error-container',
        icon: 'hourglass_top',
        description: 'Waiting for the chef to accept your order.'
      };
    case 'ACCEPTED':
      return {
        label: 'Order Accepted',
        badgeBg: 'bg-secondary-container/20',
        badgeText: 'text-secondary',
        badgeBorder: 'border-secondary-container',
        icon: 'check_circle',
        description: 'The kitchen has confirmed your order.'
      };
    case 'PREPARING':
      return {
        label: 'Grilling / Preparing',
        badgeBg: 'bg-primary-container/20',
        badgeText: 'text-primary-container',
        badgeBorder: 'border-primary-container/40',
        icon: 'local_fire_department',
        description: 'Your food is sizzling over the hot glowing charcoal grill.'
      };
    case 'ALMOST_READY':
      return {
        label: 'Almost Ready',
        badgeBg: 'bg-secondary-container/20',
        badgeText: 'text-secondary-container',
        badgeBorder: 'border-secondary-container/50',
        icon: 'soup_kitchen',
        description: 'Finishing garnishes and packing with fresh pepper & onions.'
      };
    case 'READY':
      return {
        label: '🔥 Ready for Pickup / Delivery',
        badgeBg: 'bg-primary-container',
        badgeText: 'text-on-primary-container',
        badgeBorder: 'border-primary-container',
        icon: 'local_shipping',
        description: 'Hot and ready! Pick up at the counter or rider is on the way.'
      };
    case 'COMPLETED':
      return {
        label: 'Completed',
        badgeBg: 'bg-tertiary-container/20',
        badgeText: 'text-tertiary',
        badgeBorder: 'border-tertiary-container/30',
        icon: 'verified',
        description: 'Delivered and enjoyed. Thank you for grilling with us!'
      };
    case 'CANCELLED':
      return {
        label: 'Cancelled',
        badgeBg: 'bg-error-container/10',
        badgeText: 'text-error',
        badgeBorder: 'border-error/20',
        icon: 'cancel',
        description: 'Order was cancelled.'
      };
    default:
      return {
        label: status,
        badgeBg: 'bg-surface-variant',
        badgeText: 'text-on-surface-variant',
        badgeBorder: 'border-outline-variant',
        icon: 'info',
        description: ''
      };
  }
}
