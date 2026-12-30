"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import { getProductBySlug } from "@/data/products";
import { useShowcaseStore } from "@/store/useShowcaseStore";
import { Header } from "./ui/Header";
import { Preloader } from "./ui/Preloader";
import { HomeCarousel } from "./ui/HomeCarousel";
import { ProductShowcase } from "./ui/ProductShowcase";
import { MenuOverlay } from "./ui/MenuOverlay";
import { QuoteModal } from "./ui/QuoteModal";
import { CursorPill } from "./ui/CursorPill";

const PersistentScene = dynamic(
  () => import("./canvas/PersistentScene").then((m) => m.PersistentScene),
  { ssr: false }
);

export function ShowcaseApp() {
  const routeMode = useShowcaseStore((s) => s.routeMode);
  const activeSlug = useShowcaseStore((s) => s.activeSlug);
  const preloaderDone = useShowcaseStore((s) => s.preloaderDone);
  const setPreloaderDone = useShowcaseStore((s) => s.setPreloaderDone);
  const setRouteMode = useShowcaseStore((s) => s.setRouteMode);
  const setActiveSlug = useShowcaseStore((s) => s.setActiveSlug);
  const startProductTransition = useShowcaseStore((s) => s.startProductTransition);
  const finishProductTransition = useShowcaseStore((s) => s.finishProductTransition);
  const targetCarouselIndex = useShowcaseStore((s) => s.targetCarouselIndex);

  const [preloaderSpray, setPreloaderSpray] = useState(false);
  const [preloaderProgress, setPreloaderProgress] = useState(0);
  const [blooming, setBlooming] = useState(false);
  const sprayHoldRef = useRef(false);
  const lenisRef = useRef<Lenis | null>(null);

  const scrollStateRef = useRef<{
    activeSection: "hero" | "story" | "other" | "tunnel" | "composition" | "spaces" | "footer";
    storyProgress: number;
    tunnelProgress: number;
    compositionProgress: number;
    ambientSpray: boolean;
  }>({
    activeSection: "hero",
    storyProgress: 0,
    tunnelProgress: 0,
    compositionProgress: 0,
    ambientSpray: false,
  });

  // Always start in home mode when mounting main showcase
  useEffect(() => {
    setRouteMode("home");
    // Support deep link via ?variant=slug
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const variant = params.get("variant");
      if (variant) {
        setPreloaderDone(true);
        setActiveSlug(variant);
        setRouteMode("product");
      }
    }
  }, [setActiveSlug, setPreloaderDone, setRouteMode]);

  // Lenis smooth scroll active on Product Showcase page
  useEffect(() => {
    if (routeMode !== "product") {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let raf = 0;
    const rafLoop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(rafLoop);
    };
    raf = requestAnimationFrame(rafLoop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [routeMode]);

  // Preloader hold-to-spray fill loop
  useEffect(() => {
    if (preloaderDone) return;
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      setPreloaderProgress((prev) => {
        if (sprayHoldRef.current) {
          const next = Math.min(1, prev + dt * 0.85);
          if (next >= 1 && !blooming) {
            setBlooming(true);
            setTimeout(() => setPreloaderDone(true), 520);
          }
          return next;
        }
        return Math.max(0, prev - dt * 0.35);
      });

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [blooming, preloaderDone, setPreloaderDone]);

  const handleSprayStart = useCallback(() => {
    sprayHoldRef.current = true;
    setPreloaderSpray(true);
  }, []);

  const handleSprayEnd = useCallback(() => {
    sprayHoldRef.current = false;
    setPreloaderSpray(false);
  }, []);

  const handleSkipIntro = useCallback(() => {
    setBlooming(true);
    setTimeout(() => setPreloaderDone(true), 320);
  }, [setPreloaderDone]);

  const handleOpenProduct = useCallback(
    (slug: string) => {
      if (routeMode === "product") {
        setActiveSlug(slug);
        scrollStateRef.current.activeSection = "hero";
        window.history.replaceState({}, "", `/?variant=${slug}`);
        lenisRef.current?.scrollTo(0, { immediate: false });
        return;
      }

      // Trigger smooth 3D bottle fly-in transition!
      startProductTransition(slug);
      setTimeout(() => {
        setRouteMode("product");
        scrollStateRef.current.activeSection = "hero";
        window.scrollTo({ top: 0 });
        window.history.replaceState({}, "", `/?variant=${slug}`);
        finishProductTransition();
      }, 620);
    },
    [finishProductTransition, routeMode, setActiveSlug, setRouteMode, startProductTransition]
  );

  const handleGoHome = useCallback(() => {
    setRouteMode("home");
    window.history.replaceState({}, "", `/`);
    window.scrollTo({ top: 0 });
  }, [setRouteMode]);

  const currentProduct =
    routeMode === "product"
      ? getProductBySlug(activeSlug)
      : getProductBySlug(
          ["brew-essence", "warm-vanilla", "aqua-fresh-wave", "lavender-fresh-wave"][
            Math.max(0, Math.min(3, Math.round(targetCarouselIndex)))
          ]
        );

  return (
    <main className="relative min-h-[100svh] w-full overflow-x-clip">
      {/* Persistent Fixed WebGL 3D Canvas — Never Unmounts */}
      <PersistentScene
        preloaderSpray={preloaderSpray}
        preloaderProgress={preloaderProgress}
        scrollStateRef={scrollStateRef}
      />

      {/* Preloader Intro */}
      {!preloaderDone ? (
        <Preloader
          spraying={preloaderSpray}
          progress={preloaderProgress}
          blooming={blooming}
          onSprayStart={handleSprayStart}
          onSprayEnd={handleSprayEnd}
          onSkip={handleSkipIntro}
        />
      ) : null}

      {/* Minimal Fixed Header */}
      {preloaderDone ? (
        <Header
          onGoHome={handleGoHome}
          inkColor={currentProduct.mood.ink}
          accentColor={currentProduct.mood.accent}
        />
      ) : null}

      {/* Main View: Only mount AFTER Preloader finishes so zero button overlap */}
      {preloaderDone ? (
        routeMode === "home" ? (
          <HomeCarousel onOpenProduct={handleOpenProduct} />
        ) : (
          <ProductShowcase
            product={currentProduct}
            onSelectProduct={handleOpenProduct}
            scrollStateRef={scrollStateRef}
          />
        )
      ) : null}

      {/* Overlays */}
      <MenuOverlay onSelectProduct={handleOpenProduct} onGoHome={handleGoHome} />
      <QuoteModal />
      <CursorPill />
    </main>
  );
}
