"use client";

import { create } from "zustand";
import { PRODUCTS } from "@/data/products";

export type ActiveRouteMode = "home" | "product" | "catalog";

interface ShowcaseState {
  // Navigation & Transition
  routeMode: ActiveRouteMode;
  activeSlug: string;
  carouselIndex: number; // continuous offset 0..PRODUCTS.length-1
  targetCarouselIndex: number;
  isTransitioning: boolean;
  transitionTargetSlug: string | null;

  // Preloader
  preloaderDone: boolean;

  // Overlays / B2B Sample List
  menuOpen: boolean;
  quoteOpen: boolean;
  sampleList: string[]; // slugs requested for sample kit / quote
  quoteDefaultVariant: string | null;

  // Cursor pill
  cursorLabel: string | null;

  // Actions
  setRouteMode: (mode: ActiveRouteMode) => void;
  setActiveSlug: (slug: string) => void;
  setCarouselIndex: (idx: number) => void;
  setTargetCarouselIndex: (idx: number) => void;
  startProductTransition: (slug: string) => void;
  finishProductTransition: () => void;
  setPreloaderDone: (done: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  openQuote: (variantSlug?: string | null) => void;
  closeQuote: () => void;
  toggleSampleItem: (slug: string) => void;
  addAllSamples: () => void;
  setCursorLabel: (label: string | null) => void;
}

export const useShowcaseStore = create<ShowcaseState>((set, get) => ({
  routeMode: "home",
  activeSlug: PRODUCTS[0].slug,
  carouselIndex: 0,
  targetCarouselIndex: 0,
  isTransitioning: false,
  transitionTargetSlug: null,

  preloaderDone: false,

  menuOpen: false,
  quoteOpen: false,
  sampleList: [],
  quoteDefaultVariant: null,

  cursorLabel: null,

  setRouteMode: (mode) => set({ routeMode: mode }),
  setActiveSlug: (slug) => {
    const idx = PRODUCTS.findIndex((p) => p.slug === slug);
    set({
      activeSlug: slug,
      ...(idx >= 0 ? { carouselIndex: idx, targetCarouselIndex: idx } : {}),
    });
  },
  setCarouselIndex: (idx) => set({ carouselIndex: idx }),
  setTargetCarouselIndex: (idx) => set({ targetCarouselIndex: idx }),
  startProductTransition: (slug) =>
    set({ isTransitioning: true, transitionTargetSlug: slug, activeSlug: slug }),
  finishProductTransition: () =>
    set({ isTransitioning: false, transitionTargetSlug: null }),
  setPreloaderDone: (done) => set({ preloaderDone: done }),
  setMenuOpen: (open) => set({ menuOpen: open }),
  openQuote: (variantSlug) => {
    const current = get().sampleList;
    const nextList =
      variantSlug && variantSlug !== "all" && !current.includes(variantSlug)
        ? [...current, variantSlug]
        : current;
    set({
      quoteOpen: true,
      menuOpen: false,
      quoteDefaultVariant: variantSlug ?? null,
      sampleList: nextList,
    });
  },
  closeQuote: () => set({ quoteOpen: false }),
  toggleSampleItem: (slug) =>
    set((s) => ({
      sampleList: s.sampleList.includes(slug)
        ? s.sampleList.filter((item) => item !== slug)
        : [...s.sampleList, slug],
    })),
  addAllSamples: () => set({ sampleList: PRODUCTS.map((p) => p.slug) }),
  setCursorLabel: (label) => set({ cursorLabel: label }),
}));
