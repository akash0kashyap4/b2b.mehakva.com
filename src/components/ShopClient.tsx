"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PackageCheck, Search } from "lucide-react";
import { ALL_NOTES, PRODUCTS } from "@/lib/products";
import { useB2BStore } from "@/store/useB2BStore";
import { ProductCard } from "./ProductCard";

export function ShopClient() {
  const searchParams = useSearchParams();
  const initialNote = searchParams.get("note") || "all";
  const openQuote = useB2BStore((s) => s.openQuote);

  const [activeNote, setActiveNote] = useState(initialNote.toLowerCase());
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesNote =
        activeNote === "all" || p.notes.some((n) => n.toLowerCase() === activeNote);
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.notes.some((n) => n.toLowerCase().includes(q)) ||
        p.description.toLowerCase().includes(q);
      return matchesNote && matchesQuery;
    });
  }, [activeNote, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-28 pb-16 md:px-8 md:pt-32">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-[#2b1416]/12 pb-8">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#6e1a1e]">
            B2B Fragrance Directory · {PRODUCTS.length} Scents
          </p>
          <h1 className="mt-2 leading-[0.88]">
            <span className="font-condensed text-[clamp(3.2rem,8vw,6rem)] uppercase text-[#6e1a1e]">
              ALL{" "}
            </span>
            <span className="font-display italic text-[clamp(2.8rem,7vw,5.4rem)] text-[#b3261e]">
              nineteen
            </span>
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="relative block w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2b1416]/45" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search scent or mood..."
              className="w-full rounded-full border border-[#2b1416]/20 bg-[#f6f0e9] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#6e1a1e]"
            />
          </label>
          <button
            onClick={() => openQuote()}
            className="inline-flex items-center gap-2 rounded-full bg-[#6e1a1e] px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#f6f0e9] hover:bg-[#b3261e] transition cursor-pointer"
          >
            <PackageCheck className="h-3.5 w-3.5" />
            Request Sample Kit
          </button>
        </div>
      </div>

      {/* Mood / Note Filter Pills */}
      <div className="mt-7 flex flex-wrap items-center gap-2">
        <button
          onClick={() => setActiveNote("all")}
          className={`rounded-full border px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] transition cursor-pointer ${
            activeNote === "all"
              ? "border-[#6e1a1e] bg-[#6e1a1e] text-[#f6f0e9]"
              : "border-[#2b1416]/18 bg-[#f6f0e9] text-[#2b1416] hover:border-[#6e1a1e]"
          }`}
        >
          All ({PRODUCTS.length})
        </button>

        {ALL_NOTES.map((note) => {
          const active = activeNote === note.toLowerCase();
          return (
            <button
              key={note}
              onClick={() => setActiveNote(note.toLowerCase())}
              className={`rounded-full border px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] transition cursor-pointer ${
                active
                  ? "border-[#6e1a1e] bg-[#6e1a1e] text-[#f6f0e9]"
                  : "border-[#2b1416]/18 bg-[#f6f0e9] text-[#2b1416] hover:border-[#6e1a1e]"
              }`}
            >
              {note}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-display text-2xl text-[#2b1416]/75">
            No scents matched &ldquo;{query || activeNote}&rdquo;.
          </p>
          <button
            onClick={() => {
              setActiveNote("all");
              setQuery("");
            }}
            className="mt-4 rounded-full border border-[#6e1a1e] px-5 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#6e1a1e] hover:bg-[#6e1a1e] hover:text-[#f6f0e9] transition cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
