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
    ? 'border-[1.5px] border-black border-solid'
    : 'border-y border-black border-solid';
  const textColor = isRed
    ? 'text-[#f5f0e8]'
    : isTilted
      ? 'text-[#0a0a0a]'
      : 'text-black';
  const textSize = isTilted
    ? 'text-[15.683px] leading-[23.524px] tracking-[3.4502px]'
    : 'text-[12.48px] leading-[18.72px] tracking-[2.7456px]';

  const heightClass = isTilted ? 'h-[48px]' : 'h-[45px]';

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
