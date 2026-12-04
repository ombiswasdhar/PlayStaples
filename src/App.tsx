import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { MarqueeTicker } from './components/MarqueeTicker';
import { Navbar } from './components/Navbar';
import { HeroAndCollection } from './components/HeroAndCollection';
import { SeriesCollectionSection } from './components/SeriesCollectionSection';
import { CollabsSection } from './components/CollabsSection';
import { PhilosophySection } from './components/PhilosophySection';
import { PackagingSection } from './components/PackagingSection';
import { Footer } from './components/Footer';
import { CartDrawer, type CartEntry, type ProductItem } from './components/CartDrawer';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { LoamPage } from './components/LoamPage';
import { PolicyPage } from './components/PolicyPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { ShopAllPage } from './components/ShopAllPage';
import { SitePreloader } from './components/SitePreloader';
import { TaxisPage } from './components/TaxisPage';
import { VehicleCategoryPage } from './components/VehicleCategoryPage';
import type { PolicySlug } from './data/policies';

interface RouteState {
  page: 'home' | 'shop' | 'product' | 'taxis' | 'loam' | 'about' | 'contact' | 'policy';
  productId: string | null;
  shopCategory: string;
  aboutTopic: string | null;
  policySlug: PolicySlug | null;
}

const DIRECT_POLICY_HASH_MAP: Record<string, PolicySlug> = {
  privacy: 'privacy-policy',
  'privacy-policy': 'privacy-policy',
  terms: 'terms-of-service',
  'terms-of-service': 'terms-of-service',
  'refund-policy': 'refund-policy',
  'shipping-policy': 'shipping-policy',
  'contact-information': 'contact-information',
};

function parseHashRoute(): RouteState {
  const hash = window.location.hash;
  const prodMatch = hash.match(/^#\/?product\/([^/?#]+)/i);
  if (prodMatch && prodMatch[1]) {
    return {
      page: 'product',
      productId: decodeURIComponent(prodMatch[1]),
      shopCategory: 'All',
      aboutTopic: null,
      policySlug: null,
    };
  }
  const shopMatch = hash.match(/^#\/?shop(?:\/([^?#]+))?/i);
  if (shopMatch) {
    return {
      page: 'shop',
      productId: null,
      shopCategory: shopMatch[1] ? decodeURIComponent(shopMatch[1]) : 'All',
      aboutTopic: null,
      policySlug: null,
    };
  }
  const aboutMatch = hash.match(/^#\/?about(?:\/([^?#]+))?/i);
  if (aboutMatch) {
    return {
      page: 'about',
      productId: null,
      shopCategory: 'All',
      aboutTopic: aboutMatch[1] ? decodeURIComponent(aboutMatch[1]) : null,
      policySlug: null,
    };
  }
  const policyMatch = hash.match(/^#\/?polic(?:y|ies)(?:\/([^?#]+))?/i);
  if (policyMatch) {
    const rawSlug = policyMatch[1] ? decodeURIComponent(policyMatch[1]).toLowerCase() : 'privacy-policy';
    return {
      page: 'policy',
      productId: null,
      shopCategory: 'All',
      aboutTopic: null,
      policySlug: DIRECT_POLICY_HASH_MAP[rawSlug] ?? 'privacy-policy',
    };
  }
  const cleanHashSlug = hash.replace(/^#\/?/, '').split(/[/?#]/)[0]?.toLowerCase();
  if (cleanHashSlug && DIRECT_POLICY_HASH_MAP[cleanHashSlug]) {
    return {
      page: 'policy',
      productId: null,
      shopCategory: 'All',
      aboutTopic: null,
      policySlug: DIRECT_POLICY_HASH_MAP[cleanHashSlug],
    };
  }
  if (/^#\/?taxis(?:[/?#]|$)/i.test(hash)) {
    return { page: 'taxis', productId: null, shopCategory: 'All', aboutTopic: null, policySlug: null };
  }
  if (/^#\/?(?:collabs|collaborations|loam)(?:[/?#]|$)/i.test(hash)) {
    return { page: 'loam', productId: null, shopCategory: 'All', aboutTopic: null, policySlug: null };
  }
  if (/^#\/?contact(?:[/?#]|$)/i.test(hash)) {
    return { page: 'contact', productId: null, shopCategory: 'All', aboutTopic: null, policySlug: null };
  }
  return { page: 'home', productId: null, shopCategory: 'All', aboutTopic: null, policySlug: null };
}

const SUBPAGE_HASH_PREFIXES = [
  '#product',
  '#/product',
  '#shop',
  '#/shop',
  '#taxis',
  '#/taxis',
  '#collabs',
  '#/collabs',
  '#loam',
  '#/loam',
  '#about',
  '#/about',
  '#contact',
  '#/contact',
  '#policy',
  '#/policy',
  '#policies',
  '#/policies',
  '#privacy',
  '#/privacy',
  '#terms',
  '#/terms',
  '#refund-policy',
  '#/refund-policy',
  '#shipping-policy',
  '#/shipping-policy',
  '#contact-information',
  '#/contact-information',
];

function clearSubpageHash() {
  const hash = window.location.hash;
  if (SUBPAGE_HASH_PREFIXES.some((prefix) => hash.startsWith(prefix))) {
    window.history.pushState(null, '', window.location.pathname + window.location.search);
  }
}

export function App() {
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());

  useEffect(() => {
    const onHashChange = () => {
      const nextRoute = parseHashRoute();
      setRoute(nextRoute);
      if (nextRoute.page === 'product' || nextRoute.page === 'policy') {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (route.page === 'product' || route.page === 'policy') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [route.page, route.productId, route.policySlug]);

  const openProductPage = (productId: string) => {
    const normalizedId = productId === 'kaali-peeli-special' ? 'kaali-peeli' : productId;
    window.location.hash = `#product/${encodeURIComponent(normalizedId)}`;
    setRoute({
      page: 'product',
      productId: normalizedId,
      shopCategory: 'All',
      aboutTopic: null,
      policySlug: null,
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const openShopPage = (category = 'All') => {
    const nextHash =
      category && category !== 'All'
        ? `#shop/${encodeURIComponent(category)}`
        : '#shop';
    window.location.hash = nextHash;
    setRoute({
      page: 'shop',
      productId: null,
      shopCategory: category || 'All',
      aboutTopic: null,
      policySlug: null,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openTaxisPage = () => {
    window.location.hash = '#taxis';
    setRoute({ page: 'taxis', productId: null, shopCategory: 'All', aboutTopic: null, policySlug: null });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLoamPage = () => {
    window.location.hash = '#collabs';
    setRoute({ page: 'loam', productId: null, shopCategory: 'All', aboutTopic: null, policySlug: null });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAboutPage = (topicSlug: string | null = null) => {
    const nextHash = topicSlug ? `#about/${encodeURIComponent(topicSlug)}` : '#about';
    window.location.hash = nextHash;
    setRoute({
      page: 'about',
      productId: null,
      shopCategory: 'All',
      aboutTopic: topicSlug,
      policySlug: null,
    });
    if (!topicSlug) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openContactPage = () => {
    window.location.hash = '#contact';
    setRoute({ page: 'contact', productId: null, shopCategory: 'All', aboutTopic: null, policySlug: null });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPolicyPage = (policySlug: PolicySlug) => {
    window.location.hash = `#policy/${encodeURIComponent(policySlug)}`;
    setRoute({
      page: 'policy',
      productId: null,
      shopCategory: 'All',
      aboutTopic: null,
      policySlug,
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleGoHome = () => {
    clearSubpageHash();
    setRoute({ page: 'home', productId: null, shopCategory: 'All', aboutTopic: null, policySlug: null });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: ProductItem) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.product.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.product.id === id
            ? { ...entry, quantity: entry.quantity + delta }
            : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  };

  const handleRemove = (id: string) => {
    setCart((prev) => prev.filter((entry) => entry.product.id !== id));
  };

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'taxis') {
      openTaxisPage();
      return;
    }
    if (sectionId === 'collabs' || sectionId === 'loam') {
      openLoamPage();
      return;
    }
    if (sectionId === 'about') {
      openAboutPage(null);
      return;
    }
    if (sectionId.startsWith('about:')) {
      openAboutPage(sectionId.slice('about:'.length) || null);
      return;
    }
    if (sectionId === 'contact') {
      openContactPage();
      return;
    }
    if (sectionId.startsWith('policy:')) {
      const target = sectionId.slice('policy:'.length) as PolicySlug;
      openPolicyPage(DIRECT_POLICY_HASH_MAP[target] ?? 'privacy-policy');
      return;
    }
    if (DIRECT_POLICY_HASH_MAP[sectionId]) {
      openPolicyPage(DIRECT_POLICY_HASH_MAP[sectionId]);
      return;
    }
    if (route.page !== 'home' && sectionId !== 'footer') {
      clearSubpageHash();
      setRoute({ page: 'home', productId: null, shopCategory: 'All', aboutTopic: null, policySlug: null });
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const totalCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const activeRouteKey =
    route.page === 'product'
      ? (route.productId ?? 'product')
      : route.page === 'shop'
        ? `shop:${route.shopCategory}`
        : route.page === 'taxis'
          ? 'taxis'
          : route.page === 'loam'
            ? 'loam'
            : route.page === 'about'
              ? 'about'
              : route.page === 'contact'
                ? 'contact'
                : route.page === 'policy'
                  ? `policy:${route.policySlug ?? 'privacy-policy'}`
                  : 'home';

  return (
    <MotionConfig reducedMotion="user">
      <SitePreloader />
      <div id="top" className="min-h-screen bg-white text-black">
        {/* Top Marquee Ticker */}
        <MarqueeTicker variant="white" />

        {/* Sticky Navigation */}
        <Navbar
          cartCount={totalCount}
          onOpenCart={() => setCartOpen(true)}
          onNavigate={handleNavigate}
          onGoHome={handleGoHome}
          onOpenShopAll={(cat) => openShopPage(cat ?? 'All')}
          onSelectCategory={(cat) => openShopPage(cat)}
          onSelectProduct={openProductPage}
          activeRouteKey={activeRouteKey}
        />

        {/* Main Content */}
        {route.page === 'product' && route.productId ? (
          <main>
            <ProductDetailPage
              productId={route.productId}
              onAddToCart={handleAddToCart}
              onSelectProduct={openProductPage}
              onBackHome={handleGoHome}
              onOpenViewAll={() => openShopPage('All')}
              onOpenCollabs={openLoamPage}
            />
          </main>
        ) : route.page === 'shop' ? (
          <main>
            {route.shopCategory && route.shopCategory !== 'All' ? (
              <VehicleCategoryPage
                category={route.shopCategory}
                onAddToCart={handleAddToCart}
                onSelectProduct={openProductPage}
                onSelectCategory={(cat) => openShopPage(cat)}
                onViewAll={() => openShopPage('All')}
              />
            ) : (
              <ShopAllPage
                initialCategory={route.shopCategory}
                onAddToCart={handleAddToCart}
                onSelectProduct={openProductPage}
                onSelectCategory={(cat) => openShopPage(cat)}
                onBackHome={handleGoHome}
                onNavigateSection={handleNavigate}
              />
            )}
          </main>
        ) : route.page === 'taxis' ? (
          <main>
            <TaxisPage
              onAddToCart={handleAddToCart}
              onSelectProduct={openProductPage}
              onSelectCategory={(cat) => openShopPage(cat)}
              onBackHome={handleGoHome}
              onOpenShopAll={() => openShopPage('All')}
            />
          </main>
        ) : route.page === 'loam' ? (
          <main>
            <LoamPage
              onAddToCart={handleAddToCart}
              onSelectProduct={openProductPage}
              onBackHome={handleGoHome}
              onOpenShopAll={() => openShopPage('All')}
            />
          </main>
        ) : route.page === 'about' ? (
          <main>
            <AboutPage
              initialTopicSlug={route.aboutTopic}
              onBackHome={handleGoHome}
              onOpenShopAll={() => openShopPage('All')}
              onSelectTopic={(slug) => {
                const nextHash = slug
                  ? `#about/${encodeURIComponent(slug)}`
                  : '#about';
                window.history.replaceState(null, '', nextHash);
                setRoute((prev) => ({ ...prev, aboutTopic: slug }));
              }}
            />
          </main>
        ) : route.page === 'contact' ? (
          <main>
            <ContactPage
              onBackHome={handleGoHome}
              onOpenShopAll={() => openShopPage('All')}
            />
          </main>
        ) : route.page === 'policy' ? (
          <main>
            <PolicyPage
              policySlug={route.policySlug}
              onSelectPolicy={openPolicyPage}
              onBackHome={handleGoHome}
              onOpenShopAll={() => openShopPage('All')}
            />
          </main>
        ) : (
          <main>
            <HeroAndCollection
              onAddToCart={handleAddToCart}
              onSelectProduct={openProductPage}
              onOpenViewAll={() => openShopPage('All')}
            />

            <SeriesCollectionSection
              onSelectCategory={(cat) => openShopPage(cat)}
              onAddToCart={handleAddToCart}
              onSelectProduct={openProductPage}
              onOpenTaxisPage={openTaxisPage}
            />

            {/* Mid-page Marquee Ticker above COLLABS */}
            <MarqueeTicker variant="white" className="-mt-[1px] relative z-20" />

            <CollabsSection
              onOpenCollabs={openLoamPage}
              onSelectProduct={openProductPage}
            />

            {/* Red Marquee Ticker between COLLABS and Philosophy */}
            <MarqueeTicker variant="red" className="-mt-[2px] relative z-20" />

            <PhilosophySection />

            {/* Red Marquee Ticker above Packaging (z-20 sits behind Philosophy's z-30 overhanging frame) */}
            <MarqueeTicker variant="red" className="-mt-[2px] relative z-20" />

            <PackagingSection />

            <MarqueeTicker variant="white" className="-mt-[1px] -mb-[1px] relative z-20" />
          </main>
        )}

        <Footer onNavigate={handleNavigate} />

        {/* Interactive Cart Drawer */}
        <CartDrawer
          open={cartOpen}
          onClose={() => setCartOpen(false)}
          items={cart}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemove}
          onClear={() => setCart([])}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
