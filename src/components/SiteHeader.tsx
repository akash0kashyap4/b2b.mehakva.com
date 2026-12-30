"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { BRAND } from "@/lib/products";
import { useCartStore } from "@/store/useCartStore";

export function MehakvaEmblem({
  className = "h-5 w-5",
  color = "#6e1a1e",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M23 11H41L45 17L38 23H26L19 17L23 11Z"
        stroke={color}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M42.5 24.5C47.8 27.6 51 33.4 51 40C51 50.5 42.5 59 32 59C21.5 59 13 50.5 13 40C13 33.4 16.2 27.6 21.5 24.5"
        stroke={color}
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        d="M32 29C28.5 36 27.5 44 31 51C34.5 46.5 36.5 40 34 33C34.5 31.5 33.5 30 32 29Z"
        fill={color}
      />
      <path d="M29 51C21.5 48 19.5 41 23 36.5C25.5 42 27.5 47 29 51Z" fill={color} />
      <path d="M34.5 51C42 48 44 41 40.5 36.5C38 42 36 47 34.5 51Z" fill={color} />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const openCart = useCartStore((s) => s.openCart);
  const count = useCartStore((s) => s.items.reduce((sum, i) => sum + i.qty, 0));

  const isHome = pathname === "/";
  const isShop = pathname.startsWith("/shop") || pathname.startsWith("/products");

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#2b1416]/10 bg-[#eee4da]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8 md:py-3.5">
        {/* Left: Segmented pill nav (ÉCORCE EN/FR style) */}
        <nav
          aria-label="Primary"
          className="flex items-center rounded-full border border-[#2b1416]/20 bg-[#f6f0e9]/90 p-0.5 text-[10px] font-bold uppercase tracking-[0.16em]"
        >
          <Link
            href="/"
            className={`rounded-full px-3 py-1.5 transition ${
              isHome
                ? "bg-[#6e1a1e] text-[#f6f0e9]"
                : "text-[#2b1416] hover:text-[#b3261e]"
            }`}
          >
            Home
          </Link>
          <Link
            href="/shop"
            className={`rounded-full px-3 py-1.5 transition ${
              isShop
                ? "bg-[#6e1a1e] text-[#f6f0e9]"
                : "text-[#2b1416] hover:text-[#b3261e]"
            }`}
          >
            Shop
          </Link>
        </nav>

        {/* Center: Brand Wordmark & Emblem */}
        <Link
          href="/"
          className="flex flex-col items-center text-center transition-opacity hover:opacity-80"
          aria-label="MEHAKVA Home"
        >
          <MehakvaEmblem className="h-4 w-4 md:h-5 md:w-5" color="#6e1a1e" />
          <span className="font-display text-sm md:text-[17px] font-semibold tracking-[0.26em] text-[#2b1416] leading-none mt-0.5">
            {BRAND.name}
          </span>
          <span className="hidden sm:inline font-display italic text-[10px] text-[#b3261e] leading-tight">
            {BRAND.tagline}
          </span>
        </Link>

        {/* Right: Story link + Oxblood Cart pill */}
        <div className="flex items-center gap-2 md:gap-3">
          <Link
            href="/#story"
            className="hidden sm:inline-flex rounded-full border border-[#2b1416]/20 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#2b1416] transition hover:border-[#6e1a1e] hover:text-[#6e1a1e]"
          >
            Story
          </Link>

          <button
            onClick={openCart}
            className="relative flex h-9 items-center gap-1.5 rounded-full bg-[#6e1a1e] px-3.5 text-[#f6f0e9] shadow-sm transition hover:bg-[#b3261e] cursor-pointer"
            aria-label={`Open cart (${count} items)`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="hidden md:inline text-[10px] font-bold uppercase tracking-[0.16em]">
              Cart
            </span>
            <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#c9a04e] px-1 text-[9px] font-extrabold text-[#2b1416]">
              {count}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
