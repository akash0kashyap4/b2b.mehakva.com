import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ALL_NOTES, B2B_FORMATS, BRAND, CAMPAIGN_GALLERY } from "@/lib/products";
import { EcorceHomeCarousel } from "@/components/EcorceHomeCarousel";
import { HeroCarousel } from "@/components/HeroCarousel";

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* 01 — ÉCORCE-Style Diagonal Arc Carousel over Scalloped Star Seal */}
      <EcorceHomeCarousel />

      {/* 02 — 3-Slide Photorealistic Hero Showcase (Lemongrass, Pink Blossom, Sandal Dream) */}
      <HeroCarousel />

      {/* 03 — Brand Story + 2 Lifestyle Polaroids + Featured Pink Blossom 4:5 */}
      <section
        id="story"
        className="relative overflow-hidden bg-[#eee4da] py-20 md:py-28 px-4 md:px-8"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#6e1a1e]">
              Commercial &amp; Hospitality Air Care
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
              <strong>{BRAND.name}</strong> partners with hotels, offices, cafés, wellness spas, and automotive fleets across nineteen signature home fragrances — bottled consistently across 6 commercial formats. <em>{BRAND.tagline}</em>.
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

          {/* Right: Featured Pink Blossom 4:5 Portrait */}
          <div className="lg:col-span-6 flex justify-center">
            <Link
              href="/products/pink-blossom"
              className="group block w-full max-w-[420px] overflow-hidden rounded-3xl border border-[#2b1416]/10 bg-white shadow-xl"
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
                    Featured B2B Variant
                  </p>
                  <p className="font-display italic text-xl text-[#2b1416]">
                    Pink Blossom
                  </p>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#6e1a1e]">
                  View Formats →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 04 — B2B Formats & Bulk Capabilities Matrix */}
      <section className="border-y border-[#2b1416]/12 bg-[#f6f0e9] py-20 px-4 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <h2 className="leading-[0.9]">
              <span className="font-condensed text-4xl sm:text-6xl uppercase text-[#6e1a1e]">
                SIX B2B{" "}
              </span>
              <span className="font-display italic text-4xl sm:text-6xl text-[#b3261e]">
                formats
              </span>
            </h2>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 border-b border-[#6e1a1e] pb-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#6e1a1e]"
            >
              Browse All 19 Scents
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {B2B_FORMATS.map((f, idx) => (
              <div
                key={f.name}
                className="rounded-2xl border border-[#2b1416]/10 bg-white p-6 flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#b3261e]">
                    0{idx + 1}
                  </span>
                  <span className="rounded-full bg-[#eee4da] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#6e1a1e]">
                    {f.size}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-2xl text-[#2b1416]">{f.name}</h3>
                  <p className="mt-1 text-xs text-[#2b1416]/70 leading-relaxed">{f.use}</p>
                </div>
                <p className="border-t border-[#2b1416]/8 pt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#6e1a1e]">
                  MOQ: {f.moq}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — Complete 6-Photo Editorial Campaign Gallery */}
      <section className="bg-[#eee4da] py-20 md:py-24 px-4 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <h2 className="leading-[0.9]">
              <span className="font-condensed text-4xl sm:text-6xl uppercase text-[#6e1a1e]">
                SPACES &amp;{" "}
              </span>
              <span className="font-display italic text-4xl sm:text-6xl text-[#b3261e]">
                campaign
              </span>
            </h2>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#2b1416]/60">
              Hotels · Offices · Spas · Lounges · Resorts
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CAMPAIGN_GALLERY.map((g) => (
              <figure
                key={g.src}
                className="group relative overflow-hidden rounded-2xl border border-[#2b1416]/10 bg-white shadow-sm"
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={g.src}
                    alt={`${g.title} — MEHAKVA ${g.sector}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2b1416]/85 via-[#2b1416]/30 to-transparent p-5 text-[#f6f0e9]">
                  <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#c9a04e]">
                    {g.sector}
                  </p>
                  <p className="font-display italic text-2xl leading-tight">
                    {g.title}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — Filter by Mood / Notes */}
      <section className="border-t border-[#2b1416]/12 bg-[#f6f0e9] py-16 px-4 md:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#6e1a1e]">
            Filter B2B Catalog by Mood &amp; Notes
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
