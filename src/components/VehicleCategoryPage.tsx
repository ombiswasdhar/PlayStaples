import React, { useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  COLLECTION_PRODUCTS,
  SPECIAL_EDITION_PRODUCT,
} from '../data/catalog';
import type { ProductItem } from './CartDrawer';
import { CatalogProductCard } from './CatalogProductCard';
import { MarqueeTicker } from './MarqueeTicker';

interface VehicleCategoryPageProps {
  category: string;
  onAddToCart: (product: ProductItem) => void;
  onSelectProduct: (productId: string) => void;
  onSelectCategory: (category: string) => void;
  onViewAll: () => void;
}

interface CategoryMetadata {
  headline: string;
  subtitle: string;
  description: string;
}

const CATEGORY_METADATA: Record<string, CategoryMetadata> = {
  'Sedans & Hatchbacks': {
    headline: 'SERIES 01, SEDANS & HATCHBACKS',
    subtitle: 'Colour and Terrain Series',
    description:
      'Low-slung Indian sedans and city taxis carved from solid steam beechwood, hand-painted with non-toxic pigments, and fitted with metal axles.',
  },
  'Jeeps & Pickups': {
    headline: 'SERIES 01, JEEPS & PICKUPS',
    subtitle: 'Colour and Terrain Series',
    description:
      'High-clearance mountain rigs and forest trail pickups built from solid hardwood to roll smoothly over carpets, desks, and wooden tracks.',
  },
  'Trucks & MPVs': {
    headline: 'SERIES 01, TRUCKS & MPVS',
    subtitle: 'Colour and Terrain Series',
    description:
      'Wide-body haulers and utility transporters shaped in small Indian workshops with natural timber weight and removable accessories.',
  },
  'Minivans & Buses': {
    headline: 'SERIES 01, MINIVANS & BUSES',
    subtitle: 'Colour and Terrain Series',
    description:
      'Coastal cruisers and regional coaches finished in layered mineral hues that wear gently through years of floor play.',
  },
  Tracks: {
    headline: 'SERIES 01, TRACK SETS',
    subtitle: 'Modular Wooden Roads',
    description:
      'Precision-cut wooden road curves sized to connect with every vehicle scale and unfoldable box in the Play Staples lineup.',
  },
  'Special Edition': {
    headline: 'TAXI SPECIAL EDITIONS',
    subtitle: 'Iconic City Editions',
    description:
      'Small-batch editions celebrating iconic Indian city paintwork, paired with magnetic roof carriers and miniature luggage.',
  },
};

const VEHICLE_SWITCH_OPTIONS = [
  'Sedans & Hatchbacks',
  'Jeeps & Pickups',
  'Trucks & MPVs',
  'Minivans & Buses',
  'Tracks',
] as const;

const COL_SPAN_BY_REMAINDER: Record<number, string> = {
  1: 'lg:col-span-1',
  2: 'lg:col-span-2',
  3: 'lg:col-span-3',
};

/**
 * Dedicated vehicle-type catalog layout matching the Figma category view (474:6916).
 */
export const VehicleCategoryPage: React.FC<VehicleCategoryPageProps> = ({
  category,
  onAddToCart,
  onSelectProduct,
  onSelectCategory,
  onViewAll,
}) => {
  const [addedId, setAddedId] = useState<string | null>(null);

  const meta = CATEGORY_METADATA[category] ?? {
    headline: `SERIES 01, ${category.toUpperCase()}`,
    subtitle: 'Colour and Terrain Series',
    description:
      'Handcrafted Indian terrain vehicles made from solid steam beechwood, painted with safe water-based colours, and finished with metal axles.',
  };

  const categoryProducts = useMemo(() => {
    if (category === 'Special Edition') {
      return [
        SPECIAL_EDITION_PRODUCT,
        ...COLLECTION_PRODUCTS.filter((item) => item.id === 'kaali-peeli'),
      ];
    }
    return COLLECTION_PRODUCTS.filter((item) => item.category === category);
  }, [category]);

  const lgRemainder = (4 - (categoryProducts.length % 4)) % 4;
  const smOddRemainder = categoryProducts.length % 2 === 1;
  const siblingCategories = VEHICLE_SWITCH_OPTIONS.filter((c) => c !== category);

  const handleQuickAdd = (e: React.MouseEvent, product: ProductItem) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedId(product.id);
    window.setTimeout(() => setAddedId(null), 900);
  };

  return (
    <div data-nav-surface="light" className="w-full bg-white text-black">
      {/* Light top clearance under sticky Navbar */}
      <div data-nav-surface="light" className="h-[64px] w-full bg-white" />

      {/* Category Header Strip matching Figma pg4 & circular back button */}
      <header className="w-full bg-white border-y border-black px-3 sm:px-6 lg:px-[25px] py-3 sm:py-4 flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-2.5 sm:gap-5 min-w-0">
          <button
            type="button"
            onClick={onViewAll}
            aria-label="Back to Shop All"
            className="size-[38px] sm:size-[56px] rounded-full border border-black bg-white hover:bg-[#fbe353] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 text-black" />
          </button>

          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-0.5">
              <p className="font-rajdhani font-medium text-sm sm:text-[26px] leading-none tracking-[-0.4px] text-black">
                The Collections
              </p>
              <p className="hidden sm:block font-barlow font-semibold text-[11px] sm:text-[14px] tracking-[3.5px] text-[#7a7a6e]">
                {meta.subtitle}
              </p>
            </div>
            <h1 className="font-barlow font-black text-xl sm:text-[38px] lg:text-[46px] leading-[1.02] text-black uppercase mt-0.5 truncate">
              {meta.headline}
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="font-rajdhani font-medium text-xs sm:text-base text-black underline underline-offset-4 hover:text-[#ff5159] transition-colors shrink-0 self-end pb-0.5 cursor-pointer whitespace-nowrap"
        >
          View All
        </button>
      </header>

      {/* 2-Column Mobile / 4-Column Desktop Bordered Vehicle Grid */}
      <section
        aria-label={`${category} products`}
        className="w-full bg-black border-b border-black"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-[1px] bg-black">
          {categoryProducts.map((product) => (
            <CatalogProductCard
              key={product.id}
              product={product}
              isAdded={addedId === product.id}
              onSelectProduct={onSelectProduct}
              onQuickAdd={handleQuickAdd}
            />
          ))}

          {/* Balanced closing studio cell on 4-column desktop when count is not divisible by 4 */}
          {lgRemainder > 0 && (
            <div
              className={`hidden lg:flex bg-white p-8 flex-col justify-between ${COL_SPAN_BY_REMAINDER[lgRemainder]}`}
            >
              <div className="flex items-center justify-between gap-4">
                <p className="font-rajdhani font-semibold text-xs uppercase tracking-[2px] text-black/55">
                  Other Vehicle Types
                </p>
                <span className="font-rajdhani text-xs font-medium text-black/55">
                  {categoryProducts.length}{' '}
                  {categoryProducts.length === 1 ? 'model' : 'models'}
                </span>
              </div>

              <div className="space-y-6 max-w-xl">
                <p className="font-outfit text-base text-black/80 leading-relaxed">
                  {meta.description}
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  {siblingCategories.map((otherCat) => (
                    <button
                      key={otherCat}
                      type="button"
                      onClick={() => onSelectCategory(otherCat)}
                      className="font-rajdhani font-semibold text-sm uppercase underline underline-offset-4 text-black hover:text-[#ff5159] transition-colors cursor-pointer"
                    >
                      {otherCat}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={onViewAll}
                    className="font-rajdhani font-semibold text-sm uppercase underline underline-offset-4 text-black hover:text-[#ff5159] transition-colors cursor-pointer"
                  >
                    Shop all
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Balanced closing cell on 2-column mobile & tablet screens for odd item counts */}
          {smOddRemainder && (
            <div className="flex lg:hidden bg-white p-3.5 sm:p-6 flex-col justify-between">
              <p className="font-rajdhani font-semibold text-[10px] sm:text-xs uppercase tracking-[1.5px] text-black/55">
                Other Vehicle Types
              </p>
              <div className="space-y-2.5 sm:space-y-4">
                <p className="font-outfit text-xs sm:text-sm text-black/80 leading-relaxed line-clamp-4">
                  {meta.description}
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  {siblingCategories.map((otherCat) => (
                    <button
                      key={otherCat}
                      type="button"
                      onClick={() => onSelectCategory(otherCat)}
                      className="font-rajdhani font-semibold text-[11px] sm:text-xs uppercase underline underline-offset-4 text-black hover:text-[#ff5159] cursor-pointer"
                    >
                      {otherCat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Red Marquee Ticker above Footer matching Figma 474:6935 */}
      <MarqueeTicker variant="red" className="-mt-[1px] -mb-[1px]" />
    </div>
  );
};
