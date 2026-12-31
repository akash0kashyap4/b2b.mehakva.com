"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { BRAND, PRODUCTS } from "@/lib/products";
import { useB2BStore } from "@/store/useB2BStore";
import { StarSeal } from "@/components/ui/StarSeal";
import { ProductImage } from "./ProductImage";

/**
 * ÉCORCE Screenshot 01 replica adapted for MEHAKVA B2B Home Fragrances:
 * Diagonal bottom-left -> top-right arc of real product images over the
 * giant rotating Oxblood scalloped star-seal, wheel/drag/arrow controls.
 */
export function EcorceHomeCarousel() {
  const [activeIdx, setActiveIdx] = useState(12); // Start on Pink Blossom (#13, real studio photo!)
  const openQuote = useB2BStore((s) => s.openQuote);

  const active = PRODUCTS[activeIdx] ?? PRODUCTS[0];

  const step = (dir: number) =>
    setActiveIdx((i) => (i + dir + PRODUCTS.length) % PRODUCTS.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Visible window of 5 cards along the diagonal arc
  const offsets = [-2, -1, 0, 1, 2];

  return (
    <section
      className="relative h-[100svh] min-h-[680px] w-full overflow-hidden select-none transition-colors duration-500"
      style={{
        background: `radial-gradient(circle at 50% 34%, #faf5ef 0%, #eee4da 60%, ${active.color}24 100%)`,
      }}
    >
      <div className="noise-overlay absolute inset-0 z-0" />

      {/* Giant rotating Oxblood star-seal anchoring the lower half */}
      <div className="pointer-events-none absolute left-1/2 bottom-[-44vw] sm:bottom-[-40vw] lg:bottom-[-36vw] -translate-x-1/2 w-[144vw] max-w-[1280px] aspect-square z-10">
        <StarSeal
          sealColor="#6e1a1e"
          goldColor="#c9a04e"
          manifesto={BRAND.sealManifesto}
          notesRing={`${active.notes.join(" • ").toUpperCase()} • B2B COMMERCIAL FRAGRANCES`}
          className="h-full w-full"
        />
      </div>

      {/* Left editorial lockup (Screenshot 01) — z-30 so all 19 dashes stay clickable */}
      <div className="pointer-events-none absolute left-4 top-24 md:left-10 md:top-28 z-30 max-w-[275px] rounded-2xl bg-[#f6f0e9]/75 px-3.5 py-2.5 backdrop-blur-sm">
        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#6e1a1e]">
          B2B Collection · 19 Scents
        </p>
        <p className="mt-1.5 font-display text-lg md:text-[21px] leading-[1.22] text-[#2b1416]">
          Home fragrances crafted for{" "}
          <span className="italic text-[#b3261e]">commercial spaces.</span>
        </p>
        <div className="mt-3 flex items-center gap-1">
          {PRODUCTS.map((p, i) => (
            <button
              key={p.slug}
              onClick={() => setActiveIdx(i)}
              className="pointer-events-auto h-[2.5px] rounded-full transition-all cursor-pointer"
              style={{
                width: i === activeIdx ? "18px" : "6px",
                backgroundColor: i === activeIdx ? "#b3261e" : "rgba(43,20,22,0.22)",
              }}
              aria-label={`Select ${p.name}`}
            />
          ))}
        </div>
      </div>

      {/* Right spec hint */}
      <div className="pointer-events-none hidden sm:block absolute right-4 top-24 md:right-10 md:top-28 z-20 text-right rounded-2xl bg-[#f6f0e9]/75 px-3.5 py-2.5 backdrop-blur-sm">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#2b1416]">
          {BRAND.origin} — 6 Formats
        </p>
        <p className="mt-1 text-[11px] text-[#2b1416]/70">
          Use ← → keys or click arrows
        </p>
      </div>

      {/* Diagonal Arc of Real Product Cards (bottom-left -> top-right) */}
      <div className="relative z-20 flex h-full w-full items-center justify-center">
        {offsets.map((d) => {
          const idx = (activeIdx + d + PRODUCTS.length) % PRODUCTS.length;
          const p = PRODUCTS[idx];
          const absD = Math.abs(d);
          const tx = d * 240;
          const ty = -d * 58 - 26; // bottom-left -> top-right diagonal rise!
          const scale = d === 0 ? 1.06 : Math.max(0.56, 0.82 - absD * 0.14);

          return (
            <Link
              key={`${p.slug}-${d}`}
              href={`/products/${p.slug}`}
              onClick={(e) => {
                if (d !== 0) {
                  e.preventDefault();
                  setActiveIdx(idx);
                }
              }}
              className="absolute w-[220px] sm:w-[270px] md:w-[300px] aspect-square rounded-3xl border border-[#2b1416]/10 bg-white/90 p-3 sm:p-4 shadow-2xl transition-all duration-500 ease-out"
              style={{
                transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale}) rotate(${d * 4}deg)`,
                zIndex: 30 - absD * 5,
                opacity: absD === 2 ? 0.55 : 1,
              }}
            >
              <ProductImage
                src={p.image}
                alt={p.name}
                name={p.name}
                color={p.color}
                priority={d === 0}
              />
            </Link>
          );
        })}
      </div>

      {/* Bottom Centered Scent Title & B2B CTA inside Star Seal */}
      <div className="absolute inset-x-0 bottom-6 md:bottom-8 z-30 flex flex-col items-center text-center px-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#eee4da]/80">
          N° {String(activeIdx + 1).padStart(2, "0")} / {PRODUCTS.length}
        </p>
        <Link href={`/products/${active.slug}`} className="group mt-1">
          <h1 className="font-display italic text-3xl sm:text-5xl text-[#fffaf2] leading-none group-hover:scale-[1.03] transition-transform">
            {active.name}
          </h1>
        </Link>
        <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-[#c9a04e]">
          {active.notes.join(" — ")}
        </p>

        <div className="mt-4 flex items-center gap-3">
          <button
            onClick={() => step(-1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#fffaf2]/35 text-[#fffaf2] hover:bg-[#fffaf2]/15 transition cursor-pointer"
            aria-label="Previous scent"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <Link
            href={`/products/${active.slug}`}
            className="inline-flex items-center gap-2 rounded-full bg-[#f6f0e9] px-5 py-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#2b1416] shadow-md hover:scale-[1.04] transition"
          >
            Inspect Variant
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <button
            onClick={() => openQuote(active.slug)}
            className="hidden sm:inline-flex rounded-full border border-[#c9a04e]/70 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#c9a04e] hover:bg-[#c9a04e] hover:text-[#2b1416] transition cursor-pointer"
          >
            Request Sample
          </button>

          <button
            onClick={() => step(1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#fffaf2]/35 text-[#fffaf2] hover:bg-[#fffaf2]/15 transition cursor-pointer"
            aria-label="Next scent"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
