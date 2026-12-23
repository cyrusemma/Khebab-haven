import React from 'react';
import { useStore } from '../context/StoreContext';
import { usesWhatsApp } from '../utils/whatsapp';
import { formatDateTime, formatPrice, isActive, statusLabel } from '../utils/formatters';

export const OrdersPage: React.FC = () => {
  const { orders, reorder } = useStore();

  if (orders.length === 0) {
    return (
      <div className="page flex flex-col items-start gap-4 py-16">
        <h1 className="text-3xl font-extrabold md:text-4xl">No orders yet</h1>
        <p className="text-onion-soft">When you order from this phone or computer, you can find it here.</p>
        <a href="#/" className="btn-primary">
          See the menu
        </a>
      </div>
    );
  }

  return (
    <div className="page max-w-3xl py-8 md:py-12">
      <h1 className="text-3xl font-extrabold md:text-4xl">Your orders</h1>
      <ul className="mt-4 divide-y divide-onion-line">
        {orders.map((order) => (
          <li key={order.id} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              {!usesWhatsApp && (
                <p className={`font-bold ${isActive(order.status) ? 'text-leaf' : 'text-onion-soft'}`}>{statusLabel(order.status, order.orderType)}</p>
              )}
              <p className="mt-0.5 text-lg font-bold leading-snug">
                {order.items.map((item) => `${item.quantity} × ${item.product.name}`).join(', ')}
              </p>
              <p className="mt-0.5 text-onion-soft">
                {formatPrice(order.total)}, {formatDateTime(order.createdAt)}
              </p>
            </div>
            <div className="flex shrink-0 gap-2">
              <a href={`#/orders/${order.id}`} className={`${isActive(order.status) && !usesWhatsApp ? 'btn-primary' : 'btn-secondary'} btn-small`}>
                {isActive(order.status) && !usesWhatsApp ? 'Track order' : 'See details'}
              </a>
              <button type="button" className="btn-secondary btn-small" onClick={() => reorder(order)}>
                Order again
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
