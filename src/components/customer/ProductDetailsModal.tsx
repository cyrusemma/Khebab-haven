import React, { useState, useEffect } from 'react';
import { Product, SpiceLevel, ProductExtra } from '../../types';
import { formatCompactPrice } from '../../utils/formatters';
import { useStore } from '../../context/StoreContext';

interface ProductDetailsModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({ product, onClose }) => {
  const { addToCart, setIsCartDrawerOpen } = useStore();

  const [quantity, setQuantity] = useState(1);
  const [spiceLevel, setSpiceLevel] = useState<SpiceLevel>('medium');
  const [selectedExtras, setSelectedExtras] = useState<ProductExtra[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState('');

  // Reset local customization state when product changes
  useEffect(() => {
    if (product) {
      setQuantity(1);
      setSpiceLevel('medium');
      setSelectedExtras([]);
      setSpecialInstructions('');
    }
  }, [product]);

  if (!product) return null;

  const extrasTotal = selectedExtras.reduce((sum, ext) => sum + ext.price, 0);
  const unitPrice = product.basePrice + extrasTotal;
  const totalPrice = unitPrice * quantity;

  const handleToggleExtra = (extra: ProductExtra) => {
    setSelectedExtras((prev) => {
      const exists = prev.some((e) => e.id === extra.id);
      if (exists) {
        return prev.filter((e) => e.id !== extra.id);
      } else {
        return [...prev, extra];
      }
    });
  };

  const handleAddToCart = () => {
    addToCart(product, quantity, {
      spiceLevel,
      selectedExtras,
      specialInstructions: specialInstructions.trim() || undefined
    });
    onClose();
    // Open cart drawer on desktop for immediate review
    if (window.innerWidth >= 1024) {
      setIsCartDrawerOpen(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      {/* Dimmed Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
      />

      {/* Modal / Bottom Sheet Container */}
      <div className="relative w-full max-w-lg md:max-w-xl bg-surface-container rounded-t-3xl md:rounded-3xl shadow-[0_-8px_32px_rgba(0,0,0,0.6)] z-10 flex flex-col max-h-[92vh] md:max-h-[85vh] bottom-sheet-anim overflow-hidden border border-outline-variant/30">
        
        {/* Mobile Drag Handle */}
        <div className="w-full flex justify-center pt-3 pb-1 md:hidden">
          <div className="w-12 h-1.5 bg-surface-variant rounded-full" />
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-surface-container-highest/70 backdrop-blur-md text-on-surface hover:bg-surface-variant transition-colors z-20"
          aria-label="Close modal"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-container-margin-mb md:px-6 pt-3 pb-28">
          {/* Hero Image */}
          <div className="relative w-full h-56 md:h-64 rounded-2xl overflow-hidden mb-stack-md border border-outline-variant shadow-md">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container/60 via-transparent to-transparent" />
          </div>

          {/* Title & Base Price Tag */}
          <div className="flex justify-between items-start mb-stack-sm gap-4">
            <div>
              <h2 className="font-headline-md text-headline-md text-on-surface text-xl md:text-2xl font-bold mb-1">
                {product.name}
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm">
                {product.description}
              </p>
            </div>
            <div className="bg-primary-container/10 px-3.5 py-2 rounded-xl border border-primary-container/30 flex flex-col items-end shrink-0">
              <span className="font-label-sm text-[10px] text-primary uppercase tracking-wider mb-0.5 font-bold">
                Base Price
              </span>
              <span className="font-headline-md text-headline-md text-primary-container font-extrabold text-xl">
                {formatCompactPrice(product.basePrice)}
              </span>
            </div>
          </div>

          <hr className="border-outline-variant my-stack-md opacity-40" />

          {/* Quantity Selector */}
          <div className="flex justify-between items-center mb-stack-md bg-surface-container-low p-4 rounded-xl border border-outline-variant">
            <span className="font-body-lg text-body-lg text-on-surface font-semibold">Quantity</span>
            <div className="flex items-center gap-3 bg-surface-container rounded-full p-1 border border-outline-variant">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-surface-variant text-on-surface hover:bg-surface-container-highest transition-colors active:scale-95 disabled:opacity-40"
              >
                <span className="material-symbols-outlined text-sm">remove</span>
              </button>
              <span className="font-headline-md text-lg text-on-surface w-6 text-center font-bold">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-primary-container text-on-primary-container hover:bg-inverse-primary transition-colors active:scale-95 shadow-sm"
              >
                <span className="material-symbols-outlined text-sm">add</span>
              </button>
            </div>
          </div>

          {/* Spice Level Selection */}
          <div className="mb-stack-md">
            <div className="flex items-center gap-2 mb-stack-sm">
              <span className="material-symbols-outlined text-primary text-[20px]">local_fire_department</span>
              <h3 className="font-body-lg text-sm md:text-base text-on-surface font-bold">Spice Level</h3>
              <span className="bg-surface-variant text-on-surface-variant px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ml-auto">
                Required
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {/* Mild */}
              <button
                type="button"
                onClick={() => setSpiceLevel('mild')}
                className={`p-3 rounded-xl border text-center transition-all duration-200 ${
                  spiceLevel === 'mild'
                    ? 'border-primary-container bg-primary-container/15 text-primary-container shadow-sm'
                    : 'bg-surface-container-low border-outline-variant text-on-surface-variant hover:border-outline'
                }`}
              >
                <span className="block font-label-sm text-xs font-bold mb-1">Mild</span>
                <div className="flex justify-center text-primary">
                  <span className="material-symbols-outlined text-[16px]">local_fire_department</span>
                </div>
              </button>

              {/* Medium */}
              <button
                type="button"
                onClick={() => setSpiceLevel('medium')}
                className={`p-3 rounded-xl border text-center transition-all duration-200 ${
                  spiceLevel === 'medium'
                    ? 'border-primary-container bg-primary-container/15 text-primary-container shadow-sm'
                    : 'bg-surface-container-low border-outline-variant text-on-surface-variant hover:border-outline'
                }`}
              >
                <span className="block font-label-sm text-xs font-bold mb-1">Medium</span>
                <div className="flex justify-center text-primary gap-0.5">
                  <span className="material-symbols-outlined text-[16px]">local_fire_department</span>
                  <span className="material-symbols-outlined text-[16px]">local_fire_department</span>
                </div>
              </button>

              {/* Hot */}
              <button
                type="button"
                onClick={() => setSpiceLevel('hot')}
                className={`p-3 rounded-xl border text-center transition-all duration-200 ${
                  spiceLevel === 'hot'
                    ? 'border-error bg-error/15 text-error shadow-sm'
                    : 'bg-surface-container-low border-outline-variant text-on-surface-variant hover:border-outline'
                }`}
              >
                <span className="block font-label-sm text-xs font-bold mb-1">Extra Hot 🔥</span>
                <div className="flex justify-center text-error gap-0.5">
                  <span className="material-symbols-outlined text-[16px]">local_fire_department</span>
                  <span className="material-symbols-outlined text-[16px]">local_fire_department</span>
                  <span className="material-symbols-outlined text-[16px]">local_fire_department</span>
                </div>
              </button>
            </div>
          </div>

          {/* Add Extras (Optional) */}
          {product.availableExtras && product.availableExtras.length > 0 && (
            <div className="mb-stack-md">
              <div className="flex items-center gap-2 mb-stack-sm">
                <span className="material-symbols-outlined text-secondary text-[20px]">add_circle</span>
                <h3 className="font-body-lg text-sm md:text-base text-on-surface font-bold">Add Extras</h3>
                <span className="bg-surface-variant text-on-surface-variant px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ml-auto">
                  Optional
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                {product.availableExtras.map((extra) => {
                  const isChecked = selectedExtras.some((e) => e.id === extra.id);
                  return (
                    <label
                      key={extra.id}
                      onClick={() => handleToggleExtra(extra)}
                      className={`flex items-center justify-between p-3.5 bg-surface-container-low border rounded-xl cursor-pointer transition-colors ${
                        isChecked
                          ? 'border-primary-container/80 bg-primary-container/10'
                          : 'border-outline-variant hover:border-primary/40'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {}} // handled by parent label click
                          className="h-4 w-4 rounded text-primary-container bg-surface-variant border-outline focus:ring-primary-container"
                        />
                        <span className="font-body-md text-sm text-on-surface font-medium">
                          {extra.name}
                        </span>
                      </div>
                      <span className="font-label-sm text-xs font-bold text-secondary">
                        +{formatCompactPrice(extra.price)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {/* Special Instructions */}
          <div className="mb-stack-sm">
            <label className="block font-body-md text-xs text-on-surface-variant mb-1 font-medium">
              Special Instructions (e.g. extra onions, separate sauce)
            </label>
            <input
              type="text"
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="e.g. Please wrap pepper in extra foil..."
              className="w-full bg-surface-container-low border border-outline-variant rounded-xl p-3 text-sm text-on-surface focus:border-primary-container focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Sticky Footer CTA */}
        <div className="absolute bottom-0 left-0 w-full p-4 bg-surface-container/95 backdrop-blur-md border-t border-outline-variant">
          <button
            type="button"
            onClick={handleAddToCart}
            className="w-full bg-primary-container text-on-primary-container font-button-text py-4 rounded-xl flex items-center justify-between px-6 hover:bg-inverse-primary transition-all active:scale-[0.98] shadow-[0_4px_20px_rgba(255,87,26,0.3)]"
          >
            <span className="uppercase tracking-widest text-sm font-bold">Add to Cart</span>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-on-primary-container/60" />
              <span className="font-headline-md text-lg font-extrabold">
                {formatCompactPrice(totalPrice)}
              </span>
            </div>
          </button>
        </div>

      </div>
    </div>
  );
};
