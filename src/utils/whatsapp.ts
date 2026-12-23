import { BRAND, WHATSAPP_NUMBER } from '../data/initialData';
import { Order } from '../types';
import { describeOptions, formatPrice, PAYMENT_LABELS } from './formatters';

/** With a number set, orders go to the stall as WhatsApp messages and are confirmed there. */
export const usesWhatsApp = WHATSAPP_NUMBER !== '';

export function orderMessage(order: Order): string {
  const { customer } = order;
  const items = order.items.flatMap((item) => {
    const options = describeOptions(item);
    const note = item.options.specialInstructions;
    return [
      `${item.quantity} × ${item.product.name}: ${formatPrice(item.totalPrice)}`,
      ...(options ? [`   ${options}`] : []),
      ...(note ? [`   Note: ${note}`] : [])
    ];
  });

  return [
    `*New order ${order.orderNumber}* for ${BRAND}`,
    '',
    ...items,
    '',
    ...(order.deliveryFee ? [`Delivery: ${formatPrice(order.deliveryFee)}`] : []),
    `*Total: ${formatPrice(order.total)}*`,
    `Paying with: ${PAYMENT_LABELS[order.paymentMethod]}`,
    '',
    order.orderType === 'delivery' ? `*Deliver to:* ${customer.deliveryAddress}` : '*Pickup*',
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    ...(customer.notes ? [`Note: ${customer.notes}`] : [])
  ].join('\n');
}

export function whatsAppLink(order: Order): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderMessage(order))}`;
}
