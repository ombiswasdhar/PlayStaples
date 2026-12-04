import React, { useMemo, useState } from 'react';
import {
  LOAM_ARTISTS,
  LOAM_PRODUCTS,
  type LoamArtistId,
  type LoamProductItem,
} from '../data/loamCollection';
import { useThemeConfig } from '../config/ThemeContext';
import type { ProductItem } from './CartDrawer';
import { CatalogProductCard } from './CatalogProductCard';
import {
  HeroTriptychCarousel,
  type HeroCarouselPanel,
} from './HeroTriptychCarousel';
import { MarqueeTicker } from './MarqueeTicker';

interface LoamPageProps {
  onAddToCart: (product: ProductItem) => void;
  onSelectProduct: (productId: string) => void;
  onBackHome: () => void;
  onOpenShopAll: () => void;
}

const ARTIST_FILTERS: readonly LoamArtistId[] = [
  'All',
  'Ansh Kumar',
  'Mona Sharma',
  'Sanatan Vatsayan',
  'Vinayak Sarwankar',
] as const;

const COL_SPAN_BY_REMAINDER: Record<number, string> = {
  1: 'lg:col-span-1',
  2: 'lg:col-span-2',
  3: 'lg:col-span-3',
};

const HERO_CAROUSEL_ITEMS: readonly LoamProductItem[] = [
  LOAM_PRODUCTS[0],  // Ansh 01
  LOAM_PRODUCTS[4],  // Mona 01
  LOAM_PRODUCTS[8],  // Sanatan 01
  LOAM_PRODUCTS[12], // Vinayak 01
  LOAM_PRODUCTS[2],  // Ansh 03
  LOAM_PRODUCTS[5],  // Mona 02
  LOAM_PRODUCTS[9],  // Sanatan 02
  LOAM_PRODUCTS[14], // Vinayak 03
  LOAM_PRODUCTS[3],  // Ansh 04
  LOAM_PRODUCTS[6],  // Mona 03
  LOAM_PRODUCTS[10], // Sanatan 03
  LOAM_PRODUCTS[15], // Vinayak 04
];

const HERO_PANELS: readonly HeroCarouselPanel[] = HERO_CAROUSEL_ITEMS.map(
  (item) => ({
    id: item.id,
    src: item.image,
    alt: `${item.editionLabel}, hand-painted wooden vehicle for LOAM at Method Art`,
    imgClass: 'object-cover object-center',
    bgClass: 'bg-[#dde2e5]',
  }),
);

/**
 * LOAM x Play Staples collaboration page combining the auto-animated hero carousel
 * with the Shop All "The Collections" header and justified exhibition descriptions.
 */
export const LoamPage: React.FC<LoamPageProps> = ({
  onAddToCart,
  onSelectProduct,
  onBackHome,
  onOpenShopAll,
}) => {
  const { loamPage } = useThemeConfig();
  const [selectedArtist, setSelectedArtist] = useState<LoamArtistId>('All');
  const [addedId, setAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    if (selectedArtist === 'All') return LOAM_PRODUCTS;
    return LOAM_PRODUCTS.filter((item) => item.artist === selectedArtist);
  }, [selectedArtist]);

  const activeArtistBio = LOAM_ARTISTS.find((a) => a.name === selectedArtist);

  const lgRemainder = (4 - (filteredProducts.length % 4)) % 4;
  const smOddRemainder = filteredProducts.length % 2 === 1;

  const toCardDisplayProduct = (item: LoamProductItem): ProductItem => ({
    ...item,
    name: `${item.artist}\n${item.cardTitle}`,
  });

  const handleQuickAdd = (e: React.MouseEvent, item: ProductItem) => {
    e.stopPropagation();
    const original = LOAM_PRODUCTS.find((p) => p.id === item.id) ?? item;
    onAddToCart(original);
    setAddedId(original.id);
    window.setTimeout(() => setAddedId(null), 900);
  };

  return (
    <div data-nav-surface="light" className="w-full bg-white text-black">
      {/* 1. Product-Page Style 3-Panel Auto-Animated Hero Carousel + Red Marquee */}
      <HeroTriptychCarousel
        panels={HERO_PANELS}
        ariaLabel="LOAM x Play Staples auto-animated hero carousel"
        onBackHome={onBackHome}
        onPanelClick={(panel) => onSelectProduct(panel.id)}
        reserveNavbarOnMobile
      />

      {/* 2. Header matching Shop All Page's "The Collections" Section Header */}
      <header className="w-full bg-white px-5 sm:px-[28px] py-3.5 flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-black">
        <div>
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <p className="font-rajdhani font-medium text-xl sm:text-[28px] leading-none tracking-[-0.5px] text-black">
              {loamPage.eyebrow}
            </p>
            <p className="font-barlow font-semibold text-xs sm:text-[14px] tracking-[3.5px] text-[#7a7a6e]">
              {loamPage.subtitle}
            </p>
          </div>
          <h1 className="font-barlow font-black text-2xl sm:text-[38px] lg:text-[46px] leading-[1.05] text-black uppercase mt-1">
            {loamPage.title}
          </h1>
        </div>

        {/* Artist Filter Strip matching Shop All header rightSlot */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pb-1">
          {ARTIST_FILTERS.map((artist) => {
            const isActive = selectedArtist === artist;
            const label = artist === 'All' ? 'View All' : artist;
            return (
              <button
                key={artist}
                type="button"
                onClick={() => setSelectedArtist(artist)}
                className={`font-rajdhani text-sm sm:text-base leading-none cursor-pointer transition-colors whitespace-nowrap ${
                  isActive
                    ? 'font-bold text-black underline underline-offset-4'
                    : 'font-medium text-[#525252] hover:text-black'
                }`}
              >
                {label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={onOpenShopAll}
            className="font-rajdhani font-medium text-sm sm:text-base leading-none text-[#525252] hover:text-[#ff5159] transition-colors cursor-pointer whitespace-nowrap"
          >
            Shop all
          </button>
        </div>
      </header>

      {/* 3. Full-Width Justified Collection Descriptions */}
      <section
        aria-label="Collaboration story"
        className="w-full bg-white border-b border-black"
      >
        <div className="px-5 sm:px-[28px] py-8 sm:py-10 lg:py-12">
          <div className="w-full space-y-5 font-outfit text-[15.5px] sm:text-[17px] leading-[1.72] text-black/85 text-justify hyphens-auto">
            {loamPage.leadQuestion && <p>{loamPage.leadQuestion}</p>}
            {loamPage.storyParagraphs.map((paragraph, pIdx) => (
              <p key={pIdx}>{paragraph}</p>
            ))}
            <p>
              {activeArtistBio ? (
                <>
                  <strong className="font-semibold text-black">
                    {activeArtistBio.name} ({activeArtistBio.city}):
                  </strong>{' '}
                  {activeArtistBio.bio}
                </>
              ) : (
                <>
                  <strong className="font-semibold text-black">
                    Featured artists:
                  </strong>{' '}
                  Ansh Kumar, Mona Sharma, Sanatan Vatsayan, Vinayak Sarwankar.
                </>
              )}
            </p>
          </div>
        </div>
      </section>

      {/* 4. All LOAM x Play Staples 1/1 Works Grid */}
      {filteredProducts.length > 0 && (
        <section
          aria-label="All LOAM x Play Staples artist vehicles"
          className="w-full bg-black border-b border-black"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-[1px] bg-black">
            {filteredProducts.map((item) => (
              <CatalogProductCard
                key={item.id}
                product={toCardDisplayProduct(item)}
                isAdded={addedId === item.id}
                onSelectProduct={onSelectProduct}
                onQuickAdd={handleQuickAdd}
                compactTitle
                subtitle="LOAM, Method Art"
              />
            ))}

            {/* Balanced closing workshop cell on 4-column desktop */}
            {lgRemainder > 0 && (
              <div
                className={`hidden lg:flex bg-white p-8 flex-col justify-between ${COL_SPAN_BY_REMAINDER[lgRemainder]}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="font-rajdhani font-semibold text-xs uppercase tracking-[2px] text-black/55">
                    Exhibition Notes
                  </p>
                  <span className="font-rajdhani font-semibold text-xs text-black/55">
                    {filteredProducts.length} works
                  </span>
                </div>

                <div className="space-y-4 max-w-md">
                  <p className="font-outfit text-sm sm:text-base text-black/80 leading-relaxed">
                    {loamPage.exhibitionNote}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    {ARTIST_FILTERS.filter((a) => a !== selectedArtist).map(
                      (artist) => (
                        <button
                          key={artist}
                          type="button"
                          onClick={() => setSelectedArtist(artist)}
                          className="font-rajdhani font-semibold text-sm uppercase underline underline-offset-4 text-black hover:text-[#ff5159] transition-colors cursor-pointer"
                        >
                          {artist === 'All' ? 'All artists' : artist}
                        </button>
                      ),
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Balanced closing cell on 2-column mobile & tablet viewports */}
            {smOddRemainder && (
              <div className="flex lg:hidden bg-white p-3.5 sm:p-6 flex-col justify-between">
                <p className="font-rajdhani font-semibold text-xs uppercase tracking-[2px] text-black/55">
                  Exhibition Notes
                </p>
                <div className="space-y-4">
                  <p className="font-outfit text-sm text-black/80 leading-relaxed">
                    One-of-one hand-painted wooden collectibles shown with LOAM
                    at Method Art, New Delhi.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedArtist('All')}
                    className="font-rajdhani font-semibold text-xs uppercase underline underline-offset-4 text-black hover:text-[#ff5159] cursor-pointer"
                  >
                    Show all 18 works
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Bottom Red Marquee Ticker above Footer */}
      <MarqueeTicker variant="red" className="-mt-[1px] -mb-[1px]" />
    </div>
  );
};
