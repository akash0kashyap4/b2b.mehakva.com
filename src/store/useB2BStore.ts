"use client";

import { create } from "zustand";

interface B2BState {
  sampleList: string[]; // scent slugs selected for sample kit / bulk quote
  quoteOpen: boolean;
  menuOpen: boolean;
  toggleSample: (slug: string) => void;
  selectAllSamples: (slugs: string[]) => void;
  openQuote: (slug?: string) => void;
  closeQuote: () => void;
  setMenuOpen: (open: boolean) => void;
}

export const useB2BStore = create<B2BState>((set, get) => ({
  sampleList: [],
  quoteOpen: false,
  menuOpen: false,

  toggleSample: (slug) =>
    set((s) => ({
      sampleList: s.sampleList.includes(slug)
        ? s.sampleList.filter((x) => x !== slug)
        : [...s.sampleList, slug],
    })),

  selectAllSamples: (slugs) => set({ sampleList: slugs }),

  openQuote: (slug) => {
    const cur = get().sampleList;
    const next = slug && !cur.includes(slug) ? [...cur, slug] : cur;
    set({ quoteOpen: true, menuOpen: false, sampleList: next });
  },

  closeQuote: () => set({ quoteOpen: false }),
  setMenuOpen: (open) => set({ menuOpen: open }),
}));
