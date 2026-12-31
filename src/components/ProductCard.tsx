import React from "react";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { ProductImage } from "./ProductImage";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col rounded-2xl border border-[#2b1416]/10 bg-white overflow-hidden transition-shadow duration-300 hover:shadow-lg"
    >
      {/* 1:1 clean surface — dedicated >= 65% of card area to product */}
      <div
        className="relative aspect-square w-full overflow-hidden p-4 sm:p-5"
        style={{ backgroundColor: `${product.color}0f` }}
      >
        <span
          className="absolute right-3.5 top-3.5 z-10 h-2.5 w-2.5 rounded-full ring-2 ring-white/90"
          style={{ backgroundColor: product.color }}
          title={product.color}
        />

        <ProductImage
          src={product.image}
          alt={`${product.name} — MEHAKVA B2B fragrance collection`}
          name={product.name}
          color={product.color}
          className="transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      {/* Bottom: Scent name, mood notes, and B2B format summary */}
      <div className="flex flex-1 flex-col justify-between gap-2 border-t border-[#2b1416]/8 bg-white px-4 py-4">
        <div>
          <h3 className="font-display text-lg md:text-xl leading-snug text-[#2b1416] group-hover:text-[#6e1a1e] transition-colors">
            {product.name}
          </h3>
          <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#2b1416]/55 truncate">
            {product.notes.join(" · ")}
          </p>
        </div>

        <div className="flex items-baseline justify-between pt-1">
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6e1a1e]">
            6 B2B Formats · Bulk
          </span>
          <span
            className="text-[10px] font-bold uppercase tracking-[0.16em] transition-transform group-hover:translate-x-0.5"
            style={{ color: product.color }}
          >
            Inspect →
          </span>
        </div>
      </div>
    </Link>
  );
}
