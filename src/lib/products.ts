import productsData from "@/data/products.json";

export interface ProductSize {
  type: string;
  size: string;
  price: number;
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
  category: "Home Fragrances",
  email: "hello@mehakva.com",
  website: "www.mehakva.com",
  websiteUrl: "https://www.mehakva.com",
  formats: [
    "Room Spray",
    "Diffuser Oil",
    "Vaporizer Oil",
    "Car Hanging Pods",
    "Plug-In Diffuser",
  ],
  sealManifesto: "MEHAK JO YAAD RAHE  •  HOME FRAGRANCES  •  NINETEEN SCENTS",
};

export const PRODUCTS: Product[] = productsData as Product[];

export const FEATURED_SLUGS = [
  "pink-blossom",
  "oudh-ember",
  "sea-breeze",
  "vanilla-dusk",
];

export const ALL_NOTES: string[] = Array.from(
  new Set(PRODUCTS.flatMap((p) => p.notes))
).sort();

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getStartingPrice(product: Product): number {
  return Math.min(...product.sizes.map((s) => s.price));
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
