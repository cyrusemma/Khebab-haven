import React, { useState, useMemo } from 'react';
import { useStore } from '../../context/StoreContext';
import { FoodCard } from '../../components/customer/FoodCard';

export const MenuPage: React.FC = () => {
  const { products } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'beef', label: 'Cow Meat & Beef' },
    { id: 'chicken', label: 'Chicken' },
    { id: 'sausage', label: 'Sausage' },
    { id: 'gizzard', label: 'Gizzard' },
    { id: 'combos', label: 'Combos & 4-in-1' },
    { id: 'sides', label: 'Sides' },
    { id: 'drinks', label: 'Drinks' }
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((prod) => {
      const matchesCategory =
        selectedCategory === 'all' || prod.category === selectedCategory;
      const matchesSearch =
        prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prod.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen pt-20 pb-32 md:pb-16 px-container-margin-mb md:px-container-margin-dt max-w-7xl mx-auto flex flex-col gap-6 md:gap-8">
      {/* Header & Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-variant/30 pb-4">
        <div>
          <h1 className="font-display-lg-mobile text-2xl md:font-display-lg md:text-3xl text-on-surface font-extrabold">
            Grill Menu
          </h1>
          <p className="font-body-md text-sm text-on-surface-variant mt-1">
            Charcoal grilled to order with traditional Ghanaian spice blends
          </p>
        </div>
        <span className="text-xs font-label-sm text-primary bg-primary-container/10 border border-primary-container/20 px-3 py-1.5 rounded-full self-start md:self-auto font-semibold">
          {filteredProducts.length} items available
        </span>
      </div>

      {/* Search Input & Category Filters */}
      <div className="flex flex-col gap-4">
        {/* Search Bar */}
        <div className="relative w-full">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-[22px]">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for cow meat, chicken, sausage, gizzard, 50 cedi combo..."
            className="w-full bg-[#1A1A1A] border border-surface-variant rounded-xl py-3.5 pl-12 pr-10 text-on-background focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors placeholder-on-surface-variant font-body-md text-sm sm:text-base"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          )}
        </div>

        {/* Categories Chips */}
        <div className="flex gap-2.5 overflow-x-auto hide-scrollbar pb-1">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`shrink-0 px-5 py-2 rounded-full font-button-text text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isSelected
                    ? 'bg-primary-container text-on-primary-container shadow-md scale-95'
                    : 'bg-surface-container-high border border-outline-variant/60 text-on-surface-variant hover:border-primary-container/60 hover:text-on-surface'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Food Cards Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center flex flex-col items-center justify-center">
          <span className="material-symbols-outlined text-5xl text-outline mb-3">search_off</span>
          <h3 className="font-headline-md text-lg text-on-surface font-bold">No matching items found</h3>
          <p className="font-body-md text-sm text-on-surface-variant mt-1">Try a different search term or category filter.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="mt-4 px-4 py-2 rounded-lg bg-surface-container border border-outline-variant text-primary text-xs font-button-text hover:bg-surface-variant"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <FoodCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
