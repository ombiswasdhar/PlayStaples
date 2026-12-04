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

        {/* Mobile & Tablet Special Edition Taxis Spotlight matching Figma 474:4327 */}
        <div
          ref={spotlightRef}
          id="taxis"
          data-nav-surface="dark"
          className="w-full border-y border-black bg-[#1d1d1d]"
        >
          <ScaledStage designWidth={393} designHeight={248}>
            <div className="relative w-[393px] h-[248px] overflow-hidden bg-[#1d1d1d] text-white">
              {/* Blurred Gateway of India arch centered behind taxi */}
              <div className="absolute blur-[1.4px] h-[687.565px] left-[-174px] top-[-416px] w-[749.7px] pointer-events-none">
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    alt=""
                    aria-hidden="true"
                    className="absolute h-[109.04%] left-[-0.16%] max-w-none top-0 w-full"
                    src={img511}
                  />
                </div>
                <div className="absolute bg-[rgba(34,34,34,0.44)] inset-0" />
              </div>

              {/* Top Row Labels */}
              <p className="absolute font-rajdhani font-semibold left-[24px] top-[14px] text-[9.7px] leading-none text-white whitespace-nowrap">
                {taxisSpotlight.topLeftLabel}
              </p>
              <p className="-translate-x-1/2 absolute font-barlow font-black left-[196px] top-[12px] text-[21.6px] leading-[1] text-center text-white uppercase whitespace-nowrap">
                {taxisSpotlight.badgeLabel}
              </p>
              <p className="absolute font-rajdhani font-semibold right-[16px] top-[14px] text-[9.7px] leading-none text-right text-white whitespace-nowrap">
                {taxisSpotlight.topRightLabel}
              </p>

              {/* Left Heading: Taxis Of The World */}
              <button
                type="button"
                onClick={() => onOpenTaxisPage?.()}
                title="Open Taxis of the World collection"
                className="absolute font-barlow font-black leading-[17.8px] left-[24px] top-[41px] text-[20.9px] tracking-[1.4px] w-[96px] text-left text-white hover:text-[#ffde17] transition-colors cursor-pointer"
              >
                Taxis Of The World
              </button>

              {/* Magnet + Luggage Carrier Callout & Diagonal Arrow */}
              <div className="absolute left-[103px] top-[110.6px] w-[22.4px] h-[23.6px] pointer-events-none">
                <img alt="" className="block size-full" src={imgMagnetStraight} />
              </div>
              <p className="-translate-x-full absolute font-rajdhani font-semibold leading-[10.1px] left-[182.2px] top-[101.6px] text-[8.8px] text-right text-white whitespace-nowrap pointer-events-none">
                {taxisSpotlight.calloutTop}
              </p>
              <p className="-translate-x-full absolute font-rajdhani font-semibold leading-[10.1px] left-[182.3px] top-[111.9px] text-[8.8px] text-right text-white whitespace-nowrap pointer-events-none">
                {taxisSpotlight.calloutBottomLine3}
              </p>
              <div className="absolute left-[188.7px] top-[104.4px] size-[23px] rotate-180 pointer-events-none shadow-[-2.7px_1.9px_1.5px_rgba(0,0,0,0.36)]">
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-bottom size-full"
                  src={imgImage31}
                />
              </div>

              {/* Handcrafted Wooden Toy Callout + Log Icon */}
              <div className="absolute left-[73px] top-[170.8px] size-[20.3px] -rotate-90 -scale-y-100 pointer-events-none">
                <img alt="" className="block size-full" src={imgLog} />
              </div>
              <div className="-translate-x-full absolute font-rajdhani font-semibold leading-[10.7px] left-[141.3px] top-[169.6px] text-[9.4px] text-right text-white whitespace-nowrap pointer-events-none">
                <p>{taxisSpotlight.calloutBottomLine1}</p>
                <p>{taxisSpotlight.calloutBottomLine2}</p>
              </div>

              {/* Right Kaali Peeli Interactive Link + Tone Dots */}
              <button
                type="button"
                onClick={() => onSelectProduct?.(taxisSpotlight.productId)}
                title="Open Kaali-Peeli Product Page"
                className="-translate-x-1/2 absolute left-[316.5px] top-[121px] font-barlow font-extrabold leading-[21.3px] text-[22.9px] text-center whitespace-nowrap cursor-pointer hover:scale-[1.03] transition-transform"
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

              <button
                type="button"
                onClick={() => setActiveEditionTone('black')}
                aria-label="Highlight Kaali Black"
                className="absolute left-[359px] top-[115px] p-1.5 cursor-pointer"
              >
                <span
                  className={`block size-[11px] rounded-full transition-transform ${
                    activeEditionTone === 'black'
                      ? 'scale-110 ring-1 ring-[#ffde17]'
                      : 'opacity-85'
                  }`}
                >
                  <img alt="" className="block size-full" src={imgEllipse111} />
                </span>
              </button>
              <button
                type="button"
                onClick={() => setActiveEditionTone('yellow')}
                aria-label="Highlight Peeli Yellow"
                className="absolute left-[359px] top-[129px] p-1.5 cursor-pointer"
              >
                <span
                  className={`block size-[11px] rounded-full transition-transform ${
                    activeEditionTone === 'yellow'
                      ? 'scale-110 ring-1 ring-white'
                      : 'opacity-85'
                  }`}
                >
                  <img alt="" className="block size-full" src={imgEllipse110} />
                </span>
              </button>

              {/* Center Kaali-Peeli Car Profile (clickable to add Special Edition to Cart) */}
              <button
                type="button"
                onClick={() => onAddToCart(SPECIAL_EDITION_PRODUCT)}
                title="Add Kaali Peeli Special Edition to Cart"
                className="-translate-x-1/2 -translate-y-1/2 absolute h-[122.2px] left-[calc(50%-0.5px)] top-[calc(50%+63px)] w-[270.8px] overflow-hidden cursor-pointer group"
              >
                <img
                  alt="Kaali Peeli Special Edition wooden taxi"
                  src={imgImage93}
                  className="absolute h-[334.45%] left-[-25.23%] max-w-none top-[-108.6%] w-[150.97%] transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>

              {/* Bottom-Left PlayStaples Signature Mark + Accent Lines */}
              <div className="pointer-events-none">
                <div className="absolute bg-white h-[0.6px] left-0 top-[214.7px] w-[14px]" />
                <div className="absolute bg-white h-[0.6px] left-[6px] top-[223.2px] w-[13px]" />
                <div className="absolute left-[24px] top-[208.6px] w-[58.2px] h-[21.7px]">
                  <img
                    alt="PlayStaples"
                    className="size-full object-cover"
                    src={imgWithName1}
                  />
                </div>
              </div>
            </div>
          </ScaledStage>
        </div>

        {/* Horizontal 2-Up Category Carousel with Dots matching Figma 474:4301 */}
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
