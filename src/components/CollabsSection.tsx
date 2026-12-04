import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useThemeConfig } from '../config/ThemeContext';
import {
  collabLoamAnsh53,
  collabLoamAnsh55,
  collabLoamMona67,
  collabLoamMona69,
  collabLoamSanatan58,
  collabLoamVinayak61,
  collabLoamVinayak63,
  imgProductTaxiBlue,
} from '../assets';

interface LoamCollabSlide {
  id: string;
  productId: string;
  artist: string;
  edition: string;
  image: string;
  alt: string;
}

const LOAM_COLLAB_CARS: readonly LoamCollabSlide[] = [
  {
    id: 'ansh-03',
    productId: 'ansh-kumar-car-03-1-1',
    artist: 'Ansh Kumar',
    edition: 'Ansh Kumar, Car 03 (1 of 1)',
    image: collabLoamAnsh55,
    alt: 'Method, PlayStaples and LOAM wooden car by Ansh Kumar, Car 03',
  },
  {
    id: 'vinayak-03',
    productId: 'vinayak-sarwankar-car-03-1-1',
    artist: 'Vinayak Sarwankar',
    edition: 'Vinayak Sarwankar, Car 03 (1 of 1)',
    image: collabLoamVinayak63,
    alt: 'Method, PlayStaples and LOAM wooden car by Vinayak Sarwankar, Car 03',
  },
  {
    id: 'sanatan-02',
    productId: 'sanatan-vatsayan-car-02-1-1',
    artist: 'Sanatan Vatsayan',
    edition: 'Sanatan Vatsayan, Car 02 (1 of 1)',
    image: collabLoamSanatan58,
    alt: 'Method, PlayStaples and LOAM wooden car by Sanatan Vatsayan, Car 02',
  },
  {
    id: 'mona-03',
    productId: 'mona-sharma-car-03-1-1',
    artist: 'Mona Sharma',
    edition: 'Mona Sharma, Car 03 (1 of 1)',
    image: collabLoamMona69,
    alt: 'Method, PlayStaples and LOAM wooden car by Mona Sharma, Car 03',
  },
  {
    id: 'ansh-01',
    productId: 'ansh-kumar-car-01-1-1',
    artist: 'Ansh Kumar (01)',
    edition: 'Ansh Kumar, Car 01 (1 of 1)',
    image: collabLoamAnsh53,
    alt: 'Method, PlayStaples and LOAM wooden car by Ansh Kumar, Car 01',
  },
  {
    id: 'vinayak-01',
    productId: 'vinayak-sarwankar-car-01-1-1',
    artist: 'Vinayak (01)',
    edition: 'Vinayak Sarwankar, Car 01 (1 of 1)',
    image: collabLoamVinayak61,
    alt: 'Method, PlayStaples and LOAM wooden car by Vinayak Sarwankar, Car 01',
  },
  {
    id: 'mona-01',
    productId: 'mona-sharma-car-01-1-1',
    artist: 'Mona (01)',
    edition: 'Mona Sharma, Car 01 (1 of 1)',
    image: collabLoamMona67,
    alt: 'Method, PlayStaples and LOAM wooden car by Mona Sharma, Car 01',
  },
];

interface ZoomPreviewState {
  image: string;
  alt: string;
}

interface CollabsSectionProps {
  onOpenCollabs?: () => void;
  onSelectProduct?: (productId: string) => void;
}

export const CollabsSection: React.FC<CollabsSectionProps> = ({
  onOpenCollabs,
  onSelectProduct,
}) => {
  const { collabsSection } = useThemeConfig();
  const [loamIdx, setLoamIdx] = useState(0);
  const [zoomedItem, setZoomedItem] = useState<ZoomPreviewState | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });
  const ambientY = useTransform(smoothScroll, [0, 1], [-45, 45]);
  const leftCarY = useTransform(smoothScroll, [0, 1], [42, -46]);
  const rightCarY = useTransform(smoothScroll, [0, 1], [-30, 38]);

  const activeLoam = LOAM_COLLAB_CARS[loamIdx];

  const stepLoam = (e: React.MouseEvent, delta: -1 | 1) => {
    e.stopPropagation();
    setLoamIdx(
      (prev) => (prev + delta + LOAM_COLLAB_CARS.length) % LOAM_COLLAB_CARS.length,
    );
  };

  return (
    <section
      ref={sectionRef}
      id="collabs"
      data-nav-surface="light"
      className="w-full bg-white flex flex-col"
    >
      {/* Split Header Strip: COLLABS left, SPECIALS right, separated by a 1px vertical centerline */}
      <div className="w-full bg-white grid grid-cols-2 shrink-0">
        <div className="border-r border-black px-3.5 sm:px-[25px] py-2 sm:py-[10px] flex items-center">
          <button
            type="button"
            onClick={() => onOpenCollabs?.()}
            className="font-noka font-bold text-[24px] sm:text-[50px] md:text-[64px] lg:text-[84px] leading-[0.95] tracking-[-0.8px] sm:tracking-[-2px] text-black hover:text-[#ff5159] transition-colors uppercase whitespace-nowrap cursor-pointer text-left"
          >
            {collabsSection.leftHeading}
          </button>
        </div>
        <div className="px-3.5 sm:px-[25px] py-2 sm:py-[10px] flex items-center justify-end">
          <button
            type="button"
            onClick={() => onSelectProduct?.('kaali-peeli')}
            className="font-noka font-bold text-[24px] sm:text-[50px] md:text-[64px] lg:text-[84px] leading-[0.95] tracking-[-0.8px] sm:tracking-[-2px] text-black hover:text-[#ff5159] transition-colors uppercase text-right whitespace-nowrap cursor-pointer"
          >
            {collabsSection.rightHeading}
          </button>
        </div>
      </div>

      {/* Full-Width 2-Car Showcase (stays 2-column side-by-side on mobile & desktop) */}
      <div className="w-full grid grid-cols-2 border-y border-black overflow-hidden">
        {/* Left Panel: Original Website METHOD x PLAYSTAPLES x LOAM Collab Cars */}
        <div
          onClick={() => {
            if (onOpenCollabs) {
              onOpenCollabs();
              return;
            }
            if (onSelectProduct) {
              onSelectProduct(activeLoam.productId);
              return;
            }
            setZoomedItem({ image: activeLoam.image, alt: activeLoam.alt });
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              if (onOpenCollabs) {
                onOpenCollabs();
                return;
              }
              if (onSelectProduct) {
                onSelectProduct(activeLoam.productId);
                return;
              }
              setZoomedItem({ image: activeLoam.image, alt: activeLoam.alt });
            }
          }}
          aria-label="Open LOAM x Play Staples collaborations page"
          className="relative h-[255px] sm:h-[360px] md:h-[calc(100vh-145px)] md:min-h-[520px] md:max-h-[760px] w-full overflow-hidden flex items-center justify-center cursor-pointer group bg-[#dfe3e6] border-r border-black"
        >
          {/* Full-bleed edge-to-edge ambient fill matched to white wall & wood shelf */}
          <motion.img
            key={`bg-${activeLoam.id}`}
            alt=""
            aria-hidden="true"
            src={activeLoam.image}
            style={{ y: ambientY }}
            className="absolute inset-0 size-full object-cover object-center pointer-events-none select-none opacity-85 scale-125 blur-3xl"
          />

          {/* Complete Uncropped LOAM Collab Car with Parallax */}
          <motion.div
            style={{ y: leftCarY }}
            className="relative z-10 h-[84%] sm:h-[86%] w-full flex items-center justify-center"
          >
            <img
              alt={activeLoam.alt}
              src={activeLoam.image}
              className="h-full w-auto max-w-[92%] sm:max-w-[90%] object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03] drop-shadow-[0_18px_36px_rgba(0,0,0,0.16)]"
            />
          </motion.div>

          {/* Bottom Artist Controls for Method, LOAM and PlayStaples */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-2 inset-x-2 sm:bottom-3.5 sm:inset-x-4 z-20 flex items-center justify-between gap-1.5 sm:gap-2 pointer-events-auto"
          >
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar bg-white border border-black px-1.5 sm:px-2 py-0.5 sm:py-1 min-w-0">
              <button
                type="button"
                onClick={() => onOpenCollabs?.()}
                className="font-rajdhani font-bold text-[10px] sm:text-xs text-black/80 hover:text-[#ff5159] transition-colors sm:pr-2 sm:border-r sm:border-black/20 whitespace-nowrap cursor-pointer shrink-0"
              >
                <span className="md:hidden">LOAM</span>
                <span className="hidden md:inline">{collabsSection.leftLabel}</span>
              </button>
              <div className="hidden sm:flex items-center gap-1">
                {LOAM_COLLAB_CARS.slice(0, 4).map((slide, idx) => {
                  const isSelected = loamIdx === idx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setLoamIdx(idx)}
                      className={`px-2 py-0.5 font-rajdhani font-semibold text-xs whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                        isSelected
                          ? 'bg-black text-white'
                          : 'text-black/75 hover:text-black'
                      }`}
                    >
                      <span className="lg:hidden">{slide.artist.split(' ')[0]}</span>
                      <span className="hidden lg:inline">{slide.artist}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={(e) => stepLoam(e, -1)}
                aria-label="Previous car"
                className="w-6 h-6 sm:w-7 sm:h-7 bg-white hover:bg-[#ff5159] border border-black flex items-center justify-center text-black hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
              <button
                type="button"
                onClick={(e) => stepLoam(e, 1)}
                aria-label="Next car"
                className="w-6 h-6 sm:w-7 sm:h-7 bg-white hover:bg-[#ff5159] border border-black flex items-center justify-center text-black hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Panel: SPECIALS — Kaali-Peeli Bombay Taxi */}
        <div
          onClick={() => {
            if (onSelectProduct) {
              onSelectProduct('kaali-peeli');
              return;
            }
            setZoomedItem({
              image: imgProductTaxiBlue,
              alt: 'Kaali-Peeli Bombay Taxi special edition wooden collectible',
            });
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              if (onSelectProduct) {
                onSelectProduct('kaali-peeli');
                return;
              }
              setZoomedItem({
                image: imgProductTaxiBlue,
                alt: 'Kaali-Peeli Bombay Taxi special edition wooden collectible',
              });
            }
          }}
          aria-label="Open Kaali-Peeli Bombay Taxi"
          className="relative h-[255px] sm:h-[360px] md:h-[calc(100vh-145px)] md:min-h-[520px] md:max-h-[760px] w-full overflow-hidden flex items-center justify-center cursor-pointer group bg-[#2e3854]"
        >
          {/* Full-bleed Ambient Tone Match */}
          <motion.img
            alt=""
            aria-hidden="true"
            src={imgProductTaxiBlue}
            style={{ y: ambientY }}
            className="absolute inset-0 size-full object-cover object-center pointer-events-none select-none opacity-85 scale-125 blur-3xl"
          />

          {/* Complete Uncropped Kaali-Peeli Special Edition Frame with Counter-Parallax */}
          <motion.div
            style={{ y: rightCarY }}
            className="relative z-10 h-[86%] sm:h-[90%] w-full flex items-center justify-center"
          >
            <img
              alt="Kaali-Peeli Bombay Taxi special edition wooden collectible"
              src={imgProductTaxiBlue}
              className="h-full w-auto max-w-[92%] sm:max-w-[90%] object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03] drop-shadow-[0_20px_40px_rgba(0,0,0,0.28)]"
            />
          </motion.div>

          <div className="absolute bottom-2 left-2 sm:bottom-3.5 sm:left-4 z-20 px-2 sm:px-3 py-0.5 sm:py-1 border border-black bg-white text-black">
            <span className="font-rajdhani font-semibold text-[10px] sm:text-xs whitespace-nowrap block">
              <span className="sm:hidden">Bombay Taxi</span>
              <span className="hidden sm:inline">{collabsSection.rightLabel}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Full-Res Inspection Lightbox */}
      {zoomedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 cursor-zoom-out"
          onClick={() => setZoomedItem(null)}
        >
          <button
            type="button"
            onClick={() => setZoomedItem(null)}
            aria-label="Close collab preview"
            className="absolute top-5 right-5 w-10 h-10 bg-white border border-black flex items-center justify-center text-black hover:bg-[#ff5159] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            alt={zoomedItem.alt}
            src={zoomedItem.image}
            className="max-h-[90vh] max-w-[92vw] object-contain border-2 border-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};
