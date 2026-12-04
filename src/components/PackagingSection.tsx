import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { useThemeConfig } from '../config/ThemeContext';
import { ScaledStage } from './ScaledStage';

export const PackagingSection: React.FC = () => {
  const { packaging } = useThemeConfig();
  const gridRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });
  const leftPkgY = useTransform(smoothScroll, [0, 1], [26, -26]);
  const rightPkgY = useTransform(smoothScroll, [0, 1], [-20, 26]);

  return (
    <section
      id="packaging"
      data-nav-surface="light"
      className="relative z-10 w-full bg-white"
    >
      {/* Header matched below Philosophy's overhanging TV frame */}
      <div className="lg:hidden w-full bg-white px-2.5 sm:px-6 pt-3 pb-1.5 sm:pt-5 sm:pb-2.5">
        <h2 className="font-noka font-bold text-[22px] sm:text-[42px] leading-[1] tracking-[-0.6px] sm:tracking-[-1.1px] text-black uppercase">
          {packaging.heading}
        </h2>
      </div>
      <ScaledStage designWidth={1920} designHeight={112} className="hidden lg:block">
        <div className="w-[1920px] h-[112px] bg-white px-[25px] pt-[10px]">
          <h2 className="font-noka font-bold text-[92px] leading-[1] tracking-[-2.3px] text-black uppercase whitespace-nowrap">
            {packaging.heading}
          </h2>
        </div>
      </ScaledStage>

      {/* Two side-by-side panels displaying real Play Staples packaging photography */}
      <div
        ref={gridRef}
        className="w-full grid grid-cols-2 border-y border-black"
      >
        {packaging.panels.map((panel, idx) => (
          <div
            key={panel.title}
            className={`relative bg-white aspect-[4/5] sm:aspect-square lg:aspect-[960/940] overflow-hidden flex flex-col justify-between group ${
              idx === 0 ? 'border-r border-black' : ''
            }`}
          >
            <div
              className={`relative flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden ${
                panel.fullBleed ? '' : 'p-1 sm:p-3 lg:p-5'
              }`}
            >
              <motion.div
                style={{ y: idx === 0 ? leftPkgY : rightPkgY }}
                className={
                  panel.fullBleed
                    ? 'absolute -inset-y-6 sm:-inset-y-10 inset-x-0'
                    : 'w-full h-full flex items-center justify-center'
                }
              >
                <img
                  src={panel.image}
                  alt={panel.alt}
                  className={
                    panel.fullBleed
                      ? 'w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]'
                      : 'w-full h-full object-contain scale-[1.08] md:scale-100 transition-transform duration-500 group-hover:scale-[1.03]'
                  }
                />
              </motion.div>
            </div>

            <div className="border-t border-black px-2 sm:px-7 py-2 sm:py-3.5 md:h-[82px] md:py-0 bg-white flex flex-col justify-center lg:flex-row lg:items-center lg:justify-between gap-0.5 sm:gap-1.5 lg:gap-6 shrink-0 z-10">
              <h3 className="font-barlow font-bold text-[13px] sm:text-[22px] xl:text-[26px] leading-none tracking-tight text-black whitespace-nowrap shrink-0">
                {panel.title}
              </h3>
              <p className="font-outfit text-[10px] sm:text-[13px] leading-tight sm:leading-snug text-black/70 lg:text-right max-w-[290px] xl:max-w-[340px] line-clamp-2">
                {panel.caption}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
