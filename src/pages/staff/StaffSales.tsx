import React from 'react';
import { useStore } from '../../context/StoreContext';
import { BusinessSettings } from '../../types';
import { formatClock, formatPrice } from '../../utils/formatters';

const HOUR = 3_600_000;

/** When the current or most recent shift opened. Shifts run past midnight, so "today" is not a calendar day. */
function shiftStart(settings: BusinessSettings, now: Date): Date {
  const [hours, minutes] = settings.openingTime.split(':').map(Number);
  const start = new Date(now);
  start.setUTCHours(hours, minutes, 0, 0);
  if (start > now) start.setUTCDate(start.getUTCDate() - 1);
  return start;
}

export const StaffSales: React.FC = () => {
  const { orders, settings } = useStore();
  const start = shiftStart(settings, new Date());
  const shiftOrders = orders.filter((order) => order.status !== 'CANCELLED' && new Date(order.createdAt) >= start);
  const total = shiftOrders.reduce((sum, order) => sum + order.total, 0);
  const paid = shiftOrders.filter((order) => order.status === 'COMPLETED').reduce((sum, order) => sum + order.total, 0);

  const [openHour] = settings.openingTime.split(':').map(Number);
  const [closeHour, closeMinute] = settings.closingTime.split(':').map(Number);
  const length = (closeHour + (closeMinute ? 1 : 0) - openHour + 24) % 24 || 24;
  const hours = Array.from({ length }, (_, index) => ({
    label: formatClock(`${(openHour + index) % 24}:00`),
    count: shiftOrders.filter((order) => Math.floor((Date.parse(order.createdAt) - start.getTime()) / HOUR) === index).length
  }));
  const busiest = Math.max(1, ...hours.map((hour) => hour.count));

  const sold = new Map<string, number>();
  shiftOrders.forEach((order) => order.items.forEach((item) => sold.set(item.product.name, (sold.get(item.product.name) ?? 0) + item.quantity)));
  const topItems = [...sold].sort((a, b) => b[1] - a[1]).slice(0, 5);

  return (
    <>
      <h1 className="text-3xl font-extrabold">Sales this shift</h1>
      <p className="mt-1 text-onion-soft">Since {formatClock(settings.openingTime)}, from orders on this device.</p>

      <dl className="mt-6 flex flex-wrap gap-x-12 gap-y-6">
        {[
          ['Orders', String(shiftOrders.length)],
          ['Order value', formatPrice(total)],
          ['Paid so far', formatPrice(paid)]
        ].map(([label, value]) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-onion-soft">{label}</dt>
            <dd className="text-4xl font-extrabold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>

      {shiftOrders.length === 0 ? (
        <p className="mt-10 max-w-md rounded-2xl bg-onion-wash p-5">No orders yet this shift. Orders by hour and best sellers will show here once they come in.</p>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[2fr_1fr] lg:gap-16">
          <section>
            <h2 className="text-xl font-bold">Orders by hour</h2>
            <ol className="mt-4 flex h-52 items-end gap-1 border-b-2 border-onion sm:gap-2">
              {hours.map(({ label, count }) => (
                <li key={label} aria-label={`${label}: ${count} orders`} className="flex h-full flex-1 flex-col items-center justify-end">
                  {count > 0 && <span className="mb-1 text-sm font-bold tabular-nums">{count}</span>}
                  <span className="w-full rounded-t-md bg-pepper" style={{ height: `${(count / busiest) * 85}%` }} />
                </li>
              ))}
            </ol>
            <div className="mt-2 flex gap-1 text-xs text-onion-soft sm:gap-2" aria-hidden="true">
              {hours.map(({ label }) => (
                <span key={label} className="flex-1 text-center">
                  {label}
                </span>
              ))}
            </div>
          </section>
          <section>
            <h2 className="text-xl font-bold">Best sellers</h2>
            <ol className="mt-2 divide-y divide-onion-line">
              {topItems.map(([name, count]) => (
                <li key={name} className="flex justify-between gap-4 py-3">
                  {name} <span className="font-bold tabular-nums">{count}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      )}
    </>
  );
};
