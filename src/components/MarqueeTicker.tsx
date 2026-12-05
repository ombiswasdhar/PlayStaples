import React from 'react';
import { useThemeConfig } from '../config/ThemeContext';

interface MarqueeTickerProps {
  variant?: 'white' | 'red' | 'tilted';
  className?: string;
}

export const MarqueeTicker: React.FC<MarqueeTickerProps> = ({
  variant = 'white',
  className = '',
}) => {
  const { announcement } = useThemeConfig();
  const isRed = variant === 'red';
  const isTilted = variant === 'tilted';

  const bgClass = isRed ? 'bg-[#ff5159]' : 'bg-white';
  const borderClass = isTilted
    ? 'border border-black border-solid lg:border-[1.5px]'
    : 'border-y border-black border-solid';
  const textColor = isRed
    ? 'text-[#f5f0e8]'
    : isTilted
      ? 'text-[#0a0a0a]'
      : 'text-black';
  const textSize = isTilted
    ? 'text-[8.5px] leading-none tracking-[1.7px] sm:text-[12px] sm:leading-[18px] sm:tracking-[2.6px] lg:text-[15.683px] lg:leading-[23.524px] lg:tracking-[3.4502px]'
    : 'text-[8px] leading-none tracking-[1.5px] sm:text-[10.5px] sm:leading-[15px] sm:tracking-[2.1px] lg:text-[12.48px] lg:leading-[18.72px] lg:tracking-[2.7456px]';

  const heightClass = isTilted
    ? 'h-[24px] sm:h-[34px] lg:h-[48px]'
    : 'h-[22px] sm:h-[32px] lg:h-[45px]';

  return (
    <div
      className={`${bgClass} ${borderClass} ${heightClass} w-full overflow-hidden flex items-center select-none ${className}`}
    >
      <div
        className={`animate-marquee ${isRed ? '' : 'animate-marquee-reverse '}items-center`}
      >
        {[0, 1, 2, 3].map((idx) => (
          <span
            key={idx}
            className={`font-barlow font-bold uppercase whitespace-pre shrink-0 ${textColor} ${textSize}`}
          >
            {announcement.text}
          </span>
        ))}
      </div>
    </div>
  );
};
