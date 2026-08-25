import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { formatCompactPrice } from '../../utils/formatters';
import { Product } from '../../types';

export const AdminMenuPage: React.FC = () => {
  const { products, updateProductAvailability, updateProductPrice, addProduct } = useStore();
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [newPrice, setNewPrice] = useState<number>(0);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Product Form State
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<Product['category']>('chicken');
  const [newDesc, setNewDesc] = useState('');
  const [newBasePrice, setNewBasePrice] = useState(35);
  const [newImage, setNewImage] = useState(
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBP-jJKsP-DD2IuV7NAoQPl_LJ0R4HzNHGLK4rOEcuwGT-UNsnkDp3vuaKxOcqWxqq4jese3GSYlZ6e-l-bLZrWO64wwmxnjcgB7DyQbS-KZROpOmgZmk4u6belAKVWTUlPWd1NAUEHBu0hLFNDxq0aQkb9INgLonE4Vht07xFOH5c1ZY1PSTOZwtYJHhZEwEXwTaba2O-dHyOxRJKSBRUqX5gtpgzvTsNfxV-UBjMD_sciuSJP94nv'
  );

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setNewPrice(p.basePrice);
  };

  const handleSavePrice = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct && newPrice > 0) {
      updateProductPrice(editingProduct.id, newPrice);
      setEditingProduct(null);
    }
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    addProduct({
      name: newName.trim(),
      category: newCategory,
      description: newDesc.trim() || 'Charcoal grilled specialty.',
      basePrice: Number(newBasePrice),
      image: newImage.trim(),
      isAvailable: true,
      isPopular: false,
      prepTimeMinutes: 15,
      availableSpiceLevels: ['mild', 'medium', 'hot'],
      availableExtras: [
        { id: 'ext-pepp', name: 'Extra Suya Spice', price: 3 },
        { id: 'ext-onions', name: 'Grilled Onions', price: 5 }
      ]
    });

    setIsAddModalOpen(false);
    setNewName('');
    setNewDesc('');
  };

  return (
    <div className="flex-1 min-h-screen px-container-margin-mb md:px-container-margin-dt py-6 md:py-8 pt-20 md:pt-8 bg-background flex flex-col gap-6 max-w-7xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-end border-b border-outline-variant/30 pb-4 gap-3">
        <div>
          <h1 className="font-display-lg-mobile text-2xl md:font-display-lg md:text-3xl text-on-surface font-extrabold">
            Menu Management
          </h1>
          <p className="font-body-md text-xs sm:text-sm text-on-surface-variant mt-1">
            Toggle real-time item availability, edit prices, or add new grill items.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-primary-container text-on-primary-container font-button-text text-xs sm:text-sm px-5 py-2.5 rounded-xl hover:bg-inverse-primary transition-colors flex items-center gap-2 self-start sm:self-auto font-bold shadow-md"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          <span>Add New Product</span>
        </button>
      </div>

      {/* Product Grid (Bento Style) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {products.map((product) => (
          <div
            key={product.id}
            className={`bg-surface-container border border-surface-variant rounded-2xl overflow-hidden flex flex-col relative group transition-all duration-300 shadow-md ${
              !product.isAvailable ? 'opacity-65 grayscale-[35%]' : ''
            }`}
          >
            {/* Image Container */}
            <div className="h-48 w-full relative overflow-hidden bg-surface-container-high">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3 bg-surface-container-high/90 backdrop-blur-md rounded-full px-3 py-1 border border-outline-variant shadow-sm">
                <span className="font-label-sm text-xs font-bold text-primary">
                  {formatCompactPrice(product.basePrice)}
                </span>
              </div>

              {!product.isAvailable && (
                <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] flex items-center justify-center">
                  <span className="bg-surface-container-high text-on-surface font-label-sm text-xs px-3.5 py-1.5 rounded-lg border border-outline-variant font-bold shadow-lg">
                    Out of Stock
                  </span>
                </div>
              )}
            </div>

            {/* Product Body */}
            <div className="p-5 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-stack-sm gap-2">
                <h3 className="font-headline-md text-base md:text-lg text-on-surface font-bold">
                  {product.name}
                </h3>
                <button
                  onClick={() => handleOpenEdit(product)}
                  className="text-on-surface-variant hover:text-primary transition-colors p-1"
                  title="Edit Price"
                >
                  <span className="material-symbols-outlined text-[20px]">edit</span>
                </button>
              </div>

              <p className="font-body-md text-xs text-on-surface-variant flex-grow mb-stack-md line-clamp-2">
                {product.description}
              </p>

              {/* Real-time Availability Toggle */}
              <div className="flex items-center justify-between pt-3.5 border-t border-surface-variant mt-auto">
                <div>
                  <span className="font-label-sm text-xs font-bold text-on-surface block">
                    Available on Menu
                  </span>
                  <span className="text-[10px] text-on-surface-variant">
                    {product.isAvailable ? 'Customers can order' : 'Hidden from orders'}
                  </span>
                </div>

                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={product.isAvailable}
                    onChange={(e) => updateProductAvailability(product.id, e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-container" />
                </label>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Price Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-surface-container border border-outline-variant rounded-2xl max-w-sm w-full p-6 shadow-2xl">
            <h3 className="font-headline-md text-lg font-bold text-on-surface mb-1">
              Edit Price: {editingProduct.name}
            </h3>
            <p className="font-body-md text-xs text-on-surface-variant mb-4">
              Update the base selling price in Ghana Cedis (GHS).
            </p>

            <form onSubmit={handleSavePrice}>
              <div className="mb-4">
                <label className="block text-xs font-label-sm text-on-surface mb-1 font-semibold">
                  Base Price (GH₵)
                </label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  required
                  value={newPrice}
                  onChange={(e) => setNewPrice(Number(e.target.value))}
                  className="w-full bg-surface-container-low border border-outline-variant rounded-xl p-3 text-lg font-bold text-on-surface focus:border-primary-container focus:outline-none"
                />
              </div>

              <div className="flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-4 py-2 rounded-lg border border-outline-variant text-xs text-on-surface font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-primary-container text-on-primary-container text-xs font-bold shadow-md"
                >
                  Save Price
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-surface-container border border-outline-variant rounded-2xl max-w-md w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-headline-md text-xl font-bold text-on-surface">Add New Grill Item</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-on-surface-variant hover:text-on-surface p-1"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="flex flex-col gap-3.5">
              <div>
                <label className="block text-xs font-label-sm text-on-surface mb-1 font-semibold">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Honey Glazed Khebab Suya Skewer"
                  className="w-full bg-surface-container-low border border-outline-variant rounded-xl p-3 text-sm text-on-surface focus:border-primary-container focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-label-sm text-on-surface mb-1 font-semibold">
                  Category
                </label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as Product['category'])}
                  className="w-full bg-surface-container-low border border-outline-variant rounded-xl p-3 text-sm text-on-surface focus:border-primary-container focus:outline-none"
                >
                  <option value="chicken">Chicken</option>
                  <option value="beef">Beef</option>
                  <option value="sausage">Sausage</option>
                  <option value="gizzard">Gizzard</option>
                  <option value="combos">Combos / Platters</option>
                  <option value="sides">Sides (Yam, Kelewele)</option>
                  <option value="drinks">Drinks (Sobolo)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-label-sm text-on-surface mb-1 font-semibold">
                  Base Price (GH₵) *
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={newBasePrice}
                  onChange={(e) => setNewBasePrice(Number(e.target.value))}
                  className="w-full bg-surface-container-low border border-outline-variant rounded-xl p-3 text-sm text-on-surface focus:border-primary-container focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-label-sm text-on-surface mb-1 font-semibold">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Describe marinade, spice rub, and grill style..."
                  className="w-full bg-surface-container-low border border-outline-variant rounded-xl p-3 text-sm text-on-surface focus:border-primary-container focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-label-sm text-on-surface mb-1 font-semibold">
                  Image URL
                </label>
                <input
                  type="url"
                  value={newImage}
                  onChange={(e) => setNewImage(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant rounded-xl p-2.5 text-xs text-on-surface focus:border-primary-container focus:outline-none"
                />
              </div>

              <div className="flex gap-2 justify-end mt-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-outline-variant text-xs text-on-surface"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-primary-container text-on-primary-container text-xs font-bold shadow-md"
                >
                  Add to Menu
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
