import React from 'react';
import { Plus } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/formatters';
import { FoodArt } from './FoodArt';

/** The whole tile is the button's target, so there is one tab stop and a big touch area. */
export const MenuItem: React.FC<{ product: Product; featured?: boolean }> = ({ product, featured }) => {
  const { setSelectedProduct } = useStore();
  const soldOut = !product.isAvailable;

  return (
    <li className={`group relative flex flex-col ${featured ? 'md:col-span-2 md:flex-row lg:row-span-2 md:gap-6 md:rounded-3xl md:bg-onion md:text-white' : ''}`}>
      <div
        className={`overflow-hidden ${soldOut ? 'opacity-50 grayscale' : ''} ${
          featured
            ? 'h-52 rounded-2xl bg-onion md:h-auto md:min-h-64 md:flex-1 md:rounded-3xl'
            : 'h-32 rounded-2xl bg-kiosk-pale transition-colors group-hover:bg-kiosk'
        }`}
      >
        <FoodArt product={product} />
      </div>
      <div className={`flex flex-1 flex-col pt-3 ${featured ? 'md:justify-center md:p-6 md:pl-0' : ''}`}>
        <h3 className={featured ? 'font-sign text-xl leading-tight md:text-2xl' : 'text-lg font-bold leading-snug'}>{product.name}</h3>
        <p className={`mt-1 max-w-prose flex-1 text-onion-soft ${featured ? 'md:flex-none md:text-white/85' : ''}`}>{product.description}</p>
        <div className={`mt-3 flex items-center justify-between ${featured ? 'md:mt-6' : ''}`}>
          <span className={`font-extrabold tabular-nums ${featured ? 'text-2xl' : 'text-lg'}`}>{formatPrice(product.basePrice)}</span>
          {soldOut ? (
            <span className="flex min-h-[44px] items-center font-semibold">Sold out</span>
          ) : (
            <button
              type="button"
              onClick={() => setSelectedProduct(product)}
              aria-label={`Add ${product.name}`}
              className="btn-primary btn-small after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-onion"
            >
              <Plus size={18} strokeWidth={3} /> Add
            </button>
          )}
        </div>
      </div>
    </li>
  );
};
