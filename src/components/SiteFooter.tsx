"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Copy, Globe, Mail } from "lucide-react";
import { BRAND } from "@/lib/products";

export function SiteFooter() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText(BRAND.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#2b1416] text-[#eee4da] pt-20 pb-8 px-4 md:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#eee4da]/15">
          {/* Left: Brand & tagline */}
          <div className="md:col-span-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#c9a04e]">
              {BRAND.category}
            </p>
            <h2 className="font-display italic text-3xl md:text-4xl text-[#f6f0e9] mt-2 leading-tight">
              {BRAND.tagline}
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#eee4da]/70">
              Nineteen signature home fragrances crafted across room sprays, diffuser oils, vaporizer oils, car hanging pods, and plug-in diffusers.
            </p>
          </div>

          {/* Middle: Quick Links */}
          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#c9a04e] mb-3">
              Explore
            </p>
            <div>
              <Link href="/" className="hover:text-[#c9a04e] transition">
                Home
              </Link>
            </div>
            <div>
              <Link href="/shop" className="hover:text-[#c9a04e] transition">
                All 19 B2B Scents
              </Link>
            </div>
            <div>
              <Link href="/#story" className="hover:text-[#c9a04e] transition">
                Brand &amp; Formats
              </Link>
            </div>
          </div>

          {/* Right: Contact */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#c9a04e] mb-3">
              Contact
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#eee4da]/25 px-4 py-2 text-xs font-semibold hover:border-[#c9a04e] hover:text-[#c9a04e] transition"
              >
                <Mail className="h-3.5 w-3.5" />
                {BRAND.email}
              </a>
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#6e1a1e] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#f6f0e9] hover:bg-[#b3261e] transition cursor-pointer"
              >
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <div>
              <a
                href={BRAND.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#eee4da]/85 hover:text-[#c9a04e] transition"
              >
                <Globe className="h-4 w-4 text-[#c9a04e]" />
                {BRAND.website}
              </a>
            </div>
          </div>
        </div>

        {/* Giant wordmark matching ÉCORCE footer */}
        <div className="pt-8">
          <p className="font-condensed text-[19vw] lg:text-[13rem] leading-[0.82] uppercase text-center tracking-tight text-[#eee4da]/95 select-none">
            {BRAND.name}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-[10px] uppercase tracking-[0.22em] text-[#eee4da]/50">
            <span>© {new Date().getFullYear()} {BRAND.name}</span>
            <span>{BRAND.tagline}</span>
            <span>{BRAND.website}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
