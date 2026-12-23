import React from 'react';
import { ArrowLeft, Check, MapPin, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Order, OrderStatus } from '../types';
import { describeOptions, formatDateTime, formatPrice, formatTime, PAYMENT_LABELS, statusLabel } from '../utils/formatters';
import { usesWhatsApp, whatsAppLink } from '../utils/whatsapp';
import { Stick } from '../components/FoodArt';

const STEPS: OrderStatus[] = ['PENDING', 'ACCEPTED', 'PREPARING', 'READY'];

const HEADLINES: Record<OrderStatus, (order: Order) => string> = {
  PENDING: () => 'Order placed',
  ACCEPTED: () => 'The grill has your order',
  PREPARING: () => 'Your khebab is on the grill',
  READY: (order) => (order.orderType === 'pickup' ? 'Come and collect it' : 'It’s on the way'),
  COMPLETED: () => 'Enjoy your food',
  CANCELLED: () => 'This order was cancelled'
};

/** The app can't see whether the message was sent, so it says what to do instead of claiming a status. */
const SendOnWhatsApp: React.FC<{ order: Order }> = ({ order }) => (
  <section className="rounded-3xl bg-kiosk-pale p-6">
    <p className="max-w-md text-lg">
      Your order only reaches the grill when you press send in WhatsApp. We’ll confirm it and keep you posted in that chat.
    </p>
    <a href={whatsAppLink(order)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4">
      <MessageCircle size={20} /> Open WhatsApp
    </a>
  </section>
);

/** The stick fills up with meat as the order moves along. */
const Progress: React.FC<{ order: Order }> = ({ order }) => {
  const done = order.status === 'COMPLETED' ? STEPS.length : STEPS.indexOf(order.status) + 1;
  const timeOf = (status: OrderStatus) => order.statusHistory.find((entry) => entry.status === status)?.timestamp;

  return (
    <section aria-label="Order progress">
      <div className="h-24 overflow-hidden rounded-3xl bg-kiosk-pale py-2 pl-10 md:h-32">
        <Stick className="h-full" pieces={['chicken', 'chicken', 'chicken', 'chicken']} emptyFrom={done} animateFrom={done - 1} />
      </div>
      <ol className="mt-6 flex flex-col gap-4">
        {STEPS.map((step, index) => {
          const reached = index < done;
          const time = timeOf(step);
          return (
            <li key={step} aria-current={index === done - 1 ? 'step' : undefined} className="flex items-center gap-3">
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                  reached ? 'bg-leaf text-white' : 'border-2 border-onion-line'
                }`}
              >
                {reached && <Check size={16} strokeWidth={3} aria-label="Done" />}
              </span>
              <span className={`flex-1 ${index === done - 1 ? 'font-bold' : reached ? '' : 'text-onion-soft'}`}>
                {step === 'PENDING' ? 'Order placed' : statusLabel(step, order.orderType)}
              </span>
              {time && <span className="text-sm tabular-nums text-onion-soft">{formatTime(time)}</span>}
            </li>
          );
        })}
      </ol>
    </section>
  );
};

export const OrderPage: React.FC<{ id: string }> = ({ id }) => {
  const { orders, settings, reorder } = useStore();
  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <div className="page flex flex-col items-start gap-4 py-16">
        <h1 className="text-3xl font-extrabold">We can’t find that order</h1>
        <p className="text-onion-soft">Orders are saved on the phone or computer they were placed from.</p>
        <a href="#/orders" className="btn-primary">
          See your orders
        </a>
      </div>
    );
  }

  const isPickup = order.orderType === 'pickup';
  const isRecent = Date.now() - Date.parse(order.createdAt) < 60 * 60 * 1000;
  const whatsAppHeadline = isRecent ? 'Press send in WhatsApp' : 'Your order';

  return (
    <div className="page pb-16 pt-4">
      <a href="#/orders" className="-ml-2 inline-flex min-h-[44px] items-center gap-2 rounded-full px-2 font-semibold hover:bg-onion-wash">
        <ArrowLeft size={20} /> Your orders
      </a>
      <h1 className="mt-2 font-sign text-3xl leading-tight md:text-5xl">{usesWhatsApp ? whatsAppHeadline : HEADLINES[order.status](order)}</h1>
      <p className="mt-2 text-onion-soft">
        Order {order.orderNumber}, {formatDateTime(order.createdAt)}
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
        <div className="flex flex-col gap-8">
          {usesWhatsApp ? isRecent && <SendOnWhatsApp order={order} /> : order.status !== 'CANCELLED' && <Progress order={order} />}
          <section>
            <h2 className="text-xl font-bold">{isPickup ? 'Collect from' : 'Delivering to'}</h2>
            <p className="mt-1">{isPickup ? settings.branchAddress : order.customer.deliveryAddress}</p>
            {isPickup && settings.googleMapsUrl && (
              <a href={settings.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary btn-small mt-3">
                <MapPin size={18} /> Open in Google Maps
              </a>
            )}
            <p className="mt-4 text-onion-soft">
              {order.customer.name}, {order.customer.phone}
            </p>
            {order.customer.notes && <p className="text-onion-soft">Note: {order.customer.notes}</p>}
          </section>
        </div>

        <section aria-labelledby="receipt-title" className="h-fit rounded-3xl bg-onion-wash p-6">
          <h2 id="receipt-title" className="text-xl font-bold">
            Receipt
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {order.items.map((item) => (
              <li key={item.id} className="flex justify-between gap-4">
                <div>
                  <p className="font-semibold leading-snug">
                    {item.quantity} × {item.product.name}
                  </p>
                  <p className="text-sm text-onion-soft">{describeOptions(item)}</p>
                </div>
                <span className="tabular-nums">{formatPrice(item.totalPrice)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 grid grid-cols-[1fr_auto] gap-y-1 border-t border-onion-line pt-4 tabular-nums">
            <dt>Subtotal</dt>
            <dd className="text-right">{formatPrice(order.subtotal)}</dd>
            <dt>{isPickup ? 'Pickup' : 'Delivery'}</dt>
            <dd className="text-right">{order.deliveryFee ? formatPrice(order.deliveryFee) : 'Free'}</dd>
            <dt className="mt-2 text-xl font-extrabold">Total</dt>
            <dd className="mt-2 text-right text-xl font-extrabold">{formatPrice(order.total)}</dd>
          </dl>
          <p className="mt-3 text-sm text-onion-soft">
            {PAYMENT_LABELS[order.paymentMethod]}
            {order.paymentStatus === 'PAID' ? ', paid' : `, to pay when ${isPickup ? 'you collect' : 'it arrives'}`}
          </p>
          <button type="button" className="btn-secondary mt-5 w-full bg-white" onClick={() => reorder(order)}>
            Order again
          </button>
        </section>
      </div>
    </div>
  );
};
