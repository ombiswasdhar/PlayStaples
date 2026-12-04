import React from 'react';
import { X, ShoppingCart, Check } from 'lucide-react';
import {
  CATEGORY_FILTERS,
  COLLECTION_PRODUCTS,
  SPECIAL_EDITION_PRODUCT,
} from '../data/catalog';
import type { ProductItem } from './CartDrawer';

interface CollectionModalProps {
  open: boolean;
  initialCategory: string;
  onClose: () => void;
  onAddToCart: (product: ProductItem) => void;
  onSelectProduct?: (productId: string) => void;
}

export const CollectionModal: React.FC<CollectionModalProps> = ({
  open,
  initialCategory,
  onClose,
  onAddToCart,
  onSelectProduct,
}) => {
  const [selectedCategory, setSelectedCategory] = React.useState(initialCategory);
  const [justAddedId, setJustAddedId] = React.useState<string | null>(null);

  React.useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  if (!open) return null;

  const allItems: ProductItem[] = [
    ...COLLECTION_PRODUCTS.filter((p) => p.id !== 'kaali-peeli'),
    SPECIAL_EDITION_PRODUCT,
  ];

  const filtered =
    selectedCategory === 'All'
      ? allItems
      : allItems.filter((item) => item.category === selectedCategory);

  const handleAdd = (product: ProductItem) => {
    onAddToCart(product);
    setJustAddedId(product.id);
    window.setTimeout(() => setJustAddedId(null), 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-[1160px] max-h-[88vh] bg-white border-2 border-black flex flex-col overflow-hidden shadow-2xl">
        {/* Top bar */}
        <div className="bg-[#ff5159] border-b border-black px-6 py-4 flex items-center justify-between">
          <div>
            <p className="font-rajdhani font-semibold text-xs tracking-[2px] text-white/90 uppercase">
              Series 01, Indian Terrain Vehicles
            </p>
            <h2 className="font-barlow font-black text-3xl sm:text-4xl text-white uppercase tracking-tight">
              All Vehicles
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close collection catalog"
            className="w-10 h-10 bg-white border border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category filter bar */}
        <div className="border-b border-black px-6 py-3 flex flex-wrap gap-2 bg-neutral-50">
          {CATEGORY_FILTERS.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 border border-black font-barlow font-bold text-xs tracking-[1.8px] uppercase transition-colors cursor-pointer ${
                  active
                    ? 'bg-black text-[#fbe353]'
                    : 'bg-white text-black hover:bg-[#ff5159] hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          {filtered.length === 0 ? (
            <div className="py-16 text-center space-y-2 border border-dashed border-black/30">
              <p className="font-barlow font-black text-2xl uppercase">
                {selectedCategory}
              </p>
              <p className="font-outfit text-sm text-black/60">
                Nothing in this category right now. View all vehicles instead.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="mt-3 px-4 py-2 bg-black text-white font-barlow font-bold text-xs tracking-[2px] uppercase cursor-pointer"
              >
                Show All Vehicles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item) => {
                const isAdded = justAddedId === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      onSelectProduct?.(item.id);
                      onClose();
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectProduct?.(item.id);
                        onClose();
                      }
                    }}
                    className="border-[1.5px] border-black flex flex-col bg-white group cursor-pointer"
                  >
                    <div className="relative aspect-square overflow-hidden border-b-[1.5px] border-black bg-white">
                      <img
                        src={item.image}
                        alt={item.name}
                        className={`absolute ${item.imageClassName || 'inset-0 size-full object-cover'} group-hover:scale-105 transition-transform duration-300`}
                      />
                      <span className="absolute top-3 left-3 border border-black px-2 py-0.5 font-barlow font-bold text-[10px] tracking-[1px] uppercase bg-white">
                        {item.badge}
                      </span>
                      <span className="absolute top-3 right-3 font-barlow font-medium text-[10px] tracking-[1px] uppercase">
                        {item.sku}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAdd(item);
                        }}
                        aria-label={`Add ${item.name} to cart`}
                        className={`absolute bottom-3 right-3 w-9 h-9 rounded-full border-[1.5px] border-black flex items-center justify-center transition-colors cursor-pointer z-10 ${
                          isAdded
                            ? 'bg-[#fbe353] text-black'
                            : 'bg-white text-black hover:bg-black hover:text-white'
                        }`}
                      >
                        {isAdded ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <ShoppingCart className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    <div className="p-4 flex items-baseline justify-between gap-2 bg-white">
                      <div className="min-w-0">
                        <p className="font-rajdhani font-semibold text-[11px] tracking-[2px] uppercase text-black/60 truncate">
                          {item.category}
                        </p>
                        <h3 className="font-barlow font-black text-3xl uppercase tracking-tight leading-none mt-1 truncate group-hover:text-[#ff5159] transition-colors">
                          {item.name}
                        </h3>
                      </div>
                      <p className="font-rajdhani font-medium text-2xl shrink-0">
                        {item.priceFormatted}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
