export interface NotePyramid {
  top: string[];
  heart: string[];
  base: string[];
  topTiming: string;
  heartTiming: string;
  baseTiming: string;
}

export interface ProductMood {
  bg: string; // light paper tint
  seal: string; // star seal primary
  sealGlow: string;
  accent: string; // italic accent color
  ink: string;
  liquid: string; // 3D liquid color
  liquidDeep: string; // deeper tint for absorption/refraction
  labelTint: string;
  plinthTint: string;
}

export interface AirFreshenerProduct {
  id: string;
  slug: string;
  index: number; // 01..04
  sku: string;
  name: string;
  titleLine1: string; // giant condensed uppercase
  titleLine2: string; // giant italic accent
  shortName: string;
  family: string; // e.g., "ROASTED — GOURMAND"
  tagline: string; // short editorial hook
  summary: string;
  storyHeadline: string;
  storyWords: string[]; // flip-up words on scroll
  tunnelWords: string[]; // 3D tunnel words
  originLabel: string;
  volume: string;
  format: string;
  propellant: string;
  image: string; // primary transparent/cutout or studio image
  galleryImages: string[];
  notes: NotePyramid;
  mood: ProductMood;
  idealSpaces: string[];
  propKind: "coffee" | "vanilla" | "aqua" | "lavender";
  b2b: {
    moq: string;
    cartonSize: string;
    shelfLife: string;
    coverage: string;
    privateLabel: string;
    leadTime: string;
  };
  sampleHighlights: string[];
}

export interface B2BPackOption {
  id: string;
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  meta: string;
  description: string;
  includes: string[];
  image: string;
  accent: string;
  bg: string;
}

export interface SectorShowcaseItem {
  id: string;
  sector: "HOTELS" | "OFFICES" | "CAFÉS" | "SPAS" | "CAR FLEETS" | "RETAIL";
  title: string;
  subtitle: string;
  recommendedSlug: string;
  recommendedName: string;
  metric: string;
  image: string;
  tint: string;
  accent: string;
}

export const BRAND = {
  name: "MEHAKVA",
  subline: "Air Care",
  domain: "b2b.mehakva.com",
  retailDomain: "mehakva.com",
  email: "support@mehakva.com",
  phone: "+91-8287725668",
  whatsappNumber: "918287725668",
  origin: "Made in India",
  sealManifesto:
    "AEROSOL-FREE MIST • MADE IN INDIA • COMMERCIAL AIR CARE • BULK & PRIVATE LABEL • ",
  heroCaption: "Four signature air fresheners crafted for modern commercial spaces.",
  heroEyebrow: "B2B COLLECTION N°1",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/mehakva.co/" },
    { label: "YouTube", href: "https://www.youtube.com/@mehakva" },
    { label: "Facebook", href: "https://www.facebook.com/people/Mehakvaco/61590332470211/" },
  ],
  standards: [
    { label: "Format", value: "300ML Trigger Spray" },
    { label: "Formula", value: "Aerosol-Free Fine Mist" },
    { label: "Supply", value: "Pan-India B2B Dispatch" },
    { label: "Branding", value: "Private Label Available" },
  ],
  disclaimer:
    "Commercial MOQ, carton counts, and shelf-life values shown below are editable showcase defaults — confirm live wholesale terms directly via quote inquiry.",
};

export const PRODUCTS: AirFreshenerProduct[] = [
  {
    id: "brew-essence",
    slug: "brew-essence",
    index: 1,
    sku: "MHKV-BREW-300",
    name: "Brew Essence",
    titleLine1: "BREW",
    titleLine2: "Essence",
    shortName: "Brew",
    family: "ROASTED — GOURMAND",
    tagline: "Roasted calm, sharp focus.",
    summary:
      "Freshly roasted coffee beans blended with smooth caramel and warm cedarwood — built to neutralize stale air in cafés, lounges, reception desks, and executive workspaces.",
    storyHeadline: "Built to wake up every room.",
    storyWords: [
      "Engineered",
      "to",
      "clear",
      "stale",
      "indoor",
      "air",
      "in",
      "seconds.",
      "Warm",
      "roasted",
      "coffee",
      "meets",
      "smooth",
      "caramel",
      "and",
      "clean",
      "woods.",
    ],
    tunnelWords: ["ROASTED", "CARAMEL", "LOBBY", "FOCUS", "ESPRESSO", "WARMTH", "ODOR-FREE"],
    originLabel: "Made in India",
    volume: "300ML / 10.14 US. FL. OZ.",
    format: "Trigger Mist Spray",
    propellant: "Aerosol-Free Pump",
    image: "/images/brew.png",
    galleryImages: ["/images/brew.png", "/images/combo4.png"],
    notes: {
      top: ["Roasted Coffee", "Bitter Cocoa", "Warm Spice"],
      heart: ["Smooth Caramel", "Toasted Almond", "Cream Accord"],
      base: ["Refined Cedar", "Dark Amber", "Soft Musk"],
      topTiming: "Immediate odor lift (0–15 min)",
      heartTiming: "Balanced room fill (15–90 min)",
      baseTiming: "Warm lingering finish",
    },
    mood: {
      bg: "#efe6dc",
      seal: "#4e2a18",
      sealGlow: "#7d4526",
      accent: "#9e4b1c",
      ink: "#26150e",
      liquid: "#b66424",
      liquidDeep: "#632e0c",
      labelTint: "#d9b44a",
      plinthTint: "#ddd0c0",
    },
    idealSpaces: ["Cafés & Bakeries", "Executive Offices", "Hotel Lobbies", "Lounges & Cars"],
    propKind: "coffee",
    b2b: {
      moq: "50 units / variant (sample ok)",
      cartonSize: "24 × 300ML master carton",
      shelfLife: "24 months (sealed)",
      coverage: "Fine mist · up to ~250 sq ft",
      privateLabel: "Custom label MOQ on request",
      leadTime: "3–7 business days dispatch",
    },
    sampleHighlights: [
      "Neutralizes kitchen, smoke & stale AC odors",
      "Zero CFC / aerosol-free manual trigger",
      "Popular for cafés, coworking & corporate cabins",
    ],
  },
  {
    id: "warm-vanilla",
    slug: "warm-vanilla",
    index: 2,
    sku: "MHKV-VAN-300",
    name: "Warm Vanilla",
    titleLine1: "WARM",
    titleLine2: "Vanilla",
    shortName: "Vanilla",
    family: "CREAMY — AMBER",
    tagline: "Welcoming comfort, instant warmth.",
    summary:
      "Rich Madagascan-style vanilla cream layered over golden amber and tonka bean. Designed to give hotel suites, showrooms, boutiques, and guest lounges a comforting signature welcome.",
    storyHeadline: "Hospitality starts at the doorway.",
    storyWords: [
      "A",
      "fine",
      "aerosol-free",
      "room",
      "mist",
      "that",
      "softens",
      "heavy",
      "air",
      "and",
      "turns",
      "waiting",
      "areas",
      "into",
      "warm,",
      "inviting",
      "spaces.",
    ],
    tunnelWords: ["VANILLA", "AMBER", "SUITE", "WELCOME", "TONKA", "COZY", "BOUTIQUE"],
    originLabel: "Made in India",
    volume: "300ML / 10.14 US. FL. OZ.",
    format: "Trigger Mist Spray",
    propellant: "Aerosol-Free Pump",
    image: "/images/vanilla.png",
    galleryImages: ["/images/vanilla.png", "/images/combo4.png"],
    notes: {
      top: ["Sweet Vanilla Cream", "Soft Coconut Mist", "Warm Sugar"],
      heart: ["Warm Caramel", "Soft Floral Accord", "Madagascan Bean"],
      base: ["Smooth Amber", "Tonka Bean", "White Musk"],
      topTiming: "Instant welcoming burst (0–15 min)",
      heartTiming: "Velvety ambient comfort (15–120 min)",
      baseTiming: "Long-stay soft sweetness",
    },
    mood: {
      bg: "#f3ecdf",
      seal: "#5c4314",
      sealGlow: "#8c6620",
      accent: "#a96f10",
      ink: "#291e0b",
      liquid: "#e5bc55",
      liquidDeep: "#9b7214",
      labelTint: "#e2be52",
      plinthTint: "#e3d9c6",
    },
    idealSpaces: ["Hotel Suites", "Retail Boutiques", "Guest Lounges", "Living Spaces"],
    propKind: "vanilla",
    b2b: {
      moq: "50 units / variant (sample ok)",
      cartonSize: "24 × 300ML master carton",
      shelfLife: "24 months (sealed)",
      coverage: "Fine mist · up to ~250 sq ft",
      privateLabel: "Custom label MOQ on request",
      leadTime: "3–7 business days dispatch",
    },
    sampleHighlights: [
      "Creamy, non-cloying commercial grade diffusion",
      "Ideal for lobbies, boutiques & hospitality turnovers",
      "Available in rich amber-gold signature batch",
    ],
  },
  {
    id: "aqua-fresh-wave",
    slug: "aqua-fresh-wave",
    index: 3,
    sku: "MHKV-AQUA-300",
    name: "Aqua Fresh Wave",
    titleLine1: "AQUA",
    titleLine2: "Fresh Wave",
    shortName: "Aqua",
    family: "MARINE — CRISP",
    tagline: "Clean air, zero heaviness.",
    summary:
      "Cool marine breeze, pure water accord, and crisp clean woods. Our highest-velocity all-space freshener for washrooms, car fleets, gyms, clinics, receptions, and busy corridors.",
    storyHeadline: "Crisp like an open coastal window.",
    storyWords: [
      "Cuts",
      "through",
      "humidity,",
      "AC",
      "staleness,",
      "and",
      "daily",
      "traffic",
      "odors",
      "with",
      "a",
      "clean",
      "marine",
      "wave",
      "built",
      "for",
      "every",
      "facility.",
    ],
    tunnelWords: ["MARINE", "CRISP", "WASHROOM", "FLEET", "OZONE", "CLEAN", "RESORT"],
    originLabel: "Made in India",
    volume: "300ML / 10.14 US. FL. OZ.",
    format: "Trigger Mist Spray",
    propellant: "Aerosol-Free Pump",
    image: "/images/aqua.png",
    galleryImages: ["/images/aqua.png", "/images/combo4.png"],
    notes: {
      top: ["Fresh Marine Breeze", "Water Accord", "Cool Citrus Mist"],
      heart: ["White Floral Petals", "Aqua Notes", "Green Dew"],
      base: ["Soft Musk", "Clean Woods", "Fresh Air Accord"],
      topTiming: "Sharp clean reset (0–15 min)",
      heartTiming: "Airy crisp freshness (15–100 min)",
      baseTiming: "Clean spotless finish",
    },
    mood: {
      bg: "#e5eff2",
      seal: "#0f4259",
      sealGlow: "#1a6e91",
      accent: "#0d7490",
      ink: "#0c2530",
      liquid: "#3bb3de",
      liquidDeep: "#0e678c",
      labelTint: "#d9b44a",
      plinthTint: "#d5e0e4",
    },
    idealSpaces: ["Car Showrooms & Fleets", "Spa Washrooms", "Corporate Floors", "Gyms & Clinics"],
    propKind: "aqua",
    b2b: {
      moq: "50 units / variant (sample ok)",
      cartonSize: "24 × 300ML master carton",
      shelfLife: "24 months (sealed)",
      coverage: "Fine mist · up to ~250 sq ft",
      privateLabel: "Custom label MOQ on request",
      leadTime: "3–7 business days dispatch",
    },
    sampleHighlights: [
      "Fast odor-neutralizing profile for high-footfall spaces",
      "Non-gas trigger spray safe for enclosed car cabins",
      "Top repeat-order SKU for offices & washroom care",
    ],
  },
  {
    id: "lavender-fresh-wave",
    slug: "lavender-fresh-wave",
    index: 4,
    sku: "MHKV-LAV-300",
    name: "Lavender Fresh Wave",
    titleLine1: "LAVENDER",
    titleLine2: "Fresh Wave",
    shortName: "Lavender",
    family: "FLORAL — CALMING",
    tagline: "Spa serenity on demand.",
    summary:
      "Soothing French-style lavender softened by herbal calm and airy musk. Purpose-built for boutique hotels, spa treatment rooms, wellness clinics, bedrooms, and luxury washrooms.",
    storyHeadline: "Quiet the air after every turnaround.",
    storyWords: [
      "Turns",
      "humid",
      "washrooms,",
      "spa",
      "rooms,",
      "and",
      "hotel",
      "suites",
      "into",
      "calm,",
      "fresh-linen",
      "sanctuaries",
      "with",
      "a",
      "gentle",
      "herbal",
      "mist.",
    ],
    tunnelWords: ["LAVENDER", "SPA", "CALM", "LINEN", "HERBAL", "SERENE", "SUITE"],
    originLabel: "Made in India",
    volume: "300ML / 10.14 US. FL. OZ.",
    format: "Trigger Mist Spray",
    propellant: "Aerosol-Free Pump",
    image: "/images/lavender.png",
    galleryImages: ["/images/lavender.png", "/images/combo4.png"],
    notes: {
      top: ["French Lavender", "Fresh Eucalyptus", "Soft Bergamot"],
      heart: ["Herbal Blossom", "Clean Linen Accord", "Wild Chamomile"],
      base: ["Airy White Musk", "Pale Woods", "Calm Powdery Trail"],
      topTiming: "Soothing floral lift (0–15 min)",
      heartTiming: "Spa-grade serenity (15–120 min)",
      baseTiming: "Clean resting softness",
    },
    mood: {
      bg: "#ede8f2",
      seal: "#412759",
      sealGlow: "#6c4391",
      accent: "#6d28d9",
      ink: "#20132e",
      liquid: "#a985d1",
      liquidDeep: "#5a3782",
      labelTint: "#d9b44a",
      plinthTint: "#ddd6e3",
    },
    idealSpaces: ["Spas & Salons", "Hotel Rooms", "Luxury Washrooms", "Wellness Studios"],
    propKind: "lavender",
    b2b: {
      moq: "50 units / variant (sample ok)",
      cartonSize: "24 × 300ML master carton",
      shelfLife: "24 months (sealed)",
      coverage: "Fine mist · up to ~250 sq ft",
      privateLabel: "Custom label MOQ on request",
      leadTime: "3–7 business days dispatch",
    },
    sampleHighlights: [
      "Five-star resort spa & linen freshness character",
      "Handles bathroom humidity without harsh chemical sting",
      "Favorites for hospitality housekeeping carts",
    ],
  },
];

export const B2B_PACKS: B2BPackOption[] = [
  {
    id: "sample-discovery-kit",
    slug: "sample-discovery-kit",
    code: "KIT — 04",
    title: "4-in-1 B2B Sample Kit",
    subtitle: "Discovery Set · 4 × 300ML",
    meta: "For Evaluation & Buyers",
    description:
      "Evaluate all four signature MEHAKVA air fresheners side-by-side inside your hotel lobby, office floor, café, or showroom before placing a bulk carton order.",
    includes: ["1 × Brew Essence (300ML)", "1 × Warm Vanilla (300ML)", "1 × Aqua Fresh Wave (300ML)", "1 × Lavender Fresh Wave (300ML)"],
    image: "/images/combo4.png",
    accent: "#9e4b1c",
    bg: "#f0e7db",
  },
  {
    id: "commercial-bulk-case",
    slug: "commercial-bulk-case",
    code: "CASE — 24",
    title: "Master Carton Supply",
    subtitle: "Single or Assorted · 24 × 300ML",
    meta: "Wholesale & Facility Supply",
    description:
      "Ready-to-deploy master cartons with leak-safe trigger locks and pan-India dispatch. Mix variants or dedicate one signature scent across your properties.",
    includes: ["24 × 300ML Trigger Sprays", "Single or Assorted Variant Mix", "GST Tax Invoice Included", "Private Label Option Available"],
    image: "/images/combo4.png",
    accent: "#0f4259",
    bg: "#e6ecee",
  },
];

export const SECTORS: SectorShowcaseItem[] = [
  {
    id: "sec-hotels",
    sector: "HOTELS",
    title: "Lobbies & Guest Suites",
    subtitle: "Signature turn-down freshness that guests remember from check-in to checkout.",
    recommendedSlug: "warm-vanilla",
    recommendedName: "Warm Vanilla + Lavender",
    metric: "HOUSEKEEPING READY",
    image: "/images/vanilla.png",
    tint: "#f2e9d8",
    accent: "#9b6710",
  },
  {
    id: "sec-offices",
    sector: "OFFICES",
    title: "Boardrooms & Cabins",
    subtitle: "Crisp, distraction-free air care for executive suites, coworking floors, and receptions.",
    recommendedSlug: "brew-essence",
    recommendedName: "Brew Essence + Aqua",
    metric: "LOW-IRRITATION MIST",
    image: "/images/brew.png",
    tint: "#ede2d6",
    accent: "#7a3b18",
  },
  {
    id: "sec-cafes",
    sector: "CAFÉS",
    title: "Lounges & Waiting Zones",
    subtitle: "Roasted coffee warmth and subtle caramel lift that complements F&B interiors.",
    recommendedSlug: "brew-essence",
    recommendedName: "Brew Essence",
    metric: "ODOR NEUTRALIZING",
    image: "/images/brew.png",
    tint: "#ece0d1",
    accent: "#6b3214",
  },
  {
    id: "sec-spas",
    sector: "SPAS",
    title: "Washrooms & Wellness",
    subtitle: "Counters humidity and stale air with soothing French lavender and coastal aqua.",
    recommendedSlug: "lavender-fresh-wave",
    recommendedName: "Lavender + Aqua",
    metric: "SPA-GRADE FINISH",
    image: "/images/lavender.png",
    tint: "#eae3f0",
    accent: "#5b2d8a",
  },
  {
    id: "sec-cars",
    sector: "CAR FLEETS",
    title: "Showrooms & Detailing",
    subtitle: "Aerosol-free spray that erases stale AC odors in luxury sedans, cabs, and test-drive fleets.",
    recommendedSlug: "aqua-fresh-wave",
    recommendedName: "Aqua Fresh Wave",
    metric: "NON-GAS SAFE",
    image: "/images/aqua.png",
    tint: "#dfecf0",
    accent: "#0d6b85",
  },
  {
    id: "sec-retail",
    sector: "RETAIL",
    title: "Boutiques & Trial Rooms",
    subtitle: "Subtle welcoming atmosphere that elevates dwell time without overpowering garments.",
    recommendedSlug: "warm-vanilla",
    recommendedName: "Warm Vanilla",
    metric: "NO-RESIDUE MIST",
    image: "/images/vanilla.png",
    tint: "#f3ece1",
    accent: "#8f5e16",
  },
];

export function getProductBySlug(slug: string): AirFreshenerProduct {
  return PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];
}
