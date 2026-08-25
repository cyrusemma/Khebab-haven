import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';
import { OrderStatus } from '../../types';

export const AdminDashboardPage: React.FC = () => {
  const { orders, updateOrderStatus, setActiveView } = useStore();
  const [hoveredHour, setHoveredHour] = useState<string | null>(null);

  // Dynamic statistics calculated from live orders
  const todayRevenue = orders
    .filter((o) => o.status !== 'CANCELLED')
    .reduce((sum, o) => sum + o.total, 0);

  const totalOrdersCount = orders.length;
  const activeOrdersCount = orders.filter(
    (o) => o.status === 'PENDING' || o.status === 'ACCEPTED' || o.status === 'PREPARING' || o.status === 'ALMOST_READY'
  ).length;

  const hourlyData = [
    { label: '10a', count: 4, height: '15%' },
    { label: '11a', count: 10, height: '30%' },
    { label: '12p', count: 24, height: '65%' },
    { label: '1p', count: 34, height: '90%', isPeak: true },
    { label: '2p', count: 18, height: '50%' },
    { label: '3p', count: 8, height: '25%' },
    { label: '4p', count: 12, height: '35%' },
    { label: '5p', count: 22, height: '60%' },
    { label: '6p', count: 30, height: '80%' }
  ];

  return (
    <div className="flex-1 min-h-screen px-container-margin-mb md:px-container-margin-dt py-6 md:py-8 pt-20 md:pt-8 bg-background flex flex-col gap-6 md:gap-8 max-w-7xl mx-auto w-full">
      {/* Header Section */}
      <header className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-outline-variant/30 pb-4">
        <div>
          <h1 className="font-display-lg-mobile text-2xl md:font-display-lg md:text-3xl text-on-surface font-extrabold">
            Dashboard Overview
          </h1>
          <p className="text-on-surface-variant font-body-md text-xs sm:text-sm mt-0.5">
            Real-time live performance • KNUST Campus Branch (Near P3 Hostel)
          </p>
        </div>

        <div className="flex gap-2.5 self-start sm:self-auto">
          <button
            onClick={() => setActiveView('admin-orders')}
            className="bg-[#FF4D00] text-white hover:bg-primary-container transition-colors font-button-text text-xs sm:text-sm py-2.5 px-4 rounded-xl flex items-center gap-2 shadow-[0_0_15px_rgba(255,77,0,0.3)] font-bold"
          >
            <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              list_alt
            </span>
            <span>Live Orders ({activeOrdersCount})</span>
          </button>
          <button
            onClick={() => setActiveView('admin-menu')}
            className="border border-outline-variant text-on-surface hover:bg-surface-variant transition-colors font-button-text text-xs sm:text-sm py-2.5 px-4 rounded-xl flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">inventory_2</span>
            <span>Menu Stock</span>
          </button>
        </div>
      </header>

      {/* Bento Grid: Quick Stats & Chart */}
      <div className="grid grid-cols-12 gap-gutter">
        {/* Quick Stats Column */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-3.5 sm:gap-4">
          {/* Total Revenue */}
          <div className="bg-[#121212] border border-outline-variant/60 p-5 rounded-2xl flex items-center justify-between shadow-sm">
            <div>
              <p className="font-label-sm text-[11px] text-on-surface-variant uppercase tracking-wider mb-1 font-bold">
                Today's Revenue
              </p>
              <p className="font-headline-md text-2xl md:text-3xl text-primary font-extrabold">
                {formatPrice(todayRevenue)}
              </p>
            </div>
            <div className="bg-surface-variant p-3.5 rounded-2xl text-primary-container">
              <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                account_balance_wallet
              </span>
            </div>
          </div>

          {/* Orders Today */}
          <div className="bg-[#121212] border border-outline-variant/60 p-5 rounded-2xl flex items-center justify-between shadow-sm">
            <div>
              <p className="font-label-sm text-[11px] text-on-surface-variant uppercase tracking-wider mb-1 font-bold">
                Orders Today
              </p>
              <p className="font-headline-md text-2xl md:text-3xl text-on-surface font-extrabold">
                {totalOrdersCount}
              </p>
            </div>
            <div className="bg-surface-variant p-3.5 rounded-2xl text-secondary-container">
              <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                receipt_long
              </span>
            </div>
          </div>

          {/* Active Grills */}
          <div className="bg-[#121212] border border-outline-variant/60 border-l-4 border-l-[#FF4D00] p-5 rounded-2xl flex items-center justify-between shadow-sm">
            <div>
              <p className="font-label-sm text-[11px] text-on-surface-variant uppercase tracking-wider mb-1 font-bold">
                Active Charcoal Grills
              </p>
              <p className="font-headline-md text-2xl md:text-3xl text-on-surface font-extrabold">
                8 <span className="text-on-surface-variant font-body-md text-sm font-normal">/ 12 stations</span>
              </p>
            </div>
            <div className="bg-surface-variant p-3.5 rounded-2xl text-[#FF4D00] animate-pulse">
              <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                local_fire_department
              </span>
            </div>
          </div>
        </div>

        {/* Chart Panel */}
        <div className="col-span-12 lg:col-span-8 bg-[#121212] border border-outline-variant/60 rounded-2xl p-5 md:p-6 flex flex-col relative overflow-hidden shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-headline-md text-lg text-on-surface font-bold">Orders by Hour</h3>
              <p className="font-label-sm text-xs text-on-surface-variant">Peak suya rush observed at 1:00 PM and 6:00 PM</p>
            </div>
            <span className="text-xs bg-primary-container/20 text-primary-container px-3 py-1 rounded-full font-bold">
              Live Chart
            </span>
          </div>

          {/* Bar Chart Container */}
          <div className="flex-1 flex items-end justify-between gap-2 h-44 mt-auto px-2 relative z-10">
            {/* Chart Bars */}
            <div className="w-full flex justify-between items-end h-full">
              {hourlyData.map((d) => (
                <div
                  key={d.label}
                  onMouseEnter={() => setHoveredHour(d.label)}
                  onMouseLeave={() => setHoveredHour(null)}
                  className="flex flex-col items-center gap-2 group w-[9%] cursor-pointer"
                >
                  <div
                    style={{ height: d.height }}
                    className={`w-full rounded-t-lg transition-all duration-300 relative ${
                      d.isPeak || hoveredHour === d.label
                        ? 'bg-primary-container fire-glow-sm'
                        : 'bg-surface-variant group-hover:bg-[#FF4D00]'
                    }`}
                  >
                    <span
                      className={`absolute -top-7 left-1/2 -translate-x-1/2 bg-surface-bright text-on-surface px-2 py-0.5 rounded text-[11px] font-bold transition-opacity whitespace-nowrap ${
                        hoveredHour === d.label || d.isPeak ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      {d.count} orders
                    </span>
                  </div>
                  <span
                    className={`font-label-sm text-[11px] ${
                      d.isPeak ? 'text-primary font-bold' : 'text-on-surface-variant opacity-70'
                    }`}
                  >
                    {d.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-[#121212] border border-outline-variant/60 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 border-b border-outline-variant/40 flex justify-between items-center">
          <div>
            <h3 className="font-headline-md text-lg text-on-surface font-bold">Live Orders Queue</h3>
            <p className="font-label-sm text-xs text-on-surface-variant">Click status action to update order lifecycle</p>
          </div>
          <button
            onClick={() => setActiveView('admin-orders')}
            className="text-primary hover:text-primary-container font-label-sm text-xs font-semibold flex items-center gap-1 transition-colors"
          >
            Manage All Orders <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[650px]">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant/30 text-on-surface-variant font-label-sm text-xs uppercase tracking-wider">
                <th className="p-4 font-semibold">Order ID</th>
                <th className="p-4 font-semibold">Customer</th>
                <th className="p-4 font-semibold">Items</th>
                <th className="p-4 font-semibold">Total</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">Quick Transition</th>
              </tr>
            </thead>
            <tbody className="font-body-md text-xs sm:text-sm divide-y divide-outline-variant/20">
              {orders.slice(0, 6).map((ord) => {
                const getStatusPill = (status: OrderStatus) => {
                  switch (status) {
                    case 'PENDING':
                      return (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-error-container/20 text-error border border-error-container">
                          <span className="w-1.5 h-1.5 rounded-full bg-error animate-ping" />
                          NEW ORDER
                        </span>
                      );
                    case 'ACCEPTED':
                      return (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-secondary-container/20 text-secondary border border-secondary-container">
                          ACCEPTED
                        </span>
                      );
                    case 'PREPARING':
                      return (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-[#FF4D00]/20 text-[#FF4D00] border border-[#FF4D00]/40">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00] animate-pulse" />
                          GRILLING
                        </span>
                      );
                    case 'ALMOST_READY':
                      return (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-secondary-container/20 text-secondary border border-secondary-container">
                          ALMOST READY
                        </span>
                      );
                    case 'READY':
                      return (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-primary-container text-on-primary-container shadow-sm">
                          🔥 READY
                        </span>
                      );
                    case 'COMPLETED':
                      return (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-tertiary-container/20 text-tertiary">
                          COMPLETED
                        </span>
                      );
                    default:
                      return <span className="text-on-surface-variant">{status}</span>;
                  }
                };

                return (
                  <tr key={ord.id} className="hover:bg-surface-container/50 transition-colors">
                    <td className="p-4 text-on-surface font-bold">#{ord.orderNumber}</td>
                    <td className="p-4 text-on-surface">
                      <div className="font-semibold">{ord.customer.name}</div>
                      <div className="text-[11px] text-on-surface-variant">{ord.customer.phone}</div>
                    </td>
                    <td className="p-4 text-on-surface-variant max-w-[220px] truncate">
                      {ord.items.map((it) => `${it.quantity}x ${it.product.name}`).join(', ')}
                    </td>
                    <td className="p-4 text-on-surface font-bold">{formatPrice(ord.total)}</td>
                    <td className="p-4">{getStatusPill(ord.status)}</td>
                    <td className="p-4 text-right">
                      {ord.status === 'PENDING' && (
                        <button
                          onClick={() => updateOrderStatus(ord.id, 'ACCEPTED', 'Chef accepted')}
                          className="bg-primary-container text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-inverse-primary transition-colors shadow-sm"
                        >
                          Accept
                        </button>
                      )}
                      {ord.status === 'ACCEPTED' && (
                        <button
                          onClick={() => updateOrderStatus(ord.id, 'PREPARING', 'On charcoal coals')}
                          className="bg-[#FF4D00] text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-primary-container transition-colors shadow-sm"
                        >
                          Start Grilling
                        </button>
                      )}
                      {ord.status === 'PREPARING' && (
                        <button
                          onClick={() => updateOrderStatus(ord.id, 'READY', 'Order is ready')}
                          className="bg-secondary-container text-on-secondary-container px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-secondary transition-colors shadow-sm"
                        >
                          Mark Ready
                        </button>
                      )}
                      {ord.status === 'READY' && (
                        <button
                          onClick={() => updateOrderStatus(ord.id, 'COMPLETED', 'Customer received')}
                          className="bg-surface-bright text-on-surface px-3 py-1.5 rounded-lg text-xs font-bold border border-outline-variant hover:border-primary transition-colors"
                        >
                          Dispatch / Complete
                        </button>
                      )}
                      {ord.status === 'COMPLETED' && (
                        <span className="text-xs text-on-surface-variant opacity-60">Delivered</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
