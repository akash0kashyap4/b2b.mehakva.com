import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ALL_NOTES, BRAND, FEATURED_SLUGS, PRODUCTS } from "@/lib/products";
import { HeroCarousel } from "@/components/HeroCarousel";
import { ProductCard } from "@/components/ProductCard";
import { StarSeal } from "@/components/ui/StarSeal";

const GALLERY_PHOTOS = [
  {
    src: "/images/gallery-01-morning-light.jpg",
    title: "Morning light",
    tag: "PORTRAIT",
  },
  {
    src: "/images/gallery-02-after-hours.jpg",
    title: "After hours",
    tag: "EVENING",
  },
  {
    src: "/images/gallery-03-studio-day.jpg",
    title: "Studio day",
    tag: "ATELIER",
  },
  {
    src: "/images/gallery-04-golden-hour.jpg",
    title: "Golden hour",
    tag: "OUTDOOR",
  },
  {
    src: "/images/gallery-05-quiet-room.jpg",
    title: "Quiet room",
    tag: "INTERIOR",
  },
  {
    src: "/images/gallery-06-late-evening.jpg",
    title: "Late evening",
    tag: "MOOD",
  },
];

export default function HomePage() {
  const featured = FEATURED_SLUGS.map((slug) =>
    PRODUCTS.find((p) => p.slug === slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="relative overflow-hidden">
      {/* SET 1: 3-Slide Photorealistic Hero Carousel */}
      <HeroCarousel />

      {/* SET 2 + SET 3: Brand Story + Featured Pink Blossom 4:5 + 2 Lifestyle Polaroids */}
      <section
        id="story"
        className="relative overflow-hidden bg-[#eee4da] py-20 md:py-28 px-4 md:px-8"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12 items-center gap-12">
          {/* Left: Story copy + 2 framed lifestyle polaroids */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#6e1a1e]">
              Brand Story
            </p>
            <h2 className="leading-[0.94]">
              <span className="font-condensed text-5xl sm:text-6xl uppercase text-[#6e1a1e]">
                SCENTS FOR{" "}
              </span>
              <span className="font-display italic text-5xl sm:text-6xl text-[#b3261e]">
                every space.
              </span>
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-[#2b1416]/80">
              At <strong>{BRAND.name}</strong>, we believe fragrance shapes how a room feels the moment you step inside. From crisp lemongrass mornings to warm sandalwood evenings, each of our nineteen blends lingers softly — <em>{BRAND.tagline}</em>.
            </p>

            {/* 2 Lifestyle Polaroid Cards */}
            <div className="grid grid-cols-2 gap-4 pt-2 max-w-md">
              <div className="rounded-sm bg-white p-2 pb-4 shadow-md -rotate-2 transition-transform hover:rotate-0">
                <div className="aspect-square overflow-hidden bg-[#f6f0e9]">
                  <img
                    src="/images/lifestyle-01-morning-spray.jpg"
                    alt="Woman lightly spraying MEHAKVA room freshener near a sunlit window"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-2 px-1 font-display italic text-xs text-[#2b1416]">
                  Morning mist
                </p>
              </div>
              <div className="rounded-sm bg-white p-2 pb-4 shadow-md rotate-2 translate-y-3 transition-transform hover:rotate-0">
                <div className="aspect-square overflow-hidden bg-[#f6f0e9]">
                  <img
                    src="/images/lifestyle-02-evening-lamp.jpg"
                    alt="MEHAKVA diffuser oil bottle beside a glowing lamp on a wooden side table"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-2 px-1 font-display italic text-xs text-[#2b1416]">
                  Evening glow
                </p>
              </div>
            </div>
          </div>

          {/* Right: Featured Pink Blossom 4:5 Portrait + rotating seal accent */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative w-full max-w-[420px]">
              <div className="pointer-events-none absolute -right-14 -top-14 hidden sm:block h-44 w-44 opacity-90 z-10">
                <StarSeal
                  sealColor="#6e1a1e"
                  goldColor="#c9a04e"
                  manifesto={BRAND.sealManifesto}
                  notesRing="ROOM SPRAY • DIFFUSER OIL • CAR POD • PLUG IN"
                  className="h-full w-full"
                />
              </div>

              <Link
                href="/products/pink-blossom"
                className="group block overflow-hidden rounded-3xl border border-[#2b1416]/10 bg-white shadow-xl"
              >
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src="/images/featured-pink-blossom.png"
                    alt="MEHAKVA Pink Blossom featured room spray bottle with cherry blossom petals"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between px-5 py-4 bg-white">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#E0457B]">
                      Featured Scent
                    </p>
                    <p className="font-display italic text-xl text-[#2b1416]">
                      Pink Blossom
                    </p>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#6e1a1e]">
                    Explore →
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Scrolling editorial marquee */}
      <div className="overflow-hidden border-y border-[#2b1416]/12 bg-[#f6f0e9] py-3">
        <div className="marquee-track whitespace-nowrap font-display italic text-lg text-[#6e1a1e]">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="px-6">
              {BRAND.tagline} ✦ Room Spray 200 ml ✦ Diffuser Oil ✦ Vaporizer Oil (RTU) ✦ Car Hanging Pods 10 ml ✦ Plug In 45 ml ✦
            </span>
          ))}
        </div>
      </div>

      {/* Featured Scents Grid (1 col mobile, 4 col desktop) */}
      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#6e1a1e]">
              Curated Selection
            </p>
            <h2 className="mt-1 leading-[0.9]">
              <span className="font-condensed text-4xl sm:text-6xl uppercase text-[#6e1a1e]">
                FEATURED{" "}
              </span>
              <span className="font-display italic text-4xl sm:text-6xl text-[#b3261e]">
                scents
              </span>
            </h2>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 border-b border-[#6e1a1e] pb-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#6e1a1e] hover:text-[#b3261e] hover:border-[#b3261e] transition"
          >
            View all 19 scents
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      {/* SET 5: Editorial Campaign Gallery (4 generated 3:4 photos live!) */}
      <section className="border-t border-[#2b1416]/12 bg-[#f6f0e9] py-20 md:py-24 px-4 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <h2 className="leading-[0.9]">
              <span className="font-condensed text-4xl sm:text-6xl uppercase text-[#6e1a1e]">
                LIVED &amp;{" "}
              </span>
              <span className="font-display italic text-4xl sm:text-6xl text-[#b3261e]">
                loved
              </span>
            </h2>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#2b1416]/55">
              Campaign Journal · MEHAKVA
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_PHOTOS.map((g) => (
              <figure
                key={g.src}
                className="group relative overflow-hidden rounded-2xl border border-[#2b1416]/10 bg-white shadow-sm"
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={g.src}
                    alt={`${g.title} — MEHAKVA editorial campaign`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2b1416]/80 via-[#2b1416]/30 to-transparent p-4 text-[#f6f0e9]">
                  <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#c9a04e]">
                    {g.tag}
                  </p>
                  <p className="font-display italic text-xl leading-tight">
                    {g.title}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Mood / Notes */}
      <section className="border-t border-[#2b1416]/12 bg-[#eee4da] py-16 px-4 md:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#6e1a1e]">
            Filter by Mood &amp; Notes
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            {ALL_NOTES.map((note) => (
              <Link
                key={note}
                href={`/shop?note=${encodeURIComponent(note)}`}
                className="rounded-full border border-[#2b1416]/20 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#2b1416] transition hover:border-[#6e1a1e] hover:bg-[#6e1a1e] hover:text-[#f6f0e9]"
              >
                {note}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
