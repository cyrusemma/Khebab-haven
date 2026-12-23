import React, { useState } from 'react';
import { Bike, MapPin, Phone, Store } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Order, OrderStatus } from '../../types';
import { describeOptions, formatDateTime, formatPrice, formatTime, isActive, PAYMENT_LABELS, statusLabel } from '../../utils/formatters';

const NEXT: Partial<Record<OrderStatus, { status: OrderStatus; label: (order: Order) => string }>> = {
  PENDING: { status: 'ACCEPTED', label: () => 'Accept order' },
  ACCEPTED: { status: 'PREPARING', label: () => 'Start grilling' },
  PREPARING: { status: 'READY', label: (order) => (order.orderType === 'pickup' ? 'Ready to collect' : 'Send with rider') },
  READY: { status: 'COMPLETED', label: (order) => (order.orderType === 'pickup' ? 'Collected and paid' : 'Delivered and paid') }
};

const COLUMNS: { title: string; empty: string; statuses: OrderStatus[] }[] = [
  { title: 'New', empty: 'New orders land here.', statuses: ['PENDING'] },
  { title: 'Grilling', empty: 'Accepted orders move here.', statuses: ['ACCEPTED', 'PREPARING'] },
  { title: 'Ready', empty: 'Finished orders wait here until handed over.', statuses: ['READY'] }
];

const OrderCard: React.FC<{ order: Order }> = ({ order }) => {
  const { updateOrderStatus } = useStore();
  const [confirming, setConfirming] = useState(false);
  const next = NEXT[order.status];
  const TypeIcon = order.orderType === 'delivery' ? Bike : Store;

  return (
    <li className="rounded-2xl border border-onion-line bg-white p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-extrabold">{order.orderNumber}</h3>
          <p className="text-sm text-onion-soft">
            {formatTime(order.createdAt)}, {statusLabel(order.status, order.orderType).toLowerCase()}
          </p>
        </div>
        <div className="text-right">
          <p className="text-lg font-extrabold tabular-nums">{formatPrice(order.total)}</p>
          <p className="text-sm text-onion-soft">{PAYMENT_LABELS[order.paymentMethod]}</p>
        </div>
      </div>

      <ul className="mt-4 flex flex-col gap-2 border-y border-onion-line py-4">
        {order.items.map((item) => (
          <li key={item.id}>
            <p className="font-bold">
              {item.quantity} × {item.product.name}
            </p>
            <p className="text-sm text-onion-soft">{describeOptions(item)}</p>
            {item.options.specialInstructions && (
              <p className="mt-1 rounded-lg bg-kiosk-pale px-2 py-1 text-sm font-semibold">{item.options.specialInstructions}</p>
            )}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-col gap-1.5 text-sm">
        <p className="flex items-center gap-2 font-semibold">
          <TypeIcon size={16} className="shrink-0" /> {order.orderType === 'delivery' ? 'Delivery' : 'Pickup'} for {order.customer.name}
        </p>
        <a href={`tel:${order.customer.phone.replace(/\s/g, '')}`} className="flex min-h-8 items-center gap-2 underline underline-offset-2">
          <Phone size={16} className="shrink-0" /> {order.customer.phone}
        </a>
        {order.customer.deliveryAddress && (
          <p className="flex items-start gap-2">
            <MapPin size={16} className="mt-0.5 shrink-0" /> {order.customer.deliveryAddress}
          </p>
        )}
        {order.customer.notes && <p className="rounded-lg bg-kiosk-pale px-2 py-1 font-semibold">{order.customer.notes}</p>}
      </div>

      {confirming ? (
        <div className="mt-5">
          <p className="mb-2 font-semibold">Decline {order.orderNumber}? This can’t be undone.</p>
          <div className="flex gap-2">
            <button type="button" className="btn-primary btn-small flex-1" onClick={() => updateOrderStatus(order.id, 'CANCELLED')}>
              Decline order
            </button>
            <button type="button" className="btn-secondary btn-small flex-1" onClick={() => setConfirming(false)}>
              Keep order
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-5 flex gap-2">
          {next && (
            <button type="button" className="btn-primary flex-1 px-4" onClick={() => updateOrderStatus(order.id, next.status)}>
              {next.label(order)}
            </button>
          )}
          {order.status === 'PENDING' && (
            <button type="button" className="btn-secondary px-4" onClick={() => setConfirming(true)}>
              Decline
            </button>
          )}
        </div>
      )}
    </li>
  );
};

export const StaffOrders: React.FC = () => {
  const { orders } = useStore();
  const past = orders.filter((order) => !isActive(order.status));

  return (
    <>
      <h1 className="text-3xl font-extrabold">Orders</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-3 lg:gap-6">
        {COLUMNS.map(({ title, empty, statuses }) => {
          // Oldest first, so whoever has waited longest is at the top.
          const list = orders.filter((order) => statuses.includes(order.status)).reverse();
          return (
            <section key={title} className="lg:rounded-3xl lg:bg-onion-wash lg:p-4">
              <h2 className="mb-3 text-xl font-bold">
                {title} <span className="font-semibold text-onion-soft">{list.length}</span>
              </h2>
              {list.length ? (
                <ul className="flex flex-col gap-3">
                  {list.map((order) => (
                    <OrderCard key={order.id} order={order} />
                  ))}
                </ul>
              ) : (
                <p className="text-onion-soft">{empty}</p>
              )}
            </section>
          );
        })}
      </div>

      {past.length > 0 && (
        <details className="mt-10">
          <summary className="min-h-[44px] cursor-pointer py-2 text-xl font-bold">Past orders ({past.length})</summary>
          <ul className="divide-y divide-onion-line">
            {past.map((order) => (
              <li key={order.id} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3">
                <span className="font-semibold">
                  {order.orderNumber}, {order.customer.name}
                </span>
                <span className="text-onion-soft">
                  {statusLabel(order.status, order.orderType)}, {formatDateTime(order.createdAt)}, {formatPrice(order.total)}
                </span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </>
  );
};
