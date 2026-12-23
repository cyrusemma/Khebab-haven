import React, { useState } from 'react';
import { Pencil, Plus } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ALL_SPICE_LEVELS, CATEGORIES, DEFAULT_EXTRAS } from '../../data/initialData';
import { Category, Product } from '../../types';
import { formatPrice } from '../../utils/formatters';
import { Field, Switch } from '../../components/Controls';
import { FoodArt } from '../../components/FoodArt';
import { Sheet } from '../../components/Sheet';

const PriceForm: React.FC<{ product: Product; onDone: () => void }> = ({ product, onDone }) => {
  const { updateProduct, addToast } = useStore();
  const [price, setPrice] = useState(String(product.basePrice));
  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        updateProduct(product.id, { basePrice: Number(price) });
        addToast(`${product.name} is now ${formatPrice(Number(price))}`);
        onDone();
      }}
    >
      <Field label="Price in cedis" type="number" inputMode="decimal" min="0.5" step="0.5" required value={price} onChange={(e) => setPrice(e.target.value)} />
      <button type="submit" className="btn-primary">
        Save price
      </button>
    </form>
  );
};

const NewItemForm: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const { addProduct, addToast } = useStore();
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Category>('beef');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const isGrilled = category !== 'drinks' && category !== 'sides';

  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        addProduct({
          name: name.trim(),
          category,
          description: description.trim(),
          basePrice: Number(price),
          image: image.trim() || undefined,
          isAvailable: true,
          availableSpiceLevels: isGrilled ? ALL_SPICE_LEVELS : undefined,
          availableExtras: isGrilled ? DEFAULT_EXTRAS : undefined
        });
        addToast(`${name.trim()} is on the menu`);
        onDone();
      }}
    >
      <Field label="Name" required value={name} onChange={(e) => setName(e.target.value)} />
      <div>
        <label htmlFor="new-category" className="field-label">
          Section
        </label>
        <select id="new-category" className="field" value={category} onChange={(e) => setCategory(e.target.value as Category)}>
          {CATEGORIES.map(({ id, label }) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <Field label="Price in cedis" type="number" inputMode="decimal" min="0.5" step="0.5" required value={price} onChange={(e) => setPrice(e.target.value)} />
      <Field label="Description" required maxLength={120} hint="One short line: the meat and how it’s seasoned." value={description} onChange={(e) => setDescription(e.target.value)} />
      <Field label="Photo link (optional)" type="url" hint="Without a photo, the item gets a drawing." value={image} onChange={(e) => setImage(e.target.value)} />
      <button type="submit" className="btn-primary">
        Add to menu
      </button>
    </form>
  );
};

export const StaffMenu: React.FC = () => {
  const { products, updateProduct } = useStore();
  const [editing, setEditing] = useState<Product | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-extrabold">Menu</h1>
        <button type="button" className="btn-primary" onClick={() => setIsAdding(true)}>
          <Plus size={20} /> Add item
        </button>
      </div>

      <div className="mt-6 flex flex-col gap-10">
        {CATEGORIES.map(({ id, label }) => {
          const items = products.filter((p) => p.category === id);
          if (!items.length) return null;
          return (
            <section key={id}>
              <h2 className="text-xl font-bold">{label}</h2>
              <ul className="mt-2 grid gap-x-12 lg:grid-cols-2">
                {items.map((product) => (
                  <li key={product.id} className="flex items-center gap-4 border-b border-onion-line py-3">
                    <div className="hidden h-14 w-20 shrink-0 overflow-hidden rounded-xl bg-kiosk-pale sm:block">
                      <FoodArt product={product} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold leading-snug">{product.name}</h3>
                      <button
                        type="button"
                        onClick={() => setEditing(product)}
                        aria-label={`Change price of ${product.name}, now ${formatPrice(product.basePrice)}`}
                        className="-ml-2 inline-flex min-h-[44px] items-center gap-2 rounded-full px-2 tabular-nums hover:bg-onion-wash"
                      >
                        {formatPrice(product.basePrice)} <Pencil size={15} className="text-onion-soft" />
                      </button>
                    </div>
                    <div className="w-36 shrink-0">
                      <Switch
                        label={product.isAvailable ? 'In stock' : 'Sold out'}
                        checked={product.isAvailable}
                        onChange={(isAvailable) => updateProduct(product.id, { isAvailable })}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <Sheet open={!!editing} onClose={() => setEditing(null)} title={editing?.name ?? ''}>
        {editing && <PriceForm product={editing} onDone={() => setEditing(null)} />}
      </Sheet>
      <Sheet open={isAdding} onClose={() => setIsAdding(false)} title="Add item">
        <NewItemForm onDone={() => setIsAdding(false)} />
      </Sheet>
    </>
  );
};
