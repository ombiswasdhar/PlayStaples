import {
  CATEGORY_SUBTITLES,
  COLLECTION_PRODUCTS,
} from './catalog';
import {
  LOAM_ARTISTS,
  LOAM_PRODUCTS,
} from './loamCollection';
import {
  bombayPartsKit,
  img2181,
  img2201,
  img2211,
  imgProduct43,
  imgProduct44,
  imgProduct50,
  imgProductBanner1,
  imgProductHeroBadge,
  imgProductTaxi03,
  imgProductTaxi04Gif,
  imgProductTaxi06,
  imgProductTaxi07,
  imgProductTaxiBlue,
  imgProductThumb42,
  imgReviewPhoto2,
  imgReviewPhoto3,
  imgReviewPhoto4,
  packagingSleeveBox,
  packagingUnfoldedTrack,
  PRODUCT_EXTRA_GALLERIES,
  prodKaaliPeeliSide,
  trackLoopPlay,
  twoHandsPlay,
} from '../assets';
import type { ProductItem } from '../components/CartDrawer';

export interface GalleryMediaItem {
  src: string;
  alt: string;
  thumbRotateFlip?: boolean;
  isDefaultTurntable?: boolean;
  imgClassName?: string;
  thumbClassName?: string;
}

export interface ProductDetailData {
  product: ProductItem;
  isCollab?: boolean;
  hideExtendedMedia?: boolean;
  relatedHeading?: string;
  titleFirst: string;
  titleSecond: string;
  titleSecondColor: string;
  headerCategory: string;
  headerTitle: string;
  tagline: string;
  description: string;
  materialsBody: string;
  materialsNote: string;
  dimensions: string;
  origin: string;
  heroPanels: string[];
  heroImgClassName?: string;
  heroBadge?: string;
  leftTopPhoto?: string;
  leftBottomPhoto?: string;
  bottomWidePhoto?: string;
  bottomWideIsSpecialCrop?: boolean;
  defaultMainItem: GalleryMediaItem;
  thumbnails: GalleryMediaItem[];
}

export interface ProductReviewItem {
  id: string;
  author: string;
  location?: string;
  verified: boolean;
  title: string;
  dateLabel: string;
  timestamp: number;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  photo?: string;
}

const DEFAULT_MATERIALS =
  'Made from solid steam beech wood, neodymium magnets, painted with food-grade colors, sturdy metal alloy base plate, wheel hubs & axles and soft, non-toxic silicone grips that keep the ride smooth and safe.';
const DEFAULT_MATERIALS_NOTE =
  '*Children under 3 years of age should be supervised at play.';

interface ProductSpecOverride {
  titleFirst: string;
  titleSecond: string;
  titleSecondColor?: string;
  headerCategory?: string;
  headerTitle: string;
  tagline: string;
  description: string;
  materialsBody?: string;
  materialsNote?: string;
  dimensions: string;
  getMediaIndices?: (extras: readonly string[]) => {
    hero: [number, number, number];
    leftTop: number;
    leftBottom: number;
    bottomWide: number;
    thumbs: number[];
  };
}

const PRODUCT_SPEC_OVERRIDES: Record<string, ProductSpecOverride> = {
  'kaali-peeli': {
    titleFirst: 'Kaali - ',
    titleSecond: 'peeli',
    titleSecondColor: '#ffde17',
    headerCategory: "Sedan’s & Hatchbacks",
    headerTitle: 'Kaali-Peeli Bombay Taxi',
    tagline: 'The soul of Bombay, in your hands.',
    description:
      'From the crackle of the meter to the rattle of the door, the Kaali Peeli is more than a taxi, it is a time machine. It holds the hum of everyday Bombay: school runs and skyline sunsets, monsoon splashes on Marine Drive, the glow of city lights in rain-specked windows. Painted in black and yellow, this is not just a toy, it is a pocket-sized memory. A slice of the city that knew your silence after a long day. That held your midnight rides through empty streets. And kept moving, just like you. Because some vehicles do not just carry passengers. They carry dreams.',
    dimensions: 'L 4.5" x W 1.8" x H 1.7" (L 115mm x W 45mm x H 40mm) ≈ 140 gms',
  },
  'konkan-ghats': {
    titleFirst: 'Konkan ',
    titleSecond: 'Ghats',
    titleSecondColor: '#ff5159',
    headerTitle: 'Konkan Ghats Bus',
    tagline: 'Made for rain-washed mountain roads and coastal stops.',
    description:
      'Modeled after the classic country buses that climb between Sahyadri mist and the Arabian Sea. Shaped in solid steam beech wood with non-toxic paint, metal axle hardware, and silicone-gripped wheels built to roll smoothly across wooden tables and carpeted floors.',
    dimensions: 'L 4.7" x W 1.8" x H 2.0" (L 120mm x W 46mm x H 51mm) ≈ 155 gms',
    getMediaIndices: () => ({
      hero: [5, 6, 4],
      leftTop: 1,
      leftBottom: 0,
      bottomWide: 4,
      thumbs: [0, 7, 3, 2, 4],
    }),
  },
  'bombay-dreams': {
    titleFirst: 'Bombay ',
    titleSecond: 'Dreams',
    titleSecondColor: '#ffde17',
    headerTitle: 'Bombay Dreams Sedan',
    tagline: 'Evening drives down Marine Drive.',
    description:
      'Bombay Dreams is a journey through the heart of Mumbai, shaped as a pink and blue wooden sedan inspired by the sea air along Marine Drive. Hand-sanded from solid steam beechwood and painted with food-grade colors that wear gracefully with everyday play.',
    dimensions: 'L 4.5" x W 1.8" x H 1.6" (L 115mm x W 45mm x H 40mm) ≈ 135 gms',
    getMediaIndices: () => ({
      hero: [5, 6, 7],
      leftTop: 0,
      leftBottom: 2,
      bottomWide: 3,
      thumbs: [0, 2, 1, 4, 3],
    }),
  },
  'retro-rohtak': {
    titleFirst: 'Retro ',
    titleSecond: 'Rohtak',
    titleSecondColor: '#ff5159',
    headerTitle: 'Retro Rohtak Hatchback',
    tagline: 'Inspired by the early family cars of north India.',
    description:
      'A simple boxy hatchback carved from solid beechwood with smoothed corners, alloy wheel hubs, and magnetic top assembly. Built heavy enough to sit nicely on a bookshelf and tough enough to pass down.',
    dimensions: 'L 4.4" x W 1.8" x H 1.6" (L 112mm x W 45mm x H 40mm) ≈ 132 gms',
    getMediaIndices: () => ({
      hero: [5, 6, 3],
      leftTop: 7,
      leftBottom: 0,
      bottomWide: 3,
      thumbs: [0, 1, 4, 2, 5],
    }),
  },
  'ladakh-nights': {
    titleFirst: 'Ladakh ',
    titleSecond: 'Nights',
    titleSecondColor: '#ffde17',
    headerTitle: 'Ladakh Nights 4x4',
    tagline: 'A grey and blue off-roader shaped for high passes.',
    description:
      'Ladakh Nights draws from rugged Himalayan mountain rigs. Solid hardwood construction rests on a weighted metal chassis with grippy silicone tires and detachable magnetic sections that snap cleanly into place.',
    dimensions: 'L 4.6" x W 1.9" x H 1.9" (L 116mm x W 48mm x H 48mm) ≈ 148 gms',
    getMediaIndices: () => ({
      hero: [5, 6, 3],
      leftTop: 7,
      leftBottom: 0,
      bottomWide: 3,
      thumbs: [0, 1, 4, 2, 5],
    }),
  },
  'corbett-safari': {
    titleFirst: 'Corbett ',
    titleSecond: 'Safari',
    titleSecondColor: '#ff5159',
    headerTitle: 'Corbett Safari Jeep',
    tagline: 'Ready for early morning forest trails.',
    description:
      'Shaped after the open forest jeeps of Uttarakhand. Finished in earthy green and warm wood grain with rounded edges, non-toxic water-based colors, and magnetic parts you can take apart and rebuild.',
    dimensions: 'L 4.6" x W 1.9" x H 1.9" (L 116mm x W 48mm x H 48mm) ≈ 145 gms',
    getMediaIndices: () => ({
      hero: [5, 6, 7],
      leftTop: 0,
      leftBottom: 1,
      bottomWide: 4,
      thumbs: [0, 1, 3, 2, 4],
    }),
  },
  'little-andaman': {
    titleFirst: 'Little ',
    titleSecond: 'Andaman',
    titleSecondColor: '#ffde17',
    headerTitle: 'Little Andaman Pickup',
    tagline: 'Bright yellow island utility truck.',
    description:
      'A compact open-bed pickup truck inspired by island roads and coastal mornings. Carved from kiln-dried steam beechwood with metal axles and quiet rubberized wheels.',
    dimensions: 'L 4.5" x W 1.9" x H 1.8" (L 115mm x W 48mm x H 46mm) ≈ 142 gms',
    getMediaIndices: () => ({
      hero: [5, 3, 6],
      leftTop: 0,
      leftBottom: 1,
      bottomWide: 3,
      thumbs: [0, 1, 4, 2, 5],
    }),
  },
  'coorg-cruiser': {
    titleFirst: 'Coorg ',
    titleSecond: 'Cruiser',
    titleSecondColor: '#ff5159',
    headerTitle: 'Coorg Cruiser Truck',
    tagline: 'Made for the misty coffee roads of Coorg.',
    description:
      'Coorg Cruiser takes its shape from the hardworking plantation trucks carrying coffee through hilly estate turns. Cut from solid hardwood with a long rear bed and interchangeable magnetic components.',
    dimensions: 'L 5.0" x W 1.9" x H 2.0" (L 128mm x W 48mm x H 51mm) ≈ 168 gms',
    getMediaIndices: () => ({
      hero: [6, 7, 5],
      leftTop: 0,
      leftBottom: 3,
      bottomWide: 5,
      thumbs: [0, 3, 4, 2, 1],
    }),
  },
  'madras-circuit': {
    titleFirst: 'Madras ',
    titleSecond: 'Circuit',
    titleSecondColor: '#ffde17',
    headerTitle: 'Madras Circuit Hauler',
    tagline: 'Built after southern paddock transports.',
    description:
      'A nod to Chennai racing heritage, pairing clean truck proportions with fast-rolling metal hubs and soft non-toxic paints. Heavy in the hand and balanced for table ramps.',
    dimensions: 'L 5.0" x W 1.9" x H 2.0" (L 128mm x W 48mm x H 51mm) ≈ 165 gms',
    getMediaIndices: () => ({
      hero: [6, 7, 4],
      leftTop: 0,
      leftBottom: 5,
      bottomWide: 4,
      thumbs: [0, 5, 3, 2, 1],
    }),
  },
  'jaipur-skies': {
    titleFirst: 'Jaipur ',
    titleSecond: 'Skies',
    titleSecondColor: '#ff5159',
    headerTitle: 'Jaipur Skies Sedan',
    tagline: 'Warm terracotta hues from Rajasthan.',
    description:
      'Finished in sunlit sandstone and sky tones inspired by Jaipur architecture. Hand-sanded smooth across every corner with zero sharp edges and food-safe paint.',
    dimensions: 'L 4.5" x W 1.8" x H 1.6" (L 115mm x W 45mm x H 40mm) ≈ 136 gms',
    getMediaIndices: () => ({
      hero: [5, 6, 7],
      leftTop: 0,
      leftBottom: 1,
      bottomWide: 4,
      thumbs: [0, 1, 3, 2, 4],
    }),
  },
  'malabar-trails': {
    titleFirst: 'Malabar ',
    titleSecond: 'Trails',
    titleSecondColor: '#ffde17',
    headerTitle: 'Malabar Trails Car',
    tagline: 'Warm wood grain and slow coastal roads.',
    description:
      'Inspired by palm-lined drives along the Kerala coast. Two-tone non-toxic finish over solid steam beechwood, fitted with metal alloy axles and magnetic blocks.',
    dimensions: 'L 4.5" x W 1.8" x H 1.6" (L 115mm x W 45mm x H 40mm) ≈ 136 gms',
    getMediaIndices: () => ({
      hero: [5, 6, 7],
      leftTop: 0,
      leftBottom: 1,
      bottomWide: 3,
      thumbs: [0, 1, 4, 2, 7],
    }),
  },
  'vagator-surf': {
    titleFirst: 'Vagator ',
    titleSecond: 'Surf',
    titleSecondColor: '#ff5159',
    headerTitle: 'Vagator Surf Campervan',
    tagline: 'Beach mornings along red laterite cliffs.',
    description:
      'A boxy campervan inspired by unhurried Goa beach days. Solid beechwood body painted in bright coastal stripes with smooth-rolling tires and a magnetic top.',
    dimensions: 'L 4.6" x W 1.8" x H 1.9" (L 118mm x W 46mm x H 49mm) ≈ 150 gms',
    getMediaIndices: () => ({
      hero: [5, 6, 7],
      leftTop: 0,
      leftBottom: 4,
      bottomWide: 7,
      thumbs: [0, 4, 3, 2, 5],
    }),
  },
  'corner-tracks': {
    titleFirst: 'Corner ',
    titleSecond: 'Tracks',
    titleSecondColor: '#ffde17',
    headerTitle: 'Corner Tracks, Pack of 4',
    tagline: 'Turn any floor or table into a road.',
    description:
      'Four curved wooden road pieces that connect cleanly into wide corners for any car in the Series 01 collection.',
    materialsBody:
      'Cut from solid hardwood with smooth routed lanes and durable non-toxic finish sized for all PlayStaples wheelbases.',
    dimensions: 'Pack of 4 curved tracks, 90 degree turns, about 320 gms',
    getMediaIndices: () => ({
      hero: [1, 3, 4],
      leftTop: 0,
      leftBottom: 2,
      bottomWide: 3,
      thumbs: [0, 1, 2, 3, 4],
    }),
  },
};

const LOAM_SHOPIFY_MATERIALS =
  'Made from responsibly sourced steam beech wood, painted with vibrant food-grade colors. Sturdy metal alloy plate, wheel hubs and axles, and soft, non-toxic silicone grips that keep the ride smooth and safe.';
const LOAM_SHOPIFY_DIMENSIONS =
  'L 4.5" x W 1.8" x H 1.5" (L 115mm x W 45mm x H 40mm) ≈ 125 gms';

export function getProductDetail(rawId: string): ProductDetailData {
  const normalizedId = rawId === 'kaali-peeli-special' ? 'kaali-peeli' : rawId;

  const loamItem = LOAM_PRODUCTS.find((p) => p.id === normalizedId);
  if (loamItem) {
    const artistProfile =
      LOAM_ARTISTS.find((a) => a.name === loamItem.artist) ?? LOAM_ARTISTS[0];

    return {
      product: loamItem,
      isCollab: true,
      hideExtendedMedia: true,
      relatedHeading: 'LOAM X PLAY STAPLES, EDITION 1 OF 1',
      titleFirst: `${loamItem.artist}, `,
      titleSecond: loamItem.cardTitle,
      titleSecondColor: '#ff5159',
      headerCategory: 'LOAM x Play Staples, Method Art',
      headerTitle: `${loamItem.artist}, ${loamItem.cardTitle} (1 of 1)`,
      tagline: `One-of-one hand-painted wooden vehicle for LOAM at Method Art, ${artistProfile.city}.`,
      description: artistProfile.shopifyBio,
      materialsBody: LOAM_SHOPIFY_MATERIALS,
      materialsNote: DEFAULT_MATERIALS_NOTE,
      dimensions: LOAM_SHOPIFY_DIMENSIONS,
      origin: 'Designed and Handcrafted in India',
      heroPanels: [loamItem.image],
      heroImgClassName:
        'block size-full object-cover object-center scale-[1.16]',
      defaultMainItem: {
        src: loamItem.image,
        alt: `${loamItem.editionLabel} studio photograph`,
        imgClassName: 'object-contain',
      },
      thumbnails: [],
    };
  }

  const product =
    COLLECTION_PRODUCTS.find((p) => p.id === normalizedId) ??
    COLLECTION_PRODUCTS[0];
  const spec =
    PRODUCT_SPEC_OVERRIDES[product.id] ?? PRODUCT_SPEC_OVERRIDES['kaali-peeli'];

  if (product.id === 'kaali-peeli') {
    const thumbnails: GalleryMediaItem[] = [
      {
        src: imgProductThumb42,
        alt: 'Kaali-Peeli on editorial book spread',
        thumbRotateFlip: true,
      },
      {
        src: imgProductTaxi06,
        alt: 'Kaali-Peeli studio rear three-quarter angle',
      },
      {
        src: imgProduct43,
        alt: 'Kaali-Peeli magnetic luggage rack detail',
      },
      {
        src: imgProduct44,
        alt: 'Kaali-Peeli solid beechwood craftsmanship detail',
      },
      {
        src: imgProductBanner1,
        alt: 'Kaali-Peeli Special Edition banner view',
      },
    ];

    return {
      product,
      titleFirst: spec.titleFirst,
      titleSecond: spec.titleSecond,
      titleSecondColor: spec.titleSecondColor ?? '#ffde17',
      headerCategory: spec.headerCategory ?? product.category,
      headerTitle: spec.headerTitle,
      tagline: spec.tagline,
      description: spec.description,
      materialsBody: spec.materialsBody ?? DEFAULT_MATERIALS,
      materialsNote: spec.materialsNote ?? DEFAULT_MATERIALS_NOTE,
      dimensions: spec.dimensions,
      origin: 'Designed and Handcrafted in India',
      heroPanels: [img2181, img2201, img2211],
      heroBadge: imgProductHeroBadge,
      leftTopPhoto: imgProductTaxiBlue,
      leftBottomPhoto: imgProductTaxi07,
      bottomWidePhoto: imgProduct50,
      bottomWideIsSpecialCrop: true,
      defaultMainItem: {
        src: imgProductTaxi04Gif,
        alt: 'Kaali-Peeli 360 degree turntable preview',
        isDefaultTurntable: true,
      },
      thumbnails,
    };
  }

  const extras = PRODUCT_EXTRA_GALLERIES[product.id] ?? [];
  const pickExtra = (idx: number) => extras[idx] ?? product.image;
  const mediaPlan = spec.getMediaIndices?.(extras) ?? {
    hero: [1, 0, 2] as [number, number, number],
    leftTop: 0,
    leftBottom: 1,
    bottomWide: 2,
    thumbs: [0, 1, 2, 3, 4],
  };

  const thumbnails: GalleryMediaItem[] = mediaPlan.thumbs
    .filter((i) => i < extras.length)
    .map((extraIdx, slot) => ({
      src: extras[extraIdx],
      alt: `${product.name} view ${slot + 1}`,
    }));

  return {
    product,
    hideExtendedMedia: extras.length < 3,
    titleFirst: spec.titleFirst,
    titleSecond: spec.titleSecond,
    titleSecondColor: spec.titleSecondColor ?? '#ffde17',
    headerCategory:
      spec.headerCategory ??
      (CATEGORY_SUBTITLES[product.category] ? product.category : 'Series 01'),
    headerTitle: spec.headerTitle,
    tagline: spec.tagline,
    description: spec.description,
    materialsBody: spec.materialsBody ?? DEFAULT_MATERIALS,
    materialsNote: spec.materialsNote ?? DEFAULT_MATERIALS_NOTE,
    dimensions: spec.dimensions,
    origin: 'Designed and Handcrafted in India',
    heroPanels: mediaPlan.hero.map(pickExtra),
    leftTopPhoto: pickExtra(mediaPlan.leftTop),
    leftBottomPhoto: extras.length >= 3 ? pickExtra(mediaPlan.leftBottom) : undefined,
    bottomWidePhoto: extras.length >= 3 ? pickExtra(mediaPlan.bottomWide) : undefined,
    bottomWideIsSpecialCrop: false,
    defaultMainItem: {
      src: product.image,
      alt: `${product.name} studio elevation view`,
    },
    thumbnails,
  };
}

export const DEFAULT_PRODUCT_DETAIL_FALLBACK_PHOTO = prodKaaliPeeliSide;
export const KAALI_PEELI_STATIC_STUDIO = imgProductTaxi03;

export const INITIAL_REVIEWS: ProductReviewItem[] = [
  {
    id: 'kp-rev-1',
    author: 'Arjun Mehta',
    location: 'Mumbai',
    verified: true,
    title: 'Heavy alloy base and crisp paintwork',
    dateLabel: '14 Oct 2026',
    timestamp: Date.UTC(2026, 9, 14),
    rating: 5,
    text: 'Has real weight in the hand because of the metal base plate. The yellow top coat is smooth around the chamfers and the unfolded Marine Drive carton sits neatly under it on a bookshelf.',
    photo: imgReviewPhoto2,
  },
  {
    id: 'kp-rev-2',
    author: 'Meera Nair',
    location: 'Bengaluru',
    verified: true,
    title: 'Magnetic luggage rack clicks cleanly',
    dateLabel: '08 Oct 2026',
    timestamp: Date.UTC(2026, 9, 8),
    rating: 5,
    text: 'Picked this up as a desk piece and our four-year-old steals it every evening. The neodymium roof rack holds firmly while rolling across timber tables and pops right off without loose pins.',
    photo: bombayPartsKit,
  },
  {
    id: 'kp-rev-3',
    author: 'Karanveer Gill',
    location: 'Delhi',
    verified: true,
    title: 'Quiet silicone wheels on tile and wood',
    dateLabel: '29 Sep 2026',
    timestamp: Date.UTC(2026, 8, 29),
    rating: 5,
    text: 'Zero rattle across hard floors thanks to the silicone tires. It looks unmistakably like an old Bombay Padmini cab without leaning on noisy decals.',
    photo: imgReviewPhoto3,
  },
  {
    id: 'kp-rev-4',
    author: 'Rhea Deshmukh',
    location: 'Pune',
    verified: true,
    title: 'Great gift, wish track came bundled',
    dateLabel: '19 Sep 2026',
    timestamp: Date.UTC(2026, 8, 19),
    rating: 4,
    text: 'Bought the taxi first for my brother who grew up in Dadar. Paint and tolerances are spot on. Dropped one star only because I ended up placing a second order for the curved wooden tracks afterward.',
  },
  {
    id: 'kp-rev-5',
    author: 'Siddharth Rao',
    location: 'Hyderabad',
    verified: true,
    title: 'Clean proportions and solid beech grain',
    dateLabel: '04 Sep 2026',
    timestamp: Date.UTC(2026, 8, 4),
    rating: 5,
    text: 'Nothing flimsy about it. Axles run true straight out of the box and the matte finish hides fingerprints well even when handled every day.',
    photo: imgReviewPhoto4,
  },
  {
    id: 'kp-rev-6',
    author: 'Devika Joshi',
    location: 'Ahmedabad',
    verified: true,
    title: 'Packaging doubles as a play street',
    dateLabel: '22 Aug 2026',
    timestamp: Date.UTC(2026, 7, 22),
    rating: 5,
    text: 'Even the outer carton was thought through properly. Opens flat into an illustrated stretch of road so nothing went straight into recycling.',
  },
];

const CORNER_TRACKS_REVIEWS: ProductReviewItem[] = [
  {
    id: 'ct-rev-1',
    author: 'Pranav Kulkarni',
    location: 'Pune',
    verified: true,
    title: 'Smooth curve geometry for two cars',
    dateLabel: '11 Oct 2026',
    timestamp: Date.UTC(2026, 9, 11),
    rating: 5,
    text: 'Four thick beechwood bends join snugly without wobbling on a rug. Wide enough for Konkan Ghats and Kaali-Peeli to run side by side.',
    photo: twoHandsPlay,
  },
  {
    id: 'ct-rev-2',
    author: 'Aditi Sharma',
    location: 'Jaipur',
    verified: true,
    title: 'Clean edges and zero splintering',
    dateLabel: '02 Oct 2026',
    timestamp: Date.UTC(2026, 9, 2),
    rating: 5,
    text: 'Sanded chamfer around every joint so kids can slot the loop together themselves. Pairs seamlessly with the unfolded box road strips.',
    photo: trackLoopPlay,
  },
  {
    id: 'ct-rev-3',
    author: 'Harshvardhan Patel',
    location: 'Vadodara',
    verified: true,
    title: 'Solid beech slabs, packs back neatly',
    dateLabel: '17 Sep 2026',
    timestamp: Date.UTC(2026, 8, 17),
    rating: 4,
    text: 'Very sturdy road segments with printed lane markings. Four pieces give a complete loop; adding a straight piece pack later would be useful too.',
  },
  {
    id: 'ct-rev-4',
    author: 'Nisha Menon',
    location: 'Kochi',
    verified: true,
    title: 'Holds speed through the bend',
    dateLabel: '06 Sep 2026',
    timestamp: Date.UTC(2026, 8, 6),
    rating: 5,
    text: 'The silicone wheel grips catch well on bare beechwood without sliding out at the corners.',
  },
];

export function getProductReviews(detail: ProductDetailData): ProductReviewItem[] {
  if (detail.product.id === 'kaali-peeli') {
    return INITIAL_REVIEWS;
  }
  if (detail.product.id === 'corner-tracks') {
    return CORNER_TRACKS_REVIEWS;
  }

  const shortName = detail.headerTitle;
  const heroShot = detail.heroPanels[0];
  const secondaryShot = detail.leftTopPhoto || detail.thumbnails[0]?.src || packagingSleeveBox;

  if (detail.isCollab) {
    return [
      {
        id: `${detail.product.id}-rev-1`,
        author: 'Rohan Malhotra',
        location: 'New Delhi',
        verified: true,
        title: `One-of-one finish on ${shortName}`,
        dateLabel: '12 Oct 2026',
        timestamp: Date.UTC(2026, 9, 12),
        rating: 5,
        text: `Saw the LOAM exhibition pieces at Method Art and ordered ${shortName} once online. Brushwork and raw timber texture feel intentional up close rather than factory stamped.`,
        photo: heroShot,
      },
      {
        id: `${detail.product.id}-rev-2`,
        author: 'Sanya Kapoor',
        location: 'Mumbai',
        verified: true,
        title: 'Substantial sculpture weight',
        dateLabel: '28 Sep 2026',
        timestamp: Date.UTC(2026, 8, 28),
        rating: 5,
        text: 'Still rolls smoothly on real rubber tires while sitting comfortably beside design monographs on a living room credenza.',
        photo: secondaryShot !== heroShot ? secondaryShot : undefined,
      },
      {
        id: `${detail.product.id}-rev-3`,
        author: 'Kabir Bhatia',
        location: 'Bengaluru',
        verified: true,
        title: 'Protected packing and signed feel',
        dateLabel: '11 Sep 2026',
        timestamp: Date.UTC(2026, 8, 11),
        rating: 5,
        text: 'Arrived double-boxed with snug inserts so every painted corner stayed unmarked in transit.',
      },
      {
        id: `${detail.product.id}-rev-4`,
        author: 'Tara Sen',
        location: 'Kolkata',
        verified: true,
        title: 'Wish each artist drop had more units',
        dateLabel: '24 Aug 2026',
        timestamp: Date.UTC(2026, 7, 24),
        rating: 4,
        text: 'Distinctive silhouette and color balance. Took a star off only because several other Method pieces sold out before I checked back.',
      },
    ];
  }

  return [
    {
      id: `${detail.product.id}-rev-1`,
      author: 'Vikramaditya Joshi',
      location: 'Mumbai',
      verified: true,
      title: `Solid build and color fidelity on ${shortName}`,
      dateLabel: '16 Oct 2026',
      timestamp: Date.UTC(2026, 9, 16),
      rating: 5,
      text: `${shortName} feels noticeably denser than standard wooden toys because of its steam beech body and steel base plate. Matte finish looks sharp under warm desk lamps.`,
      photo: secondaryShot,
    },
    {
      id: `${detail.product.id}-rev-2`,
      author: 'Nandini Iyer',
      location: 'Chennai',
      verified: true,
      title: 'Unfolded box street gets real use',
      dateLabel: '03 Oct 2026',
      timestamp: Date.UTC(2026, 9, 3),
      rating: 5,
      text: 'The illustrated sleeve slides off cleanly and unfolds into a flat road loop. Keeps both kids occupied after dinner without any plastic track pieces.',
      photo: packagingUnfoldedTrack,
    },
    {
      id: `${detail.product.id}-rev-3`,
      author: 'Farhan Khan',
      location: 'Bengaluru',
      verified: true,
      title: 'True wheel alignment',
      dateLabel: '21 Sep 2026',
      timestamp: Date.UTC(2026, 8, 21),
      rating: 5,
      text: `Picked up ${shortName} after collecting our first Series 01 model earlier this year. Axles spin straight and silent across hardwood floors.`,
    },
    {
      id: `${detail.product.id}-rev-4`,
      author: 'Pooja Deshpande',
      location: 'Pune',
      verified: true,
      title: 'Clean birthday gift choice',
      dateLabel: '09 Sep 2026',
      timestamp: Date.UTC(2026, 8, 9),
      rating: 4,
      text: 'Paint thickness and wheel tolerances are excellent. Four stars because we ended up ordering the curved track pack separately for a full circuit.',
    },
    {
      id: `${detail.product.id}-rev-5`,
      author: 'Amitabh Roy',
      location: 'Gurugram',
      verified: true,
      title: 'Looks clean on a shelf too',
      dateLabel: '27 Aug 2026',
      timestamp: Date.UTC(2026, 7, 27),
      rating: 5,
      text: `Minimal graphic accents on ${shortName} capture the palette cleanly without cluttering the wood surface.`,
    },
  ];
}


