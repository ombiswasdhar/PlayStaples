import React, { useRef, useState } from 'react';
import { motion, type MotionValue } from 'motion/react';
import {
  seriesJeeps,
  seriesMinivans,
  seriesSedans,
  seriesTrucks,
} from '../assets';

interface VehicleCategoryColumnsProps {
  onSelectCategory: (category: string) => void;
  activeCategory?: string;
  evenY?: MotionValue<number>;
  oddY?: MotionValue<number>;
  ribbonPosition?: 'top' | 'bottom';
  className?: string;
}

interface CategoryColumnSpec {
  category: string;
  colClass: string;
  mobileImage: string;
  artwork: React.ReactNode;
}

const CATEGORY_COLUMNS: readonly CategoryColumnSpec[] = [
  {
    category: 'Sedans & Hatchbacks',
    colClass: 'w-[480px] border-r border-black border-solid',
    mobileImage: seriesSedans,
    artwork: (
      <>
        <div className="absolute h-[200px] left-[-28px] top-[57px] w-[535px] overflow-hidden">
          <img
            alt="Sedans & Hatchbacks vehicle profile"
            className="absolute h-[267.5%] left-0 max-w-none top-0 w-full transition-transform duration-300 group-hover:scale-[1.04]"
            src={seriesSedans}
          />
        </div>
        <div className="absolute h-[335px] left-[-28px] top-[257px] w-[535px] overflow-hidden">
          <img
            alt="Desert terrain artwork"
            className="absolute h-[159.7%] left-0 max-w-none top-[-59.7%] w-full"
            src={seriesSedans}
          />
        </div>
      </>
    ),
  },
  {
    category: 'Jeeps & Pickups',
    colClass: 'w-[481px]',
    mobileImage: seriesJeeps,
    artwork: (
      <div className="absolute left-[-44px] size-[565px] top-[47px] overflow-hidden">
        <img
          alt="Jeeps & Pickups vehicle profile and terrain"
          className="absolute inset-0 max-w-none object-cover size-full transition-transform duration-300 group-hover:scale-[1.04]"
          src={seriesJeeps}
        />
      </div>
    ),
  },
  {
    category: 'Trucks & MPVs',
    colClass: 'w-[479px] border-x border-black border-solid',
    mobileImage: seriesTrucks,
    artwork: (
      <>
        <div className="absolute h-[396px] left-[-134px] top-[256px] w-[630px] overflow-hidden">
          <img
            alt="Terraced hills terrain artwork"
            className="absolute h-[159.09%] left-0 max-w-none top-[-59.09%] w-full"
            src={seriesTrucks}
          />
        </div>
        <div className="absolute h-[173px] left-[6px] top-[83px] w-[466px] overflow-hidden">
          <img
            alt="Trucks & MPVs vehicle profile"
            className="absolute h-[269.36%] left-0 max-w-none top-0 w-full transition-transform duration-300 group-hover:scale-[1.04]"
            src={seriesTrucks}
          />
        </div>
      </>
    ),
  },
  {
    category: 'Minivans & Buses',
    colClass: 'w-[480px] border-r border-black border-solid',
    mobileImage: seriesMinivans,
    artwork: (
      <>
        <div className="absolute h-[397px] left-[-100px] top-[257px] w-[635px] overflow-hidden">
          <img
            alt="Forest road terrain artwork"
            className="absolute h-[159.95%] left-0 max-w-none top-[-59.95%] w-full"
            src={seriesMinivans}
          />
        </div>
        <div className="absolute h-[170px] left-[12px] top-[87px] w-[453px] overflow-hidden">
          <img
            alt="Minivans & Buses vehicle profile"
            className="absolute h-[265.69%] left-0 max-w-none top-[0.42%] w-full transition-transform duration-300 group-hover:scale-[1.04]"
            src={seriesMinivans}
          />
        </div>
      </>
    ),
  },
];

/**
 * Shared 4-column illustrated category strip matching the Home Figma layout (1920x658 stage).
 */
export const VehicleCategoryColumns: React.FC<VehicleCategoryColumnsProps> = ({
  onSelectCategory,
  activeCategory,
  evenY,
  oddY,
  ribbonPosition = 'bottom',
  className = '',
}) => {
  const isTopRibbon = ribbonPosition === 'top';

  return (
    <div className={`w-[1920px] h-[658px] flex ${className}`}>
      {CATEGORY_COLUMNS.map((item, idx) => {
        const isActive = activeCategory === item.category;
        const yStyle = idx % 2 === 0 ? evenY : oddY;

        const ribbonEl = (
          <div
            className={`relative z-10 border-y border-black border-solid h-[79px] w-full shrink-0 flex items-center justify-center transition-all duration-200 ease-out ${
              isActive
                ? 'bg-[#ffde17] text-black'
                : 'bg-[#ff5159] text-white group-hover:bg-[#ff3b44]'
            } ${
              isTopRibbon
                ? 'group-hover:translate-y-[6px]'
                : 'group-hover:-translate-y-[8px] group-hover:shadow-[0_8px_0_#000000]'
            }`}
          >
            <span className="font-rajdhani font-bold text-[36px] leading-none transition-transform duration-200 ease-out group-hover:scale-[1.06]">
              {item.category}
            </span>
          </div>
        );

        return (
          <button
            key={item.category}
            type="button"
            onClick={() => onSelectCategory(item.category)}
            aria-pressed={activeCategory ? isActive : undefined}
            className={`relative h-[658px] bg-white text-left cursor-pointer group hover:z-20 flex flex-col justify-between ${item.colClass}`}
          >
            {isTopRibbon && ribbonEl}

            <div className="relative flex-1 w-full overflow-hidden">
              {yStyle ? (
                <motion.div style={{ y: yStyle }} className="relative size-full">
                  {item.artwork}
                </motion.div>
              ) : (
                <div className="relative size-full">{item.artwork}</div>
              )}
            </div>

            {!isTopRibbon && ribbonEl}
          </button>
        );
      })}
    </div>
  );
};

interface VehicleCategoryMobileGridProps {
  onSelectCategory: (category: string) => void;
  activeCategory?: string;
  layout?: 'grid' | 'carousel';
}

/**
 * Native mobile and tablet vehicle category cards:
 * - 'carousel' on Home (Figma pg1): 2-up horizontal swipeable rounded cards with red top ribbon & dots
 * - 'grid' on Shop All (Figma pg3): 2x2 bordered grid with red top ribbon
 */
export const VehicleCategoryMobileGrid: React.FC<VehicleCategoryMobileGridProps> = ({
  onSelectCategory,
  activeCategory,
  layout = 'grid',
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    const ratio = Math.min(1, Math.max(0, el.scrollLeft / maxScroll));
    setActiveSlide(Math.round(ratio * 2));
  };

  const scrollToDot = (dotIdx: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    el.scrollTo({ left: (maxScroll * dotIdx) / 2, behavior: 'smooth' });
    setActiveSlide(dotIdx);
  };

  const renderCard = (item: CategoryColumnSpec, extraClass: string) => {
    const isActive = activeCategory === item.category;
    return (
      <button
        key={item.category}
        type="button"
        onClick={() => onSelectCategory(item.category)}
        aria-pressed={activeCategory ? isActive : undefined}
        className={`bg-white flex flex-col justify-between text-left cursor-pointer group overflow-hidden rounded-[10px] border border-black ${extraClass}`}
      >
        <div
          className={`w-full border-b border-black px-2 py-1.5 sm:py-2.5 flex items-center justify-center transition-colors ${
            isActive
              ? 'bg-[#ffde17] text-black'
              : 'bg-[#ff5159] text-white group-hover:bg-black'
          }`}
        >
          <span className="font-rajdhani font-bold text-[15px] sm:text-xl md:text-2xl leading-none truncate">
            {item.category}
          </span>
        </div>

        <div className="aspect-square w-full overflow-hidden bg-white">
          <img
            src={item.mobileImage}
            alt={`${item.category} category illustration`}
            className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          />
        </div>
      </button>
    );
  };

  if (layout === 'carousel') {
    return (
      <div className="lg:hidden w-full bg-white py-3">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="w-full overflow-x-auto no-scrollbar px-3"
        >
          <div className="flex gap-2.5 w-max">
            {CATEGORY_COLUMNS.map((item) =>
              renderCard(item, 'w-[45vw] min-w-[168px] max-w-[230px] sm:w-[250px] shrink-0'),
            )}
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-center gap-1.5">
          {[0, 1, 2].map((dotIdx) => (
            <button
              key={dotIdx}
              type="button"
              onClick={() => scrollToDot(dotIdx)}
              aria-label={`View categories slide ${dotIdx + 1}`}
              className={`size-2 rounded-full transition-colors cursor-pointer ${
                activeSlide === dotIdx
                  ? 'bg-black'
                  : 'border border-black bg-white'
              }`}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid lg:hidden grid-cols-2 gap-2.5 sm:gap-4 bg-white px-2.5 sm:px-6 py-3 sm:py-5 border-b border-black">
      {CATEGORY_COLUMNS.map((item) => renderCard(item, 'w-full'))}
    </div>
  );
};
