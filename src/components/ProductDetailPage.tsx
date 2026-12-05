import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowLeft, Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  divider71Svg,
  iconShareSvg,
  imgFrame5442,
} from '../assets';
import { CATEGORY_SUBTITLES, COLLECTION_PRODUCTS } from '../data/catalog';
import { LOAM_PRODUCTS, type LoamProductItem } from '../data/loamCollection';
import { getProductDetail } from '../data/productDetails';
import { useThemeConfig } from '../config/ThemeContext';
import { useIsDesktop } from '../lib/useMediaQuery';
import type { ProductItem } from './CartDrawer';
import { CatalogProductCard } from './CatalogProductCard';
import { MarqueeTicker } from './MarqueeTicker';
import { ProductReviewsSection } from './ProductReviewsSection';
import { ScaledStage } from './ScaledStage';

interface ProductDetailPageProps {
  productId: string;
  onAddToCart: (product: ProductItem) => void;
  onSelectProduct: (productId: string) => void;
  onBackHome: () => void;
  onOpenViewAll: () => void;
  onOpenCollabs?: () => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  productId,
  onAddToCart,
  onSelectProduct,
  onBackHome,
  onOpenViewAll,
  onOpenCollabs,
}) => {
  const { productTemplate } = useThemeConfig();
  const isDesktop = useIsDesktop();
  const detail = useMemo(() => getProductDetail(productId), [productId]);
  const carouselRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothHero = useSpring(heroScroll, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });
  const heroSideY = useTransform(smoothHero, [0, 1], [-32, 32]);
  const heroCenterY = useTransform(smoothHero, [0, 1], [-44, 44]);
  const heroBadgeY = useTransform(smoothHero, [0, 1], [0, -85]);

  // galleryIdx: -1 means default center hero (e.g. spinning Taxi 04 GIF or product elevation),
  // 0..thumbnails.length-1 selects the corresponding thumbnail view.
  const [galleryIdx, setGalleryIdx] = useState<number>(-1);
  const [ctaAdded, setCtaAdded] = useState(false);
  const [cardAddedId, setCardAddedId] = useState<string | null>(null);
  const [shareCopied, setShareCopied] = useState(false);
  const [deliveryModalOpen, setDeliveryModalOpen] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  // Reset gallery & scroll when switching between products
  useEffect(() => {
    setGalleryIdx(-1);
    setCtaAdded(false);
    setShareCopied(false);
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [detail.product.id]);

  // All cyclable media slots: [defaultMainItem, ...thumbnails]
  const totalSlots = 1 + detail.thumbnails.length;
  const activeMedia =
    galleryIdx < 0
      ? detail.defaultMainItem
      : detail.thumbnails[galleryIdx] ?? detail.defaultMainItem;

  const stepGallery = (delta: -1 | 1) => {
    // Internal index maps -1 -> 0, 0..N-1 -> 1..N
    const currentPos = galleryIdx + 1;
    const nextPos = (currentPos + delta + totalSlots) % totalSlots;
    setGalleryIdx(nextPos - 1);
  };

  const handleMainAddToCart = () => {
    onAddToCart(detail.product);
    setCtaAdded(true);
    window.setTimeout(() => setCtaAdded(false), 1100);
  };

  const handleCardAdd = (e: React.MouseEvent, item: ProductItem) => {
    e.stopPropagation();
    onAddToCart(item);
    setCardAddedId(item.id);
    window.setTimeout(() => setCardAddedId(null), 900);
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `PlayStaples, ${detail.headerTitle}`,
          text: detail.tagline,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard if share sheet is dismissed
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // Clipboard may be restricted in non-HTTPS contexts
    }
    setShareCopied(true);
    window.setTimeout(() => setShareCopied(false), 1800);
  };

  const scrollRelated = (dir: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    const step = isDesktop ? 455 : Math.max(190, Math.round(el.clientWidth * 0.5));
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const relatedProducts = useMemo<readonly (ProductItem | LoamProductItem)[]>(() => {
    if (detail.isCollab) {
      const currentArtist = (detail.product as LoamProductItem).artist;
      const others = LOAM_PRODUCTS.filter((p) => p.id !== detail.product.id);
      const sameArtist = others.filter((p) => p.artist === currentArtist);
      const differentArtist = others.filter((p) => p.artist !== currentArtist);
      return [...sameArtist, ...differentArtist];
    }
    return COLLECTION_PRODUCTS.filter((p) => p.id !== detail.product.id);
  }, [detail.isCollab, detail.product]);

  const desktopStageRef = useRef<HTMLDivElement>(null);
  const showcaseHeight = detail.hideExtendedMedia ? 880 : 1200;
  const fallbackStageHeight = 800 + 44 + 94 + showcaseHeight + 44 + 126 + 538 + 19;
  const [measuredStageHeight, setMeasuredStageHeight] =
    useState<number>(fallbackStageHeight);
  const isSingleHero = detail.heroPanels.length === 1;
  const hasLeftColumn = Boolean(detail.leftTopPhoto);
  const relatedSectionHeading =
    detail.relatedHeading ??
    (detail.isCollab
      ? productTemplate.relatedCollabHeading
      : productTemplate.relatedSeriesHeading);
  const relatedAction =
    detail.isCollab && onOpenCollabs ? onOpenCollabs : onOpenViewAll;

  useLayoutEffect(() => {
    if (!isDesktop) {
      setMeasuredStageHeight(fallbackStageHeight);
      return;
    }

    const el = desktopStageRef.current;
    if (!el) return;

    const measure = () => {
      const nextHeight = el.offsetHeight;
      if (nextHeight > 0) {
        setMeasuredStageHeight(nextHeight);
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [
    isDesktop,
    fallbackStageHeight,
    detail.product.id,
    detail.description,
    relatedSectionHeading,
  ]);
  const extraMobileGalleryPhotos = [
    detail.leftTopPhoto
      ? { src: detail.leftTopPhoto, alt: `${detail.product.name} editorial close-up` }
      : null,
    !detail.hideExtendedMedia && detail.leftBottomPhoto
      ? { src: detail.leftBottomPhoto, alt: `${detail.product.name} wooden detail` }
      : null,
    !detail.hideExtendedMedia && detail.bottomWidePhoto
      ? { src: detail.bottomWidePhoto, alt: `${detail.product.name} collector packaging graphic` }
      : null,
  ].filter((item): item is { src: string; alt: string } => Boolean(item));

  return (
    <div data-nav-surface="light" className="w-full bg-white text-black">
      {isDesktop ? (
        /* Upper Art-Directed Editorial Stage (1920px Desktop Canvas) */
        <ScaledStage designWidth={1920} designHeight={measuredStageHeight}>
          <div
            ref={desktopStageRef}
            className="relative w-[1920px] bg-white"
          >
            {/* 1. Hero Media Showcase (y: 0..800) with Multi-Layer Parallax */}
            <section
              ref={heroRef}
              data-nav-surface="hero"
              className="relative w-[1920px] h-[800px] overflow-hidden bg-white"
            >
              {detail.heroPanels.map((panelSrc, idx) => {
                const panelWidth = isSingleHero ? 1920 : 640;
                const isLast = idx === detail.heroPanels.length - 1;
                const motionY = isSingleHero || idx === 1 ? heroCenterY : heroSideY;
                return (
                  <div
                    key={`${detail.product.id}-hero-${idx}`}
                    style={{ left: `${idx * panelWidth}px`, width: `${panelWidth}px` }}
                    className={`absolute h-[800px] top-0 border-black border-solid overflow-hidden ${isLast ? '' : 'border-r'
                      }`}
                  >
                    <motion.div style={{ y: motionY }} className="size-full">
                      <img
                        alt={`${detail.product.name} editorial hero ${idx + 1}`}
                        className={
                          detail.heroImgClassName ??
                          'block size-full object-cover scale-[1.16]'
                        }
                        src={panelSrc}
                      />
                    </motion.div>
                  </div>
                );
              })}

              {/* Back to Home link positioned cleanly below floating hero navbar */}
              <button
                type="button"
                onClick={onBackHome}
                className="absolute left-[28px] top-[112px] z-20 inline-flex items-center gap-2 bg-white/95 hover:bg-[#ff5159] hover:text-white border border-black px-4 py-2 font-barlow font-bold text-[12px] tracking-[2px] uppercase text-black transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                {productTemplate.backLabel}
              </button>

              {/* Floating Rounded Corner Badge (Kaali-Peeli only -> size 235px rounded-[50px]) */}
              {detail.heroBadge && (
                <motion.div
                  style={{ y: heroBadgeY }}
                  className="absolute left-[1173px] top-[98px] size-[235px] rounded-[50px] shadow-[-8px_11px_4px_0px_rgba(0,0,0,0.25)] overflow-hidden bg-black pointer-events-none z-10"
                >
                  <img
                    alt={`${detail.product.name} badge`}
                    className="block size-full object-cover rounded-[50px]"
                    src={detail.heroBadge}
                  />
                </motion.div>
              )}
            </section>

            {/* 2. Red Marquee Ticker right below hero triptych (y: 800..845) */}
            <div className="relative z-20 -mt-[2px]">
              <MarqueeTicker variant="red" />
            </div>

            {/* 3. Product Header Bar: Category / Title / Price (y: 844..938) */}
            <div className="relative w-[1920px] h-[94px] bg-white border-b border-black border-solid px-[38px] flex items-center justify-between">
              <div className="flex flex-col justify-center">
                <span className="font-rajdhani font-medium text-[18.708px] leading-[1.2] tracking-[0.1871px] text-[#8f8f8f]">
                  {detail.headerCategory}
                </span>
                <h1 className="font-rajdhani font-semibold text-[42.092px] leading-[1.15] tracking-[-0.2105px] text-[#292929]">
                  {detail.headerTitle}
                </h1>
              </div>
              <p className="font-noka font-medium text-[41.909px] leading-[1.2] text-[#141414] whitespace-nowrap">
                RS. {detail.product.price}
              </p>
            </div>

            {/* 4. Product Gallery & Specifications Grid */}
            <div
              style={{ minHeight: `${showcaseHeight}px` }}
              className={`grid w-[1920px] bg-white border-b border-black border-solid ${hasLeftColumn
                ? 'grid-cols-[521px_632px_767px]'
                : 'grid-cols-[1153px_767px]'
                }`}
            >
              {/* Left Column (x: 0..521, hidden when only main vehicle photo is present) */}
              {hasLeftColumn && detail.leftTopPhoto && (
                <div className="w-[521px] border-r border-black border-solid flex flex-col">
                  {/* Top Lifestyle / Studio Shot */}
                  <div
                    onClick={() => setLightboxSrc(detail.leftTopPhoto ?? null)}
                    title="Click to inspect full image"
                    className={`relative w-full overflow-hidden cursor-zoom-in group bg-white ${!detail.hideExtendedMedia && detail.leftBottomPhoto
                      ? 'h-[629px] shrink-0 border-b border-black border-solid'
                      : 'flex-1 h-full'
                      }`}
                  >
                    <img
                      alt={`${detail.product.name} editorial close-up`}
                      src={detail.leftTopPhoto}
                      className={
                        detail.product.id === 'kaali-peeli'
                          ? 'absolute h-[110.68%] left-[-3.38%] max-w-none top-[-5.26%] w-[106.35%] transition-transform duration-500 group-hover:scale-[1.02]'
                          : 'block size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]'
                      }
                    />
                  </div>

                  {/* Bottom Left Shot (hidden on sparse / collab product pages) */}
                  {!detail.hideExtendedMedia && detail.leftBottomPhoto && (
                    <div
                      onClick={() => setLightboxSrc(detail.leftBottomPhoto ?? null)}
                      title="Click to inspect full image"
                      className="relative flex-1 w-full overflow-hidden cursor-zoom-in group bg-white"
                    >
                      <img
                        alt={`${detail.product.name} wooden detail`}
                        src={detail.leftBottomPhoto}
                        className={
                          detail.product.id === 'kaali-peeli'
                            ? 'absolute h-full left-[-1.72%] max-w-none top-0 w-[103.72%] object-cover transition-transform duration-500 group-hover:scale-[1.02]'
                            : 'block size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]'
                        }
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Main Showcase Column (width: 632px with left column, or 1153px when single-media) */}
              <div
                className={`border-r border-black border-solid flex flex-col ${hasLeftColumn ? 'w-[632px]' : 'w-[1153px]'
                  }`}
              >
                {/* Main Square Gallery Stage */}
                <div
                  onClick={() => setLightboxSrc(activeMedia.src)}
                  title="Click to zoom studio view"
                  className={`relative w-full bg-[#fcfcfb] flex items-center justify-center overflow-hidden cursor-zoom-in group ${!detail.hideExtendedMedia &&
                    (detail.thumbnails.length > 0 || detail.bottomWidePhoto)
                    ? 'h-[629px] shrink-0 border-b border-black border-solid'
                    : 'flex-1 min-h-0'
                    }`}
                >
                  {activeMedia.isDefaultTurntable ? (
                    <div className="relative size-[380.284px] overflow-hidden">
                      <img
                        alt={activeMedia.alt}
                        src={activeMedia.src}
                        className="absolute left-[-7.97%] max-w-none size-[115.95%] top-[-7.97%]"
                      />
                    </div>
                  ) : (
                    <img
                      alt={activeMedia.alt}
                      src={activeMedia.src}
                      className={`block size-full ${activeMedia.imgClassName ?? 'object-cover'
                        } transition-transform duration-300 group-hover:scale-[1.03]`}
                    />
                  )}
                  {galleryIdx >= 0 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setGalleryIdx(-1);
                      }}
                      className="absolute top-3 right-3 bg-white/90 hover:bg-[#ff5159] hover:text-white border border-black px-2.5 py-1 font-barlow font-bold text-[11px] tracking-[1.5px] uppercase text-black transition-colors cursor-pointer"
                    >
                      Reset View
                    </button>
                  )}
                </div>

                {/* Image Selector (Thumbnails + Stacked Yellow Prev/Next Arrows) */}
                {!detail.hideExtendedMedia && detail.thumbnails.length > 0 && (
                  <div className="relative h-[117px] shrink-0 w-full flex border-b border-black border-solid bg-[#f2f2f2]">
                    <div className="flex flex-1 h-full">
                      {detail.thumbnails.map((thumb, idx) => {
                        const isActive = galleryIdx === idx;
                        return (
                          <button
                            key={`${detail.product.id}-thumb-${idx}`}
                            type="button"
                            onClick={() => setGalleryIdx(idx)}
                            aria-label={`View gallery photo ${idx + 1}`}
                            className={`relative flex-1 h-full border-r border-black border-solid overflow-hidden bg-[#f2f2f2] cursor-pointer group ${isActive ? 'ring-2 ring-inset ring-black z-10' : ''
                              }`}
                          >
                            <img
                              alt={thumb.alt}
                              src={thumb.src}
                              className={`block size-full ${thumb.thumbClassName ?? thumb.imgClassName ?? 'object-cover'
                                } transition-transform duration-300 group-hover:scale-105 ${thumb.thumbRotateFlip ? '-scale-y-100 rotate-180' : ''
                                }`}
                            />
                            {isActive && (
                              <span className="absolute inset-x-0 bottom-0 h-[4px] bg-[#ff5159]" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Stacked Red Controls (47px wide column) */}
                    <div className="w-[47px] h-full flex flex-col shrink-0">
                      <button
                        type="button"
                        onClick={() => stepGallery(1)}
                        aria-label="Next gallery image"
                        className="h-[58px] w-full bg-[#ff5159] hover:bg-[#eb3e47] active:brightness-95 border-b border-black border-solid text-white flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => stepGallery(-1)}
                        aria-label="Previous gallery image"
                        className="h-[59px] w-full bg-[#ff5159] hover:bg-[#eb3e47] active:brightness-95 text-white flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Bottom Wide Artwork Shot (hidden on sparse / collab product pages) */}
                {!detail.hideExtendedMedia && detail.bottomWidePhoto && (
                  <div
                    onClick={() => setLightboxSrc(detail.bottomWidePhoto ?? null)}
                    title="Click to inspect full artwork"
                    className="relative flex-1 w-full overflow-hidden cursor-zoom-in group bg-white"
                  >
                    <img
                      alt={`${detail.product.name} collector packaging graphic`}
                      src={detail.bottomWidePhoto}
                      className={
                        detail.bottomWideIsSpecialCrop
                          ? 'absolute h-[154.7%] left-0 max-w-none top-[-5.77%] w-[102.55%] transition-transform duration-500 group-hover:scale-[1.02]'
                          : 'block size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]'
                      }
                    />
                  </div>
                )}
              </div>

              {/* Right Column: Product Info & CTA (x: 1153..1920, w: 767px) */}
              <div className="w-[767px] bg-white flex flex-col">
                {/* Top Title + Tagline + Full-Width Add To Cart */}
                <div className="shrink-0 pt-[12px]">
                  <div className="px-[32px]">
                    <h2
                      className={`font-barlow font-black uppercase text-black ${detail.isCollab
                        ? 'text-[44px] leading-[1.02] tracking-[-1px]'
                        : 'text-[52.452px] leading-[52.452px] tracking-[-1.3113px] whitespace-nowrap'
                        }`}
                    >
                      <span>{detail.titleFirst}</span>
                      <span style={{ color: detail.titleSecondColor }}>
                        {detail.titleSecond}
                      </span>
                    </h2>
                    <p className="font-rajdhani font-medium text-[21.42px] leading-[1.2] tracking-[0.2142px] text-[#8f8f8f] mt-[4px]">
                      {detail.tagline}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleMainAddToCart}
                    className="mt-[14px] w-full bg-[#ff5159] hover:bg-[#eb3e47] active:translate-y-[1px] border-y border-black border-solid shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] py-[16px] px-[99px] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <span className="font-rajdhani font-bold text-[24px] leading-[1.2] text-white whitespace-nowrap">
                      {ctaAdded
                        ? productTemplate.addedToCartLabel
                        : productTemplate.addToCartLabel}
                    </span>
                  </button>
                </div>

                {/* Description Section */}
                <div
                  className={`flex-1 px-[32px] flex flex-col justify-center ${detail.hideExtendedMedia ? 'py-[14px]' : 'py-[20px]'
                    }`}
                >
                  <h3 className="font-raleway font-bold text-[25.483px] leading-[1.2] text-[#292929]">
                    Description:
                  </h3>
                  <div
                    className={`font-poppins font-light text-[#666666] text-justify mt-[10px] ${detail.isCollab
                      ? 'text-[15.5px] leading-[1.35] space-y-2.5'
                      : 'text-[19.5px] leading-[1.32] space-y-3'
                      }`}
                  >
                    {detail.description.split(/\n\s*\n/).map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                <img alt="" className="block shrink-0 w-full h-[1px]" src={divider71Svg} />

                {/* Materials Section */}
                <div
                  className={`shrink-0 px-[32px] flex flex-col justify-center ${detail.hideExtendedMedia ? 'py-[14px]' : 'py-[22px]'
                    }`}
                >
                  <h3 className="font-raleway font-bold text-[25.483px] leading-[1.2] text-[#292929]">
                    Materials:
                  </h3>
                  <p
                    className={`font-poppins font-light text-[#666666] text-justify mt-[10px] ${detail.hideExtendedMedia
                      ? 'text-[16.5px] leading-[1.32]'
                      : 'text-[19.5px] leading-[1.32]'
                      }`}
                  >
                    {detail.materialsBody}
                  </p>
                  <p
                    className={`font-poppins font-light text-[#666666] mt-[10px] ${detail.hideExtendedMedia
                      ? 'text-[16.5px] leading-[1.32]'
                      : 'text-[19.5px] leading-[1.32]'
                      }`}
                  >
                    {detail.materialsNote}
                  </p>
                </div>

                <img alt="" className="block shrink-0 w-full h-[1px]" src={divider71Svg} />

                {/* Dimensions & Weight Section */}
                <div
                  className={`shrink-0 px-[32px] flex flex-col justify-center ${detail.hideExtendedMedia ? 'py-[12px]' : 'py-[20px]'
                    }`}
                >
                  <h3 className="font-raleway font-bold text-[25.483px] leading-[1.2] text-[#292929]">
                    Dimensions &amp; Weight:
                  </h3>
                  <p
                    className={`font-poppins font-light text-[#666666] mt-[8px] ${detail.hideExtendedMedia
                      ? 'text-[16.5px] leading-[1.32]'
                      : 'text-[19.5px] leading-[1.32]'
                      }`}
                  >
                    {detail.dimensions}
                  </p>
                </div>

                <img alt="" className="block shrink-0 w-full h-[1px]" src={divider71Svg} />

                {/* Origin Section */}
                <div
                  className={`shrink-0 px-[32px] flex flex-col justify-center ${detail.hideExtendedMedia ? 'py-[12px]' : 'py-[20px]'
                    }`}
                >
                  <h3 className="font-raleway font-bold text-[25.483px] leading-[1.2] text-[#292929]">
                    Origin:
                  </h3>
                  <p
                    className={`font-poppins font-light text-[#666666] mt-[8px] ${detail.hideExtendedMedia
                      ? 'text-[16.5px] leading-[1.32]'
                      : 'text-[19.5px] leading-[1.32]'
                      }`}
                  >
                    {detail.origin}
                  </p>
                </div>

                <img alt="" className="block shrink-0 w-full h-[1px]" src={divider71Svg} />

                {/* Delivery T&C + Share Row */}
                <div
                  className={`shrink-0 px-[24px] pr-[31px] flex items-center justify-between ${detail.hideExtendedMedia ? 'h-[86px]' : 'h-[112px]'
                    }`}
                >
                  <button
                    type="button"
                    onClick={() => setDeliveryModalOpen(true)}
                    className="font-rajdhani font-medium text-[16px] leading-[1.2] text-[#7a7a7a] hover:text-black underline underline-offset-4 cursor-pointer"
                  >
                    Delivery T&amp;C
                  </button>

                  <div className="flex items-center gap-3">
                    {shareCopied && (
                      <span className="bg-black text-white font-barlow font-bold text-[11px] tracking-[1.2px] uppercase px-3 py-1">
                        Link copied
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={handleShare}
                      aria-label="Share this product"
                      className="bg-[#f2f2f2] hover:bg-[#e5e5e5] p-[19.385px] rounded-[9.692px] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <img
                        alt=""
                        className="block size-[24.231px]"
                        src={iconShareSvg}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 5. White Marquee Ticker after showcase */}
            <div className="relative z-20 -mt-[2px]">
              <MarqueeTicker variant="white" />
            </div>

            {/* 6. Related Products Carousel Section */}
            <section className="relative w-[1920px]">
              <div className="px-[22px] py-[22px] flex items-center justify-between">
                <h2 className="font-barlow font-black text-[46.084px] leading-[1.05] text-black uppercase">
                  {relatedSectionHeading}
                </h2>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => scrollRelated(-1)}
                      aria-label="Scroll related vehicles left"
                      className="w-10 h-10 bg-white border border-black flex items-center justify-center text-black hover:bg-[#ff5159] hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollRelated(1)}
                      aria-label="Scroll related vehicles right"
                      className="w-10 h-10 bg-white border border-black flex items-center justify-center text-black hover:bg-[#ff5159] hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={relatedAction}
                    className="font-rajdhani font-medium text-[16px] leading-[1.2] text-[#525252] hover:text-black underline underline-offset-4 cursor-pointer"
                  >
                    View All
                  </button>
                </div>
              </div>

              {/* 5-Card Strip matching Home & Figma Card Styling */}
              <div
                ref={carouselRef}
                className="w-[1920px] h-[538px] overflow-x-auto no-scrollbar"
              >
                <div className="relative flex h-[538px] w-max">
                  {relatedProducts.map((product, idx) => {
                    const isAdded = cardAddedId === product.id;
                    const collabItem =
                      'artist' in product && 'cardTitle' in product
                        ? product
                        : null;
                    return (
                      <div
                        key={product.id}
                        onClick={() => onSelectProduct(product.id)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectProduct(product.id);
                          }
                        }}
                        className={`relative shrink-0 w-[455px] h-[538px] bg-white flex flex-col border-y-[1.5px] border-r-[1.5px] border-black border-solid cursor-pointer group ${idx === 0 ? 'border-l-[1.5px]' : ''
                          }`}
                      >
                        <div className="relative border-b-[1.5px] border-black border-solid flex-1 w-full overflow-hidden bg-white">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img
                              alt={product.name}
                              className={`absolute ${product.imageClassName || 'inset-0 size-full object-cover'
                                } transition-transform duration-300 group-hover:scale-105`}
                              src={product.image}
                            />
                          </div>

                          <div className="absolute flex items-start justify-between left-[23.76px] top-[23.97px] w-[407.259px]">
                            <div className="border-[1.25px] border-black border-solid h-[20.668px] px-[7.92px] flex items-center bg-white">
                              <span className="font-barlow font-bold text-[9.822px] leading-[14.733px] tracking-[0.9822px] text-black uppercase whitespace-nowrap">
                                {product.badge}
                              </span>
                            </div>
                            <span className="font-barlow font-medium text-[9.505px] leading-[14.258px] tracking-[0.9505px] text-black uppercase whitespace-nowrap">
                              {product.sku}
                            </span>
                          </div>

                          <p className="absolute font-rajdhani font-semibold leading-[15.446px] left-[23.76px] text-[14px] text-black top-[421px] tracking-[3.0891px] uppercase whitespace-nowrap">
                            {collabItem
                              ? 'LOAM, Method Art'
                              : (CATEGORY_SUBTITLES[product.category] ?? 'SERIES 01')}
                          </p>

                          <button
                            type="button"
                            onClick={(e) => handleCardAdd(e, product)}
                            aria-label={`Add ${product.name} to cart`}
                            className="absolute right-[22px] bottom-[15px] size-[42px] cursor-pointer rounded-full transition-transform hover:scale-110 active:scale-95 z-10"
                          >
                            {isAdded ? (
                              <span className="flex items-center justify-center size-full rounded-full bg-[#fbe353] border-[1.25px] border-black">
                                <Check className="w-4 h-4 text-black" />
                              </span>
                            ) : (
                              <img alt="" className="block size-full" src={imgFrame5442} />
                            )}
                          </button>
                        </div>

                        <div className="bg-white h-[86px] w-full shrink-0 px-[25px] flex items-center justify-between gap-3">
                          {collabItem ? (
                            <div className="min-w-0">
                              <p className="font-barlow font-bold text-[15px] leading-none tracking-[1.2px] uppercase text-[#7a7a6e] truncate">
                                {collabItem.artist}
                              </p>
                              <h3 className="font-barlow font-black leading-[1.04] text-[34px] text-black tracking-[-0.8px] uppercase whitespace-nowrap group-hover:text-[#ff5159] transition-colors mt-0.5">
                                {collabItem.cardTitle}
                              </h3>
                            </div>
                          ) : (
                            <h3 className="font-barlow font-black leading-[52.452px] text-[52.452px] text-black tracking-[-1.3113px] uppercase whitespace-nowrap group-hover:text-[#ff5159] transition-colors">
                              {product.name}
                            </h3>
                          )}
                          <span className="font-rajdhani font-medium text-[26.45px] leading-[39.674px] text-black shrink-0">
                            {product.priceFormatted}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>
        </ScaledStage>
      ) : (
        /* Responsive Mobile & Tablet Layout (< 1024px) */
        <>
          {/* 1. Hero Media Showcase (2-up swipeable strip on mobile matching Figma pg2 & Desktop) */}
          <section
            ref={heroRef}
            data-nav-surface="hero"
            className="relative w-full bg-white overflow-hidden"
          >
            {isSingleHero ? (
              <div className="relative w-full h-[52vh] min-h-[300px] max-h-[480px] overflow-hidden bg-white">
                <img
                  alt={`${detail.product.name} editorial hero`}
                  src={detail.heroPanels[0]}
                  className={
                    detail.heroImgClassName ??
                    'block size-full object-cover object-center'
                  }
                />
              </div>
            ) : (
              <div className="flex overflow-x-auto snap-x snap-mandatory sm:grid sm:grid-cols-3 no-scrollbar">
                {detail.heroPanels.map((panelSrc, idx) => (
                  <div
                    key={`${detail.product.id}-m-hero-${idx}`}
                    className="w-[50vw] shrink-0 snap-start sm:w-auto h-[238px] sm:h-[360px] border-r last:border-r-0 border-black overflow-hidden bg-white"
                  >
                    <img
                      alt={`${detail.product.name} editorial hero ${idx + 1}`}
                      src={panelSrc}
                      className={
                        detail.heroImgClassName ??
                        'block size-full object-cover object-center'
                      }
                    />
                  </div>
                ))}
              </div>
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[96px] bg-gradient-to-b from-black/45 via-black/15 to-transparent z-10"
            />

            <button
              type="button"
              onClick={onBackHome}
              className="absolute left-3 sm:left-6 top-[70px] sm:top-[80px] z-20 inline-flex items-center gap-1.5 bg-white/95 hover:bg-[#ff5159] hover:text-white border border-black px-2.5 py-1.5 font-barlow font-bold text-[10px] sm:text-[11px] tracking-[1.6px] uppercase text-black transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              {productTemplate.backLabel}
            </button>

            {detail.heroBadge && (
              <div className="absolute right-3 sm:right-6 bottom-3 size-[68px] sm:size-[110px] rounded-[18px] sm:rounded-[28px] shadow-[-4px_6px_4px_0px_rgba(0,0,0,0.22)] overflow-hidden bg-black pointer-events-none z-10">
                <img
                  alt={`${detail.product.name} badge`}
                  className="block size-full object-cover"
                  src={detail.heroBadge}
                />
              </div>
            )}
          </section>

          {/* 2. Red Marquee Ticker */}
          <MarqueeTicker variant="red" className="relative z-10 -mt-[1px]" />

          {/* 3. Product Header Meta Bar (compact editorial bar showing Category + RS Price) */}
          <div className="w-full bg-white border-b border-black px-3.5 sm:px-7 py-2 sm:py-3 flex items-center justify-between gap-3">
            <div className="min-w-0 flex items-baseline gap-2 flex-wrap">
              <span className="font-rajdhani font-medium text-[11px] sm:text-sm tracking-[0.2px] text-[#8f8f8f]">
                {detail.headerCategory}
              </span>
              <span className="font-rajdhani font-semibold text-sm sm:text-base text-[#292929] truncate">
                {detail.headerTitle}
              </span>
            </div>
            <p className="font-noka font-medium text-lg sm:text-2xl leading-none text-[#141414] whitespace-nowrap shrink-0">
              RS. {detail.product.price}
            </p>
          </div>

          {/* 4. Responsive Main Gallery Stage, Buy Box & Specifications */}
          <section className="w-full bg-white border-b border-black">
            {/* Main Interactive Square Studio Image matching Figma pg2 */}
            <div
              onClick={() => setLightboxSrc(activeMedia.src)}
              title="Tap to zoom studio view"
              className="relative w-full aspect-square max-h-[390px] sm:max-h-[460px] bg-white border-b border-black flex items-center justify-center overflow-hidden cursor-zoom-in group"
            >
              {activeMedia.isDefaultTurntable ? (
                <div className="relative size-[74%] max-w-[340px] max-h-[340px] overflow-hidden flex items-center justify-center">
                  <img
                    alt={activeMedia.alt}
                    src={activeMedia.src}
                    className="size-full object-contain scale-[1.12]"
                  />
                </div>
              ) : (
                <img
                  alt={activeMedia.alt}
                  src={activeMedia.src}
                  className={`block size-full ${
                    activeMedia.imgClassName ?? 'object-cover'
                  } transition-transform duration-300 group-hover:scale-[1.03]`}
                />
              )}

              {galleryIdx >= 0 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setGalleryIdx(-1);
                  }}
                  className="absolute top-3 right-3 bg-white/95 hover:bg-[#ff5159] hover:text-white border border-black px-2.5 py-1 font-barlow font-bold text-[11px] tracking-[1.4px] uppercase text-black transition-colors cursor-pointer"
                >
                  Reset View
                </button>
              )}
            </div>

            {/* Thumbnail Strip + Vertical Stacked [Next > / Prev <] Arrow Column */}
            {!detail.hideExtendedMedia && detail.thumbnails.length > 0 && (
              <div className="flex border-b border-black bg-[#f2f2f2]">
                <div className="flex flex-1 min-h-[58px] sm:min-h-[82px] overflow-x-auto no-scrollbar">
                  {detail.thumbnails.map((thumb, idx) => {
                    const isActive = galleryIdx === idx;
                    return (
                      <button
                        key={`${detail.product.id}-m-thumb-${idx}`}
                        type="button"
                        onClick={() => setGalleryIdx(idx)}
                        aria-label={`View gallery photo ${idx + 1}`}
                        className={`relative flex-1 min-w-[62px] border-r last:border-r-0 border-black overflow-hidden bg-[#f2f2f2] cursor-pointer ${
                          isActive ? 'ring-2 ring-inset ring-black z-10' : ''
                        }`}
                      >
                        <img
                          alt={thumb.alt}
                          src={thumb.src}
                          className={`block size-full ${
                            thumb.thumbClassName ??
                            thumb.imgClassName ??
                            'object-cover'
                          } ${thumb.thumbRotateFlip ? '-scale-y-100 rotate-180' : ''}`}
                        />
                        {isActive && (
                          <span className="absolute inset-x-0 bottom-0 h-[3px] bg-[#ff5159]" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Stacked vertical step buttons matching Desktop & Figma pg2 */}
                <div className="w-[34px] sm:w-[44px] grid grid-rows-2 shrink-0 border-l border-black">
                  <button
                    type="button"
                    onClick={() => stepGallery(1)}
                    aria-label="Next gallery image"
                    className="bg-[#ffde17] hover:bg-[#ff5159] text-black hover:text-white border-b border-black flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepGallery(-1)}
                    aria-label="Previous gallery image"
                    className="bg-[#ffe362] hover:bg-[#ff5159] text-black hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Mobile & Tablet Buy Box + Specifications */}
            <div className="bg-white">
              <div className="px-3.5 sm:px-7 py-3.5 sm:py-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h1
                    className={`font-barlow font-black uppercase text-black ${
                      detail.isCollab
                        ? 'text-2xl sm:text-3xl leading-[1.04] tracking-[-0.6px]'
                        : 'text-[30px] sm:text-4xl leading-none tracking-[-0.8px]'
                    }`}
                  >
                    <span>{detail.titleFirst}</span>
                    <span style={{ color: detail.titleSecondColor }}>
                      {detail.titleSecond}
                    </span>
                  </h1>
                  <p className="font-rajdhani font-medium text-sm sm:text-lg leading-[1.25] text-[#8f8f8f] mt-1">
                    {detail.tagline}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {shareCopied && (
                    <span className="bg-black text-white font-barlow font-bold text-[10px] tracking-[1px] uppercase px-2 py-1">
                      Link copied
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={handleShare}
                    aria-label="Share this product"
                    className="size-10 sm:size-11 bg-[#f5f5f5] hover:bg-[#ff5159] hover:text-white border border-black flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <img alt="" className="block size-4 sm:size-5" src={iconShareSvg} />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleMainAddToCart}
                className="w-full bg-[#ff5159] hover:bg-[#eb3e47] active:translate-y-[1px] border-y border-black py-3.5 sm:py-4 px-6 flex items-center justify-center transition-colors cursor-pointer"
              >
                <span className="font-rajdhani font-bold text-lg sm:text-xl leading-none text-white whitespace-nowrap">
                  {ctaAdded
                    ? productTemplate.addedToCartLabel
                    : productTemplate.addToCartLabel}
                </span>
              </button>

              <div className="divide-y divide-black">
                <div className="px-3.5 sm:px-7 py-4 sm:py-5">
                  <h3 className="font-raleway font-bold text-base sm:text-lg text-[#292929]">
                    Description:
                  </h3>
                  <div className="font-poppins font-light text-xs sm:text-[15px] leading-[1.55] text-[#555555] mt-1.5 space-y-2">
                    {detail.description.split(/\n\s*\n/).map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                <div className="px-3.5 sm:px-7 py-4">
                  <h3 className="font-raleway font-bold text-base sm:text-lg text-[#292929]">
                    Materials:
                  </h3>
                  <p className="font-poppins font-light text-xs sm:text-[15px] leading-[1.5] text-[#555555] mt-1.5">
                    {detail.materialsBody}
                  </p>
                  <p className="font-poppins font-light text-xs sm:text-[15px] leading-[1.5] text-[#555555] mt-1.5">
                    {detail.materialsNote}
                  </p>
                </div>

                <div className="px-3.5 sm:px-7 py-4">
                  <h3 className="font-raleway font-bold text-base sm:text-lg text-[#292929]">
                    Dimensions &amp; Weight:
                  </h3>
                  <p className="font-poppins font-light text-xs sm:text-[15px] leading-[1.5] text-[#555555] mt-1.5">
                    {detail.dimensions}
                  </p>
                </div>

                <div className="px-3.5 sm:px-7 py-4">
                  <h3 className="font-raleway font-bold text-base sm:text-lg text-[#292929]">
                    Origin:
                  </h3>
                  <p className="font-poppins font-light text-xs sm:text-[15px] leading-[1.5] text-[#555555] mt-1.5">
                    {detail.origin}
                  </p>
                  <button
                    type="button"
                    onClick={() => setDeliveryModalOpen(true)}
                    className="font-rajdhani font-medium text-xs sm:text-sm text-[#525252] hover:text-black underline underline-offset-4 mt-2 cursor-pointer"
                  >
                    Delivery T&amp;C
                  </button>
                </div>
              </div>
            </div>

            {/* Extended Editorial Photos (automatically hidden for 1/1 collabs) */}
            {extraMobileGalleryPhotos.length > 0 && (
              <div className="grid grid-cols-2 border-t border-black bg-black gap-[1px]">
                {extraMobileGalleryPhotos.map((photo, idx) => {
                  const spanWide =
                    extraMobileGalleryPhotos.length === 1 ||
                    (extraMobileGalleryPhotos.length === 3 && idx === 2);
                  return (
                    <div
                      key={`${detail.product.id}-m-extra-${idx}`}
                      onClick={() => setLightboxSrc(photo.src)}
                      className={`relative bg-white overflow-hidden cursor-zoom-in ${
                        spanWide ? 'col-span-2 aspect-[16/10]' : 'aspect-square'
                      }`}
                    >
                      <img
                        alt={photo.alt}
                        src={photo.src}
                        className="block size-full object-cover"
                      />
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* 5. White Marquee Ticker */}
          <MarqueeTicker variant="white" className="relative z-10 -mt-[1px]" />

          {/* 6. Related Vehicles Horizontal Swipe Carousel (2-up compact cards matching Figma pg2) */}
          <section className="w-full bg-white">
            <div className="px-3.5 sm:px-7 py-3 sm:py-4 flex items-center justify-between gap-3">
              <h2 className="font-barlow font-black text-[26px] sm:text-3xl leading-none text-black uppercase">
                {relatedSectionHeading}
              </h2>

              <div className="flex items-center gap-2.5 shrink-0">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => scrollRelated(-1)}
                    aria-label="Scroll related vehicles left"
                    className="w-8 h-8 bg-white border border-black flex items-center justify-center text-black hover:bg-[#ff5159] hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollRelated(1)}
                    aria-label="Scroll related vehicles right"
                    className="w-8 h-8 bg-white border border-black flex items-center justify-center text-black hover:bg-[#ff5159] hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={relatedAction}
                  className="font-rajdhani font-medium text-xs sm:text-sm text-[#525252] hover:text-black underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  View All
                </button>
              </div>
            </div>

            <div
              ref={carouselRef}
              className="w-full overflow-x-auto no-scrollbar border-y border-black bg-black"
            >
              <div className="flex gap-[1px] w-max bg-black">
                {relatedProducts.map((product) => {
                  const isAdded = cardAddedId === product.id;
                  const collabItem =
                    'artist' in product && 'cardTitle' in product
                      ? product
                      : null;
                  const cardProduct: ProductItem = collabItem
                    ? {
                        ...product,
                        name: `${collabItem.artist}\n${collabItem.cardTitle}`,
                      }
                    : product;
                  return (
                    <div
                      key={product.id}
                      className="w-[48.5vw] max-w-[235px] sm:w-[275px] sm:max-w-[275px] shrink-0 bg-white"
                    >
                      <CatalogProductCard
                        product={cardProduct}
                        isAdded={isAdded}
                        onSelectProduct={onSelectProduct}
                        onQuickAdd={(e, prod) => handleCardAdd(e, prod)}
                        compactTitle={Boolean(collabItem)}
                        subtitle={collabItem ? 'LOAM, Method Art' : undefined}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* White Marquee Ticker separating Related Vehicles and Customer Reviews on mobile */}
          <MarqueeTicker variant="white" className="relative z-10 -mt-[1px]" />
        </>
      )}

      {/* 7. Customer Reviews Section */}
      <ProductReviewsSection
        detail={detail}
        reviewsHeading={productTemplate.reviewsHeading}
        writeReviewLabel={productTemplate.writeReviewLabel}
        onOpenLightbox={setLightboxSrc}
      />

      {/* Delivery T&C Modal */}
      {deliveryModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setDeliveryModalOpen(false)}
        >
          <div
            className="bg-white border-[1.5px] border-black max-w-lg w-full p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-black pb-4">
              <div>
                <p className="font-rajdhani font-semibold text-xs tracking-[1.5px] uppercase text-black/60">
                  PlayStaples
                </p>
                <h3 className="font-barlow font-black text-3xl uppercase tracking-tight mt-1">
                  Delivery and Care
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDeliveryModalOpen(false)}
                aria-label="Close delivery terms"
                className="p-1.5 border border-black hover:bg-black hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-5 space-y-3 font-poppins text-sm text-[#404040] leading-relaxed">
              <p>
                <strong>Shipping:</strong> {productTemplate.deliveryShipping}
              </p>
              <p>
                <strong>Replacements:</strong>{' '}
                {productTemplate.deliveryReplacements}
              </p>
              <p>
                <strong>Wood care:</strong> {productTemplate.deliveryWoodCare}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDeliveryModalOpen(false)}
              className="mt-6 w-full bg-black text-white hover:bg-[#ff5159] py-3 font-rajdhani font-bold text-base uppercase tracking-wider transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* High-Res Photo Zoom Lightbox */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 cursor-zoom-out"
          onClick={() => setLightboxSrc(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxSrc(null)}
            aria-label="Close image zoom"
            className="absolute top-5 right-5 w-10 h-10 bg-white border border-black flex items-center justify-center text-black hover:bg-[#ff5159] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            alt={`${detail.product.name} enlarged view`}
            src={lightboxSrc}
            className="max-h-[90vh] max-w-[92vw] object-contain bg-white border-2 border-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};
