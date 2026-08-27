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
      className={`bg-[#121212] border border-surface-variant/80 rounded-2xl overflow-hidden flex flex-col group card-interactive relative cursor-pointer shadow-lg ${
        !product.isAvailable ? 'opacity-60 grayscale-[40%]' : ''
      }`}
    >
      {/* Badge (Available / Popular / Out of Stock / Special) */}
      <div className="absolute top-3.5 left-3.5 z-10 flex gap-1.5 flex-wrap">
        {!product.isAvailable ? (
          <span className="bg-surface-container-high/90 text-on-surface-variant font-label-sm text-[11px] px-3 py-1 rounded-full border border-outline-variant uppercase tracking-wider backdrop-blur-md font-bold">
            Sold Out
          </span>
        ) : product.isSpecial ? (
          <span className="bg-primary-container text-on-primary-container font-label-sm text-[11px] px-3 py-1 rounded-full border border-primary-container/40 uppercase tracking-wider backdrop-blur-md font-extrabold pulse-ember flex items-center gap-1 shadow-md">
            <span className="material-symbols-outlined text-[13px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              local_fire_department
            </span>
            <span>Chef's Special</span>
          </span>
        ) : product.isPopular ? (
          <span className="bg-primary-container/20 text-primary-container font-label-sm text-[11px] px-3 py-1 rounded-full border border-primary-container/40 uppercase tracking-wider backdrop-blur-md font-bold flex items-center gap-1">
            <span className="material-symbols-outlined text-[13px]">trending_up</span>
            <span>Popular</span>
          </span>
        ) : (
          <span className="bg-surface-container-low/80 text-on-surface-variant font-label-sm text-[11px] px-3 py-1 rounded-full border border-outline-variant/40 uppercase tracking-wider backdrop-blur-md font-medium">
            Available
          </span>
        )}
      </div>

      {/* Image container */}
      <div className="h-48 sm:h-52 w-full relative overflow-hidden bg-surface-container">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/20 to-transparent opacity-90" />
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex flex-col flex-grow gap-stack-sm">
        <h3 className="font-headline-md text-headline-md text-on-background text-lg font-bold group-hover:text-primary-container transition-colors duration-200">
          {product.name}
        </h3>
        <p className="font-body-md text-body-md text-on-surface-variant text-xs sm:text-sm flex-grow line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Bottom Price & Add CTA */}
        <div className="flex justify-between items-end mt-4 pt-3 border-t border-surface-variant/40">
          <div>
            <span className="text-[10px] uppercase font-label-sm text-on-surface-variant tracking-wider block font-semibold">
              Price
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
            className={`px-5 py-2.5 rounded-xl font-button-text text-xs sm:text-sm font-extrabold transition-all duration-200 flex items-center gap-1.5 active:scale-95 shadow-md ${
              product.isAvailable
                ? 'bg-primary-container text-on-primary-container hover:bg-inverse-primary hover:scale-105 fire-glow-sm'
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
