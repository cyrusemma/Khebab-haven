import React from 'react';
import { useStore } from '../context/StoreContext';
import { describeOptions, formatPrice } from '../utils/formatters';
import { navigate } from '../utils/router';
import { FoodArt } from './FoodArt';
import { Quantity } from './Controls';
import { Sheet } from './Sheet';

export const CartSheet: React.FC = () => {
  const { cart, cartCount, cartSubtotal, isCartOpen, setIsCartOpen, updateCartItemQuantity } = useStore();
  const close = () => setIsCartOpen(false);
  const goTo = (path: string) => {
    close();
    navigate(path);
  };

  return (
    <Sheet
      open={isCartOpen}
      onClose={close}
      placement="side"
      title={cartCount ? `Your cart (${cartCount})` : 'Your cart'}
      footer={
        cart.length > 0 && (
          <>
            <div className="mb-3 flex items-baseline justify-between">
              <span className="text-onion-soft">Subtotal</span>
              <span className="text-xl font-extrabold tabular-nums">{formatPrice(cartSubtotal)}</span>
            </div>
            <button type="button" className="btn-primary w-full" onClick={() => goTo('/checkout')}>
              Go to checkout
            </button>
          </>
        )
      }
    >
      {cart.length === 0 ? (
        <div className="flex flex-col items-start gap-4 pt-8">
          <p className="max-w-xs text-onion-soft">Nothing here yet. Add a khebab and it will show up in this list.</p>
          <button type="button" className="btn-primary" onClick={() => goTo('/')}>
            See the menu
          </button>
        </div>
      ) : (
        <ul className="divide-y divide-onion-line">
          {cart.map((item) => (
            <li key={item.id} className="flex gap-4 py-4">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-kiosk-pale">
                <FoodArt product={item.product} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold leading-snug">{item.product.name}</h3>
                  <span className="font-bold tabular-nums">{formatPrice(item.totalPrice)}</span>
                </div>
                <p className="text-sm text-onion-soft">{describeOptions(item)}</p>
                {item.options.specialInstructions && <p className="text-sm text-onion-soft">Note: {item.options.specialInstructions}</p>}
                {!item.product.isAvailable && <p className="text-sm font-semibold text-pepper">Sold out. Remove it to check out.</p>}
                <div className="mt-2">
                  <Quantity
                    value={item.quantity}
                    label={item.product.name}
                    removable
                    onChange={(delta) => updateCartItemQuantity(item.id, delta)}
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Sheet>
  );
};
