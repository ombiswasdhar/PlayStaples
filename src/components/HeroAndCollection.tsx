import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import {
  heroCarClean,
  img111486B444A77Abcf3B54F2D0228Bdee1,
  img2181,
  img2201,
  img2211,
  img48107979052C9E92Fb4316Fe55114E644,
  imgArrowRight,
  imgBc103Ef128796A6B33078C4952Be09Bb1,
  imgEllipse108,
  imgEllipse109,
  imgFrame5442,
  imgRectangle435,
  imgVector17,
} from '../assets';
import { CATEGORY_SUBTITLES, COLLECTION_PRODUCTS } from '../data/catalog';
import { useThemeConfig } from '../config/ThemeContext';
import { useIsDesktop } from '../lib/useMediaQuery';
import { MarqueeTicker } from './MarqueeTicker';
import { ScaledStage } from './ScaledStage';
import { CatalogProductCard } from './CatalogProductCard';
import type { ProductItem } from './CartDrawer';

interface HeroAndCollectionProps {
  onAddToCart: (product: ProductItem) => void;
  onOpenViewAll: () => void;
  onSelectProduct?: (productId: string) => void;
}

export const HeroAndCollection: React.FC<HeroAndCollectionProps> = ({
  onAddToCart,
  onOpenViewAll,
  onSelectProduct,
}) => {
  const isDesktop = useIsDesktop();
  const { hero } = useThemeConfig();
  const carouselRef = useRef<HTMLDivElement>(null);
  const mobileCarouselRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [heroAccent, setHeroAccent] = useState<'yellow' | 'black'>(
    hero.defaultAccent,
  );
  const [addedId, setAddedId] = useState<string | null>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothHeroScroll = useSpring(heroScroll, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });
  const triptychY = useTransform(smoothHeroScroll, [0, 1], [0, 150]);
  const contoursY = useTransform(smoothHeroScroll, [0, 1], [0, 90]);
  const headlineY = useTransform(smoothHeroScroll, [0, 1], [0, 210]);
  const taxiY = useTransform(smoothHeroScroll, [0, 1], [0, -140]);

  const handleAdd = (product: ProductItem) => {
    onAddToCart(product);
    setAddedId(product.id);
    window.setTimeout(() => setAddedId(null), 900);
  };

  const scrollCarousel = (dir: -1 | 1) => {
    const el = isDesktop ? carouselRef.current : mobileCarouselRef.current;
    if (!el) return;
    const step = isDesktop ? 455 : Math.max(190, Math.round(el.clientWidth * 0.5));
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    if (dir === -1 && el.scrollLeft <= 4) {
      el.scrollTo({ left: maxScroll, behavior: 'smooth' });
      return;
    }
    if (dir === 1 && el.scrollLeft >= maxScroll - 4) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
      return;
    }
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  if (!isDesktop) {
    return (
      <div className="w-full bg-white overflow-x-clip">
        {/* Mobile & Tablet Hero matching Figma pg1 (3-panel triptych + overlaid car + tilted specs overlap) */}
        <section
          ref={heroRef}
          id="hero"
          data-nav-surface="hero"
          className="relative w-full h-[300px] sm:h-[400px] md:h-[470px] overflow-hidden"
          style={{
            backgroundImage:
              'linear-gradient(59deg, rgb(0, 0, 0) 36%, rgb(90, 90, 90) 136%)',
          }}
        >
          {/* 3-Panel Studio Photography Triptych */}
          <div
            aria-hidden="true"
            className="absolute inset-0 grid grid-cols-3 pointer-events-none"
          >
            <img
              src={img2181}
              alt=""
              className="size-full object-cover border-r border-black/80"
            />
            <img
              src={img2201}
              alt=""
              className="size-full object-cover border-r border-black/80"
            />
            <img src={img2211} alt="" className="size-full object-cover" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black/35"
          />

          {/* Centered KAALI PEELI Typography + Tilted Wooden Taxi */}
          <div className="relative z-10 size-full flex items-center justify-center pt-12 sm:pt-10 pb-8 px-2">
            <h1 className="font-barlow font-black text-[68px] sm:text-[120px] md:text-[152px] leading-none tracking-[-2px] sm:tracking-[-4px] uppercase select-none drop-shadow-[-5px_6px_4px_rgba(0,0,0,0.35)] whitespace-nowrap">
              <span
                className={`transition-colors duration-200 ${
                  heroAccent === 'black' ? 'text-[#fbe353]' : 'text-white'
                }`}
              >
                {hero.headlineFirst.trim()}{' '}
              </span>
              <span className="inline-block w-[34px] sm:w-[70px] md:w-[90px]" aria-hidden="true" />
              <span
                className={`transition-colors duration-200 ${
                  heroAccent === 'yellow' ? 'text-[#fbe353]' : 'text-white'
                }`}
              >
                {hero.headlineSecond.trim()}
              </span>
            </h1>

            <button
              type="button"
              onClick={() => onSelectProduct?.(hero.carProductId)}
              title="View Kaali-Peeli Bombay Taxi"
              className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-[42%] w-[150px] sm:w-[225px] md:w-[270px] aspect-[652/464] -rotate-[16deg] transition-transform duration-300 active:scale-95 hover:scale-[1.04] cursor-pointer z-20"
            >
              <img
                alt="Kaali Peeli handcrafted wooden taxi"
                className="size-full object-contain drop-shadow-[-8px_12px_12px_rgba(0,0,0,0.48)]"
                src={heroCarClean}
              />
            </button>

            {/* Bottom-right Interactive Accent Dots */}
            <div className="absolute right-3 sm:right-6 bottom-11 sm:bottom-14 z-20 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setHeroAccent('yellow')}
                aria-label="Yellow accent theme"
                className={`size-5 sm:size-7 rounded-full cursor-pointer transition-transform ${
                  heroAccent === 'yellow' ? 'ring-2 ring-white/90 scale-110' : 'opacity-85'
                }`}
              >
                <img alt="" className="block size-full" src={imgEllipse108} />
              </button>
              <button
                type="button"
                onClick={() => setHeroAccent('black')}
                aria-label="Black accent theme"
                className={`size-5 sm:size-7 rounded-full cursor-pointer transition-transform ${
                  heroAccent === 'black' ? 'ring-2 ring-[#fbe353] scale-110' : 'opacity-85'
                }`}
              >
                <img alt="" className="block size-full" src={imgEllipse109} />
              </button>
            </div>
          </div>
        </section>

        {/* Tilted 3.27deg Specs Bar + MarqueeTicker overlapping the red Collection header */}
        <div className="relative z-20 -mx-5 -mt-5 sm:-mt-8 rotate-[3.27deg]">
          <div
            data-nav-surface="light"
            className="w-full bg-white border-y border-black grid grid-cols-3 h-[42px] sm:h-[54px] overflow-hidden"
          >
            {/* Cell 1: Material + Hardwood swatch */}
            <div className="border-r border-black flex items-stretch h-full min-w-0 min-h-0 overflow-hidden">
              <div className="flex-1 flex flex-col min-w-0 min-h-0">
                <div className="h-[15px] sm:h-[19px] shrink-0 border-b border-black flex items-center justify-center">
                  <p className="font-noka font-bold text-[8px] sm:text-[11px] tracking-[0.4px] text-black leading-none">
                    Material
                  </p>
                </div>
                <div className="flex-1 min-h-0 flex items-center justify-center px-1">
                  <p className="font-rajdhani font-medium text-[12px] sm:text-lg text-black leading-none whitespace-nowrap">
                    Hardwood
                  </p>
                </div>
              </div>
              <div className="relative w-[36px] sm:w-[54px] h-full shrink-0 border-l border-black overflow-hidden">
                <img
                  alt="Hardwood swatch"
                  className="absolute inset-0 size-full object-cover"
                  src={imgBc103Ef128796A6B33078C4952Be09Bb1}
                />
              </div>
            </div>

            {/* Cell 2: Origin INDIA + Flag */}
            <div className="border-r border-black flex items-stretch h-full min-w-0 min-h-0 overflow-hidden">
              <div className="flex-1 flex flex-col min-w-0 min-h-0">
                <div className="h-[15px] sm:h-[19px] shrink-0 border-b border-black flex items-center justify-center">
                  <p className="font-noka font-bold text-[8px] sm:text-[11px] tracking-[1px] text-black leading-none">
                    Origin
                  </p>
                </div>
                <div className="flex-1 min-h-0 flex items-center justify-center px-1">
                  <p className="font-rajdhani font-medium text-[12px] sm:text-lg text-black leading-none whitespace-nowrap">
                    INDIA
                  </p>
                </div>
              </div>
              <div className="relative w-[28px] sm:w-[44px] h-full shrink-0 border-l border-black overflow-hidden">
                <img
                  alt="India flag"
                  className="absolute inset-0 size-full object-cover"
                  src={img111486B444A77Abcf3B54F2D0228Bdee1}
                />
              </div>
            </div>

            {/* Cell 3: Series */}
            <div className="flex flex-col h-full min-w-0 min-h-0 overflow-hidden">
              <div className="h-[15px] sm:h-[19px] shrink-0 border-b border-black flex items-center justify-center">
                <p className="font-noka font-light text-[8px] sm:text-[11px] tracking-[1.2px] text-black leading-none">
                  Series
                </p>
              </div>
              <div className="flex-1 min-h-0 flex items-center justify-center px-1">
                <p className="font-barlow font-bold text-[11px] sm:text-base text-black leading-none whitespace-nowrap">
                  01 Terrain
                </p>
              </div>
            </div>
          </div>

          <MarqueeTicker variant="tilted" className="-mt-[1px]" />
        </div>

        {/* Mobile & Tablet Collection Section (Figma 2-up horizontal product strip tucked under tilted bar) */}
        <section
          id="collection"
          className="group/collection relative w-full bg-[#ff5159] -mt-6 sm:-mt-8 pt-7 sm:pt-10"
        >
          <div
            data-nav-surface="red"
            className="w-full px-3 sm:px-6 pt-1 pb-2.5 sm:pb-3.5 flex items-end justify-between gap-3"
          >
            <img
              alt="COLLECTION"
              src={imgVector17}
              className="h-[34px] sm:h-[54px] w-auto object-contain select-none pointer-events-none"
            />

            <button
              type="button"
              onClick={onOpenViewAll}
              className="inline-flex items-center gap-1.5 font-rajdhani font-medium text-[15px] sm:text-xl text-white hover:text-[#fbe353] transition-colors cursor-pointer whitespace-nowrap pb-0.5"
            >
              <span>{hero.viewAllLabel}</span>
              <img alt="" className="size-3.5 sm:size-4" src={imgArrowRight} />
            </button>
          </div>

          <div className="relative w-full">
            <div
              ref={mobileCarouselRef}
              data-nav-surface="light"
              className="w-full overflow-x-auto no-scrollbar bg-black border-y border-black"
            >
              <div className="flex gap-[1px] w-max bg-black">
                {COLLECTION_PRODUCTS.map((product) => (
                  <div
                    key={product.id}
                    className="w-[48.5vw] max-w-[235px] sm:w-[275px] sm:max-w-[275px] shrink-0 bg-white"
                  >
                    <CatalogProductCard
                      product={product}
                      isAdded={addedId === product.id}
                      onSelectProduct={(id) => onSelectProduct?.(id)}
                      onQuickAdd={(e, prod) => {
                        e.stopPropagation();
                        handleAdd(prod);
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => scrollCarousel(-1)}
              aria-label="Scroll collection left"
              className="absolute top-0 bottom-[44px] sm:bottom-[78px] left-0 z-20 w-9 sm:w-12 bg-gradient-to-r from-black/26 via-black/10 to-transparent hover:from-black/42 hover:via-black/16 text-white flex items-center justify-center transition-opacity duration-200 cursor-pointer opacity-75 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:pointer-events-none [@media(hover:hover)]:group-hover/collection:opacity-100 [@media(hover:hover)]:group-hover/collection:pointer-events-auto focus-visible:opacity-100 focus-visible:pointer-events-auto"
            >
              <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7 drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={() => scrollCarousel(1)}
              aria-label="Scroll collection right"
              className="absolute top-0 bottom-[44px] sm:bottom-[78px] right-0 z-20 w-9 sm:w-12 bg-gradient-to-l from-black/26 via-black/10 to-transparent hover:from-black/42 hover:via-black/16 text-white flex items-center justify-center transition-opacity duration-200 cursor-pointer opacity-75 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:pointer-events-none [@media(hover:hover)]:group-hover/collection:opacity-100 [@media(hover:hover)]:group-hover/collection:pointer-events-auto focus-visible:opacity-100 focus-visible:pointer-events-auto"
            >
              <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7 drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]" strokeWidth={1.75} />
            </button>
          </div>

          <MarqueeTicker variant="red" className="-mt-[1px]" />
        </section>
      </div>
    );
  }

  return (
    <ScaledStage designWidth={1920} designHeight={1774}>
      <div className="relative w-[1920px] h-[1774px] bg-white overflow-hidden">
        {/* HERO SECTION (474:5581) */}
        <section
          ref={heroRef}
          id="hero"
          data-nav-surface="hero"
          className="absolute h-[1120px] left-0 top-0 w-[1920px] overflow-hidden"
        >
          <div
            className="absolute h-[1120px] left-[-23px] overflow-clip top-[-2px] w-[1966px]"
            style={{
              backgroundImage:
                'linear-gradient(59.02866445361968deg, rgb(0, 0, 0) 36.729%, rgb(102, 102, 102) 136.29%)',
            }}
          >
            {/* Multiplied contour background */}
            <motion.div
              style={{ y: contoursY }}
              className="absolute inset-0 pointer-events-none"
            >
              <div className="absolute flex items-center justify-center left-[-190px] mix-blend-multiply size-[1300px] top-[-297px]">
                <div className="-scale-y-100 flex-none rotate-180">
                  <div className="relative size-[1300px]">
                    <img
                      alt=""
                      className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                      src={img48107979052C9E92Fb4316Fe55114E644}
                    />
                  </div>
                </div>
              </div>
              <div className="absolute flex h-[977px] items-center justify-center left-[658px] mix-blend-multiply top-[-3px] w-[1300px]">
                <div className="-scale-y-100 flex-none">
                  <div className="h-[977px] relative w-[1300px]">
                    <div className="absolute inset-0 opacity-65 overflow-hidden pointer-events-none">
                      <img
                        alt=""
                        className="absolute h-[133.06%] left-0 max-w-none top-0 w-full"
                        src={img48107979052C9E92Fb4316Fe55114E644}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 3 Triptych Panels (218 1, 220 1, 221 1) */}
            <motion.div
              style={{ y: triptychY }}
              className="absolute left-[-40px] top-[-60px] h-[1220px] w-[2600px] pointer-events-none"
            >
              <div className="absolute border-[1.349px] border-black border-solid h-[1200px] left-[863.2px] top-0 w-[863.226px] overflow-hidden">
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-cover pointer-events-none size-full scale-[1.06]"
                  src={img2201}
                />
              </div>
              <div className="absolute border-[1.349px] border-black border-solid h-[1200px] left-0 top-0 w-[863.226px] overflow-hidden">
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-cover pointer-events-none size-full scale-[1.06]"
                  src={img2181}
                />
              </div>
              <div className="absolute border-[1.349px] border-black border-solid h-[1200px] left-[1726.91px] top-0 w-[862.687px] overflow-hidden">
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-cover pointer-events-none size-full scale-[1.06]"
                  src={img2211}
                />
              </div>
            </motion.div>

            {/* KAALI - PEELI Giant Typography */}
            <motion.h1
              style={{ y: headlineY }}
              className="absolute font-barlow font-black leading-[0] left-[calc(50%-906px)] text-[354.344px] text-left [text-shadow:-15px_14px_4px_rgba(0,0,0,0.25)] top-[287px] tracking-[-8.8586px] uppercase whitespace-pre select-none"
            >
              <span
                className={`leading-[354.344px] transition-colors duration-300 ${
                  heroAccent === 'black' ? 'text-[#fbe353]' : 'text-white'
                }`}
              >
                {hero.headlineFirst}
              </span>
              <span
                className={`leading-[354.344px] transition-colors duration-300 ${
                  heroAccent === 'yellow' ? 'text-[#fbe353]' : 'text-white'
                }`}
              >
                {hero.headlineSecond}
              </span>
            </motion.h1>

            {/* Tilted Hero Wooden Taxi (19 1) */}
            <motion.div
              style={{ y: taxiY }}
              className="absolute left-[595px] top-[151px] h-[667.071px] w-[775.366px]"
            >
              <button
                type="button"
                onClick={() => onSelectProduct?.(hero.carProductId)}
                title="View Kaali-Peeli Bombay Taxi"
                className="flex size-full items-center justify-center cursor-pointer group"
              >
                <div className="flex-none rotate-[-21.02deg] transition-transform duration-300 group-hover:scale-[1.03]">
                  <div className="h-[464px] relative w-[652px] flex items-center justify-center">
                    <img
                      alt="Kaali Peeli handcrafted wooden taxi"
                      className="size-full object-contain drop-shadow-[-16px_20px_18px_rgba(0,0,0,0.45)]"
                      src={heroCarClean}
                    />
                  </div>
                </div>
              </button>
            </motion.div>

            {/* Interactive Yellow & Black Accent Dots */}
            <button
              type="button"
              onClick={() => setHeroAccent('yellow')}
              aria-label="Yellow accent theme"
              className={`absolute left-[1744px] size-[58px] top-[619px] rounded-full cursor-pointer transition-transform hover:scale-110 ${
                heroAccent === 'yellow' ? 'ring-2 ring-white/80' : 'opacity-85'
              }`}
            >
              <img alt="" className="block size-full" src={imgEllipse108} />
            </button>
            <button
              type="button"
              onClick={() => setHeroAccent('black')}
              aria-label="Black accent theme"
              className={`absolute left-[1823px] size-[58px] top-[619px] rounded-full cursor-pointer transition-transform hover:scale-110 ${
                heroAccent === 'black' ? 'ring-2 ring-[#fbe353]' : 'opacity-85'
              }`}
            >
              <img alt="" className="block size-full" src={imgEllipse109} />
            </button>
          </div>
        </section>

        {/* COLLECTION SECTION (474:5648, placed at y = 906 inside stage) */}
        <section
          id="collection"
          className="group/collection absolute h-[869px] left-0 top-[906px] w-[1920px]"
        >
          {/* Red Collection Header Background (Rectangle 435) */}
          <div
            data-nav-surface="red"
            className="absolute h-[687px] left-0 top-[137px] w-[1926px]"
          >
            <img alt="" className="block size-full" src={imgRectangle435} />
          </div>

          {/* COLLECTION Brush Graphic (Vector 17) */}
          <div className="absolute h-[105.5px] left-[20.22px] top-[178px] w-[504.377px] pointer-events-none">
            <div className="absolute inset-[0_0_-7.58%_-3.37%]">
              <img
                alt="COLLECTION"
                className="block max-w-none size-full"
                height="113.5"
                src={imgVector17}
                width="521.377"
              />
            </div>
          </div>

          {/* Interactive View all -> Button */}
          <button
            type="button"
            onClick={onOpenViewAll}
            className="absolute left-[543px] top-[231px] flex items-center gap-3 cursor-pointer group z-20"
          >
            <span className="font-rajdhani font-medium leading-[67.664px] text-[45.109px] text-white group-hover:text-[#fbe353] transition-colors whitespace-nowrap">
              {hero.viewAllLabel}
            </span>
            <img
              alt=""
              className="size-[31px] transition-transform group-hover:translate-x-1.5"
              src={imgArrowRight}
            />
          </button>

          {/* Horizontal Scrollable 5-Card Strip (474:5652) + Hover Edge Arrows */}
          <div className="absolute left-0 top-[286px] w-[1920px] h-[538px] z-10">
            <div
              ref={carouselRef}
              data-nav-surface="light"
              className="size-full overflow-x-auto no-scrollbar"
            >
            <div className="relative flex h-[538px] w-max">
              {COLLECTION_PRODUCTS.map((product, idx) => {
                const isAdded = addedId === product.id;
                return (
                  <div
                    key={product.id}
                    onClick={() => onSelectProduct?.(product.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectProduct?.(product.id);
                      }
                    }}
                    className={`relative shrink-0 w-[455px] h-[538px] bg-white flex flex-col border-y-[1.5px] border-r-[1.5px] border-black border-solid cursor-pointer group ${
                      idx === 0 ? 'border-l-[1.5px]' : ''
                    }`}
                  >
                    {/* Card Image Box */}
                    <div className="relative border-b-[1.5px] border-black border-solid flex-1 w-full overflow-hidden bg-white">
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <img
                          alt={product.name}
                          className={`absolute ${product.imageClassName || 'inset-0 size-full object-cover'} transition-transform duration-300 group-hover:scale-105`}
                          src={product.image}
                        />
                      </div>

                      {/* Top metadata row: BESTSELLER + PS-KG-01 */}
                      <div className="absolute flex items-start justify-between left-[23.76px] top-[23.97px] w-[407.259px]">
                        <div className="border-[1.25px] border-black border-solid h-[20.668px] px-[7.92px] flex items-center bg-white">
                          <span className="font-barlow font-bold text-[9.822px] leading-[14.733px] tracking-[0.9822px] text-black uppercase whitespace-nowrap">
                            {product.badge}
                          </span>
                        </div>
                        <span className="font-barlow font-medium text-[9.505px] leading-[14.258px] tracking-[0.9505px] text-black uppercase whitespace-nowrap">
                          {product.sku}
                        </span>
                      </div>

                      {/* Bottom Category */}
                      <p className="absolute font-rajdhani font-semibold leading-[15.446px] left-[23.76px] text-[14px] text-black top-[421px] tracking-[3.0891px] uppercase whitespace-nowrap">
                        {CATEGORY_SUBTITLES[product.category] ?? 'SERIES 01'}
                      </p>

                      {/* Add to Cart Circle Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAdd(product);
                        }}
                        aria-label={`Add ${product.name} to cart`}
                        className="absolute right-[22px] bottom-[15px] size-[42px] cursor-pointer rounded-full transition-transform hover:scale-110 active:scale-95 z-10"
                      >
                        {isAdded ? (
                          <span className="flex items-center justify-center size-full rounded-full bg-[#fbe353] border-[1.25px] border-black">
                            <Check className="w-4 h-4 text-black" />
                          </span>
                        ) : (
                          <img
                            alt=""
                            className="block size-full"
                            src={imgFrame5442}
                          />
                        )}
                      </button>
                    </div>

                    {/* Card Name + Price Footer Box */}
                    <div className="bg-white h-[86px] w-full shrink-0 px-[25px] flex items-center justify-between">
                      <h3 className="font-barlow font-black leading-[52.452px] text-[52.452px] text-black tracking-[-1.3113px] uppercase whitespace-nowrap group-hover:text-[#ff5159] transition-colors">
                        {product.name}
                      </h3>
                      <span className="font-rajdhani font-medium text-[26.45px] leading-[39.674px] text-black">
                        {product.priceFormatted}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
            </div>

            <button
              type="button"
              onClick={() => scrollCarousel(-1)}
              aria-label="Scroll collection left"
              className="absolute inset-y-0 left-0 z-20 w-[86px] bg-gradient-to-r from-black/26 via-black/10 to-transparent hover:from-black/42 hover:via-black/16 backdrop-blur-[1.5px] text-white flex items-center justify-center opacity-0 pointer-events-none group-hover/collection:opacity-100 group-hover/collection:pointer-events-auto focus-visible:opacity-100 focus-visible:pointer-events-auto transition-opacity duration-200 cursor-pointer"
            >
              <ChevronLeft className="w-12 h-12 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={() => scrollCarousel(1)}
              aria-label="Scroll collection right"
              className="absolute inset-y-0 right-0 z-20 w-[86px] bg-gradient-to-l from-black/26 via-black/10 to-transparent hover:from-black/42 hover:via-black/16 backdrop-blur-[1.5px] text-white flex items-center justify-center opacity-0 pointer-events-none group-hover/collection:opacity-100 group-hover/collection:pointer-events-auto focus-visible:opacity-100 focus-visible:pointer-events-auto transition-opacity duration-200 cursor-pointer"
            >
              <ChevronRight className="w-12 h-12 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]" strokeWidth={1.75} />
            </button>
          </div>

          {/* Tilted 3.27deg Specs Bar + Live MarqueeTicker stacked flush (0px gap) */}
          <div className="absolute left-[-24px] top-[97.7px] w-[1968px] rotate-[3.27deg] z-20 flex flex-col items-center">
            <div
              data-nav-surface="light"
              className="bg-white border-y-[1.5px] border-black border-solid h-[84px] w-full flex items-stretch pointer-events-none"
            >
              {/* Cell 1: Material Hardwood */}
              <div className="w-[492px] shrink-0 border-r-[1.5px] border-black border-solid flex items-stretch">
                <div className="flex-1 flex flex-col">
                  <div className="h-[29px] border-b-[1.5px] border-black border-solid flex items-center justify-center">
                    <p className="font-noka font-bold leading-none text-[19.827px] text-black tracking-[0.4957px] whitespace-nowrap">
                      Material
                    </p>
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <p className="font-rajdhani font-light leading-none text-[41.545px] text-black tracking-[1.0386px] whitespace-nowrap">
                      Hardwood
                    </p>
                  </div>
                </div>
                <div className="w-[205px] shrink-0 border-l-[1.5px] border-black border-solid relative overflow-hidden flex items-center justify-center">
                  <div className="-rotate-90 flex-none w-[84px] h-[205px] relative overflow-hidden">
                    <img
                      alt="Hardwood swatch"
                      className="absolute h-full left-0 max-w-none top-0 w-[122.15%]"
                      src={imgBc103Ef128796A6B33078C4952Be09Bb1}
                    />
                  </div>
                </div>
              </div>

              {/* Cell 2: Origin INDIA */}
              <div className="w-[492px] shrink-0 border-r-[1.5px] border-black border-solid flex items-stretch">
                <div className="flex-1 flex flex-col">
                  <div className="h-[29px] border-b-[1.5px] border-black border-solid flex items-center justify-center">
                    <p className="font-noka font-bold leading-none text-[19.826px] text-black tracking-[3.0671px] whitespace-nowrap">
                      Origin
                    </p>
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <p className="font-rajdhani font-light leading-none text-[44.87px] text-black tracking-[1.1217px] whitespace-nowrap">
                      INDIA
                    </p>
                  </div>
                </div>
                <div className="w-[144px] shrink-0 border-l-[1.5px] border-black border-solid relative overflow-hidden">
                  <img
                    alt="India flag"
                    className="absolute h-[178%] left-[-7%] max-w-none top-[-39%] w-[114%]"
                    src={img111486B444A77Abcf3B54F2D0228Bdee1}
                  />
                </div>
              </div>

              {/* Cell 3: Series 01 — TERRAIN */}
              <div className="w-[492px] shrink-0 border-r-[1.5px] border-black border-solid flex flex-col">
                <div className="h-[29px] border-b-[1.5px] border-black border-solid flex items-center justify-center">
                  <p className="font-noka font-light leading-none text-[22px] text-black tracking-[3.6386px] whitespace-nowrap">
                    Series
                  </p>
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <p className="font-barlow font-bold leading-none text-[18px] text-black tracking-[0.8px] whitespace-nowrap">
                    01 Terrain
                  </p>
                </div>
              </div>

              {/* Cell 4: Origin INDIA */}
              <div className="w-[492px] shrink-0 flex items-stretch">
                <div className="flex-1 flex flex-col">
                  <div className="h-[29px] border-b-[1.5px] border-black border-solid flex items-center justify-center">
                    <p className="font-noka font-bold leading-none text-[19.826px] text-black tracking-[3.0671px] whitespace-nowrap">
                      Origin
                    </p>
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <p className="font-rajdhani font-light leading-none text-[44.87px] text-black tracking-[1.1217px] whitespace-nowrap">
                      INDIA
                    </p>
                  </div>
                </div>
                <div className="w-[144px] shrink-0 border-l-[1.5px] border-black border-solid relative overflow-hidden">
                  <img
                    alt="India flag"
                    className="absolute h-[178%] left-[-7%] max-w-none top-[-39%] w-[114%]"
                    src={img111486B444A77Abcf3B54F2D0228Bdee1}
                  />
                </div>
              </div>
            </div>

            <MarqueeTicker variant="tilted" className="-mt-[1.5px]" />
          </div>

          {/* Bottom Red MarqueeTicker */}
          <div className="absolute left-0 top-[823px] w-[1920px] z-20">
            <MarqueeTicker variant="red" />
          </div>
        </section>
      </div>
    </ScaledStage>
  );
};
