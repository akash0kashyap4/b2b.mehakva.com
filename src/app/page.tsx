import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ALL_NOTES, BRAND, FEATURED_SLUGS, PRODUCTS } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { StarSeal } from "@/components/ui/StarSeal";

export default function HomePage() {
  const featured = FEATURED_SLUGS.map((slug) =>
    PRODUCTS.find((p) => p.slug === slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="relative overflow-hidden">
      {/* ══════════════════════════════════════════════════
          HERO — Text Left, Large Uncropped Product Lineup Right (>=60% focus)
         ══════════════════════════════════════════════════ */}
      <section className="relative border-b border-[#2b1416]/10 bg-[#f6f0e9]">
        <div className="noise-overlay absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12 items-center gap-8 px-4 py-12 md:px-8 md:py-16 lg:min-h-[calc(100svh-74px)]">
          {/* Left editorial lockup */}
          <div className="lg:col-span-4 z-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#6e1a1e]">
              {BRAND.category} · {PRODUCTS.length} Scents
            </p>
            <h1 className="mt-3 leading-[0.86]">
              <span className="block font-condensed text-[clamp(3.8rem,8.5vw,6.8rem)] uppercase text-[#6e1a1e]">
                {BRAND.name}
              </span>
              <span className="mt-1 block font-display italic text-[clamp(2rem,4vw,3.1rem)] text-[#b3261e] leading-tight">
                {BRAND.tagline}
              </span>
            </h1>

            <p className="mt-5 max-w-sm text-sm md:text-base leading-relaxed text-[#2b1416]/75">
              Room sprays, diffuser oils, vaporizer oils, car hanging pods, and plug-in diffusers — bottled across nineteen memorable scents.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#6e1a1e] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#f6f0e9] shadow-md transition hover:bg-[#b3261e]"
              >
                Shop 19 Scents
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/#story"
                className="rounded-full border border-[#2b1416]/25 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#2b1416] transition hover:border-[#6e1a1e] hover:text-[#6e1a1e]"
              >
                Our Story
              </Link>
            </div>
          </div>

          {/* Right large clean hero product image (>= 60% visual focus, object-contain) */}
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#2b1416]/8 bg-[#faf4ee] p-2 sm:p-4 shadow-sm">
              <img
                src="/images/scents/pink-blossom-hero.jpg"
                alt="MEHAKVA Pink Blossom home fragrance lineup — frosted room spray, diffuser oil dropper, car hanging pod, and plug-in diffuser"
                className="h-full w-full object-contain"
              />
            </div>
            <p className="mt-3 text-right text-[10px] font-bold uppercase tracking-[0.2em] text-[#2b1416]/50">
              Featured Lineup: Pink Blossom · All 4 Home Fragrance Formats
            </p>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          BRAND STORY — ÉCORCE Rotating Star Seal + Editorial Manifesto
         ══════════════════════════════════════════════════ */}
      <section
        id="story"
        className="relative overflow-hidden bg-[#eee4da] py-20 md:py-28 px-4 md:px-8"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-7 space-y-6 z-10">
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
              At <strong>{BRAND.name}</strong>, we believe fragrance shapes how a room feels the moment you step inside. From crisp citrus mornings and calm lavender nights to warm oudh evenings and nostalgic temple resins, each of our nineteen blends is designed to linger softly — <em>{BRAND.tagline}</em>.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {BRAND.formats.map((f) => (
                <span
                  key={f}
                  className="rounded-full border border-[#c9a04e]/70 bg-[#f6f0e9] px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#2b1416]"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-[300px] sm:w-[360px] aspect-square">
              <StarSeal
                sealColor="#6e1a1e"
                goldColor="#c9a04e"
                manifesto={BRAND.sealManifesto}
                notesRing="ROOM SPRAY • DIFFUSER OIL • VAPORIZER • CAR POD • PLUG IN"
                className="h-full w-full"
              />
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

      {/* ══════════════════════════════════════════════════
          FEATURED SCENTS — 4-column desktop / 1-column mobile
         ══════════════════════════════════════════════════ */}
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

      {/* ══════════════════════════════════════════════════
          BROWSE BY MOOD / NOTES
         ══════════════════════════════════════════════════ */}
      <section className="border-t border-[#2b1416]/12 bg-[#f6f0e9] py-16 px-4 md:px-8">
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
