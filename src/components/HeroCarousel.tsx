"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BRAND } from "@/lib/products";

const SLIDES = [
  {
    slug: "lemongrass-trail",
    name: "Lemongrass Trail",
    accent: "#7A9A3A",
    tagline: "Citrus · Herbal · Fresh",
    image: "/images/hero-lemongrass.png",
    alt: "MEHAKVA Lemongrass Trail room spray and diffuser oil on pale oak wood with lemongrass stalks and lemon slices",
    align: "left" as const,
  },
  {
    slug: "pink-blossom",
    name: "Pink Blossom",
    accent: "#E0457B",
    tagline: "Delicate · Floral · Refreshing",
    image: "/images/hero-pink-blossom.png",
    alt: "MEHAKVA Pink Blossom frosted diffuser oil bottle on white marble with cherry blossom branches and petals",
    align: "right" as const,
  },
  {
    slug: "sandal-dream",
    name: "Sandal Dream",
    accent: "#B9733A",
    tagline: "Woody · Calm · Luxurious",
    image: "/images/hero-sandal-dream.png",
    alt: "MEHAKVA Sandal Dream frosted amber bottle with walnut cap on travertine stone beside sandalwood chips",
    align: "left" as const,
  },
];

export function HeroCarousel() {
  const [idx, setIdx] = useState(0);
  const slide = SLIDES[idx];
  const prev = () => setIdx((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setIdx((i) => (i + 1) % SLIDES.length);

  return (
    <section className="relative w-full overflow-hidden border-b border-[#2b1416]/10 bg-[#f6f0e9]">
      {/* Full-width 16:9 photorealistic hero frame */}
      <div className="relative mx-auto max-w-[1600px] aspect-[4/5] sm:aspect-[16/9] max-h-[calc(100svh-74px)] w-full">
        {SLIDES.map((s, i) => (
          <img
            key={s.slug}
            src={s.image}
            alt={s.alt}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              i === idx ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          />
        ))}

        {/* Soft mobile legibility scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#f6f0e9]/85 via-[#f6f0e9]/25 to-transparent sm:hidden" />

        {/* Text anchored into each photograph's engineered negative space */}
        <div
          className={`relative z-10 flex h-full w-full flex-col justify-end p-6 pb-16 sm:justify-center sm:p-10 lg:p-16 ${
            slide.align === "right" ? "sm:items-end sm:text-right" : "sm:items-start sm:text-left"
          }`}
        >
          <div className="max-w-md">
            <p
              className="text-[10px] font-bold uppercase tracking-[0.26em]"
              style={{ color: slide.accent }}
            >
              {BRAND.category} · {slide.tagline}
            </p>
            <h1 className="mt-2 leading-[0.88]">
              <span className="block font-condensed text-[clamp(3.2rem,7.2vw,5.8rem)] uppercase text-[#2b1416]">
                {BRAND.name}
              </span>
              <span
                className="mt-1 block font-display italic text-[clamp(1.75rem,3.6vw,2.75rem)] leading-tight"
                style={{ color: slide.accent }}
              >
                {slide.name}
              </span>
            </h1>
            <p className="mt-3 text-sm text-[#2b1416]/80">
              {BRAND.tagline}
            </p>

            <div
              className={`mt-6 flex flex-wrap items-center gap-3 ${
                slide.align === "right" ? "sm:justify-end" : "sm:justify-start"
              }`}
            >
              <Link
                href={`/products/${slide.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#6e1a1e] px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#f6f0e9] shadow-md transition hover:bg-[#b3261e]"
              >
                Explore Scent
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/shop"
                className="rounded-full border border-[#2b1416]/25 bg-[#f6f0e9]/80 px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#2b1416] backdrop-blur-sm transition hover:border-[#6e1a1e]"
              >
                Shop All 19
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom carousel controls */}
        <div className="absolute inset-x-0 bottom-4 z-20 flex items-center justify-center gap-3">
          <button
            onClick={prev}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#2b1416]/20 bg-[#f6f0e9]/85 text-[#2b1416] backdrop-blur-sm transition hover:bg-[#6e1a1e] hover:text-[#f6f0e9] cursor-pointer"
            aria-label="Previous hero scent"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>

          <div className="flex items-center gap-1.5 rounded-full bg-[#f6f0e9]/80 px-3 py-1.5 backdrop-blur-sm">
            {SLIDES.map((s, i) => (
              <button
                key={s.slug}
                onClick={() => setIdx(i)}
                className="h-1.5 rounded-full transition-all cursor-pointer"
                style={{
                  width: i === idx ? "24px" : "8px",
                  backgroundColor: i === idx ? s.accent : "rgba(43,20,22,0.25)",
                }}
                aria-label={`Show ${s.name}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#2b1416]/20 bg-[#f6f0e9]/85 text-[#2b1416] backdrop-blur-sm transition hover:bg-[#6e1a1e] hover:text-[#f6f0e9] cursor-pointer"
            aria-label="Next hero scent"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
