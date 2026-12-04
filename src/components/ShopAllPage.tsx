import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  collabLoamAnsh55,
  imgProductTaxiBlue,
} from '../assets';
import { COLLECTION_PRODUCTS } from '../data/catalog';
import type { ProductItem } from './CartDrawer';
import { CatalogProductCard } from './CatalogProductCard';
import { CollectionSeriesHeader } from './CollectionSeriesHeader';
import { MarqueeTicker } from './MarqueeTicker';
import { ScaledStage } from './ScaledStage';
import {
  VehicleCategoryColumns,
  VehicleCategoryMobileGrid,
} from './VehicleCategoryColumns';

interface ShopAllPageProps {
  initialCategory?: string;
  onAddToCart: (product: ProductItem) => void;
  onSelectProduct: (productId: string) => void;
  onSelectCategory?: (category: string) => void;
  onBackHome: () => void;
  onNavigateSection: (sectionId: string) => void;
}

interface SpecialPanelItem {
  id: string;
  eyebrow: string;
  title: string;
  meta: string;
  image: string;
  imageBg: string;
  alt: string;
  ariaLabel: string;
  borderClass?: string;
}

const SPECIALS_ITEMS: readonly SpecialPanelItem[] = [
  {
    id: 'kaali-peeli',
    eyebrow: 'Taxis of the World',
    title: 'Kaali-Peeli Taxi',
    meta: '₹1,590',
    image: imgProductTaxiBlue,
    imageBg: 'bg-[#f5f5f3]',
    alt: 'Kaali-Peeli Bombay Taxi handmade wooden collectible',
    ariaLabel: 'Open Kaali-Peeli Bombay Taxi',
    borderClass: 'border-r border-black',
  },
  {
    id: 'collabs',
    eyebrow: 'Method and LOAM',
    title: 'Artist Editions',
    meta: 'View collabs',
    image: collabLoamAnsh55,
    imageBg: 'bg-[#dfe3e6]',
    alt: 'Method, PlayStaples and LOAM wooden edition car',
    ariaLabel: 'View Method, PlayStaples and LOAM collaborations',
  },
];

const SHOP_FILTER_OPTIONS = [
  'All',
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

export const ShopAllPage: React.FC<ShopAllPageProps> = ({
  initialCategory = 'All',
  onAddToCart,
  onSelectProduct,
  onSelectCategory,
  onBackHome,
  onNavigateSection,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedCategory(initialCategory || 'All');
  }, [initialCategory]);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return COLLECTION_PRODUCTS;
    return COLLECTION_PRODUCTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const lgRemainder = (4 - (filteredProducts.length % 4)) % 4;
  const smOddRemainder = filteredProducts.length % 2 === 1;

  const handleQuickAdd = (e: React.MouseEvent, product: ProductItem) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedId(product.id);
    window.setTimeout(() => setAddedId(null), 900);
  };

  const handleCategorySelect = (category: string) => {
    if (onSelectCategory) {
      onSelectCategory(category);
      return;
    }
    setSelectedCategory(category);
  };

  const renderFilterLinks = (textClass: string) =>
    SHOP_FILTER_OPTIONS.map((option) => {
      const isActive = selectedCategory === option;
      const label = option === 'All' ? 'View All' : option;
      return (
        <button
          key={option}
          type="button"
          onClick={() => handleCategorySelect(option)}
          className={`font-rajdhani ${textClass} leading-none cursor-pointer transition-colors whitespace-nowrap ${
            isActive
              ? 'font-bold text-black underline underline-offset-4'
              : 'font-medium text-[#525252] hover:text-black'
          }`}
        >
          {label}
        </button>
      );
    });

  return (
    <div data-nav-surface="light" className="w-full bg-white text-black">
      {/* Light top clearance beneath sticky reactive Navbar */}
      <div data-nav-surface="light" className="h-[64px] w-full bg-white" />

      {/* Mobile Complete Collection Back Strip (Figma pg3) */}
      <div className="md:hidden w-full bg-white border-t border-black px-3 py-2 flex items-center gap-2.5">
        <button
          type="button"
          onClick={onBackHome}
          aria-label="Back to home"
          className="size-8 rounded-full border border-black bg-white hover:bg-[#fbe353] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-black" />
        </button>
        <p className="font-barlow font-black text-2xl uppercase tracking-[-0.5px] text-black leading-none truncate">
          Complete Collection
        </p>
      </div>

      {/* 1. SPECIALS Section (stays 2-column side-by-side on mobile & desktop) */}
      <section aria-label="Special editions" className="w-full">
        <div
          data-nav-surface="red"
          className="w-full h-[46px] sm:h-[68px] bg-[#ff5159] border-y border-black px-3 sm:px-[25px] flex items-center justify-between gap-4"
        >
          <h1 className="font-noka font-bold text-[26px] sm:text-[50px] lg:text-[58px] leading-none tracking-[-1px] sm:tracking-[-2px] text-white uppercase">
            SPECIALS
          </h1>
          <button
            type="button"
            onClick={onBackHome}
            className="hidden md:inline-flex items-center gap-2 font-rajdhani font-semibold text-sm sm:text-base text-white hover:text-[#ffde17] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to home</span>
          </button>
        </div>

        {/* 45px Top Marquee + 64px Navbar + 68px SPECIALS bar = 177px; panels fill remaining viewport on desktop */}
        <div className="w-full grid grid-cols-2 border-b border-black md:h-[calc(100vh-177px)] md:min-h-[460px]">
          {SPECIALS_ITEMS.map((item) => {
            const handleOpen = () => {
              if (item.id === 'kaali-peeli') {
                onSelectProduct('kaali-peeli');
              } else {
                onNavigateSection('collabs');
              }
            };

            return (
              <div
                key={item.id}
                onClick={handleOpen}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpen();
                  }
                }}
                aria-label={item.ariaLabel}
                className={`relative flex flex-col justify-between bg-white h-[238px] sm:h-[340px] md:h-full group cursor-pointer overflow-hidden ${item.borderClass ?? ''}`}
              >
                <div className={`relative flex-1 min-h-0 w-full overflow-hidden ${item.imageBg}`}>
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="size-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="border-t border-black px-2 sm:px-7 h-[46px] sm:h-[74px] bg-white flex items-center justify-between gap-2 sm:gap-4 shrink-0">
                  <div className="min-w-0">
                    <p className="hidden sm:block font-rajdhani font-semibold text-xs sm:text-[13px] text-black/60 leading-none">
                      {item.eyebrow}
                    </p>
                    <h2 className="font-barlow font-black text-[14px] sm:text-[30px] lg:text-[34px] uppercase tracking-tight text-black group-hover:text-[#ff5159] transition-colors leading-none sm:mt-1.5 truncate">
                      {item.title}
                    </h2>
                  </div>
                  <span className="font-rajdhani font-semibold text-[11px] sm:text-xl text-black shrink-0 leading-none">
                    {item.meta}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Red Marquee Ticker directly after SPECIALS */}
      <MarqueeTicker variant="red" className="-mt-[1px]" />

      {/* 2. Home-Style 4-Column Vehicle Category Ribbon & Artwork */}
      <section aria-label="Filter by vehicle category" className="w-full bg-white">
        <VehicleCategoryMobileGrid
          onSelectCategory={handleCategorySelect}
          activeCategory={selectedCategory}
        />
        <ScaledStage designWidth={1920} designHeight={658} className="hidden lg:block">
          <VehicleCategoryColumns
            onSelectCategory={handleCategorySelect}
            activeCategory={selectedCategory}
            ribbonPosition="bottom"
          />
        </ScaledStage>
      </section>

      {/* White Marquee Ticker after Category Strip */}
      <MarqueeTicker variant="white" className="-mt-[1px]" />

      {/* 3. Collection Title & Filter Row (Figma 474:6837) */}
      <section className="w-full">
        <CollectionSeriesHeader
          rightSlot={
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pb-1">
              {renderFilterLinks('text-sm sm:text-base')}
            </div>
          }
        />
      </section>

      {/* 4. 2-Column Mobile / 4-Column Desktop Bordered Product Catalog Grid */}
      <section
        aria-label="Vehicle catalog"
        className="w-full bg-black border-b border-black"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-[1px] bg-black">
          {filteredProducts.map((product) => (
            <CatalogProductCard
              key={product.id}
              product={product}
              isAdded={addedId === product.id}
              onSelectProduct={onSelectProduct}
              onQuickAdd={handleQuickAdd}
            />
          ))}

          {/* Trailing Filler Note so bordered grid always closes cleanly without blank holes */}
          {lgRemainder > 0 && (
            <div
              className={`hidden lg:flex bg-white p-8 flex-col justify-between ${COL_SPAN_BY_REMAINDER[lgRemainder]}`}
            >
              <p className="font-rajdhani font-semibold text-xs uppercase tracking-[2px] text-black/55">
                Materials and Origin
              </p>
              <div className="space-y-4 max-w-xl">
                <p className="font-outfit text-base sm:text-lg text-black/80 leading-relaxed">
                  Carved from solid steam beechwood, painted with non-toxic food-grade colors, and fitted with metal alloy axles. Designed and handmade in India.
                </p>
                <div className="flex items-center gap-6">
                  {selectedCategory !== 'All' && (
                    <button
                      type="button"
                      onClick={() => setSelectedCategory('All')}
                      className="font-rajdhani font-semibold text-sm uppercase underline underline-offset-4 text-black hover:text-[#ff5159] cursor-pointer"
                    >
                      Show all vehicles
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onNavigateSection('about')}
                    className="font-rajdhani font-semibold text-sm uppercase underline underline-offset-4 text-black hover:text-[#ff5159] cursor-pointer"
                  >
                    Read our story
                  </button>
                </div>
              </div>
            </div>
          )}

          {smOddRemainder && (
            <div className="flex lg:hidden bg-white p-3.5 sm:p-6 flex-col justify-between">
              <p className="font-rajdhani font-semibold text-[10px] sm:text-xs uppercase tracking-[1.5px] text-black/55">
                Materials and Origin
              </p>
              <div className="space-y-2 sm:space-y-3">
                <p className="font-outfit text-xs sm:text-sm text-black/80 leading-relaxed">
                  Solid steam beechwood, food-grade paint, and metal alloy axles. Handmade in India.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigateSection('about')}
                  className="font-rajdhani font-semibold text-xs uppercase underline underline-offset-4 text-black cursor-pointer"
                >
                  Read our story
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. White Marquee Ticker after Series 01 section before Footer */}
      <MarqueeTicker variant="white" className="-mt-[1px] -mb-[1px]" />
    </div>
  );
};
