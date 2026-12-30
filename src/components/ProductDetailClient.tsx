"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { formatINR, type Product } from "@/lib/products";
import { useCartStore } from "@/store/useCartStore";
import { ProductImage } from "./ProductImage";
import { ProductCard } from "./ProductCard";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export function ProductDetailClient({
  product,
  related,
}: ProductDetailClientProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const selected = product.sizes[selectedIdx] ?? product.sizes[0];

  const handleAdd = () => {
    addItem(
      {
        slug: product.slug,
        name: product.name,
        color: product.color,
        image: product.image,
        type: selected.type,
        size: selected.size,
        price: selected.price,
      },
      qty
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-14">
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 rounded-full border border-[#2b1416]/20 bg-[#f6f0e9] px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#2b1416] hover:border-[#6e1a1e] hover:text-[#6e1a1e] transition"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Shop
      </Link>

      {/* Main Split: >= 60% visual focus on large plain product image */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Large 1:1 clean product container */}
        <div
          className="lg:col-span-7 aspect-square w-full rounded-3xl border border-[#2b1416]/10 p-6 sm:p-10 md:p-12 shadow-sm"
          style={{ backgroundColor: `${product.color}10` }}
        >
          <ProductImage
            src={product.image}
            alt={`${product.name} — MEHAKVA ${selected.type} (${selected.size})`}
            name={product.name}
            color={product.color}
            priority
          />
        </div>

        {/* Info + Size Table + Add to Cart */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="flex items-center gap-2.5">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: product.color }}
              />
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#6e1a1e]">
                MEHAKVA · {product.color}
              </span>
            </div>

            <h1 className="mt-2 leading-[0.92]">
              <span className="font-condensed text-5xl sm:text-6xl uppercase text-[#2b1416]">
                {product.name.split(" ")[0]}{" "}
              </span>
              <span
                className="font-display italic text-4xl sm:text-5xl"
                style={{ color: product.color }}
              >
                {product.name.split(" ").slice(1).join(" ")}
              </span>
            </h1>

            {/* Mood / Notes chips */}
            <div className="mt-4 flex flex-wrap gap-2">
              {product.notes.map((n) => (
                <Link
                  key={n}
                  href={`/shop?note=${encodeURIComponent(n)}`}
                  className="rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] bg-white/80 hover:opacity-75 transition"
                  style={{ borderColor: `${product.color}55`, color: product.color }}
                >
                  {n}
                </Link>
              ))}
            </div>

            <p className="mt-4 text-sm md:text-base leading-relaxed text-[#2b1416]/80">
              {product.description}
            </p>
          </div>

          {/* Interactive Size Table */}
          <div className="overflow-hidden rounded-2xl border border-[#2b1416]/12 bg-white">
            <div className="border-b border-[#2b1416]/10 bg-[#f6f0e9] px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#6e1a1e]">
              Available Formats &amp; Sizes
            </div>
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#2b1416]/8 text-[10px] font-bold uppercase tracking-[0.16em] text-[#2b1416]/50">
                <tr>
                  <th className="px-4 py-2.5">Format</th>
                  <th className="px-4 py-2.5">Size</th>
                  <th className="px-4 py-2.5 text-right">Price</th>
                </tr>
              </thead>
              <tbody>
                {product.sizes.map((s, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <tr
                      key={`${s.type}-${s.size}`}
                      onClick={() => setSelectedIdx(idx)}
                      className="cursor-pointer border-b last:border-b-0 border-[#2b1416]/8 transition-colors"
                      style={{
                        backgroundColor: active ? `${product.color}14` : undefined,
                      }}
                    >
                      <td className="px-4 py-2.5 font-semibold text-[#2b1416]">
                        <span className="inline-flex items-center gap-2">
                          <span
                            className="h-2.5 w-2.5 rounded-full border"
                            style={{
                              borderColor: active ? product.color : "#2b141655",
                              backgroundColor: active ? product.color : "transparent",
                            }}
                          />
                          {s.type}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-[#2b1416]/75">{s.size}</td>
                      <td className="px-4 py-2.5 text-right font-bold text-[#6e1a1e]">
                        {formatINR(s.price)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Qty + Add to Cart */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-[#2b1416]/20 bg-white px-2 py-1">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="p-2 hover:text-[#b3261e] cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-8 text-center text-sm font-bold">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="p-2 hover:text-[#b3261e] cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              onClick={handleAdd}
              className="flex flex-1 min-w-[200px] items-center justify-center gap-2 rounded-full bg-[#6e1a1e] px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#f6f0e9] shadow-md transition hover:bg-[#b3261e] cursor-pointer"
            >
              {added ? (
                <>
                  <Check className="h-4 w-4" />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  Add to Cart · {formatINR(selected.price * qty)}
                </>
              )}
            </button>
          </div>

          <p className="text-[11px] text-[#2b1416]/55">
            Selected: <strong>{selected.type} ({selected.size})</strong>. All bottles shown in the collection are sold individually per selected format.
          </p>
        </div>
      </div>

      {/* Other Scents */}
      <section className="mt-20 border-t border-[#2b1416]/12 pt-14">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="leading-[0.9]">
            <span className="font-condensed text-4xl sm:text-5xl uppercase text-[#6e1a1e]">
              OTHER{" "}
            </span>
            <span className="font-display italic text-4xl sm:text-5xl text-[#b3261e]">
              scents
            </span>
          </h2>
          <Link
            href="/shop"
            className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6e1a1e] underline underline-offset-4 hover:text-[#b3261e]"
          >
            View all 19 →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
