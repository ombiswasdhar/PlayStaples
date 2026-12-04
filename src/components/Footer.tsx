import React, { type FormEvent, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'motion/react';
import { FOOTER_SCENERY_SKETCHES } from '../assets';
import { useThemeConfig } from '../config/ThemeContext';

interface FooterProps {
  onNavigate?: (sectionId: string) => void;
}

const BRAND_LETTERS = [
  'P',
  'L',
  'A',
  'Y',
  'S',
  'T',
  'A',
  'P',
  'L',
  'E',
  'S',
] as const;

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { footer } = useThemeConfig();
  const [email, setEmail] = useState('');
  const [openPopup, setOpenPopup] = useState(false);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [hoveredLetter, setHoveredLetter] = useState<number | null>(null);
  const [spotPos, setSpotPos] = useState<{ x: number; y: number } | null>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(logoRef, { once: true, amount: 0.1 });
  const prefersReducedMotion = useReducedMotion();

  const activeScene =
    FOOTER_SCENERY_SKETCHES[sceneIdx % FOOTER_SCENERY_SKETCHES.length];
  const isDarkScene = activeScene.tone === 'dark';
  const primaryTextClass = isDarkScene ? 'text-[#f5f0e8]' : 'text-black';
  const mutedTextClass = isDarkScene ? 'text-[#f5f0e8]/80' : 'text-black/80';
  const borderToneClass = isDarkScene ? 'border-white/35' : 'border-black';

  useEffect(() => {
    const nextScene =
      FOOTER_SCENERY_SKETCHES[(sceneIdx + 1) % FOOTER_SCENERY_SKETCHES.length];
    const preloadImg = new Image();
    preloadImg.src = nextScene.image;
  }, [sceneIdx]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setTimeout(() => {
      setSceneIdx((prev) => (prev + 1) % FOOTER_SCENERY_SKETCHES.length);
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion, sceneIdx]);

  const stepScene = (delta: number) => {
    setSceneIdx(
      (prev) =>
        (prev + delta + FOOTER_SCENERY_SKETCHES.length) %
        FOOTER_SCENERY_SKETCHES.length,
    );
  };

  const handleBarPointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotPos({
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
    });
  };

  const letterVariants = {
    visible: (i: number) => ({
      translateY: 0,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 240,
        damping: 22,
        delay: i * 0.015,
      },
    }),
    hidden: {
      translateY: 36,
      opacity: 0,
    },
  };

  const handleNewsLetterData = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setOpenPopup(true);
    setEmail('');
    window.setTimeout(() => {
      setOpenPopup(false);
    }, 3000);
  };

  const scrollTo = (id: string) => {
    if (onNavigate) {
      onNavigate(id);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      id="footer"
      data-nav-surface={isDarkScene ? 'dark' : 'light'}
      className={`relative w-full sm:pt-14 pt-8 bg-[#181818] border-t border-black font-rajdhani overflow-hidden transition-colors duration-700 ${primaryTextClass}`}
    >
      {/* Cycling terrain scenery backdrop from Play Staples Stories for Imagination */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={activeScene.id}
            src={activeScene.image}
            alt=""
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
            className={`absolute inset-0 size-full object-cover ${activeScene.focalClass}`}
          />
        </AnimatePresence>
        <div
          className="absolute inset-0 transition-colors duration-700"
          style={{
            background: `linear-gradient(180deg, ${activeScene.topScrim} 0%, ${activeScene.barTint} 65%, ${activeScene.topScrim} 100%)`,
          }}
        />
      </div>

      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12">
        <div className="md:flex justify-between w-full gap-12 pb-6">
          {/* Left Newsletter Form */}
          <div>
            <h2 className="md:text-4xl text-2xl font-bold font-rajdhani tracking-tight">
              {footer.newsletterTitle}
            </h2>
            <div className="pt-2 pb-6 w-full max-w-[440px]">
              <p className={`md:text-xl text-lg py-4 font-medium font-rajdhani transition-colors duration-700 ${mutedTextClass}`}>
                {footer.newsletterSubtitle}
              </p>
              <div
                className={`relative bg-black flex justify-between items-center border-2 overflow-hidden rounded-full text-white md:text-xl transition-colors duration-700 ${
                  isDarkScene ? 'border-white/50' : 'border-black'
                }`}
              >
                <form
                  onSubmit={handleNewsLetterData}
                  className="relative z-10 grid grid-cols-6 w-full h-full items-center"
                >
                  <input
                    type="email"
                    name="newsletter_email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={footer.newsletterPlaceholder}
                    aria-label="Email address"
                    className="border-none bg-transparent py-3 px-6 col-span-5 text-white placeholder:text-white/60 focus:outline-none font-rajdhani font-medium text-base sm:text-lg"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="cursor-pointer w-full bg-white hover:bg-[#ff5159] group text-black h-full col-span-1 flex items-center justify-center transition-colors py-3"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 15 15"
                      fill="none"
                      className="w-6 h-6"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z"
                        className="fill-black group-hover:fill-white transition-colors"
                        fillRule="evenodd"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </form>
              </div>
              {openPopup && (
                <p className="mt-3 inline-block px-3 py-1 bg-black text-[#ffde17] text-sm sm:text-base font-semibold font-rajdhani">
                  {footer.subscribedMessage}
                </p>
              )}
            </div>
          </div>

          {/* Right Columns: SITEMAP, POLICIES & SOCIAL */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-wrap gap-x-6 gap-y-7 sm:gap-x-10 md:gap-14 font-rajdhani">
            <ul>
              <li className="text-lg sm:text-2xl pb-1.5 sm:pb-2 font-bold tracking-wide">
                SITEMAP
              </li>
              {[
                { label: 'Home', target: 'top' },
                { label: 'Vehicles', target: 'collection' },
                { label: 'Series 01', target: 'series' },
                { label: 'Taxis', target: 'taxis' },
                { label: 'Collabs', target: 'collabs' },
                { label: 'Our Story', target: 'about' },
                { label: 'Contact', target: 'contact' },
              ].map((item) => (
                <li key={item.label} className="text-[17px] sm:text-xl font-medium leading-relaxed">
                  <button
                    type="button"
                    onClick={() => scrollTo(item.target)}
                    className="hover:opacity-60 transition-opacity cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            <ul>
              <li className="text-lg sm:text-2xl pb-1.5 sm:pb-2 font-bold tracking-wide">
                POLICIES
              </li>
              {[
                { label: 'Privacy Policy', target: 'policy:privacy-policy' },
                { label: 'Terms of Service', target: 'policy:terms-of-service' },
                { label: 'Refund Policy', target: 'policy:refund-policy' },
                { label: 'Shipping Policy', target: 'policy:shipping-policy' },
                { label: 'Contact Info', target: 'policy:contact-information' },
              ].map((item) => (
                <li key={item.label} className="text-[17px] sm:text-xl font-medium leading-relaxed">
                  <button
                    type="button"
                    onClick={() => scrollTo(item.target)}
                    className="hover:opacity-60 transition-opacity cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-lg sm:text-2xl pb-1.5 sm:pb-2 font-bold tracking-wide">
                SOCIAL
              </p>
              <ul className="grid grid-cols-2 sm:block gap-x-6">
              <li className="text-[17px] sm:text-xl font-medium leading-relaxed">
                <a
                  href="https://www.instagram.com/playstaples"
                  target="_blank"
                  className="underline underline-offset-4 hover:opacity-60 transition-opacity"
                  rel="noreferrer noopener"
                >
                  Instagram
                </a>
              </li>
              <li className="text-[17px] sm:text-xl font-medium leading-relaxed">
                <a
                  href="https://playstaples.com/"
                  target="_blank"
                  className="underline underline-offset-4 hover:opacity-60 transition-opacity"
                  rel="noreferrer noopener"
                >
                  Official Store
                </a>
              </li>
              <li className="text-[17px] sm:text-xl font-medium leading-relaxed">
                <button
                  type="button"
                  onClick={() => scrollTo('packaging')}
                  className="underline underline-offset-4 hover:opacity-60 transition-opacity cursor-pointer text-left"
                >
                  Packaging
                </button>
              </li>
              <li className="text-[17px] sm:text-xl font-medium leading-relaxed">
                <button
                  type="button"
                  onClick={() => scrollTo('taxis')}
                  className="underline underline-offset-4 hover:opacity-60 transition-opacity cursor-pointer text-left"
                >
                  Bombay Taxi
                </button>
              </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Staggered Spring Animated Giant Wordmark reactive to active scenery & pointer */}
      <div
        ref={logoRef}
        onMouseMove={handleBarPointerMove}
        onMouseLeave={() => {
          setHoveredLetter(null);
          setSpotPos(null);
        }}
        className={`relative z-10 w-full border-y md:py-5 py-3 overflow-hidden transition-colors duration-700 ${borderToneClass}`}
        style={{ backgroundColor: activeScene.barTint }}
      >
        {/* Subtle cursor-following scenery reveal window across the wordmark strip */}
        {spotPos && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              background: `radial-gradient(280px circle at ${spotPos.x}px ${spotPos.y}px, ${
                isDarkScene
                  ? 'rgba(255,255,255,0.14)'
                  : 'rgba(255,253,248,0.28)'
              }, transparent 70%)`,
            }}
          />
        )}

        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          aria-label="PlayStaples"
          className="relative z-10 w-full flex flex-nowrap items-center justify-between font-rajdhani font-bold uppercase leading-[0.84] tracking-[-0.02em] text-[13vw] sm:text-[14.2vw] select-none px-2 sm:px-4 lg:px-6 whitespace-nowrap"
        >
          {BRAND_LETTERS.map((letter, index) => {
            const isLetterHovered = hoveredLetter === index;
            return (
              <motion.span
                key={`${letter}-${index}`}
                custom={index}
                variants={letterVariants}
                onMouseEnter={() => setHoveredLetter(index)}
                onMouseLeave={() => setHoveredLetter(null)}
                style={{
                  color: isLetterHovered
                    ? activeScene.accentColor
                    : isDarkScene
                      ? '#f5f0e8'
                      : '#0a0a0a',
                }}
                className={`inline-block transition-all duration-300 ${
                  isLetterHovered ? '-translate-y-1.5' : ''
                }`}
              >
                {letter}
              </motion.span>
            );
          })}
        </motion.div>
      </div>

      {/* Bottom Copyright & Scenery Switcher Row */}
      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 flex md:flex-row flex-col-reverse gap-3.5 justify-between md:items-center py-4 font-rajdhani text-sm sm:text-base">
        <span className={`font-medium transition-colors duration-700 ${mutedTextClass}`}>
          &copy; 2026 {footer.copyrightOwner}. All Rights Reserved.
        </span>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-6">
          <div className="flex items-center gap-2 text-sm">
            <span className={`font-semibold min-w-[105px] transition-colors duration-700 ${mutedTextClass}`}>
              {activeScene.label}
            </span>
            <button
              type="button"
              onClick={() => stepScene(-1)}
              aria-label="Previous scenery sketch"
              className={`w-7 h-7 border flex items-center justify-center transition-colors cursor-pointer ${
                isDarkScene
                  ? 'border-white/45 bg-black/55 text-[#f5f0e8] hover:bg-[#ff5159] hover:text-white hover:border-[#ff5159]'
                  : 'border-black bg-white/80 text-black hover:bg-[#ff5159] hover:text-white hover:border-[#ff5159]'
              }`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => stepScene(1)}
              aria-label="Next scenery sketch"
              className={`w-7 h-7 border flex items-center justify-center transition-colors cursor-pointer ${
                isDarkScene
                  ? 'border-white/45 bg-black/55 text-[#f5f0e8] hover:bg-[#ff5159] hover:text-white hover:border-[#ff5159]'
                  : 'border-black bg-white/80 text-black hover:bg-[#ff5159] hover:text-white hover:border-[#ff5159]'
              }`}
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {[
            { label: 'Privacy Policy', target: 'policy:privacy-policy', href: '#policy/privacy-policy' },
            { label: 'Terms of Service', target: 'policy:terms-of-service', href: '#policy/terms-of-service' },
            { label: 'Refund Policy', target: 'policy:refund-policy', href: '#policy/refund-policy' },
            { label: 'Shipping Policy', target: 'policy:shipping-policy', href: '#policy/shipping-policy' },
            { label: 'Contact Information', target: 'policy:contact-information', href: '#policy/contact-information' },
          ].map((policyLink) => (
            <a
              key={policyLink.target}
              href={policyLink.href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(policyLink.target);
              }}
              className="font-semibold hover:opacity-60 transition-opacity"
            >
              {policyLink.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
