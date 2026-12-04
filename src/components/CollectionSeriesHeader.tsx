import React from 'react';
import { useThemeConfig } from '../config/ThemeContext';

interface CollectionSeriesHeaderProps {
  rightSlot?: React.ReactNode;
  className?: string;
}

/**
 * Shared responsive header for the Series 01 collection section across Home and Shop All.
 */
export const CollectionSeriesHeader: React.FC<CollectionSeriesHeaderProps> = ({
  rightSlot,
  className = 'border-b border-black',
}) => {
  const { seriesHeader } = useThemeConfig();

  return (
    <div
      className={`w-full bg-white px-4 sm:px-[28px] py-3.5 flex flex-col lg:flex-row lg:items-end justify-between gap-4 ${className}`}
    >
      <div>
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <p className="font-rajdhani font-medium text-xl sm:text-[28px] leading-none tracking-[-0.5px] text-black">
            {seriesHeader.eyebrow}
          </p>
          <p className="font-barlow font-semibold text-xs sm:text-[14px] tracking-[3.5px] text-[#7a7a6e]">
            {seriesHeader.subtitle}
          </p>
        </div>
        <h2 className="font-barlow font-black text-2xl sm:text-[42px] lg:text-[46px] leading-[1.05] text-black uppercase mt-1">
          {seriesHeader.title}
        </h2>
      </div>

      {rightSlot}
    </div>
  );
};
