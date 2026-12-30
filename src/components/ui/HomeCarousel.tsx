"use client";

import React, { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import Link from "next/link";
import { BRAND, PRODUCTS } from "@/data/products";
import { useShowcaseStore } from "@/store/useShowcaseStore";
import { StarSeal } from "./StarSeal";

interface HomeCarouselProps {
  onOpenProduct: (slug: string) => void;
}

export function HomeCarousel({ onOpenProduct }: HomeCarouselProps) {
  const targetCarouselIndex = useShowcaseStore((s) => s.targetCarouselIndex);
  const setTargetCarouselIndex = useShowcaseStore((s) => s.setTargetCarouselIndex);
  const setCursorLabel = useShowcaseStore((s) => s.setCursorLabel);
  const openQuote = useShowcaseStore((s) => s.openQuote);
  const isTransitioning = useShowcaseStore((s) => s.isTransitioning);

  const activeIdx = Math.max(0, Math.min(PRODUCTS.length - 1, Math.round(targetCarouselIndex)));
  const active = PRODUCTS[activeIdx];

  const dragRef = useRef<{ active: boolean; startX: number; startIdx: number; moved: number }>({
    active: false,
    startX: 0,
    startIdx: 0,
    moved: 0,
  });

  const goTo = (next: number) => {
    const clamped = Math.max(0, Math.min(PRODUCTS.length - 1, next));
    setTargetCarouselIndex(clamped);
  };

  // Arrow keys navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goTo(Math.round(useShowcaseStore.getState().targetCarouselIndex) + 1);
      if (e.key === "ArrowLeft") goTo(Math.round(useShowcaseStore.getState().targetCarouselIndex) - 1);
      if (e.key === "Enter") {
        const idx = Math.round(useShowcaseStore.getState().targetCarouselIndex);
        onOpenProduct(PRODUCTS[Math.max(0, Math.min(PRODUCTS.length - 1, idx))].slug);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onOpenProduct]);

  // Wheel horizontal/vertical step
  const wheelLock = useRef(0);
  const onWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now - wheelLock.current < 340) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) > 22) {
      wheelLock.current = now;
      goTo(activeIdx + (delta > 0 ? 1 : -1));
    }
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startIdx: targetCarouselIndex,
      moved: 0,
    };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    dragRef.current.moved = Math.max(dragRef.current.moved, Math.abs(dx));
    const next = Math.max(
      -0.25,
      Math.min(PRODUCTS.length - 0.75, dragRef.current.startIdx - dx / 260)
    );
    setTargetCarouselIndex(next);
  };

  const onPointerUp = () => {
    if (!dragRef.current.active) return;
    const moved = dragRef.current.moved;
    dragRef.current.active = false;
    const snapped = Math.max(0, Math.min(PRODUCTS.length - 1, Math.round(useShowcaseStore.getState().targetCarouselIndex)));
    setTargetCarouselIndex(snapped);
    if (moved < 8) {
      onOpenProduct(PRODUCTS[snapped].slug);
    }
  };

  return (
    <section
      className={`relative h-[100svh] w-full overflow-hidden select-none transition-colors duration-500 ${
        isTransitioning ? "pointer-events-none" : ""
      }`}
      style={{ backgroundColor: active.mood.bg }}
      onWheel={onWheel}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={() => {
        setCursorLabel(null);
        if (dragRef.current.active) onPointerUp();
      }}
    >
      {/* Subtle grain */}
      <div className="noise-overlay pointer-events-none fixed inset-0 z-10" />

      {/* Giant rotating star-shaped seal anchoring the bottom half */}
      <div
        className={`pointer-events-none absolute left-1/2 bottom-[-46vw] sm:bottom-[-43vw] lg:bottom-[-38vw] -translate-x-1/2 w-[142vw] max-w-[1260px] aspect-square z-10 transition-all duration-700 ${
          isTransitioning ? "opacity-0 scale-90 translate-y-24" : "opacity-100 scale-100"
        }`}
      >
        <StarSeal
          sealColor={active.mood.seal}
          goldColor="#e2be52"
          manifesto={BRAND.sealManifesto}
          notesRing={`${active.notes.top.join(" • ").toUpperCase()} • ${active.notes.heart.join(" • ").toUpperCase()} • `}
          className="w-full h-full"
        />
      </div>

      {/* Left editorial caption (matching ÉCORCE top-left block) */}
      <div
        className={`pointer-events-none absolute left-4 top-20 md:left-10 md:top-28 z-20 max-w-[260px] md:max-w-[300px] rounded-2xl bg-[#faf5f0]/70 px-3.5 py-2.5 backdrop-blur-sm transition-opacity duration-500 ${
          isTransitioning ? "opacity-0" : "opacity-100"
        }`}
      >
        <p
          className="text-[10px] font-bold uppercase tracking-[0.24em] mb-2"
          style={{ color: active.mood.accent }}
        >
          {BRAND.heroEyebrow}
        </p>
        <p
          className="font-display text-lg md:text-[22px] leading-[1.25]"
          style={{ color: active.mood.ink }}
        >
          Four air fresheners crafted for{" "}
          <span className="italic" style={{ color: active.mood.accent }}>
            commercial spaces.
          </span>
        </p>

        {/* Active progress dashes */}
        <div className="mt-4 flex items-center gap-2">
          {PRODUCTS.map((p, i) => (
            <button
              key={p.slug}
              onClick={() => goTo(i)}
              className="pointer-events-auto h-[2.5px] transition-all duration-300 cursor-pointer"
              style={{
                width: i === activeIdx ? "34px" : "14px",
                backgroundColor: i === activeIdx ? active.mood.accent : `${active.mood.ink}33`,
              }}
              aria-label={`Select ${p.name}`}
            />
          ))}
        </div>
      </div>

      {/* Right location & B2B hint */}
      <div
        className={`pointer-events-none hidden sm:block absolute right-4 top-20 md:right-10 md:top-28 z-20 text-right rounded-2xl bg-[#faf5f0]/70 px-3.5 py-2.5 backdrop-blur-sm transition-opacity duration-500 ${
          isTransitioning ? "opacity-0" : "opacity-100"
        }`}
      >
        <p
          className="text-[10px] font-bold uppercase tracking-[0.24em]"
          style={{ color: active.mood.ink }}
        >
          {BRAND.origin} — 300ML
        </p>
        <p className="text-[11px] mt-1.5" style={{ color: `${active.mood.ink}99` }}>
          Scroll, drag or use ← → keys
        </p>
        <p className="text-[10px] uppercase tracking-[0.18em] mt-1 font-semibold" style={{ color: active.mood.accent }}>
          Aerosol-Free · Bulk Ready
        </p>
      </div>

      {/* Invisible click zone over central 3D bottle for "Inspect" cursor pill */}
      <button
        onClick={() => onOpenProduct(active.slug)}
        onMouseEnter={() => setCursorLabel("Inspect")}
        onMouseLeave={() => setCursorLabel(null)}
        className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 z-20 h-[34vh] w-[28vw] max-w-[290px] cursor-pointer bg-transparent"
        aria-label={`Inspect ${active.name}`}
      />

      {/* Bottom centered variant title inside seal */}
      <div
        className={`absolute inset-x-0 bottom-7 md:bottom-9 z-40 flex flex-col items-center text-center px-4 transition-all duration-500 ${
          isTransitioning ? "opacity-0 translate-y-6" : "opacity-100"
        }`}
      >
        <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#f5e7ce]/80 mb-1">
          N° 0{active.index} / 0{PRODUCTS.length} · {active.sku}
        </p>

        <button
          onClick={() => onOpenProduct(active.slug)}
          className="group cursor-pointer"
        >
          <h1 className="font-display italic text-4xl sm:text-5xl md:text-6xl text-[#fffaf2] leading-none drop-shadow-sm transition-transform group-hover:scale-[1.03]">
            {active.name}
          </h1>
          <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.26em] text-[#e2be52] mt-2">
            {active.family} · 300ML TRIGGER MIST
          </p>
        </button>

        {/* Controls */}
        <div className="mt-5 flex items-center gap-3 md:gap-4">
          <button
            onClick={() => goTo(activeIdx - 1)}
            disabled={activeIdx === 0}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#fffaf2]/35 text-[#fffaf2] transition hover:bg-[#fffaf2]/15 disabled:opacity-30 cursor-pointer"
            aria-label="Previous air freshener"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <button
            onClick={() => onOpenProduct(active.slug)}
            className="flex items-center gap-2 rounded-full bg-[#fffaf2] px-5 py-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#26150e] shadow-lg transition hover:scale-[1.04] cursor-pointer"
          >
            Inspect Variant
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            onClick={() => goTo(activeIdx + 1)}
            disabled={activeIdx === PRODUCTS.length - 1}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#fffaf2]/35 text-[#fffaf2] transition hover:bg-[#fffaf2]/15 disabled:opacity-30 cursor-pointer"
            aria-label="Next air freshener"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Bottom corner quick B2B links */}
      <div className="hidden lg:flex fixed left-10 bottom-7 z-40 items-center gap-3">
        <button
          onClick={() => openQuote(active.slug)}
          className="text-[10px] font-bold uppercase tracking-[0.2em] underline underline-offset-4 transition-opacity hover:opacity-70 cursor-pointer"
          style={{ color: "#f6ead7" }}
        >
          Request Sample
        </button>
      </div>
      <div className="hidden lg:flex fixed right-10 bottom-7 z-40 items-center gap-3">
        <Link
          href="/catalog"
          className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#f6ead7] hover:text-[#e2be52] transition"
        >
          <FileText className="h-3.5 w-3.5" />
          B2B Line Sheet
        </Link>
      </div>
    </section>
  );
}
