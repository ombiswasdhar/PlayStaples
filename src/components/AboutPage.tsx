import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useThemeConfig } from '../config/ThemeContext';
import { ABOUT_SECTIONS, type AboutGalleryItem } from '../data/aboutSections';
import { MarqueeTicker } from './MarqueeTicker';

interface AboutPageProps {
  initialTopicSlug?: string | null;
  onBackHome: () => void;
  onOpenShopAll: () => void;
  onSelectTopic?: (slug: string | null) => void;
}

interface AboutGalleryShowcaseProps {
  sectionTitle: string;
  items: readonly AboutGalleryItem[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  onStageClick: (item: AboutGalleryItem) => void;
}

/**
 * Interactive stage + bottom thumbnail strip + stacked red Next/Previous controls
 * shown inside the expanded About chapter view.
 */
const AboutGalleryShowcase: React.FC<AboutGalleryShowcaseProps> = ({
  sectionTitle,
  items,
  activeIndex,
  onSelectIndex,
  onStageClick,
}) => {
  const stripRef = useRef<HTMLDivElement | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const safeIdx =
    items.length > 0 ? ((activeIndex % items.length) + items.length) % items.length : 0;

  useEffect(() => {
    const strip = stripRef.current;
    const activeThumb = thumbRefs.current[safeIdx];
    if (!strip || !activeThumb) return;
    const targetLeft =
      activeThumb.offsetLeft -
      strip.clientWidth / 2 +
      activeThumb.offsetWidth / 2;
    strip.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [safeIdx, sectionTitle]);

  if (items.length === 0) return null;

  const currentItem = items[safeIdx];

  const stepImage = (delta: 1 | -1) => {
    onSelectIndex((safeIdx + delta + items.length) % items.length);
  };

  return (
    <div className="flex flex-col flex-1 w-full bg-white">
      {/* Main Image Stage */}
      <div
        onClick={() => onStageClick(currentItem)}
        title="Click to inspect image"
        className="relative w-full overflow-hidden border-b border-black bg-white aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[480px] cursor-zoom-in group"
      >
        <img
          src={currentItem.src}
          alt={currentItem.alt}
          loading="eager"
          className={`lg:absolute lg:inset-0 block size-full transition-transform duration-300 group-hover:scale-[1.03] ${
            currentItem.fit === 'contain'
              ? 'object-contain p-5 sm:p-8'
              : 'object-cover'
          }`}
        />
      </div>

      {/* Bottom Thumbnail Strip + Stacked Red Next/Previous Arrows */}
      <div className="relative h-[92px] sm:h-[108px] shrink-0 w-full flex border-b border-black border-solid bg-[#f2f2f2]">
        <div
          ref={stripRef}
          className="flex flex-1 h-full min-w-0 overflow-x-auto no-scrollbar"
        >
          {items.map((item, idx) => {
            const isActive = safeIdx === idx;
            return (
              <button
                key={`${sectionTitle}-thumb-${idx}`}
                ref={(el) => {
                  thumbRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => onSelectIndex(idx)}
                aria-label={`${sectionTitle} image ${idx + 1} of ${items.length}`}
                aria-pressed={isActive}
                className={`relative flex-1 min-w-[66px] sm:min-w-[74px] h-full border-r border-black border-solid last:border-r-0 overflow-hidden bg-white cursor-pointer group/thumb ${
                  isActive ? 'ring-2 ring-inset ring-black z-10' : ''
                }`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className={`block size-full transition-transform duration-300 group-hover/thumb:scale-105 ${
                    item.fit === 'contain'
                      ? 'object-contain p-1.5 bg-white'
                      : 'object-cover'
                  }`}
                />
                {isActive && (
                  <span className="absolute inset-x-0 bottom-0 h-[4px] bg-[#ff5159]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Stacked Red Controls */}
        <div className="w-[47px] h-full flex flex-col shrink-0 border-l border-black">
          <button
            type="button"
            onClick={() => stepImage(1)}
            aria-label={`Next image for ${sectionTitle}`}
            className="flex-1 w-full bg-[#ff5159] hover:bg-[#eb3e47] active:brightness-95 border-b border-black border-solid text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => stepImage(-1)}
            aria-label={`Previous image for ${sectionTitle}`}
            className="flex-1 w-full bg-[#ff5159] hover:bg-[#eb3e47] active:brightness-95 text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="px-4 sm:px-5 py-2 bg-[#fcfcfb] shrink-0 flex items-center justify-between gap-3 border-b lg:border-b-0 border-black">
        <p className="font-outfit text-xs text-black/75 truncate">
          {currentItem.alt}
        </p>
        <span className="font-rajdhani font-semibold text-[11px] uppercase tracking-[1.4px] text-[#7a7a6e] whitespace-nowrap shrink-0">
          Photo {safeIdx + 1} of {items.length}
        </span>
      </div>
    </div>
  );
};

/**
 * Full About page adapting the 3-column editorial grid layout into PlayStaples'
 * 1px bordered boxes, sharp typography, and authentic original website sections.
 */
export const AboutPage: React.FC<AboutPageProps> = ({
  initialTopicSlug = null,
  onBackHome,
  onOpenShopAll,
  onSelectTopic,
}) => {
  const { aboutPage } = useThemeConfig();
  const [selectedSlug, setSelectedSlug] = useState<string | null>(
    initialTopicSlug ?? null,
  );
  const [galleryIndexBySlug, setGalleryIndexBySlug] = useState<
    Record<string, number>
  >({});
  const [lightboxItem, setLightboxItem] = useState<AboutGalleryItem | null>(
    null,
  );

  useEffect(() => {
    setSelectedSlug(initialTopicSlug ?? null);
  }, [initialTopicSlug]);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  const activeEntry =
    ABOUT_SECTIONS.find((item) => item.slug === selectedSlug) ?? null;

  const activeIdx = activeEntry
    ? ABOUT_SECTIONS.findIndex((item) => item.slug === activeEntry.slug)
    : -1;

  const getGalleryIndex = (slug: string) => galleryIndexBySlug[slug] ?? 0;

  const setGalleryIndex = (slug: string, idx: number) => {
    setGalleryIndexBySlug((prev) => ({ ...prev, [slug]: idx }));
  };

  const openEntry = (slug: string | null) => {
    setSelectedSlug(slug);
    onSelectTopic?.(slug);
    if (slug) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const stepEntry = (delta: -1 | 1) => {
    if (activeIdx < 0) return;
    const nextIdx =
      (activeIdx + delta + ABOUT_SECTIONS.length) % ABOUT_SECTIONS.length;
    openEntry(ABOUT_SECTIONS[nextIdx].slug);
  };

  return (
    <div data-nav-surface="light" className="w-full bg-white text-black">
      {/* Sticky light Navbar clearance */}
      <div data-nav-surface="light" className="h-[64px] w-full bg-white" />

      {/* Top Editorial Header matching Shop All Collection Header with responsive Back Bar */}
      <header className="w-full bg-white border-y border-black flex flex-col sm:flex-row items-stretch">
        <div className="sm:hidden flex items-center justify-between px-4 py-2.5 border-b border-black bg-white">
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Back to Home"
            className="inline-flex items-center gap-1.5 font-barlow font-bold text-xs tracking-[1.6px] uppercase text-black hover:text-[#ff5159] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
          <button
            type="button"
            onClick={onOpenShopAll}
            className="font-rajdhani font-medium text-sm text-black underline underline-offset-4 hover:text-[#ff5159] transition-colors cursor-pointer"
          >
            Shop all vehicles
          </button>
        </div>

        <button
          type="button"
          onClick={onBackHome}
          aria-label="Back to Home"
          className="hidden sm:flex w-16 lg:w-[76px] shrink-0 border-r border-black bg-white hover:bg-[#ff5159] hover:text-white items-center justify-center transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <div className="flex-1 min-w-0 px-4 sm:px-[28px] py-3.5 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="min-w-0 shrink-0">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <p className="font-rajdhani font-medium text-xl sm:text-[28px] leading-none tracking-[-0.5px] text-black">
                {aboutPage.eyebrow}
              </p>
              <p className="font-barlow font-semibold text-xs sm:text-[14px] tracking-[3.5px] text-[#7a7a6e] uppercase">
                {aboutPage.subtitle}
              </p>
            </div>
            <h1 className="font-barlow font-black text-2xl sm:text-[42px] lg:text-[46px] leading-[1.05] text-black uppercase mt-1">
              {aboutPage.title}
            </h1>
          </div>

          <div className="flex flex-col lg:items-end justify-between gap-3 min-w-0">
            <button
              type="button"
              onClick={onOpenShopAll}
              className="hidden sm:inline-block px-3.5 py-1.5 border border-black bg-white hover:bg-[#ff5159] hover:border-[#ff5159] hover:text-white font-barlow font-bold text-xs tracking-[1.6px] uppercase transition-colors cursor-pointer self-start lg:self-end"
            >
              Shop All Vehicles
            </button>

            <nav
              aria-label="About sections filter"
              className="flex flex-wrap items-center lg:justify-end gap-x-4 sm:gap-x-5 gap-y-2 pb-1"
            >
              {ABOUT_SECTIONS.map((section) => {
                const isSelected = activeEntry?.slug === section.slug;
                return (
                  <button
                    key={section.slug}
                    type="button"
                    onClick={() => openEntry(isSelected ? null : section.slug)}
                    className={`font-rajdhani text-sm sm:text-base leading-none cursor-pointer transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'font-bold text-black underline underline-offset-4'
                        : 'font-medium text-[#525252] hover:text-black'
                    }`}
                  >
                    {section.category}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Expanded Reader Panel when a PlayStaples About Chapter is Selected */}
      {activeEntry && (
        <section
          aria-label={activeEntry.category}
          className="w-full bg-white border-b border-black"
        >
          <div className="w-full grid grid-cols-1 lg:grid-cols-12">
            {/* Left Media Column with Interactive Thumbnail Strip & Red Step Arrows */}
            <div className="lg:col-span-5 lg:border-r border-black bg-white flex flex-col">
              <AboutGalleryShowcase
                sectionTitle={activeEntry.category}
                items={activeEntry.gallery}
                activeIndex={getGalleryIndex(activeEntry.slug)}
                onSelectIndex={(idx) => setGalleryIndex(activeEntry.slug, idx)}
                onStageClick={(item) => setLightboxItem(item)}
              />
            </div>

            {/* Right Story Column */}
            <div className="lg:col-span-7 flex flex-col justify-between bg-white">
              <div className="p-5 sm:p-8 lg:p-10 space-y-6">
                <div className="flex items-start justify-between gap-4 border-b border-black/15 pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 font-barlow font-bold text-xs tracking-[2px] uppercase text-[#7a7a6e]">
                      <span>{activeEntry.category}</span>
                      <span>{activeEntry.metaSecondary}</span>
                    </div>
                    <h2 className="font-barlow font-black text-3xl sm:text-4xl lg:text-[44px] leading-[1.02] uppercase text-black mt-1.5">
                      {activeEntry.title}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => openEntry(null)}
                    aria-label="Close expanded story"
                    className="w-9 h-9 border border-black bg-white hover:bg-[#ff5159] hover:border-[#ff5159] hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="font-outfit text-base sm:text-lg text-black leading-relaxed">
                  {activeEntry.tagline}
                </p>

                <div className="space-y-5 pt-1">
                  {activeEntry.blocks.map((block) => (
                    <div
                      key={block.heading}
                      className="border-t border-black/15 pt-4 space-y-1.5"
                    >
                      {block.eyebrow && (
                        <p className="font-rajdhani font-semibold text-xs uppercase tracking-[2px] text-[#7a7a6e]">
                          {block.eyebrow}
                        </p>
                      )}
                      <h3 className="font-barlow font-black text-xl sm:text-2xl uppercase text-black leading-tight">
                        {block.heading}
                      </h3>
                      <p className="font-outfit text-sm sm:text-[15.5px] leading-[1.68] text-black/80">
                        {block.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Reader Navigation Bar */}
              <div className="border-t border-black px-5 sm:px-8 lg:px-10 py-4 bg-white flex flex-wrap items-center justify-between gap-4">
                <p className="font-rajdhani font-semibold text-xs sm:text-sm uppercase tracking-[1.4px] text-black/70">
                  {activeEntry.closingNote}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepEntry(-1)}
                    aria-label="Previous about chapter"
                    className="px-3 py-1.5 border border-black bg-white hover:bg-[#ff5159] hover:border-[#ff5159] hover:text-white inline-flex items-center gap-1 font-barlow font-bold text-xs tracking-[1.4px] uppercase transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => stepEntry(1)}
                    aria-label="Next about chapter"
                    className="px-3 py-1.5 border border-black bg-white hover:bg-[#ff5159] hover:border-[#ff5159] hover:text-white inline-flex items-center gap-1 font-barlow font-bold text-xs tracking-[1.4px] uppercase transition-colors cursor-pointer"
                  >
                    Next
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeEntry && (
        <MarqueeTicker variant="white" className="md:hidden -mt-[1px]" />
      )}

      {/* 3-Column Editorial Grid Layout */}
      <section
        aria-label="Play Staples About Sections"
        className="w-full bg-black border-b border-black"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-black">
          {ABOUT_SECTIONS.map((entry, idx) => {
            const isSelected = activeEntry?.slug === entry.slug;
            const coverItem = entry.gallery[0];
            return (
              <React.Fragment key={entry.slug}>
                <article
                  data-about-card={entry.slug}
                  onClick={() => openEntry(entry.slug)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openEntry(entry.slug);
                    }
                  }}
                  className={`bg-white flex flex-col justify-between cursor-pointer group transition-colors ${
                    isSelected ? 'bg-[#fcfbf5]' : 'hover:bg-[#fcfcfb]'
                  }`}
                >
                  <div>
                    {/* Cover Photo Container */}
                    <div className="aspect-[16/9] w-full overflow-hidden border-b border-black bg-white">
                      <img
                        src={coverItem.src}
                        alt={coverItem.alt}
                        loading="lazy"
                        className={`block size-full transition-transform duration-500 group-hover:scale-105 ${
                          coverItem.fit === 'contain'
                            ? 'object-contain p-3 sm:p-4'
                            : 'object-cover'
                        }`}
                      />
                    </div>

                    {/* Card Copy */}
                    <div className="p-5 sm:p-6 space-y-2.5">
                      <div className="flex items-center justify-between gap-2 font-rajdhani font-semibold text-xs tracking-[2px] uppercase text-[#7a7a6e]">
                        <span>{entry.category}</span>
                        <span>{entry.metaSecondary}</span>
                      </div>

                      <h2 className="font-barlow font-black text-2xl sm:text-[28px] leading-[1.04] uppercase text-black group-hover:text-[#ff5159] transition-colors">
                        {entry.title}
                      </h2>

                      <p className="font-outfit text-sm sm:text-[15px] leading-[1.6] text-black/80 line-clamp-3">
                        {entry.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Action Footer */}
                  <div className="border-t border-black/15 px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3">
                    <span className="font-barlow font-bold text-[11px] tracking-[1.6px] uppercase text-black/60">
                      {entry.metaPrimary}
                    </span>
                    <span className="font-rajdhani font-semibold text-sm uppercase tracking-[1.2px] text-black underline underline-offset-4 group-hover:text-[#ff5159] transition-colors">
                      {isSelected ? 'Reading now' : 'Read section'}
                    </span>
                  </div>
                </article>

                {idx < ABOUT_SECTIONS.length - 1 && (
                  <div className="md:hidden bg-white">
                    <MarqueeTicker variant="white" className="border-y-0" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </section>

      {/* Bottom Red Marquee Ticker before Footer */}
      <MarqueeTicker variant="red" className="-mt-[1px] -mb-[1px]" />

      {/* Fullscreen Lightbox for Reader Inspection */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.alt}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full max-h-[90vh] bg-white border border-black p-3 sm:p-5 flex flex-col gap-3 cursor-default"
          >
            <div className="flex items-center justify-between gap-4 border-b border-black/15 pb-2.5">
              <p className="font-outfit text-xs sm:text-sm text-black/80 truncate">
                {lightboxItem.alt}
              </p>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="w-8 h-8 border border-black bg-white hover:bg-[#ff5159] hover:border-[#ff5159] hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 min-h-0 flex items-center justify-center bg-white overflow-hidden">
              <img
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
