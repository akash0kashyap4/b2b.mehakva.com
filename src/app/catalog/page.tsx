"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Mail, MessageCircle, Printer } from "lucide-react";
import { B2B_PACKS, BRAND, PRODUCTS } from "@/data/products";
import { MehakvaEmblem } from "@/components/ui/Header";

export default function CatalogPage() {
  const waUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    "Hello MEHAKVA B2B Team, I reviewed your B2B Line Sheet and would like a wholesale quote / sample kit."
  )}`;

  return (
    <div className="min-h-screen bg-[#faf5f0] text-[#26150e] px-5 py-8 md:px-12 md:py-12">
      {/* Top Action Bar (hidden when printing PDF) */}
      <div className="no-print mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#26150e]/12">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-full border border-[#26150e]/20 bg-white/70 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] hover:bg-[#26150e] hover:text-[#faf5f0] transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to 3D Showcase
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 rounded-full bg-[#26150e] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#faf5f0] hover:bg-[#9e4b1c] transition cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            Save / Print PDF
          </button>
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full bg-[#1a7f4b] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white hover:bg-[#15693d] transition"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp Quote
          </a>
        </div>
      </div>

      {/* Printable B2B Line Sheet Header */}
      <div className="mx-auto max-w-6xl mt-8">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8 border-b-2 border-[#26150e]">
          <div className="flex items-center gap-4">
            <MehakvaEmblem className="h-12 w-12" color="#9e4b1c" />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#9e4b1c]">
                B2B Product Line Sheet · {BRAND.origin}
              </p>
              <h1 className="font-display text-4xl md:text-5xl tracking-[0.06em] leading-none mt-1">
                {BRAND.name} <span className="italic text-[#9e4b1c]">Air Care</span>
              </h1>
            </div>
          </div>

          <div className="text-sm text-[#4e3426] sm:text-right">
            <p className="font-bold">{BRAND.domain}</p>
            <p>{BRAND.email} · {BRAND.phone}</p>
            <p className="text-xs opacity-75 mt-0.5">
              300ML Aerosol-Free Commercial Room &amp; Air Fresheners
            </p>
          </div>
        </div>

        {/* Standards Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-b border-[#26150e]/12">
          {BRAND.standards.map((st) => (
            <div key={st.label}>
              <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#9e4b1c]">
                {st.label}
              </p>
              <p className="text-sm font-bold mt-1">{st.value}</p>
            </div>
          ))}
        </div>

        {/* 4 Core Variants */}
        <h2 className="font-display text-2xl md:text-3xl mt-10 mb-6">
          Signature 300ML <span className="italic text-[#9e4b1c]">Air Freshener Line</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRODUCTS.map((p) => (
            <div
              key={p.slug}
              className="print-break-inside rounded-2xl border border-[#26150e]/12 bg-white p-5 flex gap-5 shadow-sm"
            >
              <div
                className="w-28 sm:w-32 shrink-0 self-start rounded-xl border border-[#26150e]/8 bg-white flex items-center justify-center p-1.5 aspect-square"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#7a6052] whitespace-nowrap">
                    {p.sku}
                  </span>
                  <span
                    className="rounded-full px-2 py-0.5 text-[8.5px] font-bold uppercase tracking-[0.12em] text-white whitespace-nowrap"
                    style={{ backgroundColor: p.mood.seal }}
                  >
                    {p.family}
                  </span>
                </div>

                <h3 className="font-display text-2xl mt-1 leading-tight">
                  {p.name}
                </h3>
                <p className="text-xs text-[#543a2b] leading-relaxed mt-1.5">
                  {p.summary}
                </p>

                <div className="mt-3 pt-3 border-t border-[#26150e]/10 text-[11px] space-y-1">
                  <p>
                    <strong className="uppercase text-[9px] tracking-[0.14em] text-[#9e4b1c]">Top:</strong>{" "}
                    {p.notes.top.join(", ")}
                  </p>
                  <p>
                    <strong className="uppercase text-[9px] tracking-[0.14em] text-[#9e4b1c]">Heart:</strong>{" "}
                    {p.notes.heart.join(", ")}
                  </p>
                  <p>
                    <strong className="uppercase text-[9px] tracking-[0.14em] text-[#9e4b1c]">Base:</strong>{" "}
                    {p.notes.base.join(", ")}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.idealSpaces.map((sp) => (
                    <span
                      key={sp}
                      className="rounded-md bg-[#faf5f0] border border-[#26150e]/10 px-2 py-0.5 text-[9px] font-semibold"
                    >
                      {sp}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* B2B Ordering Packs */}
        <h2 className="font-display text-2xl md:text-3xl mt-12 mb-6">
          B2B Packs &amp; <span className="italic text-[#9e4b1c]">Ordering Options</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {B2B_PACKS.map((pk) => (
            <div
              key={pk.id}
              className="print-break-inside rounded-2xl border border-[#26150e]/12 p-6"
              style={{ backgroundColor: pk.bg }}
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.22em]" style={{ color: pk.accent }}>
                {pk.code} · {pk.meta}
              </p>
              <h3 className="font-display text-2xl mt-1">{pk.title}</h3>
              <p className="text-xs font-semibold opacity-70 mb-2">{pk.subtitle}</p>
              <p className="text-xs leading-relaxed text-[#452e22] mb-4">{pk.description}</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs font-medium">
                {pk.includes.map((inc) => (
                  <li key={inc}>• {inc}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Supply Terms Table */}
        <div className="print-break-inside mt-10 rounded-2xl border border-[#26150e]/12 bg-white p-6">
          <h3 className="font-display text-xl mb-4">Standard Commercial Terms (Editable Defaults)</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 text-sm">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#9e4b1c]">Minimum Order (MOQ)</p>
              <p className="font-semibold mt-0.5">{PRODUCTS[0].b2b.moq}</p>
            </div>
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#9e4b1c]">Master Carton</p>
              <p className="font-semibold mt-0.5">{PRODUCTS[0].b2b.cartonSize}</p>
            </div>
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#9e4b1c]">Shelf Life</p>
              <p className="font-semibold mt-0.5">{PRODUCTS[0].b2b.shelfLife}</p>
            </div>
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#9e4b1c]">Lead Time</p>
              <p className="font-semibold mt-0.5">{PRODUCTS[0].b2b.leadTime}</p>
            </div>
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#9e4b1c]">Private Label</p>
              <p className="font-semibold mt-0.5">{PRODUCTS[0].b2b.privateLabel}</p>
            </div>
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#9e4b1c]">Propellant</p>
              <p className="font-semibold mt-0.5">Aerosol-Free Manual Trigger</p>
            </div>
          </div>
          <p className="mt-4 text-[10px] opacity-55">{BRAND.disclaimer}</p>
        </div>

        {/* Footer Contact */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#26150e]/15 pt-6 text-xs text-[#573d2e]">
          <span>© {new Date().getFullYear()} {BRAND.name} Air Care · Retail: {BRAND.retailDomain}</span>
          <a href={`mailto:${BRAND.email}`} className="flex items-center gap-1.5 font-semibold hover:text-[#9e4b1c]">
            <Mail className="h-3.5 w-3.5" />
            {BRAND.email} · {BRAND.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
