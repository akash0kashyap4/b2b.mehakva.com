"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { BRAND, formatINR } from "@/lib/products";
import { cartItemKey, useCartStore } from "@/store/useCartStore";
import { ProductImage } from "./ProductImage";

export function CartDrawer() {
  const open = useCartStore((s) => s.open);
  const items = useCartStore((s) => s.items);
  const closeCart = useCartStore((s) => s.closeCart);
  const updateQty = useCartStore((s) => s.updateQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);
  const [checkedOut, setCheckedOut] = useState(false);

  if (!open) return null;

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div
      className="fixed inset-0 z-[80] flex justify-end bg-[#2b1416]/55 backdrop-blur-sm"
      onClick={() => {
        setCheckedOut(false);
        closeCart();
      }}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col bg-[#f6f0e9] text-[#2b1416] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        aria-label="Shopping Cart"
      >
        <div className="flex items-center justify-between border-b border-[#2b1416]/12 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-[#6e1a1e]" />
            <h2 className="font-display text-xl">
              Your <span className="italic text-[#b3261e]">Cart</span>
            </h2>
          </div>
          <button
            onClick={() => {
              setCheckedOut(false);
              closeCart();
            }}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#2b1416]/15 hover:bg-[#6e1a1e] hover:text-[#f6f0e9] transition cursor-pointer"
            aria-label="Close cart"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {checkedOut ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display italic text-2xl text-[#6e1a1e]">
                Order request noted
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#2b1416]/70 leading-relaxed">
                This showcase cart is a preview. Write to{" "}
                <a href={`mailto:${BRAND.email}`} className="font-semibold underline text-[#6e1a1e]">
                  {BRAND.email}
                </a>{" "}
                to complete your order.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-xl text-[#2b1416]/80">
                Your cart is empty.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="mt-5 rounded-full bg-[#6e1a1e] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f6f0e9] hover:bg-[#b3261e] transition"
              >
                Explore 19 Scents
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => {
                const key = cartItemKey(item);
                return (
                  <li
                    key={key}
                    className="flex gap-3.5 rounded-2xl border border-[#2b1416]/10 bg-white p-3"
                  >
                    <div
                      className="h-20 w-20 shrink-0 rounded-xl p-1"
                      style={{ backgroundColor: `${item.color}14` }}
                    >
                      <ProductImage
                        src={item.image}
                        alt={`${item.name} ${item.type}`}
                        name={item.name}
                        color={item.color}
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-display text-base leading-tight truncate">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-[#2b1416]/65 mt-0.5">
                            {item.type} · {item.size}
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(key)}
                          className="text-[#2b1416]/40 hover:text-[#b3261e] transition cursor-pointer"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-[#2b1416]/15">
                          <button
                            onClick={() => updateQty(key, -1)}
                            className="p-1.5 hover:text-[#b3261e] cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-6 text-center text-xs font-bold">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => updateQty(key, 1)}
                            className="p-1.5 hover:text-[#b3261e] cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="text-sm font-bold text-[#2b1416]">
                          {formatINR(item.price * item.qty)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && !checkedOut ? (
          <div className="border-t border-[#2b1416]/12 bg-[#eee4da] px-6 py-5 space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#2b1416]/70">
                Subtotal
              </span>
              <span className="font-display text-2xl font-semibold">
                {formatINR(subtotal)}
              </span>
            </div>
            <button
              onClick={() => {
                setCheckedOut(true);
                clearCart();
              }}
              className="w-full rounded-full bg-[#6e1a1e] py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#f6f0e9] transition hover:bg-[#b3261e] cursor-pointer"
            >
              Checkout (Demo)
            </button>
            <p className="text-center text-[10px] text-[#2b1416]/55">
              Showcase preview — no live payment processed.
            </p>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
