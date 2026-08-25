import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { formatPrice, formatTime } from '../../utils/formatters';
import { OrderStatus } from '../../types';

export const AdminOrdersPage: React.FC = () => {
  const { orders, updateOrderStatus } = useStore();
  const [activeTab, setActiveTab] = useState<'new' | 'preparing' | 'ready' | 'completed'>('new');

  const newOrders = orders.filter((o) => o.status === 'PENDING');
  const preparingOrders = orders.filter((o) => o.status === 'ACCEPTED' || o.status === 'PREPARING' || o.status === 'ALMOST_READY');
  const readyOrders = orders.filter((o) => o.status === 'READY');
  const completedOrders = orders.filter((o) => o.status === 'COMPLETED' || o.status === 'CANCELLED');

  const getDisplayedOrders = () => {
    switch (activeTab) {
      case 'new':
        return newOrders;
      case 'preparing':
        return preparingOrders;
      case 'ready':
        return readyOrders;
      case 'completed':
        return completedOrders;
    }
  };

  const displayedOrders = getDisplayedOrders();

  return (
    <div className="flex-1 min-h-screen px-container-margin-mb md:px-container-margin-dt py-6 md:py-8 pt-20 md:pt-8 bg-background flex flex-col gap-6 max-w-7xl mx-auto w-full">
      {/* Top Header Area */}
      <header className="flex flex-col sm:flex-row justify-between sm:items-end border-b border-outline-variant/30 pb-4 gap-3">
        <div>
          <h1 className="font-display-lg-mobile text-2xl md:font-display-lg md:text-3xl text-on-surface font-extrabold">
            Order Management
          </h1>
          <p className="font-body-md text-xs sm:text-sm text-on-surface-variant flex items-center gap-2 mt-1">
            <span className="material-symbols-outlined text-secondary-container text-[16px]">schedule</span>
            <span>Live Kitchen Board: {new Date().toLocaleTimeString()}</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs bg-surface-container-high border border-outline-variant px-3 py-1.5 rounded-lg text-on-surface-variant font-label-sm">
            {orders.length} total orders recorded
          </span>
        </div>
      </header>

      {/* Order Tabs */}
      <div className="border-b border-outline-variant/30 overflow-x-auto hide-scrollbar">
        <div className="flex gap-4 sm:gap-8 pb-1">
          <button
            onClick={() => setActiveTab('new')}
            className={`pb-3 font-headline-md text-sm sm:text-base font-bold flex items-center gap-2 transition-colors whitespace-nowrap ${
              activeTab === 'new'
                ? 'border-b-2 border-primary text-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span>New Orders</span>
            <span
              className={`font-label-sm text-xs px-2 py-0.5 rounded-full ${
                newOrders.length > 0
                  ? 'bg-error text-on-error font-extrabold animate-pulse'
                  : 'bg-surface-variant text-on-surface-variant'
              }`}
            >
              {newOrders.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('preparing')}
            className={`pb-3 font-headline-md text-sm sm:text-base font-bold flex items-center gap-2 transition-colors whitespace-nowrap ${
              activeTab === 'preparing'
                ? 'border-b-2 border-primary text-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span>Grilling / Preparing</span>
            <span className="bg-surface-variant text-on-surface font-label-sm text-xs px-2 py-0.5 rounded-full font-bold">
              {preparingOrders.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('ready')}
            className={`pb-3 font-headline-md text-sm sm:text-base font-bold flex items-center gap-2 transition-colors whitespace-nowrap ${
              activeTab === 'ready'
                ? 'border-b-2 border-primary text-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span>Ready for Pickup</span>
            <span className="bg-primary-container/20 text-primary-container font-label-sm text-xs px-2 py-0.5 rounded-full font-bold">
              {readyOrders.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('completed')}
            className={`pb-3 font-headline-md text-sm sm:text-base font-bold flex items-center gap-2 transition-colors whitespace-nowrap ${
              activeTab === 'completed'
                ? 'border-b-2 border-primary text-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span>Completed / History</span>
            <span className="bg-surface-variant text-on-surface-variant font-label-sm text-xs px-2 py-0.5 rounded-full font-bold">
              {completedOrders.length}
            </span>
          </button>
        </div>
      </div>

      {/* Orders Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedOrders.length === 0 ? (
          <div className="col-span-full py-16 text-center flex flex-col items-center justify-center bg-[#121212] border border-outline-variant/40 rounded-2xl p-8">
            <span className="material-symbols-outlined text-5xl text-outline mb-2">done_all</span>
            <h3 className="font-headline-md text-lg text-on-surface font-bold">No orders in this column</h3>
            <p className="font-body-md text-xs sm:text-sm text-on-surface-variant mt-1">
              {activeTab === 'new'
                ? 'All new orders have been accepted. Great job!'
                : 'No orders currently in this status.'}
            </p>
          </div>
        ) : (
          displayedOrders.map((ord) => (
            <article
              key={ord.id}
              className="bg-[#121212] border border-outline-variant rounded-2xl flex flex-col shadow-lg overflow-hidden transition-all duration-200 hover:border-outline"
            >
              {/* Order Header */}
              <div className="p-5 border-b border-outline-variant/30 flex justify-between items-start bg-surface-container-low/50">
                <div>
                  <div className="flex items-center gap-2.5 mb-1">
                    <h3 className="font-headline-md text-lg font-bold text-on-surface">
                      #{ord.orderNumber}
                    </h3>
                    <span
                      className={`font-label-sm text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-extrabold flex items-center gap-1 ${
                        ord.orderType === 'delivery'
                          ? 'bg-error-container/20 text-error border border-error-container/40'
                          : 'bg-secondary-container/20 text-secondary border border-secondary-container/40'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[13px]">
                        {ord.orderType === 'delivery' ? 'moped' : 'storefront'}
                      </span>
                      {ord.orderType}
                    </span>
                  </div>
                  <p className="font-body-md text-xs text-on-surface-variant">
                    {formatTime(ord.createdAt)} • {ord.paymentMethod.toUpperCase()} ({ord.paymentStatus})
                  </p>
                </div>

                <div className="text-right">
                  <p className="font-label-sm text-[10px] text-on-surface-variant uppercase font-bold">Total</p>
                  <p className="font-headline-md text-primary-container text-xl font-extrabold">
                    {formatPrice(ord.total)}
                  </p>
                </div>
              </div>

              {/* Customer Banner */}
              <div className="p-4 bg-surface-container-low/30 border-b border-outline-variant/20 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-surface-variant flex items-center justify-center text-on-surface shrink-0">
                  <span className="material-symbols-outlined text-base">person</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-body-md text-xs font-bold text-on-surface truncate">{ord.customer.name}</p>
                  <p className="font-body-md text-[11px] text-on-surface-variant truncate">{ord.customer.phone}</p>
                  {ord.customer.deliveryAddress && (
                    <p className="text-[10px] text-outline truncate mt-0.5">📍 {ord.customer.deliveryAddress}</p>
                  )}
                </div>
              </div>

              {/* Items List */}
              <div className="p-5 flex-1 space-y-3 overflow-y-auto max-h-56">
                {ord.items.map((item) => (
                  <div key={item.id} className="flex justify-between items-start text-xs">
                    <div className="flex gap-2.5">
                      <span className="font-button-text text-primary bg-primary/10 px-1.5 py-0.5 rounded font-bold self-start text-[11px]">
                        {item.quantity}x
                      </span>
                      <div>
                        <p className="font-body-md font-semibold text-on-surface">{item.product.name}</p>
                        <p className="text-[11px] text-on-surface-variant">
                          Spice: <span className="capitalize text-primary">{item.options.spiceLevel}</span>
                          {item.options.selectedExtras.length > 0 &&
                            ` • Extras: ${item.options.selectedExtras.map((e) => e.name).join(', ')}`}
                        </p>
                        {item.options.specialInstructions && (
                          <p className="text-[10px] italic text-outline mt-0.5">
                            "{item.options.specialInstructions}"
                          </p>
                        )}
                      </div>
                    </div>
                    <span className="font-body-md font-bold text-on-surface">{formatPrice(item.totalPrice)}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="p-4 border-t border-outline-variant/30 flex gap-2 bg-[#121212]">
                {ord.status === 'PENDING' && (
                  <>
                    <button
                      onClick={() => updateOrderStatus(ord.id, 'CANCELLED', 'Order declined by seller')}
                      className="flex-1 py-2.5 px-3 border border-outline-variant text-on-surface-variant hover:text-error hover:bg-surface-variant transition-colors rounded-xl font-button-text text-xs font-bold"
                    >
                      Decline
                    </button>
                    <button
                      onClick={() => updateOrderStatus(ord.id, 'ACCEPTED', 'Chef confirmed')}
                      className="flex-1 py-2.5 px-3 bg-primary-container hover:bg-inverse-primary transition-colors text-white rounded-xl font-button-text text-xs font-bold shadow-md"
                    >
                      Accept Order
                    </button>
                  </>
                )}

                {ord.status === 'ACCEPTED' && (
                  <button
                    onClick={() => updateOrderStatus(ord.id, 'PREPARING', 'On charcoal coals')}
                    className="w-full py-2.5 px-3 bg-[#FF4D00] hover:bg-primary-container transition-colors text-white rounded-xl font-button-text text-xs font-bold shadow-md flex items-center justify-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-[16px]">local_fire_department</span>
                    <span>Start Charcoal Grilling</span>
                  </button>
                )}

                {ord.status === 'PREPARING' && (
                  <button
                    onClick={() => updateOrderStatus(ord.id, 'READY', 'Order is cooked and ready')}
                    className="w-full py-2.5 px-3 bg-secondary-container hover:bg-secondary transition-colors text-on-secondary-container rounded-xl font-button-text text-xs font-bold shadow-md flex items-center justify-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-[16px]">notifications_active</span>
                    <span>🔥 Mark as Ready for Pickup</span>
                  </button>
                )}

                {ord.status === 'READY' && (
                  <button
                    onClick={() => updateOrderStatus(ord.id, 'COMPLETED', 'Customer collected')}
                    className="w-full py-2.5 px-3 bg-surface-bright hover:bg-surface-variant transition-colors text-on-surface border border-outline-variant rounded-xl font-button-text text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-[16px]">check_circle</span>
                    <span>Complete / Dispatch Order</span>
                  </button>
                )}

                {ord.status === 'COMPLETED' && (
                  <div className="w-full text-center py-1.5 text-xs text-tertiary font-bold flex items-center justify-center gap-1">
                    <span className="material-symbols-outlined text-sm">verified</span>
                    <span>Completed & Delivered</span>
                  </div>
                )}
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
};
