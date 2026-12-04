import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  brandLogoHighRes,
  prodCornerTracks,
  prodKaaliPeeliSide,
  seriesJeeps,
  seriesMinivans,
  seriesSedans,
  seriesTrucks,
} from '../assets';
import { CATEGORY_SUBTITLES, COLLECTION_PRODUCTS } from '../data/catalog';
import { LOAM_PRODUCTS } from '../data/loamCollection';

/** Single-stroke Instagram logo mark matching header icon weights. */
const InstagramIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5.5" ry="5.5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.5" cy="6.5" r="1.25" fill="currentColor" stroke="none" />
  </svg>
);

export type NavSurfaceTheme = 'hero' | 'light' | 'dark' | 'red';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigate: (sectionId: string) => void;
  onGoHome?: () => void;
  onOpenShopAll?: (category?: string) => void;
  onSelectCategory?: (category: string) => void;
  onSelectProduct?: (productId: string) => void;
  activeRouteKey?: string;
}

type DropdownKey = 'vehicles' | 'editions' | 'about' | null;

const VEHICLE_MENU_ITEMS = [
  {
    label: 'Shop All Vehicles',
    sub: 'All 13 handmade wooden models',
    category: 'All',
    thumb: prodKaaliPeeliSide,
  },
  {
    label: 'Sedans & Hatchbacks',
    sub: 'Kaali-Peeli, Bombay Dreams, Jaipur, Malabar',
    category: 'Sedans & Hatchbacks',
    thumb: seriesSedans,
  },
  {
    label: 'Jeeps & Pickups',
    sub: 'Ladakh Nights, Corbett, Little Andaman',
    category: 'Jeeps & Pickups',
    thumb: seriesJeeps,
  },
  {
    label: 'Minivans & Buses',
    sub: 'Konkan Ghats, Vagator Surf',
    category: 'Minivans & Buses',
    thumb: seriesMinivans,
  },
  {
    label: 'Trucks & MPVs',
    sub: 'Coorg Cruiser, Madras Circuit',
    category: 'Trucks & MPVs',
    thumb: seriesTrucks,
  },
  {
    label: 'Corner Tracks',
    sub: 'Set of four curved wooden roads',
    productId: 'corner-tracks',
    thumb: prodCornerTracks,
  },
];

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onNavigate,
  onGoHome,
  onOpenShopAll,
  onSelectCategory,
  onSelectProduct,
  activeRouteKey = 'home',
}) => {
  const headerRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [surface, setSurface] = useState<NavSurfaceTheme>(() =>
    activeRouteKey.startsWith('shop') ||
      activeRouteKey.startsWith('about') ||
      activeRouteKey === 'contact' ||
      activeRouteKey.startsWith('policy')
      ? 'light'
      : 'hero',
  );
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const searchableItems = useMemo(() => {
    const seriesEntries = COLLECTION_PRODUCTS.map((product) => ({
      id: product.id,
      title: product.name,
      subtitle: CATEGORY_SUBTITLES[product.category] ?? product.category,
      sku: product.sku,
      priceFormatted: product.priceFormatted,
      image: product.image,
      searchText: `${product.name} ${product.sku} ${product.category} ${product.material} ${product.badge}`.toLowerCase(),
    }));

    const collabEntries = LOAM_PRODUCTS.map((item) => ({
      id: item.id,
      title: `${item.artist}, ${item.cardTitle}`,
      subtitle: 'LOAM, Method Art',
      sku: item.sku,
      priceFormatted: item.priceFormatted,
      image: item.image,
      searchText: `${item.artist} ${item.cardTitle} ${item.name} ${item.sku} ${item.material} loam method art collab`.toLowerCase(),
    }));

    return [...seriesEntries, ...collabEntries];
  }, []);

  const searchResults = useMemo(() => {
    const tokens = searchQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) return [];
    return searchableItems.filter((item) =>
      tokens.every((token) => item.searchText.includes(token)),
    );
  }, [searchQuery, searchableItems]);

  // Sample background surface directly behind the sticky header via elementsFromPoint
  useEffect(() => {
    let rafId = 0;

    const sampleBehindHeader = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 56);

      if (progressBarRef.current) {
        const docH =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(1, Math.max(0, scrollY / docH)) : 0;
        progressBarRef.current.style.transform = `scaleX(${pct})`;
      }

      const headerEl = headerRef.current;
      if (!headerEl) return;

      const rect = headerEl.getBoundingClientRect();
      const probeY = Math.max(
        2,
        Math.min(window.innerHeight - 2, Math.round(rect.top + rect.height * 0.5)),
      );
      const vw = window.innerWidth;
      const probeXs = [Math.round(vw * 0.2), Math.round(vw * 0.5), Math.round(vw * 0.8)];

      const counts: Record<NavSurfaceTheme, number> = {
        hero: 0,
        light: 0,
        dark: 0,
        red: 0,
      };
      let centerVote: NavSurfaceTheme =
        activeRouteKey.startsWith('shop') ||
          activeRouteKey.startsWith('about') ||
          activeRouteKey === 'contact' ||
          activeRouteKey.startsWith('policy')
          ? 'light'
          : 'hero';

      probeXs.forEach((x, idx) => {
        const stack = document.elementsFromPoint(x, probeY);
        for (const node of stack) {
          if (headerEl.contains(node)) continue;
          const surfaceHost = node.closest('[data-nav-surface]') as HTMLElement | null;
          const raw = surfaceHost?.dataset.navSurface;
          if (raw === 'hero' || raw === 'dark' || raw === 'red' || raw === 'light') {
            counts[raw] += 1;
            if (idx === 1) centerVote = raw;
            break;
          }
        }
      });

      let detected: NavSurfaceTheme = centerVote;
      if (counts.hero >= 2) detected = 'hero';
      else if (counts.dark >= 2) detected = 'dark';
      else if (counts.red >= 2) detected = 'red';
      else if (counts.light >= 2) detected = 'light';

      setSurface((prev) => (prev === detected ? prev : detected));
    };

    const scheduleSample = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        sampleBehindHeader();
      });
    };

    // Initial check + deferred pass after route transitions / layout settles
    sampleBehindHeader();
    const settleTimer = window.setTimeout(sampleBehindHeader, 90);

    window.addEventListener('scroll', scheduleSample, { passive: true });
    window.addEventListener('resize', scheduleSample, { passive: true });
    return () => {
      window.clearTimeout(settleTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleSample);
      window.removeEventListener('resize', scheduleSample);
    };
  }, [activeRouteKey]);

  // Dismiss menus and search cleanly on outside click or Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
        setSearchOpen(false);
        setSearchFocused(false);
        searchInputRef.current?.blur();
      }
    };
    const onDocClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setSearchOpen(false);
        setSearchFocused(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onDocClick);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onDocClick);
    };
  }, []);

  // Lock body scroll while the mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const focusTimer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 30);
    return () => window.clearTimeout(focusTimer);
  }, [searchOpen]);

  const handleOpenHover = (key: DropdownKey) => {
    if (searchFocused) return;
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenu(key);
  };

  const toggleDropdown = (key: Exclude<DropdownKey, null>) => {
    setSearchOpen(false);
    setSearchFocused(false);
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  const handleCloseHover = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setOpenMenu(null), 160);
  };

  const isHero = surface === 'hero';
  const isTransparentHero = isHero && !isScrolled && !mobileOpen && !searchOpen;
  const isDarkOrRed = isTransparentHero || surface === 'dark' || surface === 'red';

  const headerThemeClass = isTransparentHero
    ? 'bg-transparent text-white border-transparent shadow-none'
    : surface === 'dark'
      ? 'bg-[#141414]/96 text-[#f5f0e8] border-white/20 backdrop-blur-md shadow-[0_6px_24px_rgba(0,0,0,0.35)]'
      : surface === 'red'
        ? 'bg-[#98151b]/96 text-white border-white/25 backdrop-blur-md shadow-[0_6px_24px_rgba(120,10,16,0.28)]'
        : 'bg-white/96 text-black border-black backdrop-blur-md shadow-[0_4px_18px_rgba(0,0,0,0.06)]';

  const utilityButtonClass = isTransparentHero
    ? 'bg-black/45 backdrop-blur-sm lg:bg-transparent lg:backdrop-blur-none border-white/85 text-white hover:bg-[#ff5159] hover:text-white hover:border-[#ff5159] active:scale-[0.97]'
    : isDarkOrRed
      ? 'bg-transparent border-white/75 text-white hover:bg-[#ff5159] hover:text-white hover:border-[#ff5159] active:scale-[0.97]'
      : 'bg-white border-black text-black hover:bg-[#ff5159] hover:text-white hover:border-[#ff5159] active:scale-[0.97]';

  const linkHoverClass = isDarkOrRed
    ? 'hover:text-[#fbe353]'
    : 'hover:text-[#ff5159]';

  const activeUnderlineClass = isDarkOrRed ? 'bg-[#fbe353]' : 'bg-[#ff5159]';

  const panelThemeClass = isDarkOrRed
    ? 'bg-[#121212] text-[#f5f0e8] border-white/25 shadow-[0_24px_54px_rgba(0,0,0,0.72)]'
    : 'bg-white text-black border-black shadow-[0_20px_48px_rgba(0,0,0,0.16)]';

  const subtleBorderClass = isDarkOrRed ? 'border-white/15' : 'border-black/15';
  const mutedTextClass = isDarkOrRed ? 'text-white/60' : 'text-black/55';

  const handleVehicleItemClick = (
    item: (typeof VEHICLE_MENU_ITEMS)[number],
  ) => {
    setOpenMenu(null);
    setMobileOpen(false);
    if (item.productId && onSelectProduct) {
      onSelectProduct(item.productId);
    } else if (onOpenShopAll) {
      onOpenShopAll(item.category);
    } else if (item.category && onSelectCategory) {
      onSelectCategory(item.category);
    } else {
      onNavigate('collection');
    }
  };

  const triggerHomeLogo = (e?: React.MouseEvent) => {
    e?.preventDefault();
    setOpenMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
    setSearchFocused(false);
    if (onGoHome) {
      onGoHome();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleSearch = () => {
    setOpenMenu(null);
    setMobileOpen(false);
    setSearchFocused(true);
    setSearchOpen((prev) => !prev);
  };

  const handleSelectSearchProduct = (productId: string) => {
    setSearchOpen(false);
    setSearchFocused(false);
    setSearchQuery('');
    if (onSelectProduct) {
      onSelectProduct(productId);
    } else {
      onOpenShopAll?.('All');
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      handleSelectSearchProduct(searchResults[0].id);
    }
  };

  const showSearchResults =
    searchQuery.trim().length > 0 && (searchFocused || searchOpen);

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 w-full h-[64px] -mb-[64px] border-b transition-colors duration-150 ease-out ${headerThemeClass} ${isTransparentHero ? 'drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)]' : ''
        }`}
    >
      <div className="max-w-[1920px] mx-auto h-full px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-3 xl:gap-4">
        {/* Left: Brand Wordmark (reduces smoothly on scroll matching playstaples.com) */}
        <a
          href="#top"
          onClick={triggerHomeLogo}
          aria-label="PlayStaples home"
          className={`relative items-center shrink-0 group py-1 ${searchOpen ? 'hidden sm:flex lg:flex' : 'flex'
            }`}
        >
          <img
            alt="PlayStaples"
            src={brandLogoHighRes}
            className={`w-auto object-contain transition-[height,opacity] duration-150 group-hover:opacity-85 ${isScrolled ? 'h-[26px] sm:h-[31px]' : 'h-[30px] sm:h-[36px]'
              } ${isDarkOrRed ? 'brightness-0 invert' : ''}`}
          />
        </a>

        {/* Center/Right: Desktop Navigation mirroring playstaples.com */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6 whitespace-nowrap"
        >
          {/* Direct Home Link */}
          <button
            type="button"
            onClick={() => triggerHomeLogo()}
            className={`group relative py-2 font-barlow font-semibold text-[12px] lg:text-[12.5px] leading-none tracking-[2px] uppercase transition-colors cursor-pointer ${linkHoverClass}`}
          >
            <span>Home</span>
            <span
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left transition-transform duration-200 ${activeUnderlineClass} ${activeRouteKey === 'home'
                ? 'scale-x-100'
                : 'scale-x-0 group-hover:scale-x-100'
                }`}
            />
          </button>

          {/* Indian Terrain Vehicles Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleOpenHover('vehicles')}
            onMouseLeave={handleCloseHover}
          >
            <button
              type="button"
              onClick={() => toggleDropdown('vehicles')}
              aria-expanded={openMenu === 'vehicles'}
              className={`group relative py-2 inline-flex items-center gap-1.5 font-barlow font-semibold text-[12px] lg:text-[12.5px] leading-none tracking-[2px] uppercase transition-colors cursor-pointer ${linkHoverClass}`}
            >
              <span>Indian Terrain Vehicles</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${openMenu === 'vehicles' ? 'rotate-180' : ''
                  }`}
              />
              <span
                className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left transition-transform duration-200 ${activeUnderlineClass} ${openMenu === 'vehicles'
                  ? 'scale-x-100'
                  : 'scale-x-0 group-hover:scale-x-100'
                  }`}
              />
            </button>

            {openMenu === 'vehicles' && (
              <div
                onMouseEnter={() => handleOpenHover('vehicles')}
                onMouseLeave={handleCloseHover}
                className={`absolute left-1/2 -translate-x-1/2 top-[calc(100%+10px)] w-[560px] border backdrop-blur-2xl p-4 grid grid-cols-2 gap-2.5 z-50 transition-all ${panelThemeClass}`}
              >
                {VEHICLE_MENU_ITEMS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleVehicleItemClick(item)}
                    className={`flex items-center gap-3 p-2 border text-left transition-all cursor-pointer group/item ${subtleBorderClass} ${isDarkOrRed
                      ? 'hover:bg-white/10 hover:border-[#fbe353]'
                      : 'hover:bg-black/5 hover:border-black'
                      }`}
                  >
                    <div className="w-12 h-12 shrink-0 bg-white overflow-hidden border border-black/15">
                      <img
                        src={item.thumb}
                        alt=""
                        className="w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-barlow font-bold text-[13px] tracking-[1.2px] uppercase truncate">
                        {item.label}
                      </p>
                      <p className={`font-rajdhani text-[11px] truncate ${mutedTextClass}`}>
                        {item.sub}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Taxis / Editions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleOpenHover('editions')}
            onMouseLeave={handleCloseHover}
          >
            <button
              type="button"
              onClick={() => toggleDropdown('editions')}
              aria-expanded={openMenu === 'editions'}
              className={`group relative py-2 inline-flex items-center gap-1.5 font-barlow font-semibold text-[12px] lg:text-[12.5px] leading-none tracking-[2px] uppercase transition-colors cursor-pointer ${linkHoverClass}`}
            >
              <span>Editions</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${openMenu === 'editions' ? 'rotate-180' : ''
                  }`}
              />
              <span
                className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left transition-transform duration-200 ${activeUnderlineClass} ${openMenu === 'editions'
                  ? 'scale-x-100'
                  : 'scale-x-0 group-hover:scale-x-100'
                  }`}
              />
            </button>

            {openMenu === 'editions' && (
              <div
                onMouseEnter={() => handleOpenHover('editions')}
                onMouseLeave={handleCloseHover}
                className={`absolute left-0 top-[calc(100%+10px)] w-[300px] border backdrop-blur-2xl p-2 flex flex-col gap-1 z-50 ${panelThemeClass}`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    if (onSelectProduct) onSelectProduct('kaali-peeli');
                    else onNavigate('taxis');
                  }}
                  className={`px-3 py-2.5 text-left transition-colors cursor-pointer ${isDarkOrRed ? 'hover:bg-white/10' : 'hover:bg-black/5'
                    }`}
                >
                  <p className="font-barlow font-bold text-[13px] tracking-[1.4px] uppercase">
                    Kaali-Peeli Bombay Taxi
                  </p>
                  <p className={`font-rajdhani text-[11px] ${mutedTextClass}`}>
                    Taxis of the World
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onNavigate('taxis');
                  }}
                  className={`px-3 py-2.5 text-left transition-colors cursor-pointer font-barlow font-semibold text-[13px] tracking-[1.4px] uppercase ${isDarkOrRed ? 'hover:bg-white/10' : 'hover:bg-black/5'
                    }`}
                >
                  Taxis of the World
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onNavigate('collabs');
                  }}
                  className={`px-3 py-2.5 text-left transition-colors cursor-pointer font-barlow font-semibold text-[13px] tracking-[1.4px] uppercase ${isDarkOrRed ? 'hover:bg-white/10' : 'hover:bg-black/5'
                    }`}
                >
                  Collaborations
                </button>
              </div>
            )}
          </div>

          {/* Direct Taxis Spotlight Link */}
          <button
            type="button"
            onClick={() => {
              setOpenMenu(null);
              setSearchOpen(false);
              onNavigate('taxis');
            }}
            className={`group relative py-2 font-barlow font-semibold text-[12px] lg:text-[12.5px] leading-none tracking-[2px] uppercase transition-colors cursor-pointer ${linkHoverClass}`}
          >
            <span>Taxis</span>
            <span
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left transition-transform duration-200 ${activeUnderlineClass} ${activeRouteKey === 'taxis'
                ? 'scale-x-100'
                : 'scale-x-0 group-hover:scale-x-100'
                }`}
            />
          </button>

          {/* About Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleOpenHover('about')}
            onMouseLeave={handleCloseHover}
          >
            <button
              type="button"
              onClick={() => toggleDropdown('about')}
              aria-expanded={openMenu === 'about'}
              className={`group relative py-2 inline-flex items-center gap-1.5 font-barlow font-semibold text-[12px] lg:text-[12.5px] leading-none tracking-[2px] uppercase transition-colors cursor-pointer ${linkHoverClass}`}
            >
              <span>About</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${openMenu === 'about' ? 'rotate-180' : ''
                  }`}
              />
              <span
                className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left transition-transform duration-200 ${activeUnderlineClass} ${openMenu === 'about' || activeRouteKey.startsWith('about')
                  ? 'scale-x-100'
                  : 'scale-x-0 group-hover:scale-x-100'
                  }`}
              />
            </button>

            {openMenu === 'about' && (
              <div
                onMouseEnter={() => handleOpenHover('about')}
                onMouseLeave={handleCloseHover}
                className={`absolute right-0 top-[calc(100%+10px)] w-[250px] border backdrop-blur-2xl p-2 flex flex-col gap-0.5 z-50 ${panelThemeClass}`}
              >
                {[
                  { label: 'All About Play Staples', target: 'about' },
                  { label: 'Packaging', target: 'about:packaging' },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onNavigate(item.target);
                    }}
                    className={`px-3 py-2 text-left transition-colors cursor-pointer font-barlow font-semibold text-[12.5px] tracking-[1.3px] uppercase ${isDarkOrRed ? 'hover:bg-white/10' : 'hover:bg-black/5'
                      }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Direct Contact Link */}
          <button
            type="button"
            onClick={() => {
              setOpenMenu(null);
              setSearchOpen(false);
              onNavigate('contact');
            }}
            className={`group relative py-2 font-barlow font-semibold text-[12px] lg:text-[12.5px] leading-none tracking-[2px] uppercase transition-colors cursor-pointer ${linkHoverClass}`}
          >
            <span>Contact</span>
            <span
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left transition-transform duration-200 ${activeUnderlineClass} ${activeRouteKey === 'contact'
                ? 'scale-x-100'
                : 'scale-x-0 group-hover:scale-x-100'
                }`}
            />
          </button>
        </nav>

        {/* Right Utility Cluster */}
        <div
          className={`flex items-center gap-1.5 sm:gap-2.5 lg:gap-3 shrink-0 ${
            searchOpen ? 'flex-1 sm:flex-initial justify-end' : ''
          }`}
        >
          <a
            href="https://www.instagram.com/playstaples"
            target="_blank"
            rel="noreferrer"
            aria-label="PlayStaples on Instagram"
            title="@playstaples on Instagram"
            className={`hidden sm:inline-flex items-center justify-center p-1.5 transition-colors duration-200 ${
              isDarkOrRed
                ? 'text-white/80 hover:text-[#fbe353]'
                : 'text-black/75 hover:text-black'
            }`}
          >
            <InstagramIcon className="w-[18px] h-[18px]" />
          </a>

          {/* Minimal Inline Search Bar */}
          <div
            className={`relative ${
              searchOpen ? 'flex-1 sm:flex-initial flex items-center gap-1.5' : ''
            }`}
          >
            {!searchOpen && (
              <button
                type="button"
                onClick={toggleSearch}
                aria-label="Open search"
                aria-expanded={false}
                className={`lg:hidden size-10 border flex items-center justify-center transition-colors duration-150 cursor-pointer ${utilityButtonClass}`}
              >
                <Search className="w-4 h-4" />
              </button>
            )}

            <form
              role="search"
              aria-label="Search vehicles"
              onSubmit={handleSearchSubmit}
              className={`${
                searchOpen
                  ? 'flex w-full sm:w-[220px] lg:w-[164px]'
                  : 'hidden lg:flex w-[128px] xl:w-[164px] focus-within:w-[175px] xl:focus-within:w-[220px]'
              } h-10 lg:h-[32px] px-3 lg:px-2.5 border items-center gap-2 lg:gap-1.5 transition-all duration-200 ${
                isDarkOrRed
                  ? `border-white/80 text-white focus-within:border-[#fbe353] ${
                      isTransparentHero ? 'bg-black/45 backdrop-blur-sm' : 'bg-black/25'
                    }`
                  : 'border-black bg-white text-black focus-within:border-black'
              }`}
            >
              <Search className="w-4 h-4 lg:w-3.5 lg:h-3.5 shrink-0 opacity-75" />
              <input
                ref={searchInputRef}
                type="text"
                role="searchbox"
                value={searchQuery}
                onFocus={() => {
                  setOpenMenu(null);
                  setSearchFocused(true);
                }}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="Search vehicles..."
                aria-label="Search vehicles"
                className={`flex-1 min-w-0 bg-transparent font-outfit text-[16px] sm:text-sm lg:text-xs focus:outline-none ${
                  isDarkOrRed
                    ? 'text-white placeholder:text-white/65'
                    : 'text-black placeholder:text-black/45'
                }`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="size-7 lg:size-auto inline-flex items-center justify-center opacity-70 hover:opacity-100 transition-opacity cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5 lg:w-3 lg:h-3" />
                </button>
              )}
            </form>

            {searchOpen && (
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchFocused(false);
                  setSearchQuery('');
                }}
                aria-label="Close search"
                className={`lg:hidden size-10 shrink-0 border flex items-center justify-center transition-colors duration-150 cursor-pointer ${utilityButtonClass}`}
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {showSearchResults && (
              <div className="fixed sm:absolute inset-x-3 sm:inset-x-auto sm:right-0 top-[64px] sm:top-[calc(100%+8px)] sm:w-[340px] bg-white text-black border border-black shadow-[0_12px_28px_rgba(0,0,0,0.14)] z-50">
                {searchResults.length > 0 ? (
                  <div className="max-h-[60vh] sm:max-h-[320px] overflow-y-auto divide-y divide-black/10">
                    {searchResults.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectSearchProduct(item.id)}
                        className="w-full min-h-[54px] flex items-center gap-3 px-3 py-2 text-left hover:bg-[#f4f4f1] active:bg-[#fbe353]/30 transition-colors cursor-pointer group"
                      >
                        <div className="w-11 h-11 shrink-0 border border-black/15 bg-white overflow-hidden">
                          <img
                            alt={item.title}
                            src={item.image}
                            className="size-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-barlow font-bold text-sm uppercase text-black group-hover:text-[#ff5159] transition-colors truncate">
                            {item.title}
                          </p>
                          <p className="font-rajdhani font-medium text-xs text-black/60 truncate">
                            {item.priceFormatted}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="px-3.5 py-3 flex items-center justify-between gap-3">
                    <p className="font-outfit text-xs text-black/70 truncate">
                      No matches for &ldquo;{searchQuery.trim()}&rdquo;
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchFocused(false);
                        onOpenShopAll?.('All');
                      }}
                      className="font-rajdhani font-semibold text-xs uppercase text-black underline underline-offset-2 hover:text-[#ff5159] shrink-0 cursor-pointer"
                    >
                      View all
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setOpenMenu(null);
              setMobileOpen(false);
              setSearchOpen(false);
              setSearchFocused(false);
              onOpenCart();
            }}
            aria-label={cartCount > 0 ? `Open cart, ${cartCount} items` : 'Open cart'}
            className={`${
              searchOpen ? 'hidden sm:inline-flex lg:inline-flex' : 'inline-flex'
            } relative size-10 lg:w-auto lg:h-[32px] lg:px-4 border items-center justify-center lg:gap-2 font-barlow font-bold text-[12px] tracking-[1.4px] uppercase transition-colors duration-150 cursor-pointer shrink-0 ${utilityButtonClass}`}
          >
            <ShoppingBag className="w-4 h-4 lg:w-3.5 lg:h-3.5 shrink-0" />
            <span className="hidden lg:inline">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 lg:static inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 bg-[#ffde17] text-black border border-black font-barlow font-extrabold text-[10px] lg:text-[11px] leading-none">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => {
              setSearchOpen(false);
              setSearchFocused(false);
              setMobileOpen((prev) => !prev);
            }}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`${
              searchOpen ? 'hidden sm:inline-flex lg:hidden' : 'inline-flex lg:hidden'
            } size-10 border items-center justify-center transition-colors duration-150 cursor-pointer shrink-0 ${
              mobileOpen
                ? 'bg-[#ff5159] text-white border-black'
                : utilityButtonClass
            }`}
          >
            {mobileOpen ? <X className="w-[18px] h-[18px]" /> : <Menu className="w-[18px] h-[18px]" />}
          </button>
        </div>
      </div>

      {/* Subtle Scroll Progress Hairline integrated along bottom edge */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 transition-all duration-300 ${
          isTransparentHero ? 'opacity-0' : isDarkOrRed ? 'bg-[#fbe353]' : 'bg-[#ff5159]'
        }`}
      />

      {/* Responsive Mobile Drawer + Click-Outside Scrim */}
      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-x-0 top-[64px] h-[calc(100dvh-64px)] bg-black/50 backdrop-blur-[1px] z-40"
          />

          <nav
            aria-label="Mobile navigation"
            className={`lg:hidden fixed inset-x-0 top-[64px] max-h-[calc(100dvh-64px)] overflow-y-auto border-b px-4 py-4 space-y-4 z-50 ${panelThemeClass}`}
          >
            {/* Primary Storefront CTA */}
            <button
              type="button"
              onClick={() => handleVehicleItemClick(VEHICLE_MENU_ITEMS[0])}
              className="w-full min-h-[46px] px-4 py-2.5 bg-[#ff5159] hover:bg-[#eb3e47] active:translate-y-[1px] border border-black text-white flex items-center justify-between font-barlow font-black text-[15px] tracking-[1.6px] uppercase transition-colors cursor-pointer"
            >
              <span>Shop All Vehicles</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </button>

            {/* Category Cards with Thumbnails matching Desktop clarity */}
            <div>
              <p
                className={`font-barlow font-bold text-[10px] tracking-[2.4px] uppercase mb-2 ${mutedTextClass}`}
              >
                Indian Terrain Vehicles
              </p>
              <div className="grid grid-cols-2 gap-2">
                {VEHICLE_MENU_ITEMS.slice(1).map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleVehicleItemClick(item)}
                    className={`min-h-[50px] p-1.5 border flex items-center gap-2 text-left transition-colors cursor-pointer ${subtleBorderClass} ${
                      isDarkOrRed
                        ? 'hover:bg-white/10 active:bg-white/15'
                        : 'hover:bg-black/5 active:bg-[#fbe353]/35'
                    }`}
                  >
                    <div className="w-9 h-9 shrink-0 bg-white border border-black/15 overflow-hidden">
                      <img
                        src={item.thumb}
                        alt=""
                        className="size-full object-cover"
                      />
                    </div>
                    <span className="font-barlow font-bold text-[11.5px] leading-[1.12] tracking-[0.9px] uppercase">
                      {item.label}
                    </span>
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onNavigate('taxis');
                  }}
                  className={`min-h-[50px] p-1.5 border flex items-center gap-2 text-left transition-colors cursor-pointer ${subtleBorderClass} ${
                    isDarkOrRed
                      ? 'hover:bg-white/10 active:bg-white/15'
                      : 'hover:bg-black/5 active:bg-[#fbe353]/35'
                  }`}
                >
                  <div className="w-9 h-9 shrink-0 bg-white border border-black/15 overflow-hidden">
                    <img
                      src={prodKaaliPeeliSide}
                      alt=""
                      className="size-full object-cover"
                    />
                  </div>
                  <span className="font-barlow font-bold text-[11.5px] leading-[1.12] tracking-[0.9px] uppercase">
                    Taxis of the World
                  </span>
                </button>
              </div>
            </div>

            {/* 44px+ Tactile Destination Grid */}
            <div className={`grid grid-cols-2 border ${subtleBorderClass}`}>
              {[
                {
                  label: 'Home',
                  active: activeRouteKey === 'home',
                  action: () => triggerHomeLogo(),
                },
                {
                  label: 'Kaali-Peeli',
                  active: activeRouteKey === 'product:kaali-peeli',
                  action: () =>
                    onSelectProduct ? onSelectProduct('kaali-peeli') : onNavigate('taxis'),
                },
                {
                  label: 'Collabs',
                  active: activeRouteKey === 'collabs',
                  action: () => onNavigate('collabs'),
                },
                {
                  label: 'About',
                  active: activeRouteKey === 'about',
                  action: () => onNavigate('about'),
                },
                {
                  label: 'Packaging',
                  active: activeRouteKey === 'about:packaging',
                  action: () => onNavigate('about:packaging'),
                },
                {
                  label: 'Contact',
                  active: activeRouteKey === 'contact',
                  action: () => onNavigate('contact'),
                },
              ].map((link, idx) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    link.action();
                  }}
                  className={`min-h-[44px] px-3 flex items-center justify-between font-barlow font-bold text-[12.5px] tracking-[1.4px] uppercase transition-colors cursor-pointer ${
                    idx % 2 === 0 ? `border-r ${subtleBorderClass}` : ''
                  } ${idx < 4 ? `border-b ${subtleBorderClass}` : ''} ${
                    link.active
                      ? isDarkOrRed
                        ? 'bg-[#fbe353] text-black'
                        : 'bg-black text-white'
                      : isDarkOrRed
                        ? 'hover:bg-white/10 active:bg-white/15'
                        : 'hover:bg-black/5 active:bg-[#fbe353]/35'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
                </button>
              ))}
            </div>

            {/* Utility Footer Row */}
            <div className="flex items-center justify-between gap-2.5">
              <a
                href="https://www.instagram.com/playstaples"
                target="_blank"
                rel="noreferrer"
                className={`min-h-[44px] flex-1 px-3 border inline-flex items-center justify-center gap-1.5 font-rajdhani font-semibold text-xs tracking-[1.4px] uppercase transition-colors ${subtleBorderClass} ${
                  isDarkOrRed ? 'hover:bg-white/10' : 'hover:bg-black/5'
                }`}
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>@playstaples</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCart();
                }}
                className={`min-h-[44px] px-4 border inline-flex items-center justify-center gap-2 font-barlow font-bold text-xs tracking-[1.4px] uppercase transition-colors cursor-pointer ${subtleBorderClass} ${
                  isDarkOrRed ? 'hover:bg-white/10' : 'hover:bg-black/5'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Bag ({cartCount})</span>
              </button>
            </div>
          </nav>
        </>
      )}
    </header>
  );
};
