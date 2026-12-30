"use client";

import { create } from "zustand";

export interface CartItem {
  slug: string;
  name: string;
  color: string;
  image: string;
  type: string;
  size: string;
  price: number;
  qty: number;
}

interface CartState {
  items: CartItem[];
  open: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "qty">, qty?: number) => void;
  updateQty: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

export function cartItemKey(item: Pick<CartItem, "slug" | "type" | "size">) {
  return `${item.slug}__${item.type}__${item.size}`;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  open: false,
  openCart: () => set({ open: true }),
  closeCart: () => set({ open: false }),
  addItem: (item, qty = 1) =>
    set((state) => {
      const key = cartItemKey(item);
      const exists = state.items.find((i) => cartItemKey(i) === key);
      if (exists) {
        return {
          open: true,
          items: state.items.map((i) =>
            cartItemKey(i) === key ? { ...i, qty: i.qty + qty } : i
          ),
        };
      }
      return { open: true, items: [...state.items, { ...item, qty }] };
    }),
  updateQty: (key, delta) =>
    set((state) => ({
      items: state.items
        .map((i) => (cartItemKey(i) === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0),
    })),
  removeItem: (key) =>
    set((state) => ({
      items: state.items.filter((i) => cartItemKey(i) !== key),
    })),
  clearCart: () => set({ items: [] }),
}));
