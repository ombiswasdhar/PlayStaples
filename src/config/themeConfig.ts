import { packagingSleeveBox, packagingUnfoldedTrack } from '../assets';

export interface ThemeColorsConfig {
  paper: string;
  ink: string;
  accentYellow: string;
  accentRed: string;
  mutedInk: string;
}

export interface PackagingPanelConfig {
  title: string;
  caption: string;
  image: string;
  alt: string;
  fullBleed?: boolean;
}

export interface PhilosophyPillarConfig {
  label: string;
  title: string;
  copy: string;
}

export interface PlayStaplesThemeConfig {
  shopify: {
    storeUrl: string;
    currencySymbol: string;
    variantMap: Record<string, string>;
  };
  colors: ThemeColorsConfig;
  announcement: {
    text: string;
  };
  hero: {
    headlineFirst: string;
    headlineSecond: string;
    defaultAccent: 'yellow' | 'black';
    carProductId: string;
    viewAllLabel: string;
  };
  seriesHeader: {
    eyebrow: string;
    subtitle: string;
    title: string;
  };
  taxisSpotlight: {
    topLeftLabel: string;
    badgeLabel: string;
    topRightLabel: string;
    calloutTop: string;
    calloutBottomLine1: string;
    calloutBottomLine2: string;
    calloutBottomLine3: string;
    titleFirst: string;
    titleSecond: string;
    productId: string;
  };
  collabsSection: {
    leftHeading: string;
    rightHeading: string;
    leftLabel: string;
    rightLabel: string;
  };
  philosophy: {
    leadEyebrow: string;
    leadHeadline: string;
    pillars: PhilosophyPillarConfig[];
  };
  packaging: {
    heading: string;
    panels: PackagingPanelConfig[];
  };
  taxisPage: {
    eyebrow: string;
    subtitle: string;
    title: string;
    lead: string;
    paragraphs: string[];
  };
  loamPage: {
    eyebrow: string;
    subtitle: string;
    title: string;
    leadQuestion: string;
    storyParagraphs: string[];
    exhibitionNote: string;
  };
  aboutPage: {
    eyebrow: string;
    subtitle: string;
    title: string;
    description: string;
  };
  contactPage: {
    title: string;
    location: string;
    year: string;
    hoursHeading: string;
    hoursDays: string;
    hoursTime: string;
    email: string;
    phone: string;
    serviceOptions: string[];
    submitLabel: string;
  };
  productTemplate: {
    backLabel: string;
    addToCartLabel: string;
    addedToCartLabel: string;
    relatedSeriesHeading: string;
    relatedCollabHeading: string;
    deliveryShipping: string;
    deliveryReplacements: string;
    deliveryWoodCare: string;
    reviewsHeading: string;
    writeReviewLabel: string;
  };
  footer: {
    newsletterTitle: string;
    newsletterSubtitle: string;
    newsletterPlaceholder: string;
    newsletterButton: string;
    subscribedHeading: string;
    subscribedMessage: string;
    contactTitle: string;
    locationLine: string;
    copyrightOwner: string;
  };
}

export type PartialThemeConfig = {
  [K in keyof PlayStaplesThemeConfig]?: Partial<PlayStaplesThemeConfig[K]>;
};

export const DEFAULT_THEME_CONFIG: PlayStaplesThemeConfig = {
  shopify: {
    storeUrl: '',
    currencySymbol: '₹',
    variantMap: {},
  },
  colors: {
    paper: '#ffffff',
    ink: '#000000',
    accentYellow: '#fbe353',
    accentRed: '#ff5159',
    mutedInk: '#7a7a6e',
  },
  announcement: {
    text: 'KONKAN GHATS \u2715  BOMBAY DREAMS \u2715  LADAKH NIGHTS \u2715  JAIPUR SKIES \u2715  VAGATOR SURF \u2715  SOURCED FROM NATURE \u2715  BUILT FOR THE FUTURE \u2715  SOLID HARDWOOD \u2715  ',
  },
  hero: {
    headlineFirst: 'Kaali  -  ',
    headlineSecond: 'peeli',
    defaultAccent: 'yellow',
    carProductId: 'kaali-peeli',
    viewAllLabel: 'View all',
  },
  seriesHeader: {
    eyebrow: 'The Collections',
    subtitle: 'Colour and Terrain Series',
    title: 'SERIES 01, INDIAN TERRAIN VEHICLES',
  },
  taxisSpotlight: {
    topLeftLabel: 'Taxis of the World',
    badgeLabel: 'SPECIAL EDITION',
    topRightLabel: 'Bombay Taxi',
    calloutTop: 'Magnetic Detachable',
    calloutBottomLine1: 'Handcrafted',
    calloutBottomLine2: 'Wooden Toy',
    calloutBottomLine3: 'Luggage Carrier',
    titleFirst: 'Kaali ',
    titleSecond: 'Peeli',
    productId: 'kaali-peeli',
  },
  collabsSection: {
    leftHeading: 'COLLABS',
    rightHeading: 'SPECIALS',
    leftLabel: 'Method and Loam',
    rightLabel: 'Kaali-Peeli Taxi',
  },
  philosophy: {
    leadEyebrow: 'Designed for Play',
    leadHeadline: 'Engineered to stay.',
    pillars: [
      {
        label: 'Material',
        title: 'Solid steam beechwood',
        copy: 'Each vehicle is shaped from seasoned European steam beechwood with smooth rounded edges and natural heft.',
      },
      {
        label: 'Safety',
        title: 'Food-grade pigments',
        copy: 'Finished in non-toxic paints and water-based sealants tested for everyday play.',
      },
      {
        label: 'Hardware',
        title: 'Built with real parts',
        copy: 'Weighted metal alloy chassis plates, free-rolling axles, silicone tire treads, and neodymium roof magnets.',
      },
      {
        label: 'Packaging',
        title: 'Zero plastic waste',
        copy: 'Every box unfolds flat into a printed road loop so even the packaging joins the play.',
      },
    ],
  },
  packaging: {
    heading: 'PACKAGING',
    panels: [
      {
        title: 'Unfolds into a road',
        caption: 'Open the box out flat and it turns into a street track for the cars.',
        image: packagingUnfoldedTrack,
        alt: 'Play Staples unfolded road-track box with wooden vehicles',
        fullBleed: true,
      },
      {
        title: 'Made to keep',
        caption: 'Printed regional sleeves built to hold your cars cleanly on a shelf.',
        image: packagingSleeveBox,
        alt: 'Konkan Ghats wooden bus with illustrated Series 01 packaging box',
        fullBleed: false,
      },
    ],
  },
  taxisPage: {
    eyebrow: 'Collection',
    subtitle: 'Taxis of the World',
    title: 'SPECIAL EDITION TAXIS OF THE WORLD',
    lead: '',
    paragraphs: [
      'Take home a piece of Bombay with the iconic Kaali Peeli Taxi, reimagined as a handcrafted wooden collectible. Part of our new Taxis of the World series, this special edition is also our very first launch after the Indian Terrain Vehicles.',
      'Made with solid steam beech wood, a sturdy metal alloy chassis, and finished in safe, food-grade paints, this toy is designed to be as durable as it is nostalgic. The taxi features soft, non-toxic silicone wheel grips for a smooth ride and precision wheel hubs and axles for lasting play.',
      'What makes it truly unique is the detachable magnetic luggage carrier, powered by neodymium magnets, a first in our collection. This thoughtful detail adds a new layer of playability and imagination, letting children create their own travel stories, while adults cherish it as a design-driven keepsake that captures the spirit of Bombay streets.',
      'Whether you are gifting it, collecting it, or reliving your memories of the city, the Kaali Peeli Bombay Taxi is more than a toy. It is an experience, a piece of culture, and a classic wooden staple.',
    ],
  },
  loamPage: {
    eyebrow: 'The Collaborations',
    subtitle: 'Method Art, New Delhi',
    title: 'LOAM X PLAY STAPLES',
    leadQuestion: 'What happens when an artist is handed not a blank canvas, but a vehicle?',
    storyParagraphs: [
      'For LOAM x Play Staples, a selection of contemporary artists were invited to respond to a handcrafted Play Staples vehicle using their own visual language. Each artist approached the same object with a distinct perspective, transforming it into a one-of-one collectible while preserving the quiet simplicity of its original form.',
      'Presented as part of LOAM at Method Art, New Delhi, the collection brings together play, design, and contemporary art. Every piece exists as a unique work, hand-painted by the artist, crafted in India from natural solid wood by Play Staples, and created only once.',
    ],
    exhibitionNote:
      'Each wooden sedan is shaped in India from natural beechwood and painted once by its participating artist for LOAM at Method Art, New Delhi.',
  },
  aboutPage: {
    eyebrow: 'About',
    subtitle: 'Play Staples Workshop',
    title: 'OUR STORY AND CRAFT',
    description:
      'Explore every chapter of Play Staples across original materials, Indian local makers, open-ended wooden play, sustainability, and box-to-track packaging.',
  },
  contactPage: {
    title: 'Contact Us',
    location: 'Mumbai, India',
    year: 'Studio',
    hoursHeading: 'Office hours',
    hoursDays: 'Monday to Friday',
    hoursTime: '10 AM to 6 PM IST',
    email: 'hello@playstaples.com',
    phone: '+91 85919 34348',
    serviceOptions: [
      'Order support',
      'Custom editions & collaborations',
      'Retail & stockist enquiries',
      'Press & studio visits',
    ],
    submitLabel: 'Submit',
  },
  productTemplate: {
    backLabel: 'All Vehicles',
    addToCartLabel: 'Add to cart',
    addedToCartLabel: 'Added to cart',
    relatedSeriesHeading: 'SERIES 01, INDIAN TERRAIN VEHICLES',
    relatedCollabHeading: 'LOAM X PLAY STAPLES, EDITION 1 OF 1',
    deliveryShipping:
      'Orders leave Mumbai within 2 to 3 business days and arrive in 4 to 7 days across India.',
    deliveryReplacements:
      'If a piece arrives damaged, send photos within 7 days of delivery for a free replacement.',
    deliveryWoodCare:
      'Wipe gently with a dry or slightly damp cloth. Keep away from standing water so the wood and paint last.',
    reviewsHeading: 'Customer Reviews',
    writeReviewLabel: 'Write a Review',
  },
  footer: {
    newsletterTitle: 'Stay in the loop',
    newsletterSubtitle: 'Subscribe for new releases and restocks',
    newsletterPlaceholder: 'Enter your email address',
    newsletterButton: 'Submit',
    subscribedHeading: 'Welcome to PlayStaples',
    subscribedMessage:
      'We have added your email to our list for Series 01 updates and releases.',
    contactTitle: 'Contact',
    locationLine: 'Mumbai, India',
    copyrightOwner: 'PlayStaples Studio',
  },
};

declare global {
  interface Window {
    __PLAYSTAPLES_THEME__?: PartialThemeConfig;
  }
}

/**
 * Shallow-per-section merge so Shopify section JSON overrides preserve fallback defaults.
 */
export function mergeThemeConfig(
  base: PlayStaplesThemeConfig,
  override?: PartialThemeConfig | null,
): PlayStaplesThemeConfig {
  if (!override || typeof override !== 'object') return base;

  return {
    shopify: {
      ...base.shopify,
      ...(override.shopify ?? {}),
      variantMap: {
        ...base.shopify.variantMap,
        ...(override.shopify?.variantMap ?? {}),
      },
    },
    colors: { ...base.colors, ...(override.colors ?? {}) },
    announcement: { ...base.announcement, ...(override.announcement ?? {}) },
    hero: { ...base.hero, ...(override.hero ?? {}) },
    seriesHeader: { ...base.seriesHeader, ...(override.seriesHeader ?? {}) },
    taxisSpotlight: { ...base.taxisSpotlight, ...(override.taxisSpotlight ?? {}) },
    collabsSection: { ...base.collabsSection, ...(override.collabsSection ?? {}) },
    philosophy: {
      ...base.philosophy,
      ...(override.philosophy ?? {}),
      pillars: override.philosophy?.pillars ?? base.philosophy.pillars,
    },
    packaging: {
      ...base.packaging,
      ...(override.packaging ?? {}),
      panels: override.packaging?.panels ?? base.packaging.panels,
    },
    taxisPage: {
      ...base.taxisPage,
      ...(override.taxisPage ?? {}),
      paragraphs: override.taxisPage?.paragraphs ?? base.taxisPage.paragraphs,
    },
    loamPage: {
      ...base.loamPage,
      ...(override.loamPage ?? {}),
      storyParagraphs:
        override.loamPage?.storyParagraphs ?? base.loamPage.storyParagraphs,
    },
    aboutPage: { ...base.aboutPage, ...(override.aboutPage ?? {}) },
    contactPage: {
      ...base.contactPage,
      ...(override.contactPage ?? {}),
      serviceOptions:
        override.contactPage?.serviceOptions ?? base.contactPage.serviceOptions,
    },
    productTemplate: {
      ...base.productTemplate,
      ...(override.productTemplate ?? {}),
    },
    footer: { ...base.footer, ...(override.footer ?? {}) },
  };
}

/**
 * Reads optional runtime JSON injected by a Shopify Liquid template or Theme Editor.
 */
export function readShopifyInjectedTheme(): PartialThemeConfig | null {
  if (typeof window === 'undefined') return null;

  if (window.__PLAYSTAPLES_THEME__) {
    return window.__PLAYSTAPLES_THEME__;
  }

  const jsonScript = document.getElementById('shopify-theme-settings');
  if (jsonScript?.textContent) {
    try {
      return JSON.parse(jsonScript.textContent) as PartialThemeConfig;
    } catch {
      return null;
    }
  }

  return null;
}
