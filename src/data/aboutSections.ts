import {
  aboutCraftsmanship1,
  aboutCraftsmanship2,
  aboutCraftsmanship3,
  aboutCraftsmanship4,
  aboutForAllAges1,
  aboutForAllAges2,
  aboutForAllAges3,
  aboutForAllAges4,
  aboutMaterials1,
  aboutMaterials2,
  aboutMaterials3,
  aboutMaterials4,
  aboutOpenEnded1,
  aboutOpenEnded2,
  aboutOpenEnded3,
  aboutOpenEnded4,
  aboutOurStory1,
  aboutOurStory2,
  aboutOurStory3,
  aboutStoriesImaginationImgs,
  aboutSustainability1,
  aboutSustainability2,
  aboutSustainability3,
  aboutSustainability4,
  aboutTimelessElevationImgs,
  packagingSleeveBox,
  packagingUnfoldedTrack,
  taxiBoxClosed,
  taxiBoxUnfolded,
} from '../assets';

const TIMELESS_DESIGN_MODELS = [
  'Konkan Ghats',
  'Bombay Dreams',
  'Jaipur Skies',
  'Malabar Trails',
  'Retro Rohtak',
  'Corbett Safari',
  'Ladakh Nights',
  'Little Andaman',
  'Vagator Surf',
  'Coorg Cruiser',
  'Madras Circuit',
] as const;

const STORY_TERRITORY_MODELS = [
  'Bombay Dreams',
  'Jaipur Skies',
  'Malabar Trails',
  'Retro Rohtak',
  'Corbett Safari',
  'Ladakh Nights',
  'Little Andaman',
  'Vagator Surf',
  'Coorg Cruiser',
  'Konkan Ghats',
  'Madras Circuit',
] as const;

export interface AboutSectionBlock {
  eyebrow?: string;
  heading: string;
  body: string;
}

export interface AboutGalleryItem {
  src: string;
  alt: string;
  fit?: 'contain' | 'cover';
}

export interface AboutSectionEntry {
  slug: string;
  category: string;
  title: string;
  tagline: string;
  metaPrimary: string;
  metaSecondary: string;
  gallery: readonly AboutGalleryItem[];
  blocks: readonly AboutSectionBlock[];
  closingNote: string;
}

export const ABOUT_SECTIONS: readonly AboutSectionEntry[] = [
  {
    slug: 'our-story',
    category: 'Our Story',
    title: 'The Spark of an Idea',
    tagline:
      'Play Staples began with an architect and trained toy designer looking to blend thoughtful proportion, local storytelling, and honest materials.',
    metaPrimary: 'Founding Studio',
    metaSecondary: 'Mumbai, India',
    gallery: [
      {
        src: aboutOurStory1,
        alt: 'Disassembled solid beechwood vehicle parts in the Play Staples workshop',
        fit: 'cover',
      },
      {
        src: aboutOurStory2,
        alt: 'Raw steam beechwood Play Staples vehicles lined up during studio production',
        fit: 'cover',
      },
      {
        src: aboutOurStory3,
        alt: 'Play Staples hand-finished wooden vehicle elevation profile',
        fit: 'contain',
      },
    ],
    blocks: [
      {
        eyebrow: 'Journey',
        heading: 'The Spark of an Idea',
        body: 'Play Staples was born from the studio practice of an architect and trained toy designer who spent years designing for a leading Indian toy company. With a focus on blending design, storytelling, and memory, the goal was to build something personal that brings together imaginative play and lasting woodcraft.',
      },
      {
        eyebrow: 'Our Story',
        heading: 'Handcrafted Wooden Playthings',
        body: 'At Play Staples, the mission is simple: create wooden toys that invite imagination and stand up to years of daily play across generations. Shaped from responsibly sourced wood and painted in small batches, each vehicle is built to be handled, kept, and handed down.',
      },
      {
        heading: 'Join Our Journey',
        body: 'Whether you are choosing first playthings for a child or collecting quiet desktop objects grounded in Indian roads, each piece invites shared stories between parent, child, and maker.',
      },
      {
        heading: 'Bring Home the Joy of Play',
        body: 'Every vehicle in Series 01 and our special editions carries the everyday character of the streets and highways that inspired it.',
      },
    ],
    closingNote: 'Explore our collection of handcrafted wooden vehicles.',
  },
  {
    slug: 'sustainability',
    category: 'Sustainability',
    title: 'Sourced from Nature, Built for the Future',
    tagline:
      'Creating durable wooden vehicles with certified hardwood, food-grade water-based finishes, and minimal-plastic packaging.',
    metaPrimary: 'Certified Wood',
    metaSecondary: 'Zero Plastic Waste',
    gallery: [
      {
        src: aboutSustainability1,
        alt: 'Raw unpainted solid beechwood blocks shaped for Play Staples bodies',
        fit: 'contain',
      },
      {
        src: aboutSustainability2,
        alt: 'Sustainable steam beechwood blocks stacked inside the workshop without plastics',
        fit: 'cover',
      },
      {
        src: aboutSustainability3,
        alt: 'Hand-assembled wooden Play Staples toys prepared for zero-plastic packaging',
        fit: 'cover',
      },
      {
        src: aboutSustainability4,
        alt: 'Finished solid beechwood Play Staples car built to endure generations of play',
        fit: 'contain',
      },
    ],
    blocks: [
      {
        eyebrow: 'Sustainability',
        heading: 'Sourced from Nature, Built for the Future',
        body: 'Sustainability at Play Staples starts with longevity. Instead of disposable plastic shells that crack and get discarded, we shape seasoned solid wood intended to survive rough floors and stay useful for decades.',
      },
      {
        eyebrow: 'Materials',
        heading: 'Thoughtful Materials for a Lasting Impact',
        body: 'Our toys are crafted from carefully chosen natural steam beechwood and finished with non-toxic, food-grade paints. Even our packaging skips single-use plastics in favor of printed paperboard sleeves that unfold into play tracks.',
      },
      {
        eyebrow: 'Processes',
        heading: 'Mindful Crafting Practices',
        body: 'Production emphasizes energy-conscious workshop routines, local Indian supplier partnerships to shorten transit chains, and turning offcuts cleanly into smaller vehicle accessories.',
      },
      {
        eyebrow: 'Commitment',
        heading: 'Commitment to a Lighter Footprint',
        body: 'We continue refining finish formulations and cardboard engineering so every box arriving at your doorstep leaves behind only objects meant to be kept.',
      },
    ],
    closingNote: 'Designed with care for both daily play and the environment.',
  },
  {
    slug: 'materials-components',
    category: 'Materials & Components',
    title: 'Crafted from Quality, Designed for Durability',
    tagline:
      'Every component pairs kiln-dried steam beechwood with metal alloy base plates, soft silicone tire grips, and non-toxic paints.',
    metaPrimary: 'Steam Beechwood',
    metaSecondary: 'Alloy & Silicone',
    gallery: [
      {
        src: aboutMaterials1,
        alt: 'Solid beechwood body shell precision machined with subtle chamfers',
        fit: 'contain',
      },
      {
        src: aboutMaterials2,
        alt: 'Powder-coated die-cast alloy chassis plate with solid Play Staples stamp',
        fit: 'contain',
      },
      {
        src: aboutMaterials3,
        alt: 'Disassembled Bombay taxi components showing wood body, metal base, tires, and Allen bolts',
        fit: 'cover',
      },
      {
        src: aboutMaterials4,
        alt: 'Custom solid rubber wheelsets engineered for quiet smooth rolling',
        fit: 'contain',
      },
    ],
    blocks: [
      {
        eyebrow: 'Material Pairing',
        heading: 'Crafted from Quality, Designed for Durability',
        body: 'Every Play Staples vehicle is assembled from materials chosen for both tactile weight and safety. Seasoned beechwood warms in the hand while metal base plates give each car a planted roll across tables and tiles.',
      },
      {
        eyebrow: 'Wood & Metals',
        heading: 'Thoughtfully Sourced Materials',
        body: 'Fine-grain European steam beechwood resists splintering under impact, paired with rust-resistant metal axles, rubberized non-toxic wheel grips, and recessed neodymium magnets on special editions like Kaali-Peeli.',
      },
      {
        eyebrow: 'Safety & Quality',
        heading: 'Safety and Quality at Every Step',
        body: 'Corners are hand-sanded to soft radii and coated with food-grade, heavy-metal-free paints tested against everyday bumps and mouthing concerns.',
      },
      {
        eyebrow: 'Assembly',
        heading: 'Artful Assembly',
        body: 'Engineered hardware joins cleanly into sculpted hardwood blocks so wheels spin freely while keeping small parts locked safely in place.',
      },
    ],
    closingNote: 'Purpose-built components across every wooden vehicle.',
  },
  {
    slug: 'craftsmanship',
    category: 'Craftsmanship',
    title: 'Crafted Locally, Made with Care',
    tagline:
      'Shaped, sanded, and painted in India by skilled makers who pair architectural jig precision with hand finishing.',
    metaPrimary: 'Made in India',
    metaSecondary: 'Small Batch',
    gallery: [
      {
        src: aboutCraftsmanship1,
        alt: 'Hand-finishing and inspecting precision beechwood Play Staples car bodies',
        fit: 'cover',
      },
      {
        src: aboutCraftsmanship2,
        alt: 'Multi-coat hand-painted Play Staples cabin and chassis detail',
        fit: 'contain',
      },
      {
        src: aboutCraftsmanship3,
        alt: 'Aligned metal chassis plates and threaded axles ready for hand assembly',
        fit: 'contain',
      },
      {
        src: aboutCraftsmanship4,
        alt: 'Cleanly weighted wooden vehicle inspected for roll balance and tolerance',
        fit: 'contain',
      },
    ],
    blocks: [
      {
        eyebrow: 'Local Makers',
        heading: 'Crafted Locally, Made with Care',
        body: 'Each toy is made in India alongside craftspeople experienced in hardwood turning, joinery, and hand detailing. Building locally lets us inspect grain, weight, and paint thickness directly on the workbench.',
      },
      {
        heading: 'Handcrafted Elements',
        body: 'Artisans devote time to shaping, dry-sanding between coats, and checking wheel alignment on every chassis so no two wood grain patterns look identical.',
      },
      {
        heading: 'Attention to Detail',
        body: 'Beveled windshields, crisp colour blocking, and balanced roof silhouettes give each minimalist form clear character without fragile plastic glue-ons.',
      },
      {
        heading: 'Modern Craft Legacy',
        body: 'Play Staples honours traditional Indian toy-making while introducing clean industrial tolerances built to outlast fast-trend novelty items.',
      },
    ],
    closingNote: 'Hand-built small batches crafted to be passed along.',
  },
  {
    slug: 'for-all-ages',
    category: 'For All Ages',
    title: 'For Dreamers of All Ages',
    tagline:
      'Made for children inventing long floor journeys, adults who appreciate calm desk objects, and collectors drawn to Indian classics.',
    metaPrimary: 'All Generations',
    metaSecondary: 'Play & Display',
    gallery: [
      {
        src: aboutForAllAges1,
        alt: 'Rounded chamfered edges and non-toxic paints built for safe shared play',
        fit: 'contain',
      },
      {
        src: aboutForAllAges2,
        alt: 'Balanced tabletop silhouette designed to live between living room shelves and floor tracks',
        fit: 'contain',
      },
      {
        src: aboutForAllAges3,
        alt: 'Two generations sharing tactile rolling play with wooden Play Staples cars',
        fit: 'cover',
      },
      {
        src: aboutForAllAges4,
        alt: 'Row of finished solid beechwood sedans showing underside alloy chassis detail',
        fit: 'cover',
      },
    ],
    blocks: [
      {
        eyebrow: 'Shared Objects',
        heading: 'For Dreamers of All Ages',
        body: 'We design for anyone drawn to tangible, well-proportioned objects. Children pick up the weight and smooth glide immediately, while adults recognize familiar street silhouettes from childhood drives.',
      },
      {
        heading: 'Generational Appeal',
        body: 'Rather than loud lights or electronic sounds, restrained colour fields and natural wood let the same car sit comfortably on a child’s rug at noon and a bookshelf at night.',
      },
      {
        heading: 'Collector Value',
        body: 'Weighted metal underbodies, clean graphic packaging, and numbered collaborations with contemporary Indian artists turn familiar forms into keepsakes worth keeping boxed or displayed.',
      },
      {
        heading: 'Inclusive Play',
        body: 'Simple rolling forms invite siblings, parents, and grandparents into unhurried storytelling side by side.',
      },
    ],
    closingNote: 'Built to connect and delight across every age.',
  },
  {
    slug: 'open-ended-play',
    category: 'Open-Ended Play',
    title: 'Why We Do What We Do',
    tagline:
      'Simple silhouettes without batteries or rigid rules leave room for children to build their own destinations and routes.',
    metaPrimary: 'Free Play',
    metaSecondary: 'Imagination First',
    gallery: [
      {
        src: aboutOpenEnded1,
        alt: 'Minimal red-roofed wooden coupe with zero pre-scripted lights or screens',
        fit: 'contain',
      },
      {
        src: aboutOpenEnded2,
        alt: 'Open-ended modular vehicle proportion ready for floor roads and tabletop tracks',
        fit: 'contain',
      },
      {
        src: aboutOpenEnded3,
        alt: 'Clean wooden jeep silhouette inviting imaginative off-road storytelling',
        fit: 'contain',
      },
      {
        src: aboutOpenEnded4,
        alt: 'Collector minivan crafted for unstructured creative play sessions',
        fit: 'contain',
      },
    ],
    blocks: [
      {
        eyebrow: 'Play Value',
        heading: 'Why We Do What We Do',
        body: 'Toys do not need scripts or screens to hold attention. Our goal is to bring back tactile, screen-free play where the child supplies the soundtrack, road rules, and destination.',
      },
      {
        heading: 'Imagination-Driven Design',
        body: 'By reducing trucks, buses, jeeps, and taxis to clean geometric volumes and regional colour palettes, every vehicle fits whatever terrain a room becomes.',
      },
      {
        heading: 'Free Play Philosophy',
        body: 'An intentionally minimal form works just as easily for racing down hallway tile, building town grids on a desk, or staging mountain climbs on stacked cushions.',
      },
      {
        heading: 'Beyond Prescriptive Play',
        body: 'Free from fixed instruction sheets or charging cables, each wooden staple grows alongside its owner year after year.',
      },
    ],
    closingNote: 'No instructions required, just room to roll.',
  },
  {
    slug: 'timeless-design',
    category: 'Timeless Design',
    title: 'Simplicity Built to Last',
    tagline:
      'Architectural restraint meets everyday transport forms, resulting in wooden objects that belong in any room.',
    metaPrimary: 'Form & Colour',
    metaSecondary: 'Architecture Led',
    gallery: aboutTimelessElevationImgs.map((src, idx) => ({
      src,
      alt: `${TIMELESS_DESIGN_MODELS[idx] ?? 'Play Staples'} wooden vehicle elevation`,
      fit: 'contain' as const,
    })),
    blocks: [
      {
        eyebrow: 'Design Language',
        heading: 'Timeless Design',
        body: 'Grounded in architectural reduction, each car removes unnecessary ornamentation until only the unmistakable roofline, wheelbase, and two-tone regional colour split remain.',
      },
      {
        heading: 'Between Playroom and Shelf',
        body: 'Each toy acts as a quiet piece of functional art, durable enough for everyday floor crashes and poised enough to live out on a studio shelf or coffee table.',
      },
    ],
    closingNote: 'Clean forms made to look right years from now.',
  },
  {
    slug: 'stories-for-imagination',
    category: 'Stories for Imagination',
    title: 'Adventures Unfold Through Play',
    tagline:
      'From Bombay streets to Ladakh passes, regional place names turn each wooden silhouette into a starting point for stories.',
    metaPrimary: 'Place-Led Naming',
    metaSecondary: 'Indian Terrains',
    gallery: aboutStoriesImaginationImgs.map((src, idx) => {
      const model = STORY_TERRITORY_MODELS[Math.floor(idx / 2)] ?? 'Play Staples';
      const isGraphic = idx % 2 === 0;
      return {
        src,
        alt: isGraphic
          ? `${model} illustrated terrain story backdrop`
          : `${model} wooden vehicle side profile`,
        fit: isGraphic ? ('cover' as const) : ('contain' as const),
      };
    }),
    blocks: [
      {
        eyebrow: 'World Building',
        heading: 'Character and Story',
        body: 'Each Play Staples model carries a place name tied to Indian roads, coasts, and mountain passes. From Konkan Ghats and Malabar Trails to Ladakh Nights, every vehicle holds a hint of where it belongs.',
      },
      {
        heading: 'Connection through Play',
        body: 'For children, place names become sparks to invent new journeys. For adults, they trigger memories of family road trips, rainy train stations, and late evening cabs.',
      },
      {
        heading: 'Evolving Narratives',
        body: 'Scuffs on paint, swapped magnetic luggage racks, and unfolded street boxes ensure the story keeps changing every time the cars come off the shelf.',
      },
    ],
    closingNote: 'Every destination begins where the road unrolls.',
  },
  {
    slug: 'packaging',
    category: 'Packaging',
    title: 'Boxes Built to Join the Drive',
    tagline:
      'Every Play Staples carton unfolds flat into a printed road loop, eliminating throwaway trays and plastic inserts.',
    metaPrimary: 'Fold-Flat Track',
    metaSecondary: 'Keepable Sleeves',
    gallery: [
      {
        src: packagingSleeveBox,
        alt: 'Play Staples illustrated paperboard sleeve box alongside wooden minivan',
        fit: 'contain',
      },
      {
        src: packagingUnfoldedTrack,
        alt: 'Unfolded reversible corrugated box forming a printable play street loop',
        fit: 'cover',
      },
      {
        src: taxiBoxClosed,
        alt: 'Zero-plastic closed collector sleeve packaging for Kaali Peeli Taxi',
        fit: 'cover',
      },
      {
        src: taxiBoxUnfolded,
        alt: 'Inside track artwork revealed when unfolding the Play Staples paperboard box',
        fit: 'cover',
      },
    ],
    blocks: [
      {
        eyebrow: 'Packaging System',
        heading: 'Even the Box Belongs on the Rug',
        body: 'Rather than burying a wooden car in plastic blisters meant for the bin, our printed rigid sleeves hold each model securely in transit and then lay completely flat into an illustrated circular street track.',
      },
      {
        heading: 'Collectible Regional Artwork',
        body: 'Every outer jacket features custom terrain illustrations matching its vehicle city or route so boxes double as shelf backdrops when play wraps up.',
      },
    ],
    closingNote: 'Minimal waste from workbench to doorstep.',
  },
];
