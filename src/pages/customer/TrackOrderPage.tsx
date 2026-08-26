import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { OrderStatus } from '../../types';
import { formatPrice, formatTime, getStatusDetails } from '../../utils/formatters';

export const TrackOrderPage: React.FC = () => {
  const { activeOrder, orders, setTrackingOrderId, setActiveView } = useStore();
  const [showReceiptModal, setShowReceiptModal] = useState(false);

  if (!activeOrder) {
    return (
      <div className="min-h-screen pt-24 pb-20 px-container-margin-mb flex flex-col items-center justify-center text-center">
        <span className="material-symbols-outlined text-5xl text-outline mb-3">receipt_long</span>
        <h2 className="font-headline-md text-xl font-bold text-on-surface">No Active Order Selected</h2>
        <p className="font-body-md text-sm text-on-surface-variant mt-1">
          Select an order from your history or start a fresh order from our menu.
        </p>
        <button
          onClick={() => setActiveView('menu')}
          className="mt-6 bg-primary-container text-on-primary-container px-6 py-3 rounded-xl font-button-text font-bold"
        >
          Explore Menu
        </button>
      </div>
    );
  }

  const statusDetails = getStatusDetails(activeOrder.status);

  // Status lifecycle steps
  const steps: { status: OrderStatus; label: string; sub: string }[] = [
    { status: 'PENDING', label: 'Order Received', sub: 'Received at grill' },
    { status: 'ACCEPTED', label: 'Order Accepted', sub: 'Chef confirmed' },
    { status: 'PREPARING', label: 'Grilling Fresh', sub: 'Sizzling on coals' },
    { status: 'ALMOST_READY', label: 'Almost Ready', sub: 'Garnishing & packing' },
    { status: 'READY', label: 'Ready for Pickup / Delivery', sub: 'Hot & ready' }
  ];

  const statusOrderIndex = steps.findIndex((s) => s.status === activeOrder.status);
  const currentStepIndex = statusOrderIndex >= 0 ? statusOrderIndex : activeOrder.status === 'COMPLETED' ? 5 : 0;

  return (
    <div className="min-h-screen pt-20 pb-32 md:pb-16 px-container-margin-mb md:px-container-margin-dt max-w-5xl mx-auto flex flex-col gap-stack-md">
      {/* Order Selector (if multiple orders exist) */}
      {orders.length > 1 && (
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          {orders.map((ord) => (
            <button
              key={ord.id}
              onClick={() => setTrackingOrderId(ord.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-label-sm font-semibold transition-colors shrink-0 ${
                ord.id === activeOrder.id
                  ? 'bg-primary-container text-on-primary-container'
                  : 'bg-surface-container border border-outline-variant text-on-surface-variant'
              }`}
            >
              Order #{ord.orderNumber} ({ord.status})
            </button>
          ))}
        </div>
      )}

      {/* Header section */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-end border-b border-outline-variant/40 pb-stack-sm gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-label-sm text-on-surface-variant">
            <span>Live Order Tracking</span>
            <span>•</span>
            <span>{formatTime(activeOrder.createdAt)}</span>
          </div>
          <h1 className="font-display-lg-mobile text-2xl md:font-display-lg md:text-3xl text-primary-container font-extrabold mt-0.5">
            Order #{activeOrder.orderNumber}
          </h1>
          <p className="font-body-md text-xs sm:text-sm text-on-surface-variant mt-1">
            {activeOrder.status === 'COMPLETED'
              ? 'Order completed. Enjoy your meal!'
              : activeOrder.status === 'READY'
              ? '🔥 Ready now! Pick up at the counter or rider is arriving.'
              : `Estimated time: ${activeOrder.estimatedDeliveryMinutes || 15} mins`}
          </p>
        </div>

        <button
          onClick={() => setShowReceiptModal(true)}
          className="bg-surface-container px-4 py-2 rounded-xl border border-outline-variant text-primary font-button-text text-xs hover:bg-surface-variant transition-colors self-start sm:self-auto flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[16px]">receipt</span>
          <span>View Receipt</span>
        </button>
      </div>

      {/* Bento Grid: Hero Status & Map */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
        {/* Status Hero Card */}
        <div className="bg-surface-container p-6 rounded-2xl border border-surface-variant flex flex-col justify-center relative overflow-hidden shadow-lg">
          <div
            className="absolute inset-0 opacity-15 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDOPi8pgZT0G6bnx5ssvOhKA67fsnbqlrMahyQ37v-uHmHIFfjDRP91D9YGxGIwDlc0W5MhoFBiLfA1_6RA6KGwIaxgQSvXJBTQII0s3VP-zSgu6ZkAcldZoBGPcK6Ej_xWhfiM34ZoxZp_vNIm7Gxp3m4tFdogDI6CjDJoeJ2cVRNLrIbPezWy2AMMQM3M9oI7Fhkn_SkoBVVIHc19PkdWaj8sF9lVcMPNhxWiAZazzH1O9_Gv2sew')`
            }}
          />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-primary-container/20 px-3.5 py-1.5 rounded-full mb-4 border border-primary-container/30">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-container animate-ping" />
              <span className="font-label-sm text-xs text-primary-container font-extrabold uppercase tracking-wider">
                {statusDetails.label}
              </span>
            </div>
            <h2 className="font-headline-md text-xl md:text-2xl mb-2 text-on-background font-bold">
              {activeOrder.status === 'READY'
                ? '🔥 Your Khebab is Ready!'
                : activeOrder.status === 'PREPARING'
                ? 'Your food is being grilled fresh.'
                : activeOrder.status === 'ACCEPTED'
                ? 'The chef has confirmed your order.'
                : activeOrder.status === 'COMPLETED'
                ? 'Order completed.'
                : 'Order received at The Joint Khebab.'}
            </h2>
            <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              {statusDetails.description}
            </p>
          </div>
        </div>

        {/* Map / Route Illustration Card */}
        <div
          onClick={() => {
            if (activeOrder.orderType === 'pickup') {
              window.open('https://maps.app.goo.gl/uYhgve5txNbswnwCA', '_blank', 'noopener,noreferrer');
            } else {
              const mapQuery = activeOrder.customer.deliveryAddress || 'P3 Hostel, KNUST, Kumasi';
              window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`, '_blank', 'noopener,noreferrer');
            }
          }}
          className="bg-surface-container rounded-2xl border border-surface-variant h-56 md:h-auto min-h-[220px] overflow-hidden relative shadow-lg flex flex-col justify-between p-4 cursor-pointer group hover:border-primary/50 transition-all"
        >
          {/* Stylized dark map backdrop */}
          <div className="absolute inset-0 bg-[#161616] flex items-center justify-center">
            {/* SVG Dark Mode Map Graphics */}
            <svg className="w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#2a2a2a" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              {/* Delivery Path */}
              <path
                d="M 50 150 Q 150 50 250 120 T 400 80"
                fill="none"
                stroke="#ff571a"
                strokeWidth="4"
                strokeDasharray="6 4"
                className="animate-pulse"
              />
              <circle cx="50" cy="150" r="8" fill="#ff571a" />
              <circle cx="400" cy="80" r="8" fill="#fe9400" />
            </svg>
          </div>

          {/* Top Google Maps Pill */}
          <div className="relative z-10 self-end">
            <span className="inline-flex items-center gap-1.5 bg-black/80 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/20 shadow-md group-hover:border-primary group-hover:bg-primary/20 group-hover:text-primary-container transition-all">
              <span>Open in Google Maps</span>
              <span className="material-symbols-outlined text-[13px]">open_in_new</span>
            </span>
          </div>

          {/* Bottom Route / Location Info */}
          <div className="relative z-10 bg-surface-container-low/90 backdrop-blur-md p-3.5 rounded-xl border border-outline-variant/40 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-primary-container text-[22px]">
                {activeOrder.orderType === 'delivery' ? 'moped' : 'storefront'}
              </span>
              <div>
                <p className="font-headline-md text-xs font-bold text-on-surface">
                  {activeOrder.orderType === 'delivery' ? 'KNUST Campus Route' : 'KNUST Hub Pickup (Near P3)'}
                </p>
                <p className="font-label-sm text-[10px] text-on-surface-variant truncate max-w-[200px]">
                  {activeOrder.customer.deliveryAddress || 'Close to P3 Hostel, KNUST, Kumasi'}
                </p>
              </div>
            </div>
            <span className="bg-primary-container/20 text-primary-container text-[11px] font-bold px-2 py-0.5 rounded uppercase">
              {activeOrder.orderType}
            </span>
          </div>
        </div>
      </div>

      {/* Timeline & Summary Split */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {/* Vertical Timeline */}
        <div className="md:col-span-1 bg-surface-container p-6 rounded-2xl border border-surface-variant relative shadow-lg">
          <h3 className="font-headline-md text-base font-bold text-on-surface mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[20px]">timeline</span>
            Status Timeline
          </h3>

          <div className="relative pl-8 space-y-7">
            {/* Continuous line */}
            <div className="absolute left-[13px] top-3 bottom-3 w-[2px] bg-outline-variant/40" />

            {steps.map((step, idx) => {
              const isPast = idx < currentStepIndex;
              const isCurrent = idx === currentStepIndex;

              return (
                <div key={step.status} className="relative z-10 flex items-start">
                  <div
                    className={`absolute -left-8 w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                      isPast
                        ? 'bg-primary-container text-on-primary-container shadow-md'
                        : isCurrent
                        ? 'bg-surface-container border-2 border-primary-container'
                        : 'bg-surface-container border-2 border-outline-variant/60 opacity-40'
                    }`}
                  >
                    {isPast ? (
                      <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>
                        check
                      </span>
                    ) : isCurrent ? (
                      <div className="w-2.5 h-2.5 rounded-full bg-primary-container animate-ping" />
                    ) : null}
                  </div>

                  <div className={!isPast && !isCurrent ? 'opacity-40' : ''}>
                    <p className={`font-body-md text-xs sm:text-sm font-bold ${isCurrent ? 'text-primary-container' : 'text-on-surface'}`}>
                      {step.label}
                    </p>
                    <p className="font-label-sm text-[11px] text-on-surface-variant">{step.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Order Items Summary */}
        <div className="md:col-span-2 bg-surface-container p-6 rounded-2xl border border-surface-variant flex flex-col shadow-lg">
          <h3 className="font-headline-md text-base font-bold text-on-surface mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[20px]">shopping_bag</span>
            Ordered Items ({activeOrder.items.length})
          </h3>

          <div className="flex-1 space-y-3">
            {activeOrder.items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center p-3.5 bg-surface-container-low rounded-xl border border-outline-variant/30"
              >
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-lg bg-surface-variant overflow-hidden shrink-0">
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-body-md text-sm font-bold text-on-surface">{item.product.name}</p>
                    <p className="font-label-sm text-[11px] text-on-surface-variant">
                      {item.options.spiceLevel} spice
                      {item.options.selectedExtras.length > 0 && ` • +${item.options.selectedExtras.map((e) => e.name).join(', ')}`}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-body-md text-xs font-bold text-on-surface-variant">{item.quantity}x</p>
                  <p className="font-headline-md text-sm font-bold text-primary-container">
                    {formatPrice(item.totalPrice)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-outline-variant/40 flex justify-between items-center">
            <div>
              <p className="font-label-sm text-xs text-on-surface-variant">Payment Method: {activeOrder.paymentMethod.toUpperCase()}</p>
              <p className="font-label-sm text-xs text-secondary font-semibold">Payment Status: {activeOrder.paymentStatus}</p>
            </div>
            <div className="text-right">
              <p className="font-label-sm text-xs text-on-surface-variant">Grand Total</p>
              <p className="font-headline-md text-xl font-bold text-primary-container">
                {formatPrice(activeOrder.total)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Receipt Modal */}
      {showReceiptModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-surface-container border border-outline-variant rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setShowReceiptModal(false)}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface p-1"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>

            <div className="text-center pb-4 border-b border-outline-variant/40">
              <h3 className="font-headline-md text-xl font-extrabold text-primary-container">The Joint Khebab Ghana</h3>
              <p className="font-body-md text-xs text-on-surface-variant mt-1">Close to P3 Hostel, KNUST, Kumasi</p>
              <p className="font-label-sm text-xs font-bold text-on-surface mt-2">Receipt #{activeOrder.orderNumber}</p>
            </div>

            <div className="py-4 space-y-2 text-xs border-b border-outline-variant/40">
              <div className="flex justify-between text-on-surface-variant">
                <span>Customer:</span>
                <span className="font-semibold text-on-surface">{activeOrder.customer.name}</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>Phone:</span>
                <span className="font-semibold text-on-surface">{activeOrder.customer.phone}</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>Order Type:</span>
                <span className="capitalize font-semibold text-on-surface">{activeOrder.orderType}</span>
              </div>
              {activeOrder.customer.deliveryAddress && (
                <div className="flex justify-between text-on-surface-variant">
                  <span>Address:</span>
                  <span className="font-semibold text-on-surface text-right max-w-[200px]">{activeOrder.customer.deliveryAddress}</span>
                </div>
              )}
            </div>

            <div className="py-4 space-y-2 text-xs border-b border-outline-variant/40">
              {activeOrder.items.map((it) => (
                <div key={it.id} className="flex justify-between">
                  <span>{it.quantity}x {it.product.name}</span>
                  <span className="font-bold">{formatPrice(it.totalPrice)}</span>
                </div>
              ))}
              <div className="flex justify-between text-on-surface-variant pt-2">
                <span>Subtotal:</span>
                <span>{formatPrice(activeOrder.subtotal)}</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>Delivery Fee:</span>
                <span>{formatPrice(activeOrder.deliveryFee)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-primary-container pt-2 border-t border-outline-variant/20">
                <span>Total Paid:</span>
                <span>{formatPrice(activeOrder.total)}</span>
              </div>
            </div>

            <div className="pt-4 text-center">
              <button
                onClick={() => setShowReceiptModal(false)}
                className="w-full bg-primary-container text-on-primary-container py-2.5 rounded-xl font-button-text font-bold text-xs"
              >
                Close Receipt
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
