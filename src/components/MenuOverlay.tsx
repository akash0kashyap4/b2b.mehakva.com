"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, X } from "lucide-react";
import { BRAND, PRODUCTS } from "@/lib/products";
import { useB2BStore } from "@/store/useB2BStore";
import { MehakvaEmblem } from "./SiteHeader";

export function MenuOverlay() {
  const menuOpen = useB2BStore((s) => s.menuOpen);
  const setMenuOpen = useB2BStore((s) => s.setMenuOpen);
  const openQuote = useB2BStore((s) => s.openQuote);

  if (!menuOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] overflow-y-auto bg-[#2b1416] text-[#eee4da] p-6 md:p-12">
      <div className="mx-auto flex min-h-full max-w-7xl flex-col justify-between gap-10">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3"
          >
            <MehakvaEmblem className="h-6 w-6" color="#c9a04e" />
            <span className="font-display text-lg tracking-[0.26em]">{BRAND.name}</span>
            <span className="hidden sm:inline border-l border-[#eee4da]/20 pl-3 text-[10px] uppercase tracking-[0.22em] text-[#c9a04e]">
              {BRAND.tagline}
            </span>
          </Link>

          <button
            onClick={() => setMenuOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#eee4da]/25 hover:bg-[#eee4da] hover:text-[#2b1416] transition cursor-pointer"
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 19 Scents Directory + B2B Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#c9a04e] mb-4">
              All 19 Home Fragrance Scents
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2.5">
              {PRODUCTS.map((p, idx) => (
                <Link
                  key={p.slug}
                  href={`/products/${p.slug}`}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-center gap-2.5 border-b border-[#eee4da]/12 py-2 hover:border-[#c9a04e] transition"
                >
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: p.color }}
                  />
                  <span className="font-mono text-[10px] opacity-45">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-base group-hover:text-[#c9a04e] transition truncate">
                    {p.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-3xl border border-[#eee4da]/15 bg-[#eee4da]/[0.05] p-6 space-y-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#c9a04e]">
              B2B &amp; Wholesale
            </p>
            <h3 className="font-display text-2xl leading-snug">
              Request a{" "}
              <span className="italic text-[#c9a04e]">Discovery Kit</span> or Bulk Quote.
            </h3>
            <p className="text-xs leading-relaxed text-[#eee4da]/75">
              Available across Room Spray 200 ml, Mist Humidifier Oil 1 L, Diffuser Oil 100 ml / 1 L, Vaporizer Oil RTU, Car Hanging Pods 10 ml, and Plug In 45 ml.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => openQuote()}
                className="flex items-center gap-2 rounded-full bg-[#c9a04e] px-5 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#2b1416] hover:bg-[#e1ba68] transition cursor-pointer"
              >
                Request Quote
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <Link
                href="/shop"
                onClick={() => setMenuOpen(false)}
                className="rounded-full border border-[#eee4da]/30 px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] hover:bg-[#eee4da]/10 transition"
              >
                Browse Catalog
              </Link>
            </div>
            <a
              href={`mailto:${BRAND.email}`}
              className="inline-flex items-center gap-2 text-xs text-[#eee4da]/80 hover:text-[#c9a04e] pt-2"
            >
              <Mail className="h-3.5 w-3.5 text-[#c9a04e]" />
              {BRAND.email} · {BRAND.website}
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#eee4da]/12 pt-5 text-[10px] uppercase tracking-[0.22em] text-[#eee4da]/45">
          <span>{BRAND.name} — {BRAND.tagline}</span>
          <span>{BRAND.website}</span>
        </div>
      </div>
    </div>
  );
}
