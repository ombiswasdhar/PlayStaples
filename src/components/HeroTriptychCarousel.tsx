import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { MarqueeTicker } from './MarqueeTicker';

export interface HeroCarouselPanel {
  id: string;
  src: string;
  alt: string;
  imgClass?: string;
  bgClass?: string;
}

interface HeroTriptychCarouselProps {
  panels: readonly HeroCarouselPanel[];
  ariaLabel: string;
  onBackHome: () => void;
  onPanelClick?: (panel: HeroCarouselPanel) => void;
  reserveNavbarOnMobile?: boolean;
}

const VISIBLE_SLOTS_MAX = 3;

/**
 * Shared full-bleed responsive auto-animated hero carousel (1 panel on mobile,
 * 2 on tablet, 3 on desktop) + red marquee with minimal rounded dot indicator.
 */
export const HeroTriptychCarousel: React.FC<HeroTriptychCarouselProps> = ({
  panels,
  ariaLabel,
  onBackHome,
  onPanelClick,
  reserveNavbarOnMobile = false,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [slideIndex, setSlideIndex] = useState(0);
  const [isTransitionEnabled, setIsTransitionEnabled] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = panels.length;
  const normalizedActive = totalSlides > 0 ? slideIndex % totalSlides : 0;
  const loopTrack =
    totalSlides > 0 ? [...panels, ...panels.slice(0, VISIBLE_SLOTS_MAX)] : [];

  useEffect(() => {
    setSlideIndex(0);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused || prefersReducedMotion || totalSlides <= 1) return;

    const timer = window.setInterval(() => {
      setIsTransitionEnabled(true);
      setSlideIndex((prev) =>
        prev >= totalSlides ? totalSlides : prev + 1,
      );
    }, 3200);

    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, totalSlides]);

  const handleTrackTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (slideIndex >= totalSlides) {
      setIsTransitionEnabled(false);
      setSlideIndex(0);
    }
  };

  const handleNext = () => {
    if (slideIndex >= totalSlides) return;
    setIsTransitionEnabled(true);
    setSlideIndex((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (slideIndex <= 0) {
      setIsTransitionEnabled(false);
      setSlideIndex(totalSlides);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setIsTransitionEnabled(true);
          setSlideIndex(totalSlides - 1);
        });
      });
      return;
    }
    setIsTransitionEnabled(true);
    setSlideIndex((prev) => prev - 1);
  };

  const handleSelectDot = (idx: number) => {
    setIsTransitionEnabled(true);
    setSlideIndex(idx);
  };

  return (
    <div className="relative w-full bg-white overflow-hidden">
      {reserveNavbarOnMobile && (
        <div
          data-nav-surface="light"
          className="sm:hidden h-[64px] w-full bg-white border-b border-black"
        />
      )}
      <section
        aria-label={ariaLabel}
        data-nav-surface="hero"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className={`relative w-full ${
          reserveNavbarOnMobile
            ? 'h-[390px] sm:h-[540px] lg:h-[min(42vw,800px)] min-h-[360px]'
            : 'h-[460px] sm:h-[540px] lg:h-[min(42vw,800px)] min-h-[430px]'
        } overflow-hidden bg-white border-b border-black [--cols:1] sm:[--cols:2] lg:[--cols:3]`}
      >
        {/* Sliding Horizontal Strip: 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <div
          onTransitionEnd={handleTrackTransitionEnd}
          style={{
            width: '100%',
            transform: `translate3d(calc(-1 * ${slideIndex} * (100% / var(--cols))), 0, 0)`,
            transition: isTransitionEnabled
              ? 'transform 750ms cubic-bezier(0.22, 1, 0.36, 1)'
              : 'none',
          }}
          className="flex h-full will-change-transform"
        >
          {loopTrack.map((panel, idx) => (
            <div
              key={`${panel.id}-${idx}`}
              onClick={onPanelClick ? () => onPanelClick(panel) : undefined}
              role={onPanelClick ? 'button' : undefined}
              tabIndex={onPanelClick ? 0 : undefined}
              onKeyDown={
                onPanelClick
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onPanelClick(panel);
                      }
                    }
                  : undefined
              }
              aria-label={onPanelClick ? `Inspect ${panel.alt}` : undefined}
              style={{ flexBasis: 'calc(100% / var(--cols))' }}
              className={`shrink-0 grow-0 h-full border-r border-black overflow-hidden ${
                panel.bgClass ?? 'bg-white'
              } ${onPanelClick ? 'cursor-pointer group' : ''}`}
            >
              <img
                alt={panel.alt}
                src={panel.src}
                className={`block size-full ${
                  panel.imgClass ?? 'object-cover object-center'
                } ${
                  onPanelClick
                    ? 'transition-transform duration-500 group-hover:scale-[1.03]'
                    : ''
                }`}
              />
            </div>
          ))}
        </div>

        {/* Soft top gradient so sticky white hero Navbar text reads crisply */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-[104px] sm:h-[112px] bg-gradient-to-b from-black/50 via-black/18 to-transparent z-10 ${
            reserveNavbarOnMobile ? 'hidden sm:block' : ''
          }`}
        />

        {/* Back to Home link positioned cleanly below floating hero navbar */}
        <button
          type="button"
          onClick={onBackHome}
          className={`absolute left-4 sm:left-[28px] ${
            reserveNavbarOnMobile
              ? 'top-3.5 sm:top-[104px] lg:top-[112px]'
              : 'top-[76px] sm:top-[104px] lg:top-[112px]'
          } z-20 inline-flex items-center gap-2 bg-white/95 hover:bg-[#ff5159] hover:text-white border border-black px-3.5 sm:px-4 py-2 font-barlow font-bold text-[11px] sm:text-[12px] tracking-[2px] uppercase text-black transition-colors cursor-pointer`}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>

        {/* Compact Rounded Image Count Indicator & Red-Hover Arrow Controls */}
        <div className="absolute right-4 sm:right-[28px] bottom-4 sm:bottom-[22px] z-20 flex items-center gap-2 sm:gap-2.5">
          <div className="flex items-center gap-1.5 rounded-full bg-white/90 border border-black/25 px-2.5 h-[24px] max-w-[55vw] overflow-x-auto no-scrollbar">
            {panels.map((panel, idx) => {
              const isActive = idx === normalizedActive;
              return (
                <button
                  key={panel.id}
                  type="button"
                  onClick={() => handleSelectDot(idx)}
                  aria-label={`Show slide ${idx + 1}`}
                  className={`h-[7px] shrink-0 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-[18px] bg-black'
                      : 'w-[7px] bg-black/25 hover:bg-[#ff5159]'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="size-[38px] bg-white/95 hover:bg-[#ff5159] border border-black flex items-center justify-center text-black hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="size-[38px] bg-white/95 hover:bg-[#ff5159] border border-black flex items-center justify-center text-black hover:text-white transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Red Marquee Ticker directly beneath hero carousel */}
      <div className="relative z-20 -mt-[1px]">
        <MarqueeTicker variant="red" />
      </div>
    </div>
  );
};
