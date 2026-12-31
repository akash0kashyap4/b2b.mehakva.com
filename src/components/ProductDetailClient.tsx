"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import { B2B_FORMATS, BRAND, CAMPAIGN_GALLERY, PRODUCTS, type Product } from "@/lib/products";
import { useB2BStore } from "@/store/useB2BStore";
import { ProductImage } from "./ProductImage";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const sampleList = useB2BStore((s) => s.sampleList);
  const toggleSample = useB2BStore((s) => s.toggleSample);
  const openQuote = useB2BStore((s) => s.openQuote);
  const inSamples = sampleList.includes(product.slug);

  const words = product.name.split(" ");
  const line1 = words[0];
  const line2 = words.slice(1).join(" ");

  // Concave Draggable "Other Blends" arc (ÉCORCE screenshot 03)
  const arcScents = useMemo(() => {
    const others = PRODUCTS.filter((p) => p.slug !== product.slug);
    return [others[0], others[1], product, others[2], others[3], others[4]];
  }, [product]);
  const [arcOffset, setArcOffset] = useState(2);
  const arcDrag = useRef({ active: false, startX: 0, startOff: 2, moved: 0 });

  // Campaign Gallery filter & arc (ÉCORCE screenshot 06)
  const [sectorFilter, setSectorFilter] = useState("ALL");
  const filteredGallery = useMemo(
    () =>
      sectorFilter === "ALL"
        ? CAMPAIGN_GALLERY
        : CAMPAIGN_GALLERY.filter((g) => g.sector === sectorFilter),
    [sectorFilter]
  );
  const [galOffset, setGalOffset] = useState(2);
  const galDrag = useRef({ active: false, startX: 0, startOff: 2 });

  return (
    <div className="bg-[#eee4da] text-[#2b1416]">
      {/* ══════════════════════════════════════════════════
          02 — STILL-LIFE PRODUCT HERO (ÉCORCE Screenshot 02)
         ══════════════════════════════════════════════════ */}
      <section
        className="relative min-h-[100svh] overflow-hidden pt-28 pb-12 px-4 md:px-8 flex flex-col justify-between"
        style={{
          background: `radial-gradient(circle at 65% 28%, #ffffff 0%, #f6f0e9 54%, ${product.color}1e 100%)`,
        }}
      >
        <div className="noise-overlay absolute inset-0" />

        {/* Right lane floating lifestyle polaroids (ÉCORCE still-life detail, clear of center card) */}
        <div className="hidden 2xl:flex flex-col gap-5 absolute right-6 top-32 z-20 pointer-events-none">
          <div className="w-40 rounded-sm bg-white p-2 pb-4 shadow-xl rotate-6 translate-x-4">
            <img
              src="/images/lifestyle-01-morning-spray.jpg"
              alt="Morning mist application"
              className="aspect-square w-full object-cover"
            />
            <p className="mt-1.5 font-display italic text-[11px]">Morning mist</p>
          </div>
          <div className="w-40 rounded-sm bg-white p-2 pb-4 shadow-xl -rotate-3 -translate-x-6">
            <img
              src="/images/lifestyle-02-evening-lamp.jpg"
              alt="Evening diffuser glow"
              className="aspect-square w-full object-cover"
            />
            <p className="mt-1.5 font-display italic text-[11px]">Evening glow</p>
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 items-center gap-8 my-auto">
          {/* Left Diagonal Lockup + B2B Actions */}
          <div className="lg:col-span-5 space-y-5">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full border border-[#2b1416]/20 bg-[#f6f0e9]/85 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] hover:border-[#6e1a1e] hover:text-[#6e1a1e] transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All 19 Scents
            </Link>

            <div>
              <h1 className="leading-[0.86]">
                <span className="block font-condensed text-[clamp(3.8rem,8.5vw,6.8rem)] uppercase text-[#6e1a1e]">
                  {line1}
                </span>
                <span
                  className="block font-display italic text-[clamp(3rem,7vw,5.4rem)] pl-4 sm:pl-10"
                  style={{ color: product.color }}
                >
                  {line2 || "Blend"}
                </span>
              </h1>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.22em] text-[#2b1416]/70">
                {product.notes.join(" — ")} · {product.color}
              </p>
            </div>

            <p className="max-w-md text-sm md:text-base leading-relaxed text-[#2b1416]/80">
              {product.description}
            </p>

            {/* B2B Action Buttons (NO Cart / NO Retail Prices) */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => openQuote(product.slug)}
                className="inline-flex items-center gap-2 rounded-full bg-[#6e1a1e] px-6 py-3 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.18em] text-[#f6f0e9] shadow-md transition hover:bg-[#b3261e] cursor-pointer"
              >
                Request Bulk Quote
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => toggleSample(product.slug)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#2b1416]/25 bg-white/80 px-5 py-3 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.16em] transition hover:border-[#6e1a1e] cursor-pointer"
              >
                {inSamples ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#6e1a1e]" />
                    Added to Sample Kit
                  </>
                ) : (
                  <>
                    <Plus className="h-3.5 w-3.5" />
                    Add to Sample Kit
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right/Center Large Uncropped Product Set (>= 60% focus, object-contain) */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div
              className="aspect-square w-full max-w-[540px] rounded-3xl border border-[#2b1416]/8 bg-white/80 p-5 sm:p-8 shadow-xl"
              style={{ boxShadow: `0 25px 60px ${product.color}1f` }}
            >
              <ProductImage
                src={product.image}
                alt={`${product.name} — MEHAKVA B2B 4-piece home fragrance set`}
                name={product.name}
                color={product.color}
                priority
              />
            </div>
            {/* Stone Plinth Base Accent */}
            <div className="h-5 w-[75%] max-w-[420px] rounded-b-3xl bg-gradient-to-b from-[#d8cbb9] to-[#c4b49e] shadow-md" />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          03 — OTHER BLENDS (Concave Draggable Perspective Arc)
         ══════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-[#f6f0e9] py-20 md:py-28 select-none">
        <div className="mx-auto max-w-7xl px-4 md:px-8 flex flex-wrap items-end justify-between gap-4 mb-12">
          <h2 className="leading-[0.86]">
            <span className="font-condensed text-[clamp(3rem,8vw,6rem)] uppercase text-[#6e1a1e]">
              OTHER{" "}
            </span>
            <span className="font-display italic text-[clamp(2.8rem,7vw,5.6rem)] text-[#b3261e]">
              blends
            </span>
          </h2>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 border-b border-[#6e1a1e] pb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#6e1a1e]"
          >
            View all 19 scents <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div
          className="relative h-[400px] sm:h-[430px] w-full flex items-center justify-center cursor-grab active:cursor-grabbing"
          onPointerDown={(e) => {
            arcDrag.current = { active: true, startX: e.clientX, startOff: arcOffset, moved: 0 };
          }}
          onPointerMove={(e) => {
            if (!arcDrag.current.active) return;
            const dx = e.clientX - arcDrag.current.startX;
            arcDrag.current.moved = Math.max(arcDrag.current.moved, Math.abs(dx));
            setArcOffset(
              Math.max(0, Math.min(arcScents.length - 1, arcDrag.current.startOff - dx / 240))
            );
          }}
          onPointerUp={() => {
            arcDrag.current.active = false;
            setArcOffset((p) => Math.max(0, Math.min(arcScents.length - 1, Math.round(p))));
          }}
          onPointerLeave={() => {
            arcDrag.current.active = false;
            setArcOffset((p) => Math.max(0, Math.min(arcScents.length - 1, Math.round(p))));
          }}
        >
          {arcScents.map((item, idx) => {
            const d = idx - arcOffset;
            const absD = Math.abs(d);
            const isCurrent = item.slug === product.slug;
            return (
              <Link
                key={item.slug}
                href={`/products/${item.slug}`}
                onClick={(e) => {
                  if (arcDrag.current.moved > 10 || isCurrent) e.preventDefault();
                }}
                className="absolute w-[225px] sm:w-[255px] transition-all duration-300 ease-out"
                style={{
                  transform: `perspective(1200px) translate3d(${d * 270}px, ${Math.pow(d, 2) * 14}px, ${-absD * 45}px) rotateY(${-d * 18}deg) scale(${Math.max(0.76, 1 - absD * 0.08)})`,
                  zIndex: 20 - Math.round(absD * 4),
                  opacity: absD > 2.6 ? 0 : Math.max(0.4, 1 - absD * 0.16),
                }}
              >
                <div
                  className={`aspect-square rounded-xl p-4 shadow-sm ${
                    isCurrent ? "border-2 border-dashed border-[#6e1a1e] bg-white" : "border border-[#2b1416]/10 bg-white"
                  }`}
                >
                  <ProductImage
                    src={item.image}
                    alt={item.name}
                    name={item.name}
                    color={item.color}
                  />
                </div>
                <div className="mt-2.5 flex items-baseline justify-between px-1">
                  <span className="font-display text-lg">{item.name}</span>
                  <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#b3261e]">
                    {isCurrent ? "Viewing" : "Inspect"}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          05 — COMPOSITION & B2B FORMAT MATRIX (Screenshot 05)
         ══════════════════════════════════════════════════ */}
      <section className="bg-[#eee4da] py-20 md:py-28 px-4 md:px-8">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-4 space-y-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#6e1a1e]">
              The Composition
            </p>
            <h2 className="leading-[0.9]">
              <span className="block font-condensed text-5xl uppercase text-[#6e1a1e]">
                THREE NOTES,
              </span>
              <span className="block font-display italic text-5xl text-[#b3261e]">
                one signature.
              </span>
            </h2>
            <div className="space-y-2 border-t border-[#2b1416]/15 pt-4 font-display italic text-2xl sm:text-3xl">
              {product.notes.map((n, idx) => (
                <p key={n} className="capitalize">
                  <span className="font-sans not-italic text-[10px] font-bold uppercase tracking-[0.2em] text-[#6e1a1e] mr-3">
                    0{idx + 1}
                  </span>
                  {n}
                </p>
              ))}
            </div>
          </div>

          {/* Center Bottle inside Rotating Note Ring */}
          <div className="lg:col-span-4 relative flex items-center justify-center min-h-[360px]">
            <svg
              viewBox="0 0 420 420"
              className="seal-spin pointer-events-none absolute w-[340px] h-[340px] sm:w-[400px] sm:h-[400px]"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="noteRing"
                  d="M 210,210 m -175,0 a 175,175 0 1,1 350,0 a 175,175 0 1,1 -350,0"
                />
              </defs>
              <circle
                cx="210"
                cy="210"
                r="158"
                fill="none"
                stroke={product.color}
                strokeOpacity="0.28"
                strokeDasharray="3 8"
              />
              <text
                fill="#6e1a1e"
                fontSize="12"
                fontWeight="700"
                letterSpacing="5"
                fontFamily="var(--font-sans), Arial, sans-serif"
              >
                <textPath href="#noteRing">
                  {`${product.notes.join(" · ").toUpperCase()} · MEHAKVA · ${product.name.toUpperCase()} · `}
                </textPath>
              </text>
            </svg>

            <div className="relative z-10 h-60 w-60 rounded-2xl bg-white/85 p-3 shadow-md">
              <ProductImage
                src={product.image}
                alt={product.name}
                name={product.name}
                color={product.color}
              />
            </div>
          </div>

          {/* Right: Complete B2B Format & MOQ Matrix */}
          <div className="lg:col-span-4 rounded-3xl border border-[#2b1416]/12 bg-white p-6 shadow-sm">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#6e1a1e] mb-3">
              B2B Supply Formats
            </p>
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#2b1416]/10 text-[9px] font-bold uppercase tracking-[0.16em] text-[#2b1416]/50">
                <tr>
                  <th className="py-2">Format</th>
                  <th className="py-2">Pack Size</th>
                  <th className="py-2 text-right">B2B MOQ</th>
                </tr>
              </thead>
              <tbody>
                {B2B_FORMATS.map((f) => (
                  <tr key={f.name} className="border-b last:border-b-0 border-[#2b1416]/8">
                    <td className="py-2.5 font-semibold">{f.name}</td>
                    <td className="py-2.5 text-[#2b1416]/70">{f.size}</td>
                    <td className="py-2.5 text-right font-semibold text-[#6e1a1e]">{f.moq}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button
              onClick={() => openQuote(product.slug)}
              className="mt-5 w-full rounded-full bg-[#6e1a1e] py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#f6f0e9] hover:bg-[#b3261e] transition cursor-pointer"
            >
              Get Wholesale Quote
            </button>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          06 — CAMPAIGN GALLERY ARC (Screenshot 06)
         ══════════════════════════════════════════════════ */}
      <section className="overflow-hidden bg-[#f6f0e9] py-20 md:py-28 select-none">
        <div className="mx-auto max-w-7xl px-4 md:px-8 flex flex-wrap items-end justify-between gap-4 mb-10">
          <h2 className="leading-[0.86]">
            <span className="font-condensed text-[clamp(3rem,8vw,6rem)] uppercase text-[#6e1a1e]">
              BUILT{" "}
            </span>
            <span className="font-display italic text-[clamp(2.8rem,7vw,5.6rem)] text-[#b3261e]">
              for spaces
            </span>
          </h2>

          <div className="flex flex-wrap gap-1.5">
            {["ALL", "HOTELS", "LOUNGES", "ATELIER", "RESORTS", "SPAS", "OFFICES"].map((sec) => (
              <button
                key={sec}
                onClick={() => {
                  setSectorFilter(sec);
                  setGalOffset(0);
                }}
                className={`rounded-full border px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] transition cursor-pointer ${
                  sectorFilter === sec
                    ? "border-[#6e1a1e] bg-[#6e1a1e] text-[#f6f0e9]"
                    : "border-[#2b1416]/20 bg-white text-[#2b1416]"
                }`}
              >
                {sec}
              </button>
            ))}
          </div>
        </div>

        <div
          className="relative h-[400px] sm:h-[440px] w-full flex items-center justify-center cursor-grab active:cursor-grabbing"
          onPointerDown={(e) => {
            galDrag.current = { active: true, startX: e.clientX, startOff: galOffset };
          }}
          onPointerMove={(e) => {
            if (!galDrag.current.active) return;
            const dx = e.clientX - galDrag.current.startX;
            setGalOffset(
              Math.max(0, Math.min(filteredGallery.length - 1, galDrag.current.startOff - dx / 240))
            );
          }}
          onPointerUp={() => {
            galDrag.current.active = false;
            setGalOffset((p) => Math.max(0, Math.min(filteredGallery.length - 1, Math.round(p))));
          }}
          onPointerLeave={() => {
            galDrag.current.active = false;
            setGalOffset((p) => Math.max(0, Math.min(filteredGallery.length - 1, Math.round(p))));
          }}
        >
          {filteredGallery.map((g, idx) => {
            const d = idx - galOffset;
            const absD = Math.abs(d);
            return (
              <figure
                key={g.src}
                className="absolute w-[235px] sm:w-[265px] aspect-[3/4] overflow-hidden rounded-2xl shadow-xl transition-all duration-300 ease-out"
                style={{
                  transform: `perspective(1200px) translate3d(${d * 275}px, ${Math.pow(d, 2) * 14}px, ${-absD * 40}px) rotateY(${-d * 18}deg) scale(${Math.max(0.78, 1 - absD * 0.08)})`,
                  zIndex: 20 - Math.round(absD * 4),
                  opacity: absD > 2.6 ? 0 : Math.max(0.45, 1 - absD * 0.16),
                }}
              >
                <img src={g.src} alt={g.title} className="h-full w-full object-cover pointer-events-none" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2b1416]/85 via-[#2b1416]/30 to-transparent p-4 text-[#f6f0e9]">
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#c9a04e]">
                    {g.sector}
                  </span>
                  <p className="font-display italic text-xl">{g.title}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>

        <div className="mt-8 overflow-hidden">
          <p className="marquee-track whitespace-nowrap font-display italic text-base text-[#6e1a1e]">
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i} className="px-6">
                {BRAND.tagline} ✦ Hospitality ✦ Corporate Offices ✦ Cafés &amp; Lounges ✦ Wellness Spas ✦ Car Fleets ✦
              </span>
            ))}
          </p>
        </div>
      </section>
    </div>
  );
}
