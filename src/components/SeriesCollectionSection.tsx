import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import {
  img511,
  imgEllipse110,
  imgEllipse111,
  imgImage31,
  imgImage93,
  imgLog,
  imgMagnetStraight,
  imgWithName1,
  stackedFleetBanner,
} from '../assets';
import { CollectionSeriesHeader } from './CollectionSeriesHeader';
import { MarqueeTicker } from './MarqueeTicker';
import { ScaledStage } from './ScaledStage';
import {
  VehicleCategoryColumns,
  VehicleCategoryMobileGrid,
} from './VehicleCategoryColumns';
import type { ProductItem } from './CartDrawer';
import { SPECIAL_EDITION_PRODUCT } from '../data/catalog';
import { useThemeConfig } from '../config/ThemeContext';
import { useIsDesktop } from '../lib/useMediaQuery';

interface SeriesCollectionSectionProps {
  onSelectCategory: (category: string) => void;
  onAddToCart: (product: ProductItem) => void;
  onSelectProduct?: (productId: string) => void;
  onOpenTaxisPage?: () => void;
}

export const SeriesCollectionSection: React.FC<SeriesCollectionSectionProps> = ({
  onSelectCategory,
  onAddToCart,
  onSelectProduct,
  onOpenTaxisPage,
}) => {
  const isDesktop = useIsDesktop();
  const { taxisSpotlight } = useThemeConfig();
  const [activeEditionTone, setActiveEditionTone] = useState<'yellow' | 'black'>(
    'yellow',
  );
  const spotlightRef = useRef<HTMLDivElement>(null);
  const categoriesRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: spotlightScroll } = useScroll({
    target: spotlightRef,
    offset: ['start end', 'end start'],
  });
  const smoothSpotlight = useSpring(spotlightScroll, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });
  const cityBackdropY = useTransform(smoothSpotlight, [0, 1], [-80, 80]);
  const centerTaxiY = useTransform(smoothSpotlight, [0, 1], [65, -75]);
  const headlineLayerY = useTransform(smoothSpotlight, [0, 1], [32, -36]);

  const { scrollYProgress: catScroll } = useScroll({
    target: categoriesRef,
    offset: ['start end', 'end start'],
  });
  const smoothCat = useSpring(catScroll, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });
  const catEvenY = useTransform(smoothCat, [0, 1], [30, -30]);
  const catOddY = useTransform(smoothCat, [0, 1], [-26, 26]);

  if (!isDesktop) {
    return (
      <section id="series" data-nav-surface="light" className="w-full bg-white">
        <CollectionSeriesHeader className="" />

        {/* Mobile & Tablet Special Edition Taxis Spotlight matching Desktop & Figma pg1 */}
        <div
          ref={spotlightRef}
          id="taxis"
          data-nav-surface="dark"
          className="relative w-full overflow-hidden border-y border-black bg-[#1d1d1d] px-3 sm:px-8 pt-2.5 sm:pt-4 pb-1 text-white"
        >
          <img
            src={img511}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 size-full object-cover object-bottom blur-[1.8px] pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[rgba(34,34,34,0.48)] pointer-events-none"
          />

          <div className="relative z-10 max-w-3xl mx-auto">
            {/* Top Row Labels */}
            <div className="grid grid-cols-3 items-center text-[10px] sm:text-sm font-rajdhani font-semibold">
              <span className="text-left truncate">{taxisSpotlight.topLeftLabel}</span>
              <span className="text-center font-barlow font-black text-[18px] sm:text-[28px] leading-none tracking-[-0.4px] uppercase">
                {taxisSpotlight.badgeLabel}
              </span>
              <span className="text-right truncate">{taxisSpotlight.topRightLabel}</span>
            </div>

            {/* Secondary Row: Taxis Of The World + Kaali Peeli Accent Selector */}
            <div className="mt-2 sm:mt-4 flex items-start justify-between gap-2">
              <button
                type="button"
                onClick={() => onOpenTaxisPage?.()}
                title="Open Taxis of the World collection"
                className="font-barlow font-black text-[28px] sm:text-[46px] leading-[0.88] tracking-[0.8px] text-left text-white hover:text-[#ffde17] transition-colors cursor-pointer"
              >
                Taxis Of
                <br />
                The World
              </button>

              <div className="flex items-center gap-1.5 sm:gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onSelectProduct?.(taxisSpotlight.productId)}
                  className="font-barlow font-extrabold text-[22px] sm:text-[40px] leading-none cursor-pointer whitespace-nowrap"
                >
                  <span
                    className={
                      activeEditionTone === 'black' ? 'text-[#ffde17]' : 'text-white'
                    }
                  >
                    {taxisSpotlight.titleFirst}
                  </span>
                  <span
                    className={
                      activeEditionTone === 'yellow' ? 'text-[#ffde17]' : 'text-white'
                    }
                  >
                    {taxisSpotlight.titleSecond}
                  </span>
                </button>

                <div className="flex flex-col gap-1 sm:gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveEditionTone('black')}
                    aria-label="Highlight Kaali Black"
                    className={`size-4 sm:size-6 rounded-full cursor-pointer transition-transform ${
                      activeEditionTone === 'black' ? 'scale-110 ring-1 ring-[#ffde17]' : 'opacity-85'
                    }`}
                  >
                    <img alt="" className="block size-full" src={imgEllipse111} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveEditionTone('yellow')}
                    aria-label="Highlight Peeli Yellow"
                    className={`size-4 sm:size-6 rounded-full cursor-pointer transition-transform ${
                      activeEditionTone === 'yellow' ? 'scale-110 ring-1 ring-white' : 'opacity-85'
                    }`}
                  >
                    <img alt="" className="block size-full" src={imgEllipse110} />
                  </button>
                </div>
              </div>
            </div>

            {/* Architectural Callout Badges + Profile Car */}
            <div className="relative mt-2 sm:mt-4">
              <div className="flex items-center justify-center gap-1.5 text-[10px] sm:text-sm font-rajdhani font-semibold leading-tight">
                <img alt="" className="size-5 sm:size-7 shrink-0" src={imgMagnetStraight} />
                <div className="text-left">
                  <p>{taxisSpotlight.calloutTop}</p>
                  <p>{taxisSpotlight.calloutBottomLine3}</p>
                </div>
                <img
                  alt=""
                  className="size-7 sm:size-10 rotate-180 shrink-0 drop-shadow-[-2px_2px_2px_rgba(0,0,0,0.4)]"
                  src={imgImage31}
                />
              </div>

              <div className="relative mt-1 flex items-end justify-between gap-2">
                <div className="flex flex-col gap-2 pb-1.5 shrink-0">
                  <div className="flex items-center gap-1 text-[10px] sm:text-sm font-rajdhani font-semibold leading-tight pl-6 sm:pl-10">
                    <img
                      alt=""
                      className="size-5 sm:size-7 -rotate-90 -scale-y-100 shrink-0"
                      src={imgLog}
                    />
                    <div>
                      <p>{taxisSpotlight.calloutBottomLine1}</p>
                      <p>{taxisSpotlight.calloutBottomLine2}</p>
                    </div>
                  </div>
                  <div className="relative w-[58px] sm:w-[88px] h-[22px] sm:h-[33px]">
                    <img
                      alt="PlayStaples"
                      className="size-full object-cover"
                      src={imgWithName1}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onAddToCart(SPECIAL_EDITION_PRODUCT)}
                  title="Add Kaali Peeli Special Edition to Cart"
                  className="w-[62%] max-w-[340px] mr-4 sm:mr-14 aspect-[697/286] overflow-hidden cursor-pointer group"
                >
                  <img
                    alt="Kaali Peeli Special Edition wooden taxi"
                    src={imgImage93}
                    className="size-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        <MarqueeTicker variant="white" className="-mt-[1px]" />

        {/* Horizontal 2-Up Category Carousel with Dots */}
        <VehicleCategoryMobileGrid
          layout="carousel"
          onSelectCategory={onSelectCategory}
        />

        <MarqueeTicker variant="red" className="-mt-[1px]" />

        {/* Toys That Take You Places Banner */}
        <div className="w-full bg-white pt-4 pb-3 px-4 text-center">
          <p className="font-rajdhani font-bold text-[24px] sm:text-[34px] leading-tight tracking-[1.2px] text-black capitalize">
            Toys That Take You Places
          </p>
          <p className="font-rajdhani font-medium text-[18px] sm:text-[24px] leading-tight tracking-[1px] text-black mt-0.5">
            In Play, In Imagination, In Time.
          </p>
          <div className="mt-3 max-w-[540px] mx-auto overflow-hidden">
            <img
              src={stackedFleetBanner}
              alt="Handcrafted wooden toy cars stacked in balance"
              className="w-full h-auto object-contain block"
            />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="series" data-nav-surface="light" className="w-full bg-white">
      {/* Unified Header matching Shop All Series 01 section */}
      <CollectionSeriesHeader className="" />

      <ScaledStage designWidth={1920} designHeight={1298}>
        <div className="relative w-[1920px] h-[1298px] overflow-hidden bg-white">
          {/* Special Edition Spotlight (474:5619) */}
          <div
            ref={spotlightRef}
            id="taxis"
            data-nav-surface="dark"
            className="absolute border-y border-black border-solid h-[640.604px] left-0 overflow-hidden top-0 w-[1920px]"
          >
            <div className="absolute bg-white border-[1.04px] border-black border-solid h-[640.604px] left-0 top-[-1px] w-[1920px]" />

            {/* Blurred city backdrop with slower background depth drift */}
            <motion.div
              style={{ y: cityBackdropY }}
              className="absolute blur-[3.64px] h-[1769px] left-[-4px] top-[-1070px] w-[1928px] pointer-events-none"
            >
              <div className="absolute inset-0 overflow-hidden">
                <img
                  alt=""
                  className="absolute h-[109.04%] left-[-0.16%] max-w-none top-0 w-full"
                  src={img511}
                />
              </div>
              <div className="absolute bg-[rgba(34,34,34,0.44)] inset-0" />
            </motion.div>

            {/* MagnetStraight icon */}
            <div className="absolute h-[57px] left-[622.87px] top-[323px] w-[52px]">
              <img alt="" className="block size-full" src={imgMagnetStraight} />
            </div>

            {/* Log icon */}
            <div className="absolute flex items-center justify-center left-[482.87px] size-[60px] top-[511px]">
              <div className="-rotate-90 -scale-y-100 flex-none">
                <div className="relative size-[60px]">
                  <img alt="" className="block size-full" src={imgLog} />
                </div>
              </div>
            </div>

            {/* Top Row Labels */}
            <div className="text-center text-white">
              <p className="-translate-x-1/2 absolute font-rajdhani font-semibold h-[119.593px] leading-[124.803px] left-[234.51px] text-[24.959px] top-0 w-[566.768px]">
                Taxis of the World
              </p>
              <p className="-translate-x-1/2 absolute font-barlow font-black leading-[277.632px] left-[calc(50%+0.41px)] text-[55.522px] top-[-76.54px] w-[344.809px]">
                SPECIAL EDITION
              </p>
              <p className="-translate-x-1/2 absolute font-rajdhani font-semibold h-[119.593px] leading-[124.803px] left-[calc(50%+725.36px)] text-[24.959px] top-0 w-[566.768px]">
                Bombay Taxi
              </p>
            </div>

            {/* Center Kaali-Peeli Car Profile (clickable to add special edition) */}
            <motion.div
              style={{ y: centerTaxiY }}
              className="-translate-x-1/2 -translate-y-1/2 absolute h-[286px] left-[calc(50%+0.5px)] top-[calc(50%+176.7px)] w-[697px]"
            >
              <button
                type="button"
                onClick={() => onAddToCart(SPECIAL_EDITION_PRODUCT)}
                title="Add Kaali Peeli Special Edition to Crate"
                className="relative size-full cursor-pointer group"
              >
                <div className="absolute inset-0 overflow-hidden transition-transform duration-300 group-hover:scale-[1.03]">
                  <img
                    alt="Kaali Peeli Special Edition wooden taxi"
                    className="absolute h-[367.68%] left-[-25.45%] max-w-none top-[-129.71%] w-[150.87%]"
                    src={imgImage93}
                  />
                </div>
              </button>
            </motion.div>

            {/* Arrow Callout */}
            <div className="absolute flex items-center justify-center left-[847.55px] size-[86.315px] top-[266.26px] pointer-events-none">
              <div className="flex-none rotate-180">
                <div className="relative shadow-[-7.28px_5.2px_4.16px_0px_rgba(0,0,0,0.36)] size-[86.315px]">
                  <img
                    alt=""
                    className="absolute inset-0 max-w-none object-bottom size-full"
                    src={imgImage31}
                  />
                </div>
              </div>
            </div>

            <p className="-translate-x-full absolute font-rajdhani font-semibold leading-[27.496px] left-[832.7px] text-[24.11px] text-right text-white top-[301.57px] whitespace-nowrap">
              Magnetic Detachable
            </p>
            <div className="-translate-x-full absolute font-rajdhani font-semibold left-[666.21px] text-[24.11px] text-right text-white top-[513.77px] whitespace-nowrap">
              <p className="leading-[27.496px] mb-0">Handcrafted</p>
              <p className="leading-[27.496px]">Wooden Toy</p>
            </div>
            <p className="-translate-x-full absolute font-rajdhani font-semibold leading-[27.496px] left-[832.92px] text-[24.11px] text-right text-white top-[329.7px] whitespace-nowrap">
              Luggage Carrier
            </p>

            {/* Right Title (Clickable to open Kaali-Peeli Product Page) */}
            <motion.div
              style={{ y: headlineLayerY }}
              className="-translate-x-1/2 absolute left-[1544.2px] top-[277px]"
            >
              <button
                type="button"
                onClick={() => onSelectProduct?.('kaali-peeli')}
                title="Open Kaali-Peeli Product Page"
                className="font-barlow font-extrabold leading-[76.229px] text-[82.086px] text-center text-white whitespace-nowrap cursor-pointer hover:scale-[1.03] transition-transform"
              >
                <span
                  className={
                    activeEditionTone === 'black' ? 'text-[#ffde17]' : 'text-white'
                  }
                >
                  {'Kaali '}
                </span>
                <span
                  className={
                    activeEditionTone === 'yellow'
                      ? 'text-[#ffde17]'
                      : 'text-white'
                  }
                >
                  Peeli
                </span>
              </button>
            </motion.div>

            {/* Interactive Colour Dots */}
            <button
              type="button"
              onClick={() => setActiveEditionTone('yellow')}
              aria-label="Highlight Peeli Yellow"
              className={`-translate-y-1/2 absolute left-[1743.87px] size-[54.077px] top-[calc(50%+34.32px)] cursor-pointer rounded-full transition-transform ${
                activeEditionTone === 'yellow' ? 'scale-110' : 'opacity-80'
              }`}
            >
              <img alt="" className="block size-full" src={imgEllipse110} />
            </button>
            <button
              type="button"
              onClick={() => setActiveEditionTone('black')}
              aria-label="Highlight Kaali Black"
              className={`-translate-y-1/2 absolute left-[1743.87px] size-[54.077px] top-[calc(50%-34.32px)] cursor-pointer rounded-full transition-transform ${
                activeEditionTone === 'black' ? 'scale-110' : 'opacity-80'
              }`}
            >
              <img alt="" className="block size-full" src={imgEllipse111} />
            </button>

            {/* PlayStaples Signature Badge */}
            <div className="absolute left-[125.87px] top-[516px] w-[149.751px] h-[55.877px]">
              <img
                alt="PlayStaples"
                className="absolute inset-0 max-w-none object-cover size-full"
                src={imgWithName1}
              />
              <div className="absolute bg-white h-[1.291px] left-0 top-[15.49px] w-[29.692px]" />
              <div className="absolute bg-white h-[1.291px] left-[19.36px] top-[37.44px] w-[29.692px]" />
            </div>

            <button
              type="button"
              onClick={() => onOpenTaxisPage?.()}
              title="Open Taxis of the World collection"
              className="absolute font-barlow font-black leading-[61.811px] left-[125.87px] text-[72.699px] text-left text-white hover:text-[#ffde17] transition-colors top-[138px] tracking-[4.9064px] w-[372px] cursor-pointer"
            >
              Taxis Of The World
            </button>
          </div>

          {/* 4-Column Vehicle Categories (474:5594) */}
          <div ref={categoriesRef} className="absolute left-0 top-[640px]">
            <VehicleCategoryColumns
              onSelectCategory={onSelectCategory}
              evenY={catEvenY}
              oddY={catOddY}
              ribbonPosition="bottom"
            />
          </div>
        </div>
      </ScaledStage>
    </section>
  );
};
