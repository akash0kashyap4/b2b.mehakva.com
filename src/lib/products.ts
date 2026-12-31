import productsData from "@/data/products.json";

export interface ProductSize {
  type: string;
  size: string;
  price?: number;
}

export interface Product {
  slug: string;
  name: string;
  notes: string[];
  color: string;
  description: string;
  image: string;
  sizes: ProductSize[];
}

export const BRAND = {
  name: "MEHAKVA",
  tagline: "Mehak jo yaad rahe",
  category: "B2B Home & Commercial Fragrances",
  email: "hello@mehakva.com",
  website: "www.mehakva.com",
  websiteUrl: "https://www.mehakva.com",
  origin: "Made in India",
  sealManifesto: "MEHAK JO YAAD RAHE  •  B2B AIR CARE  •  NINETEEN SCENTS",
};

export const B2B_FORMATS = [
  { name: "Room Spray", size: "200 ml", moq: "50 units / scent", use: "Instant lobby & suite refresh" },
  { name: "Mist Humidifier Oil", size: "1 L", moq: "10 L / scent", use: "Commercial HVAC & ultrasonic misting" },
  { name: "Diffuser Oil", size: "100 ml / 1 L", moq: "24 units / 10 L", use: "Reed, ceramic & electric diffusers" },
  { name: "Vaporizer Oil (RTU)", size: "100 ml / 1 L", moq: "24 units / 10 L", use: "Ready-to-use burners & potpourri" },
  { name: "Car Hanging Pods", size: "10 ml", moq: "100 pods / scent", use: "Fleet, showrooms & hospitality gifts" },
  { name: "Plug-In Diffuser", size: "45 ml", moq: "50 units / scent", use: "Continuous washroom & cabin scenting" },
];

export const HERO_SCENES = [
  {
    slug: "lemongrass-trail",
    name: "Lemongrass Trail",
    accent: "#7A9A3A",
    notes: "Citrus · Herbal · Fresh",
    image: "/images/hero-lemongrass.png",
    align: "left" as const,
  },
  {
    slug: "pink-blossom",
    name: "Pink Blossom",
    accent: "#E0457B",
    notes: "Delicate · Floral · Refreshing",
    image: "/images/hero-pink-blossom.png",
    align: "right" as const,
  },
  {
    slug: "sandal-dream",
    name: "Sandal Dream",
    accent: "#B9733A",
    notes: "Woody · Calm · Luxurious",
    image: "/images/hero-sandal-dream.png",
    align: "left" as const,
  },
];

export const CAMPAIGN_GALLERY = [
  { src: "/images/gallery-01-morning-light.jpg", title: "Morning light", sector: "HOTELS" },
  { src: "/images/gallery-02-after-hours.jpg", title: "After hours", sector: "LOUNGES" },
  { src: "/images/gallery-03-studio-day.jpg", title: "Studio day", sector: "ATELIER" },
  { src: "/images/gallery-04-golden-hour.jpg", title: "Golden hour", sector: "RESORTS" },
  { src: "/images/gallery-05-quiet-room.jpg", title: "Quiet room", sector: "SPAS" },
  { src: "/images/gallery-06-late-evening.jpg", title: "Late evening", sector: "OFFICES" },
];

export const PRODUCTS: Product[] = productsData as Product[];

export const ALL_NOTES: string[] = Array.from(
  new Set(PRODUCTS.flatMap((p) => p.notes))
).sort();

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
