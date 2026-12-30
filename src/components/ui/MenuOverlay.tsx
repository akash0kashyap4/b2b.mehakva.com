"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, FileText, Mail, Phone, X } from "lucide-react";
import { BRAND, PRODUCTS } from "@/data/products";
import { useShowcaseStore } from "@/store/useShowcaseStore";
import { MehakvaEmblem } from "./Header";

interface MenuOverlayProps {
  onSelectProduct: (slug: string) => void;
  onGoHome: () => void;
}

export function MenuOverlay({ onSelectProduct, onGoHome }: MenuOverlayProps) {
  const menuOpen = useShowcaseStore((s) => s.menuOpen);
  const setMenuOpen = useShowcaseStore((s) => s.setMenuOpen);
  const openQuote = useShowcaseStore((s) => s.openQuote);

  if (!menuOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#22140d] text-[#faf5f0] p-6 md:p-12 overflow-y-auto">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => {
            setMenuOpen(false);
            onGoHome();
          }}
          className="flex items-center gap-3 cursor-pointer"
        >
          <MehakvaEmblem className="h-6 w-6" color="#e2be52" />
          <span className="font-display text-lg tracking-[0.26em]">{BRAND.name}</span>
          <span className="hidden sm:inline text-[10px] uppercase tracking-[0.22em] text-[#e2be52]/80 border-l border-[#faf5f0]/20 pl-3">
            B2B Air Freshener Showcase
          </span>
        </button>

        <button
          onClick={() => setMenuOpen(false)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#faf5f0]/25 hover:bg-[#faf5f0] hover:text-[#22140d] transition cursor-pointer"
          aria-label="Close Menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Navigation */}
      <div className="my-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-7 flex flex-col gap-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#e2be52] mb-2">
            Signature 300ML Air Fresheners
          </p>
          {PRODUCTS.map((p) => (
            <button
              key={p.slug}
              onClick={() => {
                setMenuOpen(false);
                onSelectProduct(p.slug);
              }}
              className="group flex items-baseline justify-between border-b border-[#faf5f0]/12 py-3 text-left transition hover:border-[#e2be52]/60 cursor-pointer"
            >
              <div className="flex items-baseline gap-4 md:gap-6">
                <span className="text-[11px] font-mono text-[#faf5f0]/45">
                  0{p.index}
                </span>
                <span className="font-condensed text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight leading-none group-hover:translate-x-2 transition-transform">
                  {p.titleLine1}{" "}
                  <span
                    className="font-display italic font-normal lowercase tracking-normal"
                    style={{ color: p.mood.labelTint }}
                  >
                    {p.titleLine2}
                  </span>
                </span>
              </div>
              <span className="hidden md:inline text-[10px] uppercase tracking-[0.2em] text-[#faf5f0]/50">
                {p.family}
              </span>
            </button>
          ))}
        </div>

        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="rounded-3xl border border-[#faf5f0]/15 bg-[#faf5f0]/[0.04] p-6 md:p-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#e2be52] mb-3">
              Wholesale &amp; Sample Supply
            </p>
            <h3 className="font-display text-2xl md:text-3xl leading-snug mb-3">
              Evaluate all 4 scents in your <span className="italic text-[#e2be52]">space</span> first.
            </h3>
            <p className="text-sm text-[#faf5f0]/70 leading-relaxed mb-6">
              Request our 4×300ML B2B Discovery Kit, wholesale carton quote, or custom private-label discussion for hotels, offices, cafés, spas, and fleets.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => openQuote("all")}
                className="flex items-center gap-2 rounded-full bg-[#e2be52] px-5 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#22140d] hover:bg-[#f2d679] transition cursor-pointer"
              >
                Request Sample / Quote
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <Link
                href="/catalog"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-full border border-[#faf5f0]/30 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] hover:bg-[#faf5f0]/10 transition"
              >
                <FileText className="h-3.5 w-3.5" />
                B2B Line Sheet
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#faf5f0]/80">
            <a
              href={`mailto:${BRAND.email}`}
              className="flex items-center gap-2.5 hover:text-[#e2be52] transition"
            >
              <Mail className="h-4 w-4 text-[#e2be52]" />
              {BRAND.email}
            </a>
            <a
              href={`https://wa.me/${BRAND.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 hover:text-[#e2be52] transition"
            >
              <Phone className="h-4 w-4 text-[#e2be52]" />
              {BRAND.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Footer Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#faf5f0]/12 pt-6 text-[10px] uppercase tracking-[0.22em] text-[#faf5f0]/45">
        <span>{BRAND.domain} — {BRAND.origin}</span>
        <div className="flex items-center gap-6">
          {BRAND.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#e2be52] transition"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
