import React, { useState, useMemo, useEffect } from 'react';
import type { CategoryType } from '../types';
import { MOCK_CATALOG } from '../data/mockCatalog';
import { CATEGORIES } from '../data/categoryTaxonomy';
import { Search, Plus, Check, Tag, DollarSign, X } from 'lucide-react';

interface ProductCatalogSearchProps {
  initialSearchQuery?: string;
  initialMaxPrice?: number;
  onAddItem: (name: string, quantity?: number, unit?: string, category?: CategoryType, price?: number) => void;
  addedItemNames: string[];
}

export const ProductCatalogSearch: React.FC<ProductCatalogSearchProps> = ({
  initialSearchQuery = '',
  initialMaxPrice,
  onAddItem,
  addedItemNames,
}) => {
  const [searchTerm, setSearchTerm] = useState(initialSearchQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(initialMaxPrice || 20);
  const [selectedTag, setSelectedTag] = useState<string>('all');

  // Update when voice search supplies new search query or price
  useEffect(() => {
    if (initialSearchQuery !== undefined) {
      setSearchTerm(initialSearchQuery);
    }
  }, [initialSearchQuery]);

  useEffect(() => {
    if (initialMaxPrice !== undefined) {
      setMaxPrice(initialMaxPrice);
    }
  }, [initialMaxPrice]);

  const filteredProducts = useMemo(() => {
    return MOCK_CATALOG.filter((product) => {
      // Search term matching (name or brand)
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase().trim();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesBrand = product.brand.toLowerCase().includes(query);
        const matchesCategory = product.category.toLowerCase().includes(query);
        const matchesTag = product.tags.some((t) => t.toLowerCase().includes(query));
        if (!matchesName && !matchesBrand && !matchesCategory && !matchesTag) {
          return false;
        }
      }

      // Category matching
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }

      // Price filter
      if (product.price > maxPrice) {
        return false;
      }

      // Tag filter
      if (selectedTag !== 'all' && !product.tags.includes(selectedTag)) {
        return false;
      }

      return true;
    });
  }, [searchTerm, selectedCategory, maxPrice, selectedTag]);

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setMaxPrice(20);
    setSelectedTag('all');
  };

  return (
    <div className="space-y-6">
      {/* Controls & Search Filter Bar */}
      <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5 space-y-4 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2 m-0">
              <Search className="w-5 h-5 text-cyan-400" />
              <span>Product Catalog Search</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 font-semibold border border-cyan-500/20">
                {filteredProducts.length} results
              </span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Explore 35+ products with brand, size, dietary tags, and voice-filtered pricing.
            </p>
          </div>

          {(searchTerm || selectedCategory !== 'all' || maxPrice < 20 || selectedTag !== 'all') && (
            <button
              onClick={handleResetFilters}
              className="text-xs text-slate-400 hover:text-white px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 flex items-center gap-1 transition cursor-pointer"
            >
              <X className="w-3.5 h-3.5" /> Reset Filters
            </button>
          )}
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by product name, brand, keyword (e.g. Organic, Silk, Sourdough, Apples)..."
            className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-xl font-semibold shrink-0 transition cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-700'
            }`}
          >
            All Categories
          </button>
          {Object.entries(CATEGORIES).map(([catKey, catInfo]) => (
            <button
              key={catKey}
              type="button"
              onClick={() => setSelectedCategory(catKey)}
              className={`px-3 py-1.5 rounded-xl font-semibold shrink-0 transition cursor-pointer flex items-center gap-1.5 ${
                selectedCategory === catKey
                  ? 'bg-cyan-600 text-white shadow-sm'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-700'
              }`}
            >
              <span>{catInfo.icon}</span>
              <span>{catKey}</span>
            </button>
          ))}
        </div>

        {/* Sliders and Tag Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-750">
          {/* Price Range Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-400 flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-emerald-400" /> Max Price:
              </span>
              <span className="text-emerald-400 font-bold">${maxPrice.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              step="0.5"
              value={maxPrice}
              onChange={(e) => setMaxPrice(parseFloat(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>

          {/* Dietary / Feature Tags */}
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
              <Tag className="w-3.5 h-3.5 text-cyan-400" /> Dietary & Features:
            </span>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedTag('all')}
                className={`px-2 py-0.5 rounded-lg text-[11px] font-medium transition cursor-pointer ${
                  selectedTag === 'all'
                    ? 'bg-slate-700 text-white'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                All
              </button>
              {['Organic', 'Vegan', 'Gluten-Free', 'High Protein', 'Fresh'].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(selectedTag === tag ? 'all' : tag)}
                  className={`px-2 py-0.5 rounded-lg text-[11px] font-medium transition cursor-pointer ${
                    selectedTag === tag
                      ? 'bg-cyan-500/30 text-cyan-200 border border-cyan-500/50'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Product Results Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-slate-800/40 border border-dashed border-slate-700 rounded-2xl p-10 text-center space-y-2">
          <p className="text-sm font-bold text-slate-300">No products matched your criteria</p>
          <p className="text-xs text-slate-400">
            Try adjusting your search terms, raising the max price, or resetting filters.
          </p>
          <button
            onClick={handleResetFilters}
            className="mt-3 px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map((product) => {
            const isAdded = addedItemNames.includes(product.name.toLowerCase());
            const catInfo = CATEGORIES[product.category] || CATEGORIES['Other'];

            return (
              <div
                key={product.id}
                className="bg-slate-800/80 hover:bg-slate-800 border border-slate-700/70 hover:border-cyan-500/40 rounded-2xl p-4 flex flex-col justify-between gap-3 transition-all duration-200 group shadow-lg"
              >
                <div>
                  {/* Category & Price Row */}
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="flex items-center gap-1 font-semibold text-slate-400">
                      <span>{catInfo.icon}</span>
                      <span>{product.category}</span>
                    </span>
                    <span className="text-base font-black text-emerald-400">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>

                  {/* Product Title & Brand */}
                  <h3 className="text-sm font-bold text-white group-hover:text-cyan-200 transition line-clamp-1">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                    <span className="font-medium text-slate-300">{product.brand}</span>
                    <span>•</span>
                    <span>{product.size}</span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mt-2.5">
                    {product.tags.map((t, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 font-medium border border-slate-800"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Add to List Button */}
                <button
                  type="button"
                  onClick={() =>
                    onAddItem(product.name, 1, product.size, product.category, product.price)
                  }
                  className={`w-full py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                    isAdded
                      ? 'bg-slate-700/80 text-emerald-300 hover:bg-slate-700 border border-emerald-500/30'
                      : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-md shadow-emerald-600/20'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>In Shopping List (+1)</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add to List</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
