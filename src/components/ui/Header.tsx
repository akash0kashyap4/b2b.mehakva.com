"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, PackageCheck } from "lucide-react";
import { BRAND } from "@/data/products";
import { useShowcaseStore } from "@/store/useShowcaseStore";

interface HeaderProps {
  onGoHome?: () => void;
  inkColor?: string;
  accentColor?: string;
}

export function MehakvaEmblem({ className = "w-5 h-5", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* Diamond crown */}
      <path
        d="M23 11H41L45 17L38 23H26L19 17L23 11Z"
        stroke={color}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Open ring */}
      <path
        d="M42.5 24.5C47.8 27.6 51 33.4 51 40C51 50.5 42.5 59 32 59C21.5 59 13 50.5 13 40C13 33.4 16.2 27.6 21.5 24.5"
        stroke={color}
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      {/* Inner botanical flame */}
      <path
        d="M32 29C28.5 36 27.5 44 31 51C34.5 46.5 36.5 40 34 33C34.5 31.5 33.5 30 32 29Z"
        fill={color}
      />
      <path
        d="M29 51C21.5 48 19.5 41 23 36.5C25.5 42 27.5 47 29 51Z"
        fill={color}
      />
      <path
        d="M34.5 51C42 48 44 41 40.5 36.5C38 42 36 47 34.5 51Z"
        fill={color}
      />
    </svg>
  );
}

export function Header({
  onGoHome,
  inkColor = "#26150e",
  accentColor = "#9e4b1c",
}: HeaderProps) {
  const routeMode = useShowcaseStore((s) => s.routeMode);
  const sampleList = useShowcaseStore((s) => s.sampleList);
  const setMenuOpen = useShowcaseStore((s) => s.setMenuOpen);
  const openQuote = useShowcaseStore((s) => s.openQuote);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 py-4 md:px-9 md:py-5 pointer-events-none">
      {/* Left: B2B Pill or Back button */}
      <div className="pointer-events-auto flex items-center gap-2">
        {routeMode === "product" && onGoHome ? (
          <button
            onClick={onGoHome}
            className="group flex items-center gap-2 rounded-full border px-3.5 py-2 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.18em] backdrop-blur-md transition hover:scale-[1.03] cursor-pointer"
            style={{
              borderColor: `${inkColor}33`,
              backgroundColor: "rgba(250, 245, 240, 0.72)",
              color: inkColor,
            }}
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Collection</span>
          </button>
        ) : (
          <div
            className="flex items-center rounded-full border p-0.5 text-[10px] font-bold uppercase tracking-[0.16em] backdrop-blur-md"
            style={{
              borderColor: `${inkColor}2c`,
              backgroundColor: "rgba(250, 245, 240, 0.65)",
            }}
          >
            <span
              className="rounded-full px-2.5 py-1 text-[#faf5f0]"
              style={{ backgroundColor: accentColor }}
            >
              B2B
            </span>
            <Link
              href="/catalog"
              className="px-2.5 py-1 transition-opacity hover:opacity-70"
              style={{ color: inkColor }}
            >
              SPEC
            </Link>
          </div>
        )}
      </div>

      {/* Center: Brand Wordmark & Emblem with subtle frosted backing for contrast on all sections */}
      <button
        onClick={onGoHome}
        className="pointer-events-auto flex flex-col items-center rounded-2xl border border-[#26150e]/10 bg-[#faf5f0]/80 px-4 py-1.5 backdrop-blur-md shadow-sm cursor-pointer transition hover:bg-[#faf5f0]"
        aria-label="MEHAKVA Home"
      >
        <MehakvaEmblem className="h-4 w-4 mb-0.5" color={accentColor} />
        <span
          className="font-display text-[14px] md:text-[16px] font-semibold tracking-[0.26em] leading-none"
          style={{ color: inkColor }}
        >
          {BRAND.name}
        </span>
        <span
          className="font-display italic text-[10px] leading-tight mt-0.5"
          style={{ color: accentColor }}
        >
          {BRAND.subline}
        </span>
      </button>

      {/* Right: Menu + Sample Box trigger (No E-commerce Cart!) */}
      <div className="pointer-events-auto flex items-center gap-2">
        <button
          onClick={() => setMenuOpen(true)}
          className="rounded-full border px-4 py-2 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] backdrop-blur-md transition hover:scale-[1.03] cursor-pointer"
          style={{
            borderColor: `${inkColor}33`,
            backgroundColor: "rgba(250, 245, 240, 0.72)",
            color: inkColor,
          }}
        >
          Menu
        </button>

        <button
          onClick={() => openQuote(null)}
          className="relative flex h-9 md:h-10 items-center gap-1.5 rounded-full px-3 md:px-3.5 text-[#faf5f0] shadow-md transition hover:scale-[1.04] cursor-pointer"
          style={{ backgroundColor: accentColor }}
          title="Request B2B Sample Kit / Bulk Quote"
          aria-label="Request B2B Sample Kit or Quote"
        >
          <PackageCheck className="h-3.5 w-3.5 md:h-4 md:w-4" />
          <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-[0.16em]">
            Quote
          </span>
          <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#26150e] px-1 text-[9px] font-bold text-[#faf5f0]">
            {sampleList.length}
          </span>
        </button>
      </div>
    </header>
  );
}
