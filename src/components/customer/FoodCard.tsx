import React from 'react';
import { Product } from '../../types';
import { formatCompactPrice } from '../../utils/formatters';
import { useStore } from '../../context/StoreContext';

interface FoodCardProps {
  product: Product;
  onSelect?: (product: Product) => void;
}

export const FoodCard: React.FC<FoodCardProps> = ({ product, onSelect }) => {
  const { setSelectedProductForModal } = useStore();

  const handleCardClick = () => {
    if (onSelect) {
      onSelect(product);
    } else {
      setSelectedProductForModal(product);
    }
  };

  return (
    <article
      onClick={handleCardClick}
      className={`bg-[#121212] border border-surface-variant rounded-xl overflow-hidden flex flex-col group hover:border-outline transition-all duration-300 relative cursor-pointer ${
        !product.isAvailable ? 'opacity-60 grayscale-[40%]' : ''
      }`}
    >
      {/* Badge (Available / Popular / Out of Stock) */}
      <div className="absolute top-4 left-4 z-10">
        {!product.isAvailable ? (
          <span className="bg-surface-container-high/90 text-on-surface-variant font-label-sm text-xs px-3 py-1 rounded-full border border-outline-variant uppercase tracking-wider backdrop-blur-sm">
            Sold Out
          </span>
        ) : product.isPopular ? (
          <span className="bg-primary-container/20 text-primary font-label-sm text-xs px-3 py-1 rounded-full border border-primary-container/30 uppercase tracking-wider backdrop-blur-sm">
            Popular
          </span>
        ) : (
          <span className="bg-primary-container/10 text-primary-container font-label-sm text-xs px-3 py-1 rounded-full border border-primary-container/20 uppercase tracking-wider backdrop-blur-sm">
            Available
          </span>
        )}
      </div>

      {/* Image container */}
      <div className="h-48 w-full relative overflow-hidden bg-surface-container">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent opacity-80" />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow gap-stack-sm">
        <h3 className="font-headline-md text-headline-md text-on-background text-lg font-bold">
          {product.name}
        </h3>
        <p className="font-body-md text-body-md text-on-surface-variant text-sm flex-grow line-clamp-2">
          {product.description}
        </p>

        {/* Bottom Price & Add CTA */}
        <div className="flex justify-between items-end mt-4 pt-2 border-t border-surface-variant/40">
          <div>
            <span className="text-[10px] uppercase font-label-sm text-on-surface-variant tracking-wider block">
              Base Price
            </span>
            <span className="font-display-lg-mobile text-[22px] font-extrabold text-primary-container">
              {formatCompactPrice(product.basePrice)}
            </span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleCardClick();
            }}
            disabled={!product.isAvailable}
            className={`px-5 py-2 rounded-lg font-button-text text-sm transition-all duration-200 flex items-center gap-1.5 active:scale-95 ${
              product.isAvailable
                ? 'bg-primary-container text-on-primary-container hover:bg-[#ff6a33] shadow-md'
                : 'bg-surface-variant text-on-surface-variant cursor-not-allowed'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            <span>Customize</span>
          </button>
        </div>
      </div>
    </article>
  );
};
