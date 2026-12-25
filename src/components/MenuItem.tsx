import React from 'react';
import { Plus } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/formatters';

type Layout = 'card' | 'row' | 'featured';

const ITEM: Record<Layout, string> = {
  card: 'flex-row-reverse sm:flex-col',
  row: 'flex-row-reverse',
  featured: 'flex-col sm:col-span-2 lg:row-span-2'
};
const PHOTO: Record<Layout, string> = {
  card: 'h-28 w-28 sm:aspect-[4/3] sm:h-auto sm:w-full',
  row: 'h-28 w-28',
  featured: 'aspect-[3/2] w-full lg:aspect-auto lg:min-h-0 lg:flex-1'
};

/** The button is the one tab stop. Its click bubbles to the tile, which is tappable all over. */
export const MenuItem: React.FC<{ product: Product; layout: Layout }> = ({ product, layout }) => {
  const { setSelectedProduct } = useStore();
  const soldOut = !product.isAvailable;

  return (
    <li onClick={soldOut ? undefined : () => setSelectedProduct(product)} className={`flex gap-4 ${ITEM[layout]} ${soldOut ? '' : 'cursor-pointer'}`}>
      <div className={`relative shrink-0 ${product.image ? PHOTO[layout] : 'w-11'}`}>
        {product.image && (
          <img
            src={product.image}
            alt=""
            loading="lazy"
            className={`absolute inset-0 h-full w-full rounded-2xl object-cover ${soldOut ? 'opacity-50 grayscale' : ''}`}
          />
        )}
        {!soldOut && (
          <button
            type="button"
            aria-label={`Add ${product.name}`}
            className={`absolute flex items-center justify-center rounded-full bg-ember text-white shadow-md transition-colors hover:bg-ember-dark ${
              !product.image ? 'right-0 top-0 h-11 w-11' : layout === 'featured' ? 'bottom-2 right-2 h-11 w-11' : 'bottom-1.5 right-1.5 h-9 w-9 sm:bottom-2 sm:right-2 sm:h-11 sm:w-11'
            }`}
          >
            <Plus size={22} strokeWidth={2.5} />
          </button>
        )}
      </div>
      <div className={`min-w-0 flex-1 ${layout === 'row' ? '' : 'sm:flex-none'}`}>
        <h3 className={`font-semibold leading-snug ${layout === 'featured' ? 'text-xl md:text-2xl' : 'text-lg'}`}>{product.name}</h3>
        <p className="mt-1 max-w-prose leading-snug text-ink-soft">{product.description}</p>
        <p className="mt-2 font-semibold tabular-nums">
          {formatPrice(product.basePrice)}
          {soldOut && <span className="ml-3 text-alert">Sold out</span>}
        </p>
      </div>
    </li>
  );
};
