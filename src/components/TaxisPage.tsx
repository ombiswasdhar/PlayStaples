import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  imgProduct43,
  imgProduct44,
  imgProductTaxi06,
  imgProductTaxi07,
  taxiAngleFrontThreeQuarter,
  taxiBoxClosed,
  taxiBoxUnfolded,
  taxiDetailRear,
  taxiMeterPhoto,
  taxiRackHandGif,
} from '../assets';
import { SPECIAL_EDITION_PRODUCT } from '../data/catalog';
import { useThemeConfig } from '../config/ThemeContext';
import type { ProductItem } from './CartDrawer';
import { CatalogProductCard } from './CatalogProductCard';
import {
  HeroTriptychCarousel,
  type HeroCarouselPanel,
} from './HeroTriptychCarousel';
import { MarqueeTicker } from './MarqueeTicker';

interface TaxisPageProps {
  onAddToCart: (product: ProductItem) => void;
  onSelectProduct: (productId: string) => void;
  onSelectCategory?: (category: string) => void;
  onBackHome: () => void;
  onOpenShopAll: () => void;
}

const HERO_CAROUSEL_PANELS: readonly HeroCarouselPanel[] = [
  {
    id: 'meter',
    src: taxiMeterPhoto,
    alt: 'Mechanical For Hire taxi flag meter on a Bombay Kaali-Peeli cab',
    imgClass: 'object-cover object-center',
    bgClass: 'bg-black',
  },
  {
    id: 'street-front',
    src: imgProductTaxi07,
    alt: 'Kaali-Peeli Bombay Taxi front three-quarter view on unfolded street box',
    imgClass: 'object-cover object-[50%_56%]',
    bgClass: 'bg-white',
  },
  {
    id: 'rack-motion',
    src: taxiRackHandGif,
    alt: 'Detachable neodymium magnetic luggage carrier lifting off wooden taxi',
    imgClass: 'object-cover object-[56%_64%]',
    bgClass: 'bg-white',
  },
  {
    id: 'street-rear',
    src: imgProductTaxi06,
    alt: 'Kaali-Peeli Bombay Taxi rear three-quarter view on unfolded road packaging',
    imgClass: 'object-cover object-[50%_54%]',
    bgClass: 'bg-white',
  },
  {
    id: 'editorial-spread',
    src: imgProduct43,
    alt: 'Kaali-Peeli Bombay Taxi resting on a yellow magazine spread',
    imgClass: 'object-cover object-[48%_52%]',
    bgClass: 'bg-white',
  },
  {
    id: 'unfolded-box',
    src: taxiBoxUnfolded,
    alt: 'Flat opened Bombay street carton showing Marine Drive skyline and road',
    imgClass: 'object-cover object-[50%_55%]',
    bgClass: 'bg-white',
  },
  {
    id: 'studio-profile',
    src: taxiAngleFrontThreeQuarter,
    alt: 'Kaali-Peeli Bombay Taxi studio front three-quarter angle',
    imgClass: 'object-contain p-10',
    bgClass: 'bg-white',
  },
  {
    id: 'editorial-ramp',
    src: imgProduct44,
    alt: 'Kaali-Peeli wooden taxi climbing across open magazine pages',
    imgClass: 'object-cover object-[52%_50%]',
    bgClass: 'bg-white',
  },
  {
    id: 'rear-detail',
    src: taxiDetailRear,
    alt: 'Close-up of wooden Kaali-Peeli rear fender, tail lights, and roof rack',
    imgClass: 'object-cover object-[56%_58%]',
    bgClass: 'bg-white',
  },
  {
    id: 'collector-box',
    src: taxiBoxClosed,
    alt: 'Special Edition Kaali-Peeli Bombay Taxi printed collector box',
    imgClass: 'object-cover object-[50%_52%]',
    bgClass: 'bg-white',
  },
];

/**
 * Taxis of the World page with a product-page-style auto-animated multi-panel hero carousel,
 * justified collection narrative on the left, and the Kaali-Peeli product card aligned on the right.
 */
export const TaxisPage: React.FC<TaxisPageProps> = ({
  onAddToCart,
  onSelectProduct,
  onBackHome,
  onOpenShopAll,
}) => {
  const { taxisPage } = useThemeConfig();
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleQuickAdd = (e: React.MouseEvent, _product: ProductItem) => {
    e.stopPropagation();
    onAddToCart(SPECIAL_EDITION_PRODUCT);
    setAddedId(SPECIAL_EDITION_PRODUCT.id);
    window.setTimeout(() => setAddedId(null), 900);
  };

  const cardProduct: ProductItem = {
    ...SPECIAL_EDITION_PRODUCT,
    name: 'Kaali-Peeli',
  };

  return (
    <div data-nav-surface="light" className="w-full bg-white text-black">
      {/* 1. Product-Page Style 3-Panel Auto-Animated Hero Carousel + Red Marquee */}
      <HeroTriptychCarousel
        panels={HERO_CAROUSEL_PANELS}
        ariaLabel="Taxis of the World auto-animated hero gallery"
        onBackHome={onBackHome}
      />

      {/* 2. Collection Header Bar matching PlayStaples sub-page system */}
      <header className="w-full bg-white border-b border-black px-4 sm:px-6 lg:px-[25px] py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center justify-between sm:hidden">
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Back to Home"
            className="inline-flex items-center gap-1.5 font-barlow font-bold text-xs tracking-[1.6px] uppercase text-black hover:text-[#ff5159] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
          <button
            type="button"
            onClick={onOpenShopAll}
            className="font-rajdhani font-medium text-sm text-black underline underline-offset-4 hover:text-[#ff5159] transition-colors cursor-pointer"
          >
            Shop all
          </button>
        </div>

        <div className="flex items-center gap-3.5 sm:gap-5 min-w-0">
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Back to Home"
            className="hidden sm:flex size-[56px] rounded-full border border-black bg-white hover:bg-[#fbe353] items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 text-black" />
          </button>

          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-4 sm:gap-x-6 gap-y-1">
              <p className="font-rajdhani font-medium text-lg sm:text-[26px] leading-none tracking-[-0.5px] text-black">
                {taxisPage.eyebrow}
              </p>
              <p className="font-barlow font-semibold text-[11px] sm:text-[14px] tracking-[3.5px] text-[#7a7a6e] uppercase">
                {taxisPage.subtitle}
              </p>
            </div>
            <h1 className="font-barlow font-black text-2xl sm:text-[38px] lg:text-[46px] leading-[1.04] text-black uppercase mt-1">
              {taxisPage.title}
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenShopAll}
          className="hidden sm:block font-rajdhani font-medium text-sm sm:text-base text-black underline underline-offset-4 hover:text-[#ff5159] transition-colors shrink-0 self-end pb-1 cursor-pointer"
        >
          Shop all
        </button>
      </header>

      {/* 3. Aligned 2-Column Editorial Narrative (Justified) + Right-Hand Product Card */}
      <section
        aria-label="Collection story and product"
        className="w-full bg-black border-b border-black"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[1px] bg-black items-stretch">
          {/* Left Side: Justified Collection Paragraphs + Bottom Spec Strip aligned to card footer */}
          <div className="lg:col-span-8 bg-white flex flex-col justify-between">
            <div className="flex-1 px-5 sm:px-8 lg:px-12 xl:px-14 py-8 sm:py-10 lg:py-12 flex flex-col justify-center">
              <div className="space-y-5 font-outfit text-[15.5px] sm:text-[17px] leading-[1.72] text-black/85 text-justify hyphens-auto">
                {taxisPage.lead && (
                  <p className="font-medium text-black">{taxisPage.lead}</p>
                )}
                {taxisPage.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Bottom bar height matched cleanly to CatalogProductCard's 84px title bar */}
            <div className="border-t border-black bg-white px-5 sm:px-8 lg:px-12 xl:px-14 min-h-[72px] sm:h-[84px] py-3 flex flex-wrap items-center justify-between gap-4">
              <span className="font-rajdhani font-semibold text-xs sm:text-sm uppercase tracking-[1.6px] text-black/70">
                Steam beechwood, alloy chassis, neodymium carrier
              </span>
              <button
                type="button"
                onClick={() => onSelectProduct('kaali-peeli')}
                className="font-rajdhani font-semibold text-sm uppercase tracking-[1.4px] text-black underline underline-offset-4 hover:text-[#ff5159] transition-colors cursor-pointer"
              >
                Inspect full product
              </button>
            </div>
          </div>

          {/* Right Side: Kaali-Peeli Product Card aligned flush with left prose column */}
          <div className="lg:col-span-4 bg-white flex flex-col [&>div]:flex-1">
            <CatalogProductCard
              product={cardProduct}
              isAdded={addedId === SPECIAL_EDITION_PRODUCT.id}
              onSelectProduct={onSelectProduct}
              onQuickAdd={handleQuickAdd}
            />
          </div>
        </div>
      </section>

      {/* Bottom Red Marquee Ticker above Footer */}
      <MarqueeTicker variant="red" className="-mt-[1px] -mb-[1px]" />
    </div>
  );
};
