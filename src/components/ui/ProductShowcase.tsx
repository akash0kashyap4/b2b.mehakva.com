"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  MessageCircle,
  PackageCheck,
  Plus,
} from "lucide-react";
import {
  B2B_PACKS,
  BRAND,
  PRODUCTS,
  SECTORS,
  type AirFreshenerProduct,
} from "@/data/products";
import { useShowcaseStore } from "@/store/useShowcaseStore";
import { BotanicalProps } from "./BotanicalProps";

interface ProductShowcaseProps {
  product: AirFreshenerProduct;
  onSelectProduct: (slug: string) => void;
  scrollStateRef: React.MutableRefObject<{
    activeSection: "hero" | "story" | "other" | "tunnel" | "composition" | "spaces" | "footer";
    storyProgress: number;
    tunnelProgress: number;
    compositionProgress: number;
  }>;
}

export function ProductShowcase({
  product,
  onSelectProduct,
  scrollStateRef,
}: ProductShowcaseProps) {
  const sampleList = useShowcaseStore((s) => s.sampleList);
  const toggleSampleItem = useShowcaseStore((s) => s.toggleSampleItem);
  const openQuote = useShowcaseStore((s) => s.openQuote);
  const setCursorLabel = useShowcaseStore((s) => s.setCursorLabel);
  const setAmbientSpray = useShowcaseStore((s) => s.setAmbientSpray);
  const sprayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (sprayTimerRef.current) clearTimeout(sprayTimerRef.current);
      setAmbientSpray(false);
    };
  }, [setAmbientSpray]);

  const isInSampleList = sampleList.includes(product.slug);

  // Refs for scroll-linked sections
  const heroRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLElement>(null);
  const otherRef = useRef<HTMLElement>(null);
  const tunnelRef = useRef<HTMLElement>(null);
  const compRef = useRef<HTMLElement>(null);
  const spacesRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  const [storyProg, setStoryProg] = useState(0);
  const [tunnelProg, setTunnelProg] = useState(0);
  const [compProg, setCompProg] = useState(0);
  const [marqueeSkew, setMarqueeSkew] = useState(0);

  // Draggable "Other Variants & Packs" arc state
  const arcItems = useMemo(() => {
    const others = PRODUCTS.filter((p) => p.slug !== product.slug);
    return [
      { kind: "other" as const, data: others[0] },
      { kind: "pack" as const, data: B2B_PACKS[0] },
      { kind: "selected" as const, data: product },
      { kind: "other" as const, data: others[1] },
      { kind: "other" as const, data: others[2] },
      { kind: "pack" as const, data: B2B_PACKS[1] },
    ];
  }, [product]);

  const [otherOffset, setOtherOffset] = useState(2); // index 2 = center "SELECTED" slot
  const otherDrag = useRef({ active: false, startX: 0, startOff: 2, moved: 0 });

  // Draggable "Spaces & Sectors" arc state
  const [sectorFilter, setSectorFilter] = useState<string>("ALL");
  const filteredSectors = useMemo(
    () =>
      sectorFilter === "ALL"
        ? SECTORS
        : SECTORS.filter((s) => s.sector === sectorFilter),
    [sectorFilter]
  );
  const [sectorOffset, setSectorOffset] = useState(2);
  const sectorDrag = useRef({ active: false, startX: 0, startOff: 2, moved: 0 });

  useEffect(() => {
    setSectorOffset(Math.floor(filteredSectors.length / 2));
  }, [filteredSectors.length]);

  // Footer copy email & magnetic orb
  const [copied, setCopied] = useState(false);
  const orbRef = useRef<HTMLButtonElement>(null);
  const footerCanvasRef = useRef<HTMLCanvasElement>(null);

  // Scroll tracking driving 3D persistent bottle + DOM reveals
  useEffect(() => {
    let lastY = window.scrollY;
    let prevStory = -1;
    let prevTunnel = -1;
    let prevComp = -1;
    let prevSkew = 0;
    let raf = 0;

    const sectionProgress = (el: HTMLElement | null) => {
      if (!el) return { inView: false, progress: 0, centerDist: Infinity };
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = r.height - vh;
      const progress =
        total > 20
          ? Math.max(0, Math.min(1, -r.top / total))
          : Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));
      const centerDist = Math.abs(r.top + r.height / 2 - vh / 2);
      const inView = r.bottom > vh * 0.2 && r.top < vh * 0.8;
      return { inView, progress, centerDist };
    };

    const tick = () => {
      const y = window.scrollY;
      const vel = Math.max(-24, Math.min(24, y - lastY));
      lastY = y;

      // Only trigger React re-renders when values visibly change (avoids 60fps idle renders)
      const nextSkew = prevSkew + (-vel * 0.32 - prevSkew) * 0.14;
      const clampedSkew = Math.abs(nextSkew) < 0.01 && vel === 0 ? 0 : nextSkew;
      if (Math.abs(clampedSkew - prevSkew) > 0.005) {
        prevSkew = clampedSkew;
        setMarqueeSkew(clampedSkew);
      }

      const h = sectionProgress(heroRef.current);
      const s = sectionProgress(storyRef.current);
      const o = sectionProgress(otherRef.current);
      const t = sectionProgress(tunnelRef.current);
      const c = sectionProgress(compRef.current);
      const sp = sectionProgress(spacesRef.current);
      const f = sectionProgress(footerRef.current);

      if (Math.abs(s.progress - prevStory) > 0.001) {
        prevStory = s.progress;
        setStoryProg(s.progress);
      }
      if (Math.abs(t.progress - prevTunnel) > 0.001) {
        prevTunnel = t.progress;
        setTunnelProg(t.progress);
      }
      if (Math.abs(c.progress - prevComp) > 0.001) {
        prevComp = c.progress;
        setCompProg(c.progress);
      }

      // Pick dominant active section for the single persistent 3D bottle
      const candidates: Array<{
        key: "hero" | "story" | "other" | "tunnel" | "composition" | "spaces" | "footer";
        inView: boolean;
        dist: number;
      }> = [
        { key: "hero", inView: h.inView, dist: h.centerDist },
        { key: "story", inView: s.inView, dist: s.centerDist },
        { key: "other", inView: o.inView, dist: o.centerDist },
        { key: "tunnel", inView: t.inView, dist: t.centerDist },
        { key: "composition", inView: c.inView, dist: c.centerDist },
        { key: "spaces", inView: sp.inView, dist: sp.centerDist },
        { key: "footer", inView: f.inView, dist: f.centerDist },
      ];

      // Prioritize pinned tunnel while inside its bounds
      if (tunnelRef.current) {
        const tr = tunnelRef.current.getBoundingClientRect();
        if (tr.top <= window.innerHeight * 0.25 && tr.bottom >= window.innerHeight * 0.75) {
          scrollStateRef.current.activeSection = "tunnel";
        } else {
          const closest = candidates
            .filter((x) => x.inView)
            .sort((a, b) => a.dist - b.dist)[0];
          if (closest) {
            scrollStateRef.current.activeSection = closest.key;
          }
        }
      }

      scrollStateRef.current.storyProgress = s.progress;
      scrollStateRef.current.tunnelProgress = t.progress;
      scrollStateRef.current.compositionProgress = c.progress;

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [scrollStateRef]);

  // Footer interactive cursor mist canvas
  useEffect(() => {
    const canvas = footerCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      width = canvas.width = Math.max(1, Math.floor(rect.width));
      height = canvas.height = Math.max(1, Math.floor(rect.height));
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: Array<{ x: number; y: number; vx: number; vy: number; r: number; a: number }> = [];
    const spawn = (x: number, y: number, count = 3) => {
      for (let i = 0; i < count; i++) {
        particles.push({
          x: x + (Math.random() - 0.5) * 16,
          y: y + (Math.random() - 0.5) * 16,
          vx: (Math.random() - 0.5) * 0.9,
          vy: -0.4 - Math.random() * 0.9,
          r: 16 + Math.random() * 34,
          a: 0.22,
        });
      }
      if (particles.length > 90) particles.splice(0, particles.length - 90);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      if (e.clientY >= r.top && e.clientY <= r.bottom) {
        spawn(e.clientX - r.left, e.clientY - r.top, 2);
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.r += 0.35;
        p.a *= 0.97;
        if (p.a < 0.01) {
          particles.splice(i, 1);
          continue;
        }
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, `rgba(255, 250, 242, ${p.a})`);
        g.addColorStop(1, "rgba(255, 250, 242, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(BRAND.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="relative w-full transition-colors duration-500"
      style={{ backgroundColor: product.mood.bg, color: product.mood.ink }}
    >
      {/* ══════════════════════════════════════════════════
          SECTION 1: PRODUCT HERO — SUNLIT STILL LIFE
         ══════════════════════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-between pt-24 md:pt-28 pb-0 px-5 md:px-10"
        style={{
          background: `radial-gradient(circle at 65% 25%, #ffffff 0%, ${product.mood.bg} 56%, ${product.mood.plinthTint} 100%)`,
        }}
      >
        {/* Swaying leaf shadow overlay */}
        <svg
          viewBox="0 0 1440 900"
          className="leaf-sway pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.11] z-0"
          aria-hidden="true"
        >
          <g fill={product.mood.seal}>
            <ellipse cx="320" cy="140" rx="140" ry="52" transform="rotate(-24 320 140)" />
            <ellipse cx="440" cy="220" rx="115" ry="44" transform="rotate(14 440 220)" />
            <ellipse cx="210" cy="260" rx="128" ry="46" transform="rotate(-12 210 260)" />
            <ellipse cx="1180" cy="160" rx="160" ry="56" transform="rotate(22 1180 160)" />
            <ellipse cx="1080" cy="280" rx="115" ry="42" transform="rotate(-18 1080 280)" />
            <ellipse cx="1290" cy="340" rx="135" ry="48" transform="rotate(8 1290 340)" />
            <ellipse cx="760" cy="60" rx="150" ry="48" transform="rotate(-6 760 60)" />
          </g>
        </svg>

        <div className="noise-overlay pointer-events-none absolute inset-0 z-10" />

        {/* Right lane floating polaroid space cards (kept clear of center 3D bottle!) */}
        <div className="hidden lg:flex flex-col gap-5 absolute right-10 xl:right-16 top-28 z-10 pointer-events-none">
          {SECTORS.slice(0, 2).map((sec, idx) => (
            <div
              key={sec.id}
              className="w-44 rounded-sm bg-white p-2 pb-4 shadow-xl border border-[#26150e]/5"
              style={{
                transform: idx === 0 ? "rotate(6deg) translateX(22px)" : "rotate(-3deg) translateX(-18px)",
              }}
            >
              <div
                className="aspect-[4/3] w-full overflow-hidden flex items-center justify-center"
                style={{ backgroundColor: sec.tint }}
              >
                <img
                  src={sec.image}
                  alt={sec.title}
                  className="h-full w-full object-contain p-2"
                />
              </div>
              <div className="mt-2 flex items-center justify-between px-1">
                <span className="font-display italic text-xs text-[#26150e]">
                  {sec.title}
                </span>
                <span className="text-[8px] font-bold uppercase tracking-[0.16em] text-[#7a6052]">
                  {sec.sector}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Left Editorial Lockup */}
        <div className="relative z-20 max-w-xl lg:max-w-[440px] my-auto pt-4 md:pt-8">
          <p
            className="text-[10px] font-bold uppercase tracking-[0.26em] mb-3"
            style={{ color: product.mood.ink }}
          >
            N° 0{product.index} · {product.sku} · B2B AIR FRESHENER
          </p>

          <h1
            className="font-condensed text-[clamp(4.4rem,10.5vw,8.8rem)] uppercase leading-[0.86] tracking-tight"
            style={{ color: product.mood.seal }}
          >
            {product.titleLine1}
          </h1>
          <div
            className="font-display italic text-[clamp(3.6rem,8.8vw,7.4rem)] leading-[0.88] -mt-1 md:-mt-2 pl-4 sm:pl-12"
            style={{ color: product.mood.accent }}
          >
            {product.titleLine2}
          </div>

          <div className="mt-5 flex items-center gap-3">
            <span className="h-[1px] w-8" style={{ backgroundColor: product.mood.accent }} />
            <span
              className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.22em]"
              style={{ color: product.mood.ink }}
            >
              {product.family}
            </span>
          </div>

          <p className="font-display italic text-2xl md:text-3xl mt-3 leading-snug">
            {product.tagline}
          </p>
          <p
            className="mt-2.5 max-w-md text-xs md:text-sm leading-relaxed"
            style={{ color: `${product.mood.ink}cc` }}
          >
            {product.summary}
          </p>

          {/* B2B Action Buttons (NO Add to Cart / NO Price!) */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => openQuote(product.slug)}
              className="flex items-center gap-2 rounded-full px-5 py-2.5 text-[10px] md:text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#faf5f0] shadow-lg transition hover:scale-[1.03] cursor-pointer"
              style={{ backgroundColor: product.mood.seal }}
            >
              Request Bulk Quote
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              onClick={() => toggleSampleItem(product.slug)}
              className="flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.16em] bg-white/55 backdrop-blur-sm transition hover:bg-white cursor-pointer"
              style={{
                borderColor: `${product.mood.ink}35`,
                color: product.mood.ink,
              }}
            >
              {isInSampleList ? (
                <>
                  <Check className="h-3.5 w-3.5" style={{ color: product.mood.accent }} />
                  Added to Sample Box
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  Add to Sample Box
                </>
              )}
            </button>
          </div>

          {/* Left bottom origin badge */}
          <div className="mt-8 hidden sm:flex items-center gap-4">
            <div
              className="flex h-14 w-14 flex-col items-center justify-center rounded-full border text-center"
              style={{ borderColor: `${product.mood.seal}45`, backgroundColor: `${product.mood.seal}0f` }}
            >
              <span className="font-display italic text-[11px] leading-none" style={{ color: product.mood.seal }}>
                0{product.index}
              </span>
              <span className="text-[7px] font-bold uppercase tracking-[0.14em] mt-0.5">
                300ML
              </span>
            </div>
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] opacity-65">
                {product.propellant}
              </p>
              <p className="font-display text-lg leading-tight">
                {BRAND.origin} —{" "}
                <span className="italic" style={{ color: product.mood.accent }}>
                  Bulk Ready
                </span>
              </p>
              <p className="text-[10px] opacity-70 mt-0.5">
                {product.notes.top[0]} · {product.notes.heart[0]} · {product.notes.base[0]}
              </p>
            </div>
          </div>
        </div>

        {/* Center DOM slot for persistent 3D bottle + travertine plinth */}
        <div
          data-bottle-slot="hero"
          className="pointer-events-none relative lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:bottom-[72px] mx-auto mt-8 lg:mt-0 h-[310px] sm:h-[360px] lg:h-[420px] w-[240px] sm:w-[300px] lg:w-[340px] z-20"
        />

        {/* Travertine Stone Plinth grounding the hero bottle */}
        <div className="relative z-10 mx-auto w-[92%] max-w-[680px] h-24 md:h-28 -mt-4 md:mt-0">
          <BotanicalProps kind={product.propKind} />
          <div
            className="h-full w-full rounded-t-[40px] border-t border-white/60 shadow-[0_-10px_40px_rgba(38,21,14,0.08)]"
            style={{
              background: `linear-gradient(180deg, #ede5d8 0%, ${product.mood.plinthTint} 48%, #c9bba6 100%)`,
            }}
          />
          {/* Tiny corner meta strip */}
          <div className="hidden md:flex fixed-none absolute -left-56 bottom-5 text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">
            N° 0{product.index} / 0{PRODUCTS.length}
          </div>
          <div className="hidden md:flex absolute -right-56 bottom-5 text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">
            {product.volume}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 2: PERFORMANCE STORY (360° BOTTLE TURN)
         ══════════════════════════════════════════════════ */}
      <section
        ref={storyRef}
        className="relative min-h-[110vh] w-full overflow-hidden flex flex-col justify-between py-24 md:py-32 px-5 md:px-10"
        style={{ backgroundColor: "#f8f4ef" }}
      >
        {/* Giant background burst typography */}
        <div className="pointer-events-none select-none overflow-hidden mb-8">
          <div
            className="marquee-track whitespace-nowrap font-condensed text-[15vw] md:text-[11vw] uppercase leading-none"
            style={{
              color: `${product.mood.seal}0f`,
              transform: `skewX(${marqueeSkew}deg)`,
            }}
          >
            <span className="pr-12">
              AEROSOL-FREE MIST ✦ ODOR NEUTRALIZING ✦ {product.name.toUpperCase()} ✦ MADE IN INDIA ✦{" "}
            </span>
            <span className="pr-12">
              AEROSOL-FREE MIST ✦ ODOR NEUTRALIZING ✦ {product.name.toUpperCase()} ✦ MADE IN INDIA ✦{" "}
            </span>
          </div>
        </div>

        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 lg:grid-cols-12 items-center gap-10 z-20">
          {/* Left headline + scroll flip words */}
          <div className="lg:col-span-5">
            <p
              className="text-[10px] font-bold uppercase tracking-[0.24em] mb-4"
              style={{ color: product.mood.accent }}
            >
              Commercial Performance
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-[1.08] mb-6">
              {product.storyHeadline}
            </h2>
            <div className="flex flex-wrap gap-x-2 gap-y-1 text-lg sm:text-xl md:text-2xl font-display leading-snug">
              {product.storyWords.map((word, idx) => {
                const threshold = (idx / product.storyWords.length) * 0.72;
                const lit = storyProg >= threshold;
                return (
                  <span
                    key={idx}
                    className="inline-block transition-all duration-300"
                    style={{
                      opacity: lit ? 1 : 0.2,
                      transform: lit ? "translateY(0)" : "translateY(10px)",
                      color: idx % 5 === 4 ? product.mood.accent : product.mood.ink,
                    }}
                  >
                    {word}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Center DOM slot for 360° rotating 3D bottle */}
          <div className="lg:col-span-4 flex justify-center">
            <div
              data-bottle-slot="story"
              className="pointer-events-none h-[320px] md:h-[420px] w-[260px] md:w-[320px]"
            />
          </div>

          {/* Right B2B quick takeaways */}
          <div className="lg:col-span-3 space-y-5">
            {product.sampleHighlights.map((item, idx) => (
              <div
                key={idx}
                className="border-t pt-3.5"
                style={{ borderColor: `${product.mood.ink}1f` }}
              >
                <span className="text-[10px] font-mono opacity-55">0{idx + 1}</span>
                <p className="text-xs md:text-sm font-medium leading-relaxed mt-1">
                  {item}
                </p>
              </div>
            ))}
            <button
              onClick={() => {
                if (sprayTimerRef.current) clearTimeout(sprayTimerRef.current);
                setAmbientSpray(true);
                sprayTimerRef.current = setTimeout(() => setAmbientSpray(false), 900);
              }}
              className="mt-2 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] transition hover:bg-[#26150e] hover:text-[#faf5f0] cursor-pointer"
              style={{ borderColor: `${product.mood.ink}35` }}
            >
              Test Trigger Mist
            </button>
          </div>
        </div>

        {/* Bottom velocity-reactive marquee ribbon */}
        <div
          className="mt-16 overflow-hidden border-y py-3.5"
          style={{ borderColor: `${product.mood.ink}14` }}
        >
          <div
            className="marquee-track-slow whitespace-nowrap font-display italic text-lg md:text-xl"
            style={{
              color: product.mood.seal,
              transform: `skewX(${marqueeSkew * 0.7}deg)`,
            }}
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="px-6">
                {product.idealSpaces.join(" ✦ ")} ✦ 300ML Trigger Spray ✦ Aerosol-Free ✦
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 3: OTHER VARIANTS & B2B PACKS (CONCAVE ARC)
         ══════════════════════════════════════════════════ */}
      <section
        ref={otherRef}
        className="relative w-full overflow-hidden pt-32 pb-24 md:pt-36 md:pb-28 select-none"
        style={{ backgroundColor: "#faf6f1" }}
      >
        {/* Header lockup matching ÉCORCE screenshot 03 */}
        <div className="px-5 md:px-10 flex flex-wrap items-end justify-between gap-4 mb-12 md:mb-16">
          <h2 className="leading-[0.86]">
            <span
              className="font-condensed text-[clamp(3.2rem,8.5vw,7rem)] uppercase"
              style={{ color: product.mood.seal }}
            >
              OTHER{" "}
            </span>
            <span
              className="font-display italic text-[clamp(3rem,8vw,6.8rem)]"
              style={{ color: product.mood.accent }}
            >
              variants
            </span>
          </h2>
          <Link
            href="/catalog"
            className="flex items-center gap-2 border-b pb-1 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] hover:opacity-65 transition"
            style={{ borderColor: `${product.mood.ink}55` }}
          >
            View Full B2B Line Sheet
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Full edge-to-edge concave draggable arc */}
        <div
          className="relative h-[430px] sm:h-[470px] w-full flex items-center justify-center cursor-grab active:cursor-grabbing"
          onPointerDown={(e) => {
            otherDrag.current = { active: true, startX: e.clientX, startOff: otherOffset, moved: 0 };
          }}
          onPointerMove={(e) => {
            if (!otherDrag.current.active) return;
            const dx = e.clientX - otherDrag.current.startX;
            otherDrag.current.moved = Math.max(otherDrag.current.moved, Math.abs(dx));
            const next = Math.max(
              0,
              Math.min(arcItems.length - 1, otherDrag.current.startOff - dx / 250)
            );
            setOtherOffset(next);
          }}
          onPointerUp={() => {
            otherDrag.current.active = false;
            setOtherOffset((prev) => Math.max(0, Math.min(arcItems.length - 1, Math.round(prev))));
          }}
          onPointerLeave={() => {
            otherDrag.current.active = false;
            setCursorLabel(null);
            setOtherOffset((prev) => Math.max(0, Math.min(arcItems.length - 1, Math.round(prev))));
          }}
          onMouseEnter={() => setCursorLabel("Drag")}
          onMouseLeave={() => setCursorLabel(null)}
        >
          {arcItems.map((item, idx) => {
            const d = idx - otherOffset;
            const absD = Math.abs(d);
            const x = d * 290;
            const y = Math.pow(d, 2) * 14 - 12;
            const rotY = -d * 18;
            const scale = Math.max(0.76, 1 - absD * 0.08);
            const zIndex = 20 - Math.round(absD * 4);
            const opacity = absD > 2.8 ? 0 : Math.max(0.35, 1 - absD * 0.16);

            const isSelected = item.kind === "selected";
            const isPack = item.kind === "pack";
            const cardBg = isSelected
              ? "#ffffff"
              : isPack
              ? item.data.bg
              : item.data.mood.bg;

            return (
              <div
                key={item.data.id}
                onClick={() => {
                  if (otherDrag.current.moved > 10) return;
                  if (item.kind === "other") {
                    onSelectProduct(item.data.slug);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  } else if (item.kind === "pack") {
                    openQuote("all");
                  }
                }}
                className="absolute w-[235px] sm:w-[265px] transition-all duration-300 ease-out cursor-pointer"
                style={{
                  transform: `perspective(1200px) translate3d(${x}px, ${y}px, ${-absD * 45}px) rotateY(${rotY}deg) scale(${scale})`,
                  zIndex,
                  opacity,
                }}
              >
                <div
                  className={`relative aspect-[3/3.6] rounded-md p-4 flex flex-col justify-between shadow-sm ${
                    isSelected ? "border-2 border-dashed" : "border border-[#26150e]/8"
                  }`}
                  style={{
                    backgroundColor: cardBg,
                    borderColor: isSelected ? `${product.mood.ink}55` : undefined,
                  }}
                >
                  <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-[0.18em] opacity-65">
                    <span>
                      {isPack ? item.data.code : `N° 0${item.data.index}`}
                    </span>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{
                        backgroundColor: isPack ? item.data.accent : item.data.mood.liquid,
                      }}
                    />
                  </div>

                  <img
                    src={item.data.image}
                    alt={isPack ? item.data.title : item.data.name}
                    className="h-[72%] w-full object-contain mx-auto drop-shadow-md pointer-events-none"
                    draggable={false}
                  />

                  <div className="text-center text-[9px] font-bold uppercase tracking-[0.2em] opacity-70">
                    {isSelected
                      ? "Viewing Now"
                      : isPack
                      ? "Request Pack"
                      : "300ML Spray"}
                  </div>
                </div>

                {/* Caption beneath card */}
                <div className="mt-3 flex items-baseline justify-between gap-2 px-0.5">
                  <div>
                    <p className="font-display text-lg leading-tight">
                      {isPack ? item.data.title : item.data.name}
                    </p>
                    <p className="text-[10px] opacity-65 mt-0.5">
                      {isPack ? item.data.subtitle : item.data.family}
                    </p>
                  </div>
                  <span
                    className="text-[9px] font-bold uppercase tracking-[0.14em] shrink-0"
                    style={{ color: product.mood.accent }}
                  >
                    {isSelected ? "active" : isPack ? "B2B" : "view"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom curved text banner */}
        <div className="mt-8 overflow-hidden">
          <p
            className="marquee-track whitespace-nowrap font-display italic text-base md:text-lg"
            style={{ color: product.mood.seal }}
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="px-4">
                {BRAND.origin} ✦ Four signature scents ✦ Aerosol-free commercial room mist ✦ Bulk cartons &amp; sample kits ✦
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 4: "INTO THE AIR" — 3D WORD TUNNEL
         ══════════════════════════════════════════════════ */}
      <section
        ref={tunnelRef}
        className="relative h-[165vh] w-full"
        style={{ backgroundColor: product.mood.bg }}
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center pt-16">
          {/* Concentric tunnel rings */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {[22, 36, 52, 70, 92, 118].map((sz, i) => (
              <div
                key={i}
                className="absolute rounded-full border"
                style={{
                  width: `${sz}vw`,
                  height: `${sz}vw`,
                  borderColor: `${product.mood.seal}16`,
                  transform: `scale(${1 + tunnelProg * 0.14 * (i % 2 === 0 ? 1 : -0.4)})`,
                }}
              />
            ))}
          </div>

          {/* Flying tunnel keywords radiating outward with scroll progress */}
          {product.tunnelWords.map((word, i) => {
            const angle = (i / product.tunnelWords.length) * Math.PI * 2 + 0.35;
            const localT = (tunnelProg * 1.45 - i * 0.11 + 1) % 1;
            const radiusX = localT * 46;
            const radiusY = localT * 36;
            const scale = 0.45 + localT * 1.25;
            const op = localT < 0.08 ? localT * 10 : localT > 0.85 ? (1 - localT) * 6.5 : 1;

            return (
              <span
                key={word}
                className="pointer-events-none absolute font-condensed uppercase whitespace-nowrap tracking-tight"
                style={{
                  left: `calc(50% + ${Math.cos(angle) * radiusX}vw)`,
                  top: `calc(50% + ${Math.sin(angle) * radiusY}vh)`,
                  transform: `translate(-50%, -50%) scale(${scale})`,
                  fontSize: "clamp(2rem, 5.2vw, 4.8rem)",
                  color: i % 2 === 0 ? product.mood.seal : product.mood.accent,
                  opacity: op * 0.9,
                  zIndex: Math.round(localT * 10),
                }}
              >
                {word}
              </span>
            );
          })}

          {/* Center 3D bottle slot inside tunnel */}
          <div
            data-bottle-slot="tunnel"
            className="pointer-events-none relative h-[320px] md:h-[400px] w-[240px] md:w-[300px] z-20"
          />

          {/* Bottom HUD */}
          <div className="absolute inset-x-0 bottom-7 flex items-center justify-between px-6 md:px-10 text-[10px] font-bold uppercase tracking-[0.22em]">
            <span style={{ color: product.mood.accent }}>
              Into the air — keep scrolling
            </span>
            <span className="font-display text-2xl md:text-3xl tracking-normal" style={{ color: product.mood.seal }}>
              {String(Math.min(100, Math.round(tunnelProg * 100))).padStart(3, "0")}
              <span className="text-xs opacity-45 font-sans-ui ml-1">/ 100</span>
            </span>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 5: COMPOSITION + B2B SPEC SHEET
         ══════════════════════════════════════════════════ */}
      <section
        ref={compRef}
        className="relative min-h-[100svh] w-full overflow-hidden py-24 md:py-32 px-5 md:px-10"
        style={{ backgroundColor: "#faf6f1" }}
      >
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          {/* Left column: Heading + Top Notes */}
          <div className="lg:col-span-4 space-y-10 z-20">
            <div>
              <p
                className="text-[10px] font-bold uppercase tracking-[0.24em] mb-2"
                style={{ color: product.mood.accent }}
              >
                The Composition
              </p>
              <h2 className="font-condensed text-4xl sm:text-5xl md:text-6xl uppercase leading-[0.9]" style={{ color: product.mood.seal }}>
                THREE MOVEMENTS,
              </h2>
              <p
                className="font-display italic text-4xl sm:text-5xl md:text-6xl leading-[0.92]"
                style={{ color: product.mood.accent }}
              >
                one signature.
              </p>
            </div>

            <div className="border-t pt-5" style={{ borderColor: `${product.mood.ink}22` }}>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] mb-3" style={{ color: product.mood.accent }}>
                I &nbsp; Top Notes
              </p>
              <div className="space-y-1 font-display italic text-2xl sm:text-3xl leading-snug">
                {product.notes.top.map((n) => (
                  <p key={n}>{n}</p>
                ))}
              </div>
              <p className="text-xs opacity-60 mt-2">{product.notes.topTiming}</p>
            </div>
          </div>

          {/* Center column: Bottle surrounded by circular rotating note ring */}
          <div className="lg:col-span-4 relative flex items-center justify-center min-h-[400px] md:min-h-[480px]">
            <svg
              viewBox="0 0 460 460"
              className="pointer-events-none absolute w-[360px] h-[360px] sm:w-[440px] sm:h-[440px]"
              style={{ transform: `rotate(${compProg * 140}deg)` }}
              aria-hidden="true"
            >
              <defs>
                <path
                  id={`compRing-${product.slug}`}
                  d="M 230,230 m -188,0 a 188,188 0 1,1 376,0 a 188,188 0 1,1 -376,0"
                />
              </defs>
              <circle
                cx="230"
                cy="230"
                r="170"
                fill="none"
                stroke={product.mood.accent}
                strokeOpacity="0.25"
                strokeDasharray="3 8"
              />
              <circle
                cx="230"
                cy="230"
                r="210"
                fill="none"
                stroke={product.mood.seal}
                strokeOpacity="0.16"
              />
              <text
                fill={product.mood.seal}
                fontSize="13.5"
                fontWeight="700"
                letterSpacing="5.5"
                fontFamily="var(--font-sans), Arial, sans-serif"
              >
                <textPath href={`#compRing-${product.slug}`}>
                  {`${[...product.notes.top, ...product.notes.heart, ...product.notes.base]
                    .join(" · ")
                    .toUpperCase()} · `}
                </textPath>
              </text>
            </svg>

            <div
              data-bottle-slot="composition"
              className="pointer-events-none relative h-[300px] md:h-[360px] w-[220px] md:w-[260px] z-20"
            />
          </div>

          {/* Right column: Heart & Base Notes */}
          <div className="lg:col-span-4 space-y-10 lg:text-right z-20">
            <div className="border-t pt-5" style={{ borderColor: `${product.mood.ink}22` }}>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] mb-3" style={{ color: product.mood.accent }}>
                II &nbsp; Heart Notes
              </p>
              <div className="space-y-1 font-display italic text-2xl sm:text-3xl leading-snug">
                {product.notes.heart.map((n) => (
                  <p key={n}>{n}</p>
                ))}
              </div>
              <p className="text-xs opacity-60 mt-2">{product.notes.heartTiming}</p>
            </div>

            <div className="border-t pt-5" style={{ borderColor: `${product.mood.ink}22` }}>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] mb-3" style={{ color: product.mood.accent }}>
                III &nbsp; Base Notes
              </p>
              <div className="space-y-1 font-display italic text-2xl sm:text-3xl leading-snug">
                {product.notes.base.map((n) => (
                  <p key={n}>{n}</p>
                ))}
              </div>
              <p className="text-xs opacity-60 mt-2">{product.notes.baseTiming}</p>
            </div>
          </div>
        </div>

        {/* Commercial B2B Specification Grid */}
        <div className="mx-auto mt-16 max-w-6xl rounded-3xl border bg-white/75 p-6 md:p-9 shadow-sm" style={{ borderColor: `${product.mood.ink}14` }}>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-5 mb-6" style={{ borderColor: `${product.mood.ink}12` }}>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.24em]" style={{ color: product.mood.accent }}>
                Commercial B2B Specifications · {product.sku}
              </p>
              <h3 className="font-display text-2xl md:text-3xl mt-1">
                Procurement &amp; Supply <span className="italic" style={{ color: product.mood.accent }}>Sheet</span>
              </h3>
            </div>
            <div className="flex items-center gap-2.5">
              <Link
                href="/catalog"
                className="flex items-center gap-1.5 rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] hover:bg-[#26150e] hover:text-[#faf5f0] transition"
                style={{ borderColor: `${product.mood.ink}30` }}
              >
                <FileText className="h-3.5 w-3.5" />
                Printable Spec
              </Link>
              <button
                onClick={() => openQuote(product.slug)}
                className="flex items-center gap-1.5 rounded-full px-5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#faf5f0] transition hover:opacity-90 cursor-pointer"
                style={{ backgroundColor: product.mood.seal }}
              >
                <PackageCheck className="h-3.5 w-3.5" />
                Get Wholesale Rate
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
            {[
              { k: "Net Volume", v: product.volume },
              { k: "Dispenser", v: product.format },
              { k: "MOQ", v: product.b2b.moq },
              { k: "Master Carton", v: product.b2b.cartonSize },
              { k: "Shelf Life", v: product.b2b.shelfLife },
              { k: "Dispatch", v: product.b2b.leadTime },
            ].map((spec) => (
              <div key={spec.k}>
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] opacity-55">
                  {spec.k}
                </p>
                <p className="text-xs md:text-sm font-semibold mt-1 leading-snug">
                  {spec.v}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-[10px] opacity-50 leading-relaxed">
            {BRAND.disclaimer}
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 6: "BUILT FOR SPACES" — FILTERABLE SECTOR ARC
         ══════════════════════════════════════════════════ */}
      <section
        ref={spacesRef}
        className="relative w-full overflow-hidden pt-32 pb-24 md:pt-36 md:pb-28 select-none"
        style={{ backgroundColor: product.mood.bg }}
      >
        <div className="px-5 md:px-10 flex flex-wrap items-end justify-between gap-6 mb-12">
          <h2 className="leading-[0.86]">
            <span
              className="font-condensed text-[clamp(3.2rem,8vw,6.8rem)] uppercase"
              style={{ color: product.mood.seal }}
            >
              BUILT{" "}
            </span>
            <span
              className="font-display italic text-[clamp(3rem,7.6vw,6.6rem)]"
              style={{ color: product.mood.accent }}
            >
              for spaces
            </span>
          </h2>

          {/* Sector filter pills */}
          <div className="flex flex-wrap gap-2">
            {["ALL", "HOTELS", "OFFICES", "CAFÉS", "SPAS", "CAR FLEETS", "RETAIL"].map((cat) => {
              const active = sectorFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSectorFilter(cat)}
                  className="rounded-full border px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] transition cursor-pointer"
                  style={{
                    backgroundColor: active ? product.mood.seal : "rgba(255,255,255,0.5)",
                    color: active ? "#faf5f0" : product.mood.ink,
                    borderColor: active ? product.mood.seal : `${product.mood.ink}25`,
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Concave Draggable Sector Gallery */}
        <div
          className="relative h-[420px] sm:h-[460px] w-full flex items-center justify-center cursor-grab active:cursor-grabbing"
          onPointerDown={(e) => {
            sectorDrag.current = { active: true, startX: e.clientX, startOff: sectorOffset, moved: 0 };
          }}
          onPointerMove={(e) => {
            if (!sectorDrag.current.active) return;
            const dx = e.clientX - sectorDrag.current.startX;
            sectorDrag.current.moved = Math.max(sectorDrag.current.moved, Math.abs(dx));
            setSectorOffset(
              Math.max(
                0,
                Math.min(filteredSectors.length - 1, sectorDrag.current.startOff - dx / 240)
              )
            );
          }}
          onPointerUp={() => {
            sectorDrag.current.active = false;
            setSectorOffset((prev) =>
              Math.max(0, Math.min(filteredSectors.length - 1, Math.round(prev)))
            );
          }}
          onPointerLeave={() => {
            sectorDrag.current.active = false;
            setSectorOffset((prev) =>
              Math.max(0, Math.min(filteredSectors.length - 1, Math.round(prev)))
            );
          }}
        >
          {filteredSectors.map((sec, idx) => {
            const d = idx - sectorOffset;
            const absD = Math.abs(d);
            const x = d * 285;
            const y = Math.pow(d, 2) * 14 - 8;
            const rotY = -d * 18;
            const scale = Math.max(0.78, 1 - absD * 0.08);

            return (
              <div
                key={sec.id}
                onClick={() => {
                  if (sectorDrag.current.moved > 10) return;
                  onSelectProduct(sec.recommendedSlug);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="absolute w-[250px] sm:w-[275px] aspect-[3/3.8] rounded-xl overflow-hidden shadow-xl transition-all duration-300 ease-out border border-[#26150e]/10 flex flex-col justify-between p-5 cursor-pointer"
                style={{
                  backgroundColor: sec.tint,
                  transform: `perspective(1200px) translate3d(${x}px, ${y}px, ${-absD * 40}px) rotateY(${rotY}deg) scale(${scale})`,
                  zIndex: 20 - Math.round(absD * 4),
                  opacity: absD > 2.6 ? 0 : Math.max(0.45, 1 - absD * 0.16),
                }}
              >
                <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-[0.2em]">
                  <span style={{ color: sec.accent }}>{sec.sector}</span>
                  <span className="rounded-full bg-white/80 px-2 py-0.5 text-[8px]">
                    {sec.metric}
                  </span>
                </div>

                <img
                  src={sec.image}
                  alt={sec.title}
                  className="h-[52%] w-full object-contain mx-auto drop-shadow-md pointer-events-none"
                  draggable={false}
                />

                <div>
                  <h3 className="font-display italic text-2xl leading-tight text-[#26150e]">
                    {sec.title}
                  </h3>
                  <p className="text-[11px] leading-relaxed text-[#4a3428] mt-1">
                    {sec.subtitle}
                  </p>
                  <p
                    className="mt-2.5 text-[9px] font-extrabold uppercase tracking-[0.18em]"
                    style={{ color: sec.accent }}
                  >
                    Recommended: {sec.recommendedName} →
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom sector ticker */}
        <div className="mt-8 overflow-hidden">
          <p className="marquee-track whitespace-nowrap font-display italic text-base md:text-lg" style={{ color: product.mood.seal }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="px-4">
                Hotels &amp; Resorts ✦ Corporate Offices ✦ Cafés &amp; Bakeries ✦ Spas &amp; Washrooms ✦ Car Showrooms ✦ Retail Boutiques ✦
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 7: B2B FOOTER CTA + MAGNETIC SPRAY ORB
         ══════════════════════════════════════════════════ */}
      <footer
        ref={footerRef}
        className="relative overflow-hidden bg-[#1e120c] text-[#faf5f0] pt-36 pb-10 px-5 md:px-10"
      >
        {/* Interactive cursor mist canvas */}
        <canvas
          ref={footerCanvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full z-0"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="flex flex-col items-center text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#e2be52] mb-4">
              Wholesale · Samples · Private Label
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.04] max-w-3xl">
              Bring signature air care to every{" "}
              <span className="italic text-[#e2be52]">space you manage.</span>
            </h2>

            {/* Magnetic spray orb */}
            <button
              ref={orbRef}
              onClick={() => openQuote("all")}
              onMouseMove={(e) => {
                const el = orbRef.current;
                if (!el) return;
                const r = el.getBoundingClientRect();
                const dx = (e.clientX - (r.left + r.width / 2)) * 0.24;
                const dy = (e.clientY - (r.top + r.height / 2)) * 0.24;
                el.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(1.06)`;
              }}
              onMouseLeave={() => {
                if (orbRef.current) orbRef.current.style.transform = "translate3d(0,0,0) scale(1)";
              }}
              className="mt-10 flex h-36 w-36 md:h-44 md:w-44 flex-col items-center justify-center rounded-full bg-[#e2be52] text-[#1e120c] shadow-[0_0_80px_rgba(226,190,82,0.28)] transition-transform duration-200 cursor-pointer"
            >
              <span className="text-[10px] font-extrabold uppercase tracking-[0.22em]">
                Request
              </span>
              <span className="font-display italic text-2xl md:text-3xl leading-none mt-1">
                Quote
              </span>
            </button>

            {/* Quick contact actions */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3 md:gap-4">
              <a
                href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                  "Hello MEHAKVA B2B Team, I would like a sample kit and wholesale rate sheet for your 300ML Air Fresheners."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full bg-[#1a7f4b] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white hover:bg-[#15693d] transition"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp {BRAND.phone}
              </a>

              <button
                onClick={copyEmail}
                className="flex items-center gap-2 rounded-full border border-[#faf5f0]/25 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] hover:bg-[#faf5f0]/10 transition cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#e2be52]" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied Email!" : BRAND.email}
              </button>

              <Link
                href="/catalog"
                className="flex items-center gap-2 rounded-full border border-[#e2be52]/40 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#e2be52] hover:bg-[#e2be52]/10 transition"
              >
                <FileText className="h-3.5 w-3.5" />
                B2B Line Sheet
              </Link>
            </div>
          </div>

          {/* Giant wordmark footer */}
          <div className="mt-20 border-t border-[#faf5f0]/12 pt-8">
            <div className="font-condensed text-[19vw] lg:text-[13.5rem] leading-[0.82] uppercase text-center tracking-tight text-[#faf5f0]/[0.92] select-none">
              {BRAND.name}
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-[10px] uppercase tracking-[0.22em] text-[#faf5f0]/50">
              <span>© {new Date().getFullYear()} {BRAND.name} · {BRAND.domain}</span>
              <span>300ML Aerosol-Free Room &amp; Air Fresheners · {BRAND.origin}</span>
              <div className="flex items-center gap-5">
                {BRAND.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#e2be52] transition"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
