import React from "react";
import Link from "next/link";
import { formatINR, getStartingPrice, type Product } from "@/lib/products";
import { ProductImage } from "./ProductImage";

interface ProductCardProps {
  product: Product;
}

/**
 * Fixed 1:1 plain clean product image (>= 60% of card area), object-contain,
 * subtle hover scale(1.05), scent name and price below.
 */
export function ProductCard({ product }: ProductCardProps) {
  const fromPrice = getStartingPrice(product);

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col rounded-2xl border border-[#2b1416]/10 bg-white overflow-hidden transition-shadow duration-300 hover:shadow-lg"
    >
      {/* Top 1:1 clean surface — dedicated >= 65% of card area to product */}
      <div
        className="relative aspect-square w-full overflow-hidden p-4 sm:p-5"
        style={{ backgroundColor: `${product.color}0f` }}
      >
        {/* Subtle scent hex indicator dot */}
        <span
          className="absolute right-3.5 top-3.5 z-10 h-2.5 w-2.5 rounded-full ring-2 ring-white/90"
          style={{ backgroundColor: product.color }}
          title={product.color}
        />

        <ProductImage
          src={product.image}
          alt={`${product.name} — MEHAKVA home fragrance collection`}
          name={product.name}
          color={product.color}
          className="transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      {/* Bottom: Scent name, notes, and starting price */}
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
          <span className="text-sm font-bold text-[#6e1a1e]">
            From {formatINR(fromPrice)}
          </span>
          <span
            className="text-[10px] font-bold uppercase tracking-[0.16em] transition-transform group-hover:translate-x-0.5"
            style={{ color: product.color }}
          >
            View →
          </span>
        </div>
      </div>
    </Link>
  );
}
