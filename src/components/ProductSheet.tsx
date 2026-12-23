import React, { useState } from 'react';
import { Product, ProductExtra, SpiceLevel } from '../types';
import { useStore } from '../context/StoreContext';
import { formatPrice, SPICE_LABELS } from '../utils/formatters';
import { FoodArt } from './FoodArt';
import { Field, Quantity } from './Controls';
import { Sheet } from './Sheet';

const Options: React.FC<{ product: Product; onClose: () => void }> = ({ product, onClose }) => {
  const { addToCart, addToast } = useStore();
  const spiceLevels = product.availableSpiceLevels ?? [];
  const [quantity, setQuantity] = useState(1);
  const [spice, setSpice] = useState<SpiceLevel | undefined>(spiceLevels.includes('medium') ? 'medium' : spiceLevels[0]);
  const [extras, setExtras] = useState<ProductExtra[]>([]);
  const [note, setNote] = useState('');

  const total = (product.basePrice + extras.reduce((sum, extra) => sum + extra.price, 0)) * quantity;

  const toggleExtra = (extra: ProductExtra) =>
    setExtras((prev) => (prev.some((e) => e.id === extra.id) ? prev.filter((e) => e.id !== extra.id) : [...prev, extra]));

  const add = () => {
    addToCart(product, quantity, { spiceLevel: spice, selectedExtras: extras, specialInstructions: note.trim() || undefined });
    addToast(`${quantity > 1 ? `${quantity} × ` : ''}${product.name} added to your cart`);
    onClose();
  };

  return (
    <Sheet
      open
      onClose={onClose}
      title={product.name}
      footer={
        product.isAvailable ? (
          <div className="flex items-center gap-2 min-[375px]:gap-3">
            <Quantity value={quantity} label={product.name} onChange={(delta) => setQuantity((q) => Math.max(1, q + delta))} />
            <button type="button" className="btn-primary flex-1 whitespace-nowrap px-2 max-[374px]:gap-1.5 max-[374px]:text-sm" onClick={add}>
              Add to cart <span className="tabular-nums">{formatPrice(total)}</span>
            </button>
          </div>
        ) : (
          <p className="py-2 text-center font-semibold">Sold out for now</p>
        )
      }
    >
      <div className="-mx-5 h-32 overflow-hidden bg-kiosk-pale md:h-36 [@media(min-height:640px)]:sticky [@media(min-height:640px)]:top-0 [@media(min-height:640px)]:z-10">
        <FoodArt product={product} extras={extras} spice={spice} />
      </div>
      <p className="mt-4 text-onion-soft">{product.description}</p>

      {spiceLevels.length > 0 && (
        <fieldset className="mt-6">
          <legend className="mb-3 font-bold">How spicy?</legend>
          <div className="grid grid-cols-3 gap-2">
            {spiceLevels.map((level) => (
              <label key={level} className="choice justify-center px-2 font-semibold">
                <input type="radio" name="spice" className="sr-only" checked={spice === level} onChange={() => setSpice(level)} />
                {SPICE_LABELS[level]}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {!!product.availableExtras?.length && (
        <fieldset className="mt-6">
          <legend className="mb-3 font-bold">Add extras</legend>
          <div className="flex flex-col gap-2">
            {product.availableExtras.map((extra) => (
              <label key={extra.id} className="choice">
                <input
                  type="checkbox"
                  className="h-5 w-5 shrink-0 accent-onion"
                  checked={extras.some((e) => e.id === extra.id)}
                  onChange={() => toggleExtra(extra)}
                />
                <span className="flex-1">{extra.name}</span>
                <span className="font-semibold tabular-nums">+{formatPrice(extra.price)}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <Field
        className="mt-6"
        label="Note for the grill (optional)"
        placeholder="Wrap the pepper separately"
        maxLength={120}
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
    </Sheet>
  );
};

export const ProductSheet: React.FC = () => {
  const { selectedProduct, setSelectedProduct } = useStore();
  if (!selectedProduct) return null;
  return <Options key={selectedProduct.id} product={selectedProduct} onClose={() => setSelectedProduct(null)} />;
};
