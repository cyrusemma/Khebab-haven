import React from 'react';
import { useStore } from '../../context/StoreContext';
import { formatCompactPrice, formatPrice } from '../../utils/formatters';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateCartItemQuantity,
    removeFromCart,
    setActiveView,
    activeView
  } = useStore();

  const handleCheckoutClick = () => {
    setIsCartDrawerOpen(false);
    setActiveView('checkout');
  };

  return (
    <>
      {/* 1. Mobile Floating Cart Button (Shown when items in cart and on customer browsing views) */}
      {cartCount > 0 && !isCartDrawerOpen && (activeView === 'home' || activeView === 'menu') && (
        <div className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-40 max-w-sm w-auto px-4">
          <button
            onClick={() => setIsCartDrawerOpen(true)}
            className="bg-primary-container text-on-primary-container px-6 sm:px-8 py-3.5 sm:py-4 rounded-full shadow-[0_0_24px_rgba(255,87,26,0.4)] hover:scale-105 transition-all duration-200 flex items-center gap-3 sm:gap-4 group border border-primary/30"
          >
            <span className="material-symbols-outlined text-[22px] group-hover:animate-bounce">
              shopping_bag
            </span>
            <span className="font-button-text text-sm sm:text-base font-bold whitespace-nowrap">
              {cartCount} {cartCount === 1 ? 'item' : 'items'} • {formatPrice(cartSubtotal)}
            </span>
            <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
          </button>
        </div>
      )}

      {/* 2. Slide-out Cart Drawer */}
      {isCartDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div
            onClick={() => setIsCartDrawerOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
          />

          {/* Drawer Container */}
          <aside className="relative w-full max-w-md bg-surface-container-low border-l border-outline-variant h-full shadow-[-8px_0_32px_rgba(0,0,0,0.6)] z-10 flex flex-col drawer-anim">
            {/* Header */}
            <div className="p-5 border-b border-outline-variant/30 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary-container text-[24px]">
                  shopping_bag
                </span>
                <h2 className="font-headline-md text-lg md:text-xl text-on-surface font-bold">
                  Your Order
                </h2>
                <span className="bg-primary-container/20 text-primary-container px-2.5 py-0.5 rounded-full font-label-sm text-xs font-bold">
                  {cartCount}
                </span>
              </div>
              <button
                onClick={() => setIsCartDrawerOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-surface-variant flex items-center justify-center text-on-surface-variant transition-colors"
                aria-label="Close cart"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-center text-on-surface-variant">
                  <span className="material-symbols-outlined text-5xl text-outline mb-2">
                    shopping_basket
                  </span>
                  <p className="font-headline-md text-base text-on-surface">Your cart is empty</p>
                  <p className="font-body-md text-xs mt-1">Explore our grill menu to add delicious suya.</p>
                  <button
                    onClick={() => {
                      setIsCartDrawerOpen(false);
                      setActiveView('menu');
                    }}
                    className="mt-4 px-4 py-2 rounded-lg bg-primary-container/20 text-primary font-button-text text-xs hover:bg-primary-container hover:text-on-primary-container transition-colors"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3.5 p-3.5 bg-surface-container rounded-xl border border-outline-variant/20 relative group"
                  >
                    {/* Item Image */}
                    <div className="w-18 h-18 rounded-lg overflow-hidden shrink-0 border border-outline-variant/30 bg-surface-variant">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Item Details */}
                    <div className="flex-1 flex flex-col min-w-0">
                      <div className="flex justify-between items-start">
                        <h4 className="font-body-lg text-sm text-on-surface font-bold truncate pr-2">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-on-surface-variant hover:text-error transition-colors p-1"
                          title="Remove item"
                        >
                          <span className="material-symbols-outlined text-[16px]">delete</span>
                        </button>
                      </div>

                      {/* Options info */}
                      <div className="text-[11px] text-on-surface-variant font-label-sm mt-0.5 space-y-0.5">
                        <p className="capitalize">Spice: <span className="text-primary">{item.options.spiceLevel}</span></p>
                        {item.options.selectedExtras.length > 0 && (
                          <p className="truncate">
                            Extras: {item.options.selectedExtras.map((e) => e.name).join(', ')}
                          </p>
                        )}
                        {item.options.specialInstructions && (
                          <p className="italic text-[10px] text-outline truncate">
                            "{item.options.specialInstructions}"
                          </p>
                        )}
                      </div>

                      {/* Quantity and Price */}
                      <div className="flex items-center justify-between mt-3 pt-2 border-t border-outline-variant/20">
                        <div className="flex items-center gap-2 bg-surface-container-low rounded-full px-2 py-0.5 border border-outline-variant/40">
                          <button
                            onClick={() => updateCartItemQuantity(item.id, -1)}
                            className="w-6 h-6 rounded-full flex items-center justify-center hover:text-primary transition-colors"
                          >
                            <span className="material-symbols-outlined text-[14px]">remove</span>
                          </button>
                          <span className="font-headline-md text-xs w-4 text-center font-bold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartItemQuantity(item.id, 1)}
                            className="w-6 h-6 rounded-full flex items-center justify-center hover:text-primary transition-colors"
                          >
                            <span className="material-symbols-outlined text-[14px]">add</span>
                          </button>
                        </div>

                        <span className="font-headline-md text-sm font-extrabold text-primary-container">
                          {formatCompactPrice(item.totalPrice)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {cart.length > 0 && (
              <div className="p-5 bg-surface-container border-t border-outline-variant">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-body-md text-sm text-on-surface-variant font-medium">Subtotal</span>
                  <span className="font-headline-md text-xl font-bold text-on-surface">
                    {formatPrice(cartSubtotal)}
                  </span>
                </div>
                <button
                  onClick={handleCheckoutClick}
                  className="w-full bg-primary-container text-on-primary-container font-button-text py-3.5 rounded-xl hover:bg-inverse-primary transition-all active:scale-[0.98] shadow-lg flex items-center justify-center gap-2 uppercase tracking-wider text-sm font-bold"
                >
                  <span>Proceed to Checkout</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
};
