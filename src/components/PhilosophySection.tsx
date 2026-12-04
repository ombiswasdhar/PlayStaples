import React from 'react';
import {
  img41927765189633Adfc3D3De186846Ac96,
  img41927765189633Adfc3D3De186846Ac97,
  img48107979052C9E92Fb4316Fe55114E644,
  img48107979052C9E92Fb4316Fe55114E649,
  imgA235E9Ca84F4652Cc501464962A9E0Da1,
  imgB123D09Ebd9E589226Ad109C4A1C9F4F1,
  imgB123D09Ebd9E589226Ad109C4A1C9F4F2,
  imgD866A72A674B02Bf16E2Cc80Fb023D201,
  imgDesignedFor,
  imgEngineeredTo,
  bombayPartsKit,
  imgHammer,
  imgHammer1,
  imgImage146,
  imgPencil,
  imgPencil1,
  imgPlayWordmark,
  imgStayWordmark,
  imgThePhilosophy,
  imgTree,
  imgTree1,
  imgVector67,
  imgVector68,
  imgVector69,
  imgVector70,
  konkanFleet,
  ladakhStacked,
  madrasChassisFleet,
  rawCarsLineup,
  trackLoopPlay,
  twoHandsPlay,
  vagatorFleet,
  woodPartsFlatlay,
} from '../assets';
import { useIsDesktop } from '../lib/useMediaQuery';
import { ScaledStage } from './ScaledStage';

interface TvFloatPreset {
  x: number;
  y: number;
  rotate: number;
  duration: number;
  delay: number;
}

const TV_FLOAT_PRESETS: readonly TvFloatPreset[] = [
  { x: 10, y: 24, rotate: 1.4, duration: 8.2, delay: -1.1 },
  { x: -12, y: 26, rotate: -1.3, duration: 9.1, delay: -3.4 },
  { x: 8, y: 20, rotate: 1.1, duration: 7.6, delay: -5.2 },
  { x: -10, y: 24, rotate: -1.5, duration: 8.8, delay: -2.0 },
  { x: 11, y: 22, rotate: 1.2, duration: 9.4, delay: -6.3 },
  { x: -8, y: 20, rotate: -1.1, duration: 7.8, delay: -0.7 },
  { x: 10, y: 24, rotate: 1.3, duration: 8.6, delay: -4.1 },
  { x: -11, y: 22, rotate: -1.2, duration: 9.0, delay: -2.9 },
  { x: 9, y: 18, rotate: 1.0, duration: 8.4, delay: -5.8 },
  { x: -9, y: 20, rotate: -1.4, duration: 7.4, delay: -1.6 },
];

function getTvFloatStyle(index: number): React.CSSProperties {
  const preset = TV_FLOAT_PRESETS[index % TV_FLOAT_PRESETS.length];
  return {
    '--float-x': `${preset.x}px`,
    '--float-y': `${preset.y}px`,
    '--float-r': `${preset.rotate}deg`,
    '--float-duration': `${preset.duration}s`,
    '--float-delay': `${preset.delay}s`,
  } as React.CSSProperties;
}

interface MobileTvItem {
  id: string;
  src: string;
  alt: string;
  posClass: string;
  tiltClass: string;
  innerRotateClass: string;
  imgClass?: string;
}

const MOBILE_TV_MONITORS: readonly MobileTvItem[] = [
  {
    id: 'tv-1',
    src: woodPartsFlatlay,
    alt: 'Wooden craft assembly',
    posClass: 'top-[46px] -left-7 sm:left-2 w-[90px] h-[80px] sm:w-[152px] sm:h-[136px]',
    tiltClass: '-rotate-[18deg]',
    innerRotateClass: 'rotate-[1deg]',
  },
  {
    id: 'tv-2',
    src: imgImage146,
    alt: 'Wooden car fleet',
    posClass: 'top-[38px] -right-7 sm:right-2 w-[88px] h-[78px] sm:w-[148px] sm:h-[134px]',
    tiltClass: 'rotate-[16deg]',
    innerRotateClass: '-rotate-[1deg]',
  },
  {
    id: 'tv-3',
    src: rawCarsLineup,
    alt: 'Raw wooden vehicle cutouts',
    posClass: 'top-[225px] -right-7 sm:right-3 w-[88px] h-[78px] sm:w-[148px] sm:h-[130px]',
    tiltClass: 'rotate-[3deg]',
    innerRotateClass: 'rotate-0',
  },
  {
    id: 'tv-4',
    src: madrasChassisFleet,
    alt: 'Painted chassis details',
    posClass: 'top-[285px] -left-7 sm:left-2 w-[88px] h-[78px] sm:w-[148px] sm:h-[134px]',
    tiltClass: 'rotate-[16deg]',
    innerRotateClass: '-rotate-[1deg]',
  },
  {
    id: 'tv-5',
    src: ladakhStacked,
    alt: 'Stacked wooden vehicles',
    posClass: 'top-[485px] -right-7 sm:right-2 w-[90px] h-[80px] sm:w-[152px] sm:h-[136px]',
    tiltClass: '-rotate-[14deg]',
    innerRotateClass: 'rotate-0',
  },
  {
    id: 'tv-6',
    src: bombayPartsKit,
    alt: 'Disassembled wooden parts kit',
    posClass: 'top-[565px] -left-7 sm:left-2 w-[90px] h-[80px] sm:w-[152px] sm:h-[136px]',
    tiltClass: '-rotate-[22deg]',
    innerRotateClass: 'rotate-0',
  },
  {
    id: 'tv-7',
    src: twoHandsPlay,
    alt: 'Play interaction',
    posClass: 'top-[765px] -right-7 sm:right-2 w-[88px] h-[78px] sm:w-[148px] sm:h-[132px]',
    tiltClass: '-rotate-[12deg]',
    innerRotateClass: 'rotate-0',
  },
  {
    id: 'tv-8',
    src: konkanFleet,
    alt: 'Wooden buses fleet',
    posClass: 'top-[895px] -left-7 sm:left-2 w-[88px] h-[78px] sm:w-[146px] sm:h-[130px]',
    tiltClass: '-rotate-[2deg]',
    innerRotateClass: 'rotate-0',
  },
  {
    id: 'tv-9',
    src: vagatorFleet,
    alt: 'Wooden toy vehicles on desk',
    posClass: 'top-[1045px] -right-7 sm:right-2 w-[86px] h-[76px] sm:w-[144px] sm:h-[128px]',
    tiltClass: 'rotate-[15deg]',
    innerRotateClass: 'rotate-0',
  },
  {
    id: 'tv-10',
    src: trackLoopPlay,
    alt: 'Modular wooden track play',
    posClass: 'bottom-[42px] -left-7 sm:left-2 w-[88px] h-[78px] sm:w-[146px] sm:h-[130px]',
    tiltClass: '-rotate-[5deg]',
    innerRotateClass: 'rotate-0',
  },
];

export const PhilosophySection: React.FC = () => {
  const isDesktop = useIsDesktop();

  if (!isDesktop) {
    return (
      <section
        id="about"
        data-nav-surface="dark"
        className="relative z-30 w-full overflow-hidden text-[#f5f0e8] pt-3.5 pb-12 sm:py-10"
        style={{
          backgroundImage:
            'linear-gradient(84deg, rgb(32, 32, 32) 21.616%, rgb(66, 66, 66) 71.877%, rgb(94, 94, 94) 103.59%, rgb(134, 134, 134) 113.95%)',
        }}
      >
        {/* Multiplied wavy contour backdrops matching desktop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none overflow-hidden"
        >
          <img
            alt=""
            src={img48107979052C9E92Fb4316Fe55114E649}
            className="absolute -left-24 top-20 w-[130%] max-w-none opacity-65 mix-blend-multiply rotate-180 -scale-y-100"
          />
          <img
            alt=""
            src={img48107979052C9E92Fb4316Fe55114E649}
            className="absolute -left-20 top-[560px] w-[130%] max-w-none opacity-65 mix-blend-multiply rotate-180"
          />
          <img
            alt=""
            src={img48107979052C9E92Fb4316Fe55114E644}
            className="absolute -right-24 bottom-0 w-[130%] max-w-none opacity-55 mix-blend-multiply"
          />
        </div>

        {/* Floating Tilted Red-Framed TV Monitors on Left & Right Edges */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          {MOBILE_TV_MONITORS.map((tv) => (
            <div
              key={tv.id}
              className={`absolute ${tv.posClass} ${tv.tiltClass} drop-shadow-[-6px_10px_8px_rgba(0,0,0,0.42)]`}
            >
              <div className="relative size-full">
                <div
                  className={`absolute inset-[13%_11%_14%_11%] overflow-hidden bg-white ${tv.innerRotateClass}`}
                >
                  <img
                    alt={tv.alt}
                    src={tv.src}
                    className={`size-full object-cover ${tv.imgClass ?? ''}`}
                  />
                </div>
                <img
                  alt=""
                  src={img41927765189633Adfc3D3De186846Ac96}
                  className="relative z-10 size-full object-contain"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Top Header Ribbon: Designed for Play (left) + Engineered to Stay (right) */}
        <div className="relative z-20 flex items-start justify-between px-3 sm:px-6">
          <div className="flex flex-col items-start">
            <img
              alt="Designed for"
              src={imgDesignedFor}
              className="h-[14px] sm:h-[22px] w-auto object-contain"
            />
            <img
              alt="Play"
              src={imgPlayWordmark}
              className="h-[22px] sm:h-[34px] w-auto object-contain -mt-1"
            />
          </div>

          <div className="flex flex-col items-end">
            <img
              alt="Engineered to"
              src={imgEngineeredTo}
              className="h-[14px] sm:h-[22px] w-auto object-contain"
            />
            <img
              alt="Stay"
              src={imgStayWordmark}
              className="h-[22px] sm:h-[34px] w-auto object-contain -mt-1"
            />
          </div>
        </div>

        {/* THE PHILOSOPHY Display Mark */}
        <div className="relative z-20 flex justify-center mt-2 mb-7 sm:mb-9">
          <img
            alt="The Philosophy"
            src={imgThePhilosophy}
            className="h-[34px] sm:h-[52px] w-auto object-contain"
          />
        </div>

        {/* 6 Staggered Editorial Philosophy Blocks between the TV edges */}
        <div className="relative z-20 max-w-[660px] mx-auto px-[66px] sm:px-[148px] space-y-8 sm:space-y-12 text-center">
          {/* 1. SOURCED FROM NATURE */}
          <article className="space-y-2">
            <h3 className="font-barlow font-black text-[24px] sm:text-[34px] leading-[0.95] tracking-[-0.5px] uppercase text-[#f5f0e8]">
              SOURCED FROM
              <span className="inline-flex items-center justify-center gap-2 ml-1.5">
                <img alt="" className="size-4 sm:size-6" src={imgTree1} />
                <span>NATURE</span>
                <img alt="" className="size-4 sm:size-6" src={imgTree} />
              </span>
            </h3>
            <p className="font-outfit font-normal text-[12px] sm:text-[15px] leading-[1.35] text-[#f5f0e8]/95">
              Every Play Staples vehicle is handcrafted from responsibly sourced Indian hardwood. No plastic. No shortcuts. Objects that outlast trends, designed to be passed down.
            </p>
          </article>

          {/* 2. CRAFTED FROM QUALITY */}
          <article className="space-y-2 pl-4 sm:pl-6">
            <h3 className="font-barlow font-black text-[24px] sm:text-[34px] leading-[0.95] tracking-[-0.5px] uppercase text-[#f5f0e8]">
              CRAFTED FROM
              <br />
              <span className="inline-flex items-center justify-center gap-2">
                <img
                  alt=""
                  className="h-5 sm:h-7 w-auto object-contain"
                  src={imgD866A72A674B02Bf16E2Cc80Fb023D201}
                />
                <span>QUALITY</span>
                <img
                  alt=""
                  className="h-5 sm:h-7 w-auto object-contain -scale-y-100 rotate-180"
                  src={imgD866A72A674B02Bf16E2Cc80Fb023D201}
                />
              </span>
            </h3>
            <div className="font-outfit font-normal text-[12px] sm:text-[15px] leading-[1.35] text-[#f5f0e8]/95 space-y-2.5">
              <p>
                At Play Staples, we blend nature’s strength with refined design. Our toys are meticulously assembled using thoughtfully sourced beechwood and durable metals.
              </p>
              <p>
                Rigorously tested for global safety and free from harmful chemicals, each piece is built to deliver beautiful, eco-friendly, and enduring play.
              </p>
            </div>
          </article>

          {/* 3. BUILT LOCALLY WITH CARE */}
          <article className="space-y-2 pr-4 sm:pr-6">
            <h3 className="font-barlow font-black text-[24px] sm:text-[34px] leading-[0.95] tracking-[-0.5px] uppercase text-[#f5f0e8]">
              BUILT LOCALLY
              <br />
              <span className="inline-flex items-center justify-center gap-2">
                <img
                  alt=""
                  className="size-4 sm:size-6 -scale-y-100 rotate-180"
                  src={imgHammer}
                />
                <span>WITH CARE</span>
                <img alt="" className="size-4 sm:size-6" src={imgHammer1} />
              </span>
            </h3>
            <div className="font-outfit font-normal text-[12px] sm:text-[15px] leading-[1.35] text-[#f5f0e8]/95 space-y-2.5">
              <p>
                Proudly handcrafted in India, our toys honor the enduring artistry of toy-making. Skilled artisans meticulously shape, sand, and finish every curve by hand using eco-friendly practices.
              </p>
              <p>
                By supporting local craftsmanship, we reduce our carbon footprint and deliver one-of-a-kind, timeless quality in a world of disposable goods.
              </p>
            </div>
          </article>

          {/* 4. FOR DREAMERS OF ALL AGES */}
          <article className="space-y-2 pl-4 sm:pl-6">
            <h3 className="font-barlow font-black text-[24px] sm:text-[34px] leading-[0.95] tracking-[-0.5px] uppercase text-[#f5f0e8]">
              FOR DREAMERS OF
              <br />
              <span className="inline-flex items-center justify-center gap-2">
                <img
                  alt=""
                  className="size-4 sm:size-6 object-cover"
                  src={imgA235E9Ca84F4652Cc501464962A9E0Da1}
                />
                <span>ALL AGES</span>
                <img
                  alt=""
                  className="size-4 sm:size-6 object-cover -scale-y-100 rotate-180"
                  src={imgA235E9Ca84F4652Cc501464962A9E0Da1}
                />
              </span>
            </h3>
            <p className="font-outfit font-normal text-[12px] sm:text-[15px] leading-[1.35] text-[#f5f0e8]/95">
              Designed for the modern human. We blend imaginative play, timeless craftsmanship, and collector’s value to bring generations together through beautifully crafted toys.
            </p>
          </article>

          {/* 5. OPEN-ENDED PLAY */}
          <article className="space-y-2 pr-4 sm:pr-6">
            <h3 className="font-barlow font-black text-[24px] sm:text-[34px] leading-[0.95] tracking-[-0.5px] uppercase text-[#f5f0e8]">
              OPEN-ENDED
              <br />
              <span className="inline-flex items-center justify-center gap-2">
                <img
                  alt=""
                  className="h-5 sm:h-7 w-auto object-contain"
                  src={imgD866A72A674B02Bf16E2Cc80Fb023D201}
                />
                <span>PLAY</span>
                <img
                  alt=""
                  className="h-5 sm:h-7 w-auto object-contain -scale-y-100 rotate-180"
                  src={imgD866A72A674B02Bf16E2Cc80Fb023D201}
                />
              </span>
            </h3>
            <div className="font-outfit font-normal text-[12px] sm:text-[15px] leading-[1.35] text-[#f5f0e8]/95 space-y-2.5">
              <p>
                We believe toys are more than objects. They are tools for storytelling and bridges between generations. In an increasingly digital world, we aim to bring back the joy of tactile, imagination-driven experiences.
              </p>
              <p>
                With simple shapes and no rigid instructions, our intentionally minimalistic wooden vehicles invite children to explore boundless creativity while giving adults a nostalgic connection to their own childhoods.
              </p>
            </div>
          </article>

          {/* 6. TIMELESS DESIGN */}
          <article className="space-y-2 pl-2 sm:pl-4">
            <h3 className="font-barlow font-black text-[24px] sm:text-[34px] leading-[0.95] tracking-[-0.5px] uppercase text-[#f5f0e8] inline-flex items-center justify-center gap-1.5 flex-wrap">
              <img
                alt=""
                className="size-4 sm:size-6 -scale-y-100 rotate-180"
                src={imgPencil}
              />
              <span>TIMELESS DESIGN</span>
              <img alt="" className="size-4 sm:size-6" src={imgPencil1} />
            </h3>
            <div className="font-outfit font-normal text-[12px] sm:text-[15px] leading-[1.35] text-[#f5f0e8]/95 space-y-2.5">
              <p>
                Our designs balance simplicity with elegance, creating toys that are timeless yet contemporary. Each piece is made to appeal across generations, from the young to the young-at-heart.
              </p>
              <p>
                Each toy is a small piece of functional art, made to look beautiful in any setting, whether it’s a child’s playroom or an adult’s bookshelf.
              </p>
            </div>
          </article>
        </div>
      </section>
    );
  }

  return (
    <section
      id="about"
      data-nav-surface="dark"
      className="relative z-30 w-full"
    >
      <ScaledStage designWidth={1920} designHeight={2422} allowVerticalOverflow>
        <div className="relative w-[1923px] h-[2422px]">
          {/* Charcoal gradient backdrop (clipped at 2421.74px just like Figma) */}
          <div
            data-nav-surface="dark"
            className="absolute top-0 left-0 w-[1923px] h-[2422px] overflow-hidden"
          >
            <div
              className="absolute h-[2426px] left-[-9px] top-[-2px] w-[1946.987px]"
              style={{
                backgroundImage:
                  'linear-gradient(73.52882519243336deg, rgb(32, 32, 32) 21.616%, rgb(66, 66, 66) 71.877%, rgb(94, 94, 94) 103.59%, rgb(134, 134, 134) 113.95%)',
              }}
            />

            {/* Wavy contour line textures */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute flex h-[1551.193px] items-center justify-center left-[-296.85px] mix-blend-multiply top-[868.55px] w-[1299.324px]">
                <div className="-scale-y-100 flex-none rotate-180">
                  <div className="h-[1551.193px] relative w-[1299.324px]">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img
                        alt=""
                        className="absolute h-[134.98%] left-0 max-w-none top-0 w-full"
                        src={img48107979052C9E92Fb4316Fe55114E649}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute flex h-[1020.469px] items-center justify-center left-[-129.93px] mix-blend-multiply top-[-2px] w-[1299.324px]">
                <div className="flex-none rotate-180">
                  <div className="h-[1020.469px] relative w-[1299.324px]">
                    <div className="absolute inset-0 opacity-74 overflow-hidden pointer-events-none">
                      <img
                        alt=""
                        className="absolute h-[127.33%] left-0 max-w-none top-0 w-full"
                        src={img48107979052C9E92Fb4316Fe55114E644}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute h-[976.492px] left-[680.65px] mix-blend-multiply top-[171.91px] w-[1299.324px]">
                <div className="absolute inset-0 opacity-65 overflow-hidden pointer-events-none">
                  <img
                    alt=""
                    className="absolute h-[133.06%] left-0 max-w-none top-0 w-full"
                    src={img48107979052C9E92Fb4316Fe55114E644}
                  />
                </div>
              </div>

              <div className="absolute flex h-[977px] items-center justify-center left-[681px] mix-blend-multiply top-[1149px] w-[1300px]">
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

              <div className="absolute h-[313.837px] left-[680.65px] mix-blend-multiply top-[2105.9px] w-[1299.324px]">
                <div className="absolute inset-0 opacity-65 overflow-hidden pointer-events-none">
                  <img
                    alt=""
                    className="absolute h-[414.01%] left-0 max-w-none top-0 w-full"
                    src={img48107979052C9E92Fb4316Fe55114E644}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Top Header Ribbon: dESIGNED FOR PLAY / Engineered to STAY */}
          <div className="absolute flex h-[70.963px] items-center justify-center left-[1506.22px] top-[54.97px] w-[112.941px]">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="h-[70.963px] relative w-[112.941px]">
                <div className="absolute inset-[0_-0.88%_-1.41%_0]">
                  <img alt="" className="block max-w-none size-full" src={imgVector69} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute flex h-[70.963px] items-center justify-center left-[1762.08px] top-[50.97px] w-[112.941px]">
            <div className="-scale-y-100 flex-none">
              <div className="h-[70.963px] relative w-[112.941px]">
                <div className="absolute inset-[0_-0.88%_-1.41%_0]">
                  <img alt="" className="block max-w-none size-full" src={imgVector70} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bg-white h-[66.965px] left-[1511.21px] top-[54.97px] w-[360.812px]" />
          <div className="absolute bg-[#ffe100] h-[66.965px] left-[395.79px] top-[54.97px] w-[360.812px]" />

          <img
            alt="Engineered to"
            src={imgEngineeredTo}
            className="absolute left-[1076.73px] top-[54.39px] w-[408px] h-[81px] pointer-events-none select-none z-10"
          />

          <img
            alt="STAY"
            src={imgStayWordmark}
            className="absolute left-[1535.26px] top-[-1.66px] w-[329px] h-[164px] pointer-events-none select-none z-10"
          />

          <div className="absolute h-[70.963px] left-[647.66px] top-[54.97px] w-[112.941px]">
            <div className="absolute inset-[0_-0.88%_-1.41%_0]">
              <img alt="" className="block max-w-none size-full" src={imgVector67} />
            </div>
          </div>
          <div className="absolute flex h-[70.963px] items-center justify-center left-[391.8px] top-[50.97px] w-[112.941px]">
            <div className="flex-none rotate-180">
              <div className="h-[70.963px] relative w-[112.941px]">
                <div className="absolute inset-[0_-0.88%_-1.41%_0]">
                  <img alt="" className="block max-w-none size-full" src={imgVector68} />
                </div>
              </div>
            </div>
          </div>

          <div className="absolute flex items-center justify-center left-[733.62px] size-[78.071px] top-[-5px] z-20">
            <div className="flex-none rotate-[35.51deg]">
              <div className="relative size-[55.971px]">
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-cover size-full"
                  src={imgB123D09Ebd9E589226Ad109C4A1C9F4F1}
                />
              </div>
            </div>
          </div>
          <div className="absolute flex items-center justify-center left-[1453.24px] size-[78.071px] top-[-5px] z-20">
            <div className="flex-none rotate-[35.51deg]">
              <div className="relative size-[55.971px]">
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-cover size-full"
                  src={imgB123D09Ebd9E589226Ad109C4A1C9F4F2}
                />
              </div>
            </div>
          </div>

          <img
            alt="PLAY"
            src={imgPlayWordmark}
            className="absolute left-[406.34px] top-[-6px] w-[348px] h-[194px] pointer-events-none select-none z-10"
          />

          <img
            alt="dESIGNED FOR"
            src={imgDesignedFor}
            className="absolute left-[49.45px] top-[49.83px] w-[331px] h-[79px] pointer-events-none select-none z-10"
          />

          {/* THE PHILOSOPHY */}
          <h2 className="-translate-x-1/2 absolute font-rajdhani font-bold leading-[86.133px] left-[calc(50%-0.28px)] text-[#f5f0e8] text-[107.944px] text-center top-[265.86px] uppercase whitespace-nowrap">
            THE PHILOSOPHY
          </h2>

          {/* 1. SOURCED FROM NATURE */}
          <div className="absolute contents left-[668.45px] top-[432.08px]">
            <div className="-translate-x-1/2 absolute font-outfit font-normal h-[174.378px] left-1/2 text-[#f5f0e8] text-[24.219px] text-center top-[624.85px] tracking-[1.4618px] w-[586.103px]">
              <p className="leading-[24.219px] mb-4">
                Every Play Staples vehicle is handcrafted from responsibly sourced Indian hardwood. No plastic. No shortcuts. Objects that outlast trends,
              </p>
              <p className="leading-[24.219px]">designed to be passed down.</p>
            </div>
            <p className="-translate-x-1/2 absolute font-barlow font-black leading-[74.318px] left-[963.43px] text-[#f5f0e8] text-[78.23px] text-center top-[432.08px] tracking-[-1.9557px] uppercase w-[586.722px]">
              SOURCED FROM NATURE
            </p>
            <img
              alt=""
              className="absolute left-[1085.75px] size-[54.818px] top-[521.03px]"
              src={imgTree}
            />
            <img
              alt=""
              className="absolute left-[782.43px] size-[54.818px] top-[521.03px]"
              src={imgTree1}
            />
          </div>

          {/* 2. CRAFTED FROM QUALITY */}
          <div className="absolute contents left-[48.97px] top-[684.64px]">
            <div className="-translate-x-1/2 absolute font-outfit font-normal h-[227.66px] left-[calc(50%-569.15px)] text-[#f5f0e8] text-[24.219px] text-center top-[900.95px] tracking-[1.6409px] w-[629.698px]">
              <p className="leading-[24.219px] mb-4">
                At Play Staples, we blend nature’s strength with refined design. Our toys are meticulously assembled using thoughtfully sourced beechwood and durable metals.
              </p>
              <p className="leading-[24.219px]">
                Rigorously tested for global safety and free from harmful chemicals, each piece is built to deliver beautiful, eco-friendly, and enduring play.
              </p>
            </div>
            <p className="-translate-x-1/2 absolute font-barlow font-black leading-[83.422px] left-[calc(50%-583.23px)] text-[#f5f0e8] text-[87.813px] text-center top-[684.64px] tracking-[-2.1953px] uppercase w-[658.598px]">
              Crafted from Quality
            </p>
            <div className="absolute flex h-[94.176px] items-center justify-center left-[514.83px] top-[761.94px] w-[86.308px]">
              <div className="-scale-y-100 flex-none rotate-180">
                <img
                  alt=""
                  className="h-[94.176px] w-[86.308px] object-cover"
                  src={imgD866A72A674B02Bf16E2Cc80Fb023D201}
                />
              </div>
            </div>
            <img
              alt=""
              className="absolute h-[94.176px] left-[154.81px] top-[761.77px] w-[86.308px] object-cover"
              src={imgD866A72A674B02Bf16E2Cc80Fb023D201}
            />
          </div>

          {/* 3. BUILT LOCALLY WITH CARE */}
          <div className="absolute contents left-[1147.99px] top-[842.56px]">
            <div className="-translate-x-1/2 absolute font-outfit font-normal h-[227.66px] left-[calc(50%+491.65px)] text-[#f5f0e8] text-[24.219px] text-center top-[1051.11px] tracking-[1.4618px] w-[610.322px]">
              <p className="leading-[24.219px] mb-4">
                Proudly handcrafted in India, our toys honor the enduring artistry of toy-making. Skilled artisans meticulously shape, sand, and finish every curve by hand using eco-friendly practices.
              </p>
              <p className="leading-[24.219px]">
                By supporting local craftsmanship, we reduce our carbon footprint and deliver one-of-a-kind, timeless quality in a world of disposable goods.
              </p>
            </div>
            <div className="absolute flex items-center justify-center left-[1244.15px] size-[50.98px] top-[954.39px]">
              <div className="-scale-y-100 flex-none rotate-180">
                <img alt="" className="size-[50.98px]" src={imgHammer} />
              </div>
            </div>
            <img
              alt=""
              className="absolute left-[1611.62px] size-[50.98px] top-[954.39px]"
              src={imgHammer1}
            />
            <p className="-translate-x-1/2 absolute font-barlow font-black leading-[87.7px] left-[1453.19px] text-[78.427px] text-center text-white top-[842.56px] tracking-[-2.3079px] uppercase w-[537.951px]">
              BUILT locally with care
            </p>
          </div>

          {/* 4. OPEN-ENDED PLAY */}
          <div className="absolute contents left-[96.88px] top-[1479.23px]">
            <div className="-translate-x-1/2 absolute font-outfit font-normal h-[343.912px] left-[calc(50%-494.07px)] text-[#f5f0e8] text-[24.219px] text-center top-[1714.71px] tracking-[1.7758px] w-[741.106px]">
              <p className="leading-[24.219px] mb-4">
                We believe toys are more than objects. They are tools for storytelling and bridges between generations. In an increasingly digital world, we aim to bring back the joy of tactile, imagination-driven experiences.
              </p>
              <p className="leading-[24.219px]">
                With simple shapes and no rigid instructions, our intentionally minimalistic wooden vehicles invite children to explore boundless creativity while giving adults a nostalgic connection to their own childhoods.
              </p>
            </div>
            <p className="-translate-x-1/2 absolute font-barlow font-black leading-[90.28px] left-[calc(50%-510.8px)] text-[#f5f0e8] text-[95.032px] text-center top-[1479.23px] tracking-[-2.3758px] uppercase w-[597.359px]">
              Open-Ended Play
            </p>
            <div className="absolute flex h-[101.918px] items-center justify-center left-[600.32px] top-[1562.88px] w-[93.403px]">
              <div className="-scale-y-100 flex-none rotate-180">
                <img
                  alt=""
                  className="h-[101.918px] w-[93.403px] object-cover"
                  src={imgD866A72A674B02Bf16E2Cc80Fb023D201}
                />
              </div>
            </div>
            <img
              alt=""
              className="absolute h-[101.918px] left-[210.71px] top-[1562.69px] w-[93.403px] object-cover"
              src={imgD866A72A674B02Bf16E2Cc80Fb023D201}
            />
          </div>

          {/* 5. FOR DREAMERS OF ALL AGES */}
          <div className="absolute contents left-[944.51px] top-[1387.28px]">
            <p className="-translate-x-1/2 absolute font-outfit font-normal h-[184.065px] leading-[24.219px] left-[calc(50%+290.63px)] text-[#f5f0e8] text-[24.219px] text-center top-[1583.93px] tracking-[1.7438px] w-[527.977px]">
              Designed for the modern human. We blend imaginative play, timeless craftsmanship, and collector’s value to bring generations together through beautifully crafted toys.
            </p>
            <p className="-translate-x-1/2 absolute font-barlow font-black leading-[74.318px] left-[calc(50%+276.37px)] text-[#f5f0e8] text-[78.23px] text-center top-[1387.28px] tracking-[-1.9557px] uppercase w-[586.722px]">
              For Dreamers of All Ages
            </p>
            <img
              alt=""
              className="absolute left-[1040.46px] size-[57.97px] top-[1472.23px] object-cover"
              src={imgA235E9Ca84F4652Cc501464962A9E0Da1}
            />
            <div className="absolute flex items-center justify-center left-[1378.28px] size-[57.97px] top-[1472.23px]">
              <div className="-scale-y-100 flex-none rotate-180">
                <img
                  alt=""
                  className="size-[57.97px] object-cover"
                  src={imgA235E9Ca84F4652Cc501464962A9E0Da1}
                />
              </div>
            </div>
          </div>

          {/* 6. TIMELESS DESIGN */}
          <div className="absolute contents left-[910.64px] top-[1927.84px]">
            <div className="-translate-x-1/2 absolute font-outfit font-normal h-[280.942px] left-[calc(50%+328.84px)] text-[#f5f0e8] text-[24.219px] text-center top-[2071.77px] tracking-[1.7652px] w-[736.262px]">
              <p className="leading-[24.219px] mb-4">
                Our designs balance simplicity with elegance, creating toys that are timeless yet contemporary. Each piece is made to appeal across generations, from the young to the young-at-heart.
              </p>
              <p className="leading-[24.219px]">
                Each toy is a small piece of functional art, made to look beautiful in any setting, whether it’s a child’s playroom or an adult’s bookshelf.
              </p>
            </div>
            <p className="-translate-x-1/2 absolute font-barlow font-black leading-[89.744px] left-[calc(50%+315.46px)] text-[#f5f0e8] text-[94.467px] text-center top-[1927.84px] tracking-[-2.3617px] uppercase w-[708.505px]">
              Timeless Design
            </p>
            <div className="absolute flex items-center justify-center left-[910.64px] size-[68.795px] top-[1941.12px]">
              <div className="-scale-y-100 flex-none rotate-180">
                <img alt="" className="size-[68.795px]" src={imgPencil} />
              </div>
            </div>
            <img
              alt=""
              className="absolute left-[1574.46px] size-[68.795px] top-[1941.12px]"
              src={imgPencil1}
            />
          </div>

          {/* Floating Red TV Photo Frames (Component 2 — 474:5924) */}
          <div className="absolute h-[2465.04px] left-[-296.85px] top-[186.9px] w-[2601.841px] pointer-events-none">
            {/* Frame 1: Top-left workshop parts (image 131) */}
            <div
              className="absolute inset-[0_68.1%_82.09%_13.46%] animate-tv-float"
              style={getTvFloatStyle(0)}
            >
              <div className="relative h-[441.575px] w-[479.813px]">
                <div className="absolute flex h-[378.087px] items-center justify-center left-[29.35px] top-[26.88px] w-[416.677px]">
                  <div className="flex-none rotate-[-18.14deg]">
                    <div className="h-[284.759px] relative w-[345.162px] overflow-hidden">
                      <img
                        alt="Wooden craft assembly"
                        className="absolute inset-0 max-w-none object-cover size-full"
                        src={woodPartsFlatlay}
                      />
                    </div>
                  </div>
                </div>
                <div className="absolute flex h-[436.498px] items-center justify-center left-[2.15px] top-[2.54px] w-[475.514px]">
                  <div className="flex-none rotate-[-17.75deg]">
                    <div className="h-[332.55px] relative w-[392.814px]">
                      <img
                        alt=""
                        className="absolute inset-0 max-w-none object-bottom size-full"
                        src={img41927765189633Adfc3D3De186846Ac96}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Frame 2: Top-right wooden fleet (image 146) */}
            <div
              className="absolute inset-[6%_16.11%_75.21%_64.35%] animate-tv-float"
              style={getTvFloatStyle(1)}
            >
              <div className="relative h-[463.444px] w-[508.687px]">
                <div className="absolute flex h-[386.784px] items-center justify-center left-[38.56px] top-[39.95px] w-[430.894px]">
                  <div className="flex-none rotate-[15.7deg]">
                    <div className="h-[299.652px] relative w-[363.379px]">
                      <img
                        alt="Wooden car fleet"
                        className="absolute inset-0 max-w-none object-cover size-full"
                        src={imgImage146}
                      />
                    </div>
                  </div>
                </div>
                <div className="absolute flex h-[463.233px] items-center justify-center left-0 top-0 w-[508.687px]">
                  <div className="flex-none rotate-[15.68deg] skew-x-[-0.02deg]">
                    <div className="h-[361.366px] relative w-[426.742px]">
                      <img
                        alt=""
                        className="absolute inset-0 max-w-none object-bottom size-full"
                        src={img41927765189633Adfc3D3De186846Ac96}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Frame 3: Center wooden car silhouettes (image 132) */}
            <div
              className="absolute inset-[24.91%_45.48%_61.41%_39.8%] animate-tv-float"
              style={getTvFloatStyle(2)}
            >
              <div className="relative w-full h-full">
                <div className="absolute flex h-[204.856px] items-center justify-center left-[20.88px] top-[41.77px] w-[341.907px]">
                  <div className="flex-none rotate-[5.44deg]">
                    <div className="h-[174.633px] relative w-[326.811px] overflow-hidden">
                      <img
                        alt="Raw wooden vehicle cutouts"
                        className="absolute h-[234.29%] left-[-12.6%] max-w-none top-[-69.14%] w-[125.19%]"
                        src={rawCarsLineup}
                      />
                    </div>
                  </div>
                </div>
                <div className="absolute flex h-[337.289px] items-center justify-center left-0 top-0 w-[382.912px]">
                  <div className="flex-none rotate-[6.43deg]">
                    <div className="h-[299.791px] relative w-[351.538px]">
                      <img
                        alt=""
                        className="absolute inset-0 max-w-none object-cover size-full"
                        src={img41927765189633Adfc3D3De186846Ac97}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Frame 4: Left flat-lay parts kit (image 148) */}
            <div
              className="absolute flex h-[569.151px] items-center justify-center left-[245.46px] top-[834.55px] w-[584.594px] animate-tv-float"
              style={getTvFloatStyle(3)}
            >
              <div className="flex-none rotate-[22.79deg]">
                <div className="drop-shadow-[-40.582px_32.728px_7.167px_rgba(0,0,0,0.25)] h-[426.174px] relative w-[455.056px]">
                  <div className="absolute flex h-[359.641px] items-center justify-center left-[34.33px] top-[25.75px] w-[384.72px]">
                    <div className="flex-none rotate-[-23.34deg]">
                      <div className="h-[259.131px] relative w-[307.185px] overflow-hidden">
                        <img
                          alt="Disassembled wooden vehicle parts"
                          className="absolute h-[118.54%] left-0 max-w-none top-[-4.43%] w-full"
                          src={bombayPartsKit}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex-none rotate-[-23.47deg] w-[360px] h-[305px]">
                      <img
                        alt=""
                        className="w-full h-full object-bottom"
                        src={img41927765189633Adfc3D3De186846Ac96}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Frame 5: Mid-center two hands playing (image 149) */}
            <div
              className="absolute flex h-[398.922px] items-center justify-center left-[877.31px] top-[959.83px] w-[420.602px] animate-tv-float"
              style={getTvFloatStyle(4)}
            >
              <div className="flex-none rotate-[10.52deg]">
                <div className="drop-shadow-[-40.582px_32.728px_7.167px_rgba(0,0,0,0.25)] h-[337.966px] relative w-[365.043px]">
                  <div className="absolute flex h-[307.22px] items-center justify-center left-[23.49px] top-[9.76px] w-[313.723px]">
                    <div className="flex-none rotate-[-21.89deg]">
                      <div className="h-[232.827px] relative rounded-[53.565px] w-[244.544px] overflow-hidden">
                        <img
                          alt="Play interaction"
                          className="absolute h-[105.03%] left-0 max-w-none top-0 w-full"
                          src={twoHandsPlay}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="absolute flex h-[337.966px] items-center justify-center left-0 top-0 w-[365.043px]">
                    <div className="flex-none rotate-[-20.02deg] skew-x-[-0.02deg]">
                      <div className="h-[251.439px] relative w-[297.005px]">
                        <img
                          alt=""
                          className="absolute inset-0 max-w-none object-bottom size-full"
                          src={img41927765189633Adfc3D3De186846Ac96}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Frame 6: Right edge wooden cars (image 151) */}
            <div
              className="absolute left-[1939.44px] top-[1028.3px] w-[312.715px] h-[297.75px] animate-tv-float"
              style={getTvFloatStyle(5)}
            >
              <div className="absolute flex h-[258.417px] items-center justify-center left-[25.3px] top-[19.6px] w-[267.557px]">
                <div className="flex-none rotate-[28.01deg]">
                  <div className="h-[183.394px] relative w-[205.507px] overflow-hidden">
                    <img
                      alt="Wooden toy craft"
                      className="absolute inset-0 max-w-none object-cover size-full"
                      src={madrasChassisFleet}
                    />
                  </div>
                </div>
              </div>
              <div className="absolute flex h-[297.75px] items-center justify-center left-0 top-0 w-[312.715px]">
                <div className="flex-none rotate-[28.68deg] skew-x-[-0.02deg]">
                  <div className="h-[206.197px] relative w-[243.563px]">
                    <img
                      alt=""
                      className="absolute inset-0 max-w-none object-bottom size-full"
                      src={img41927765189633Adfc3D3De186846Ac96}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Frame 7: Right stacked cars (image 152) */}
            <div
              className="absolute drop-shadow-[-40.582px_32.728px_7.167px_rgba(0,0,0,0.25)] h-[402.502px] left-[1763.37px] top-[1326.38px] w-[447.816px] animate-tv-float"
              style={getTvFloatStyle(6)}
            >
              <div className="absolute flex h-[343.268px] items-center justify-center left-[41.02px] top-[29.98px] w-[372.445px]">
                <div className="flex-none rotate-[13.07deg]">
                  <div className="h-[278.638px] relative w-[317.651px] overflow-hidden">
                    <img
                      alt="Stacked wooden vehicles"
                      className="absolute h-[114%] left-0 max-w-none top-[-10.18%] w-full"
                      src={ladakhStacked}
                    />
                  </div>
                </div>
              </div>
              <div className="absolute flex h-[402.502px] items-center justify-center left-0 top-0 w-[447.816px]">
                <div className="flex-none rotate-[12.41deg] skew-x-[-0.02deg]">
                  <div className="h-[327.122px] relative w-[386.403px]">
                    <img
                      alt=""
                      className="absolute inset-0 max-w-none object-bottom size-full"
                      src={img41927765189633Adfc3D3De186846Ac96}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Frame 8: Bottom-left track play (image 150) */}
            <div
              className="absolute flex h-[387.756px] items-center justify-center left-[361.31px] top-[1828.82px] w-[434.822px] animate-tv-float"
              style={getTvFloatStyle(7)}
            >
              <div className="flex-none rotate-[-5.92deg]">
                <div className="drop-shadow-[-40.582px_32.728px_7.167px_rgba(0,0,0,0.25)] h-[348.246px] relative w-[401.04px]">
                  <div className="absolute flex h-[315.882px] items-center justify-center left-[33.38px] top-[5.89px] w-[339.297px]">
                    <div className="flex-none rotate-[-6.59deg]">
                      <div className="h-[282.3px] relative w-[308.948px] overflow-hidden">
                        <img
                          alt="Track play"
                          className="absolute h-[109.44%] left-0 max-w-none top-0 w-full"
                          src={trackLoopPlay}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="absolute flex h-[348.246px] items-center justify-center left-0 top-0 w-[401.04px]">
                    <div className="flex-none rotate-[-4.63deg] skew-x-[-0.02deg]">
                      <div className="h-[318.884px] relative w-[376.671px]">
                        <img
                          alt=""
                          className="absolute inset-0 max-w-none object-bottom size-full"
                          src={img41927765189633Adfc3D3De186846Ac96}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Frame 9: Bottom-center buses (image 155) */}
            <div
              className="absolute flex h-[474.88px] items-center justify-center left-[843.72px] top-[1945.98px] w-[492.243px] animate-tv-float"
              style={getTvFloatStyle(8)}
            >
              <div className="flex-none rotate-[15.25deg]">
                <div className="drop-shadow-[-40.582px_32.728px_7.167px_rgba(0,0,0,0.25)] h-[381.47px] relative w-[406.211px]">
                  <div className="absolute flex h-[326.798px] items-center justify-center left-[29.13px] top-[20.43px] w-[344.06px]">
                    <div className="flex-none rotate-[-24.25deg]">
                      <div className="h-[236.4px] relative w-[270.858px] overflow-hidden">
                        <img
                          alt="Wooden buses"
                          className="absolute h-[114.58%] left-0 max-w-none top-[-7.65%] w-full"
                          src={konkanFleet}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="absolute flex h-[381.47px] items-center justify-center left-0 top-0 w-[406.211px]">
                    <div className="flex-none rotate-[-24.18deg] skew-x-[-0.02deg]">
                      <div className="h-[273.214px] relative w-[322.724px]">
                        <img
                          alt=""
                          className="absolute inset-0 max-w-none object-bottom size-full"
                          src={img41927765189633Adfc3D3De186846Ac96}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Frame 10: Bottom-right buses corner (image 153) */}
            <div
              className="absolute drop-shadow-[-40.582px_32.728px_7.167px_rgba(0,0,0,0.25)] h-[254.352px] left-[2017.98px] top-[2010.13px] w-[279.314px] animate-tv-float"
              style={getTvFloatStyle(9)}
            >
              <div className="absolute flex h-[220px] items-center justify-center left-[21.51px] top-[16.66px] w-[238.64px]">
                <div className="flex-none rotate-[16.1deg]">
                  <div className="h-[171.573px] relative w-[198.85px] overflow-hidden">
                    <img
                      alt="Wooden toy buses detail"
                      className="absolute h-[115.9%] left-0 max-w-none top-[-12.59%] w-full"
                      src={vagatorFleet}
                    />
                  </div>
                </div>
              </div>
              <div className="absolute flex h-[254.352px] items-center justify-center left-0 top-0 w-[279.314px]">
                <div className="flex-none rotate-[15.72deg] skew-x-[-0.02deg]">
                  <div className="h-[198.327px] relative w-[234.268px]">
                    <img
                      alt=""
                      className="absolute inset-0 max-w-none object-bottom size-full"
                      src={img41927765189633Adfc3D3De186846Ac96}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScaledStage>
    </section>
  );
};
