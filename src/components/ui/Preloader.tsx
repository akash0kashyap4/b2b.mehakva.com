"use client";

import React, { useEffect, useRef } from "react";
import { BRAND } from "@/data/products";
import { MehakvaEmblem } from "./Header";

interface PreloaderProps {
  spraying: boolean;
  progress: number; // 0..1
  blooming: boolean;
  onSprayStart: () => void;
  onSprayEnd: () => void;
  onSkip: () => void;
}

export function Preloader({
  spraying,
  progress,
  blooming,
  onSprayStart,
  onSprayEnd,
  onSkip,
}: PreloaderProps) {
  const ringRadius = 46;
  const circumference = 2 * Math.PI * ringRadius;
  const dashOffset = circumference * (1 - Math.min(1, progress));
  const holdRef = useRef(false);

  useEffect(() => {
    const onUp = () => {
      if (holdRef.current) {
        holdRef.current = false;
        onSprayEnd();
      }
    };
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [onSprayEnd]);

  return (
    <>
      {/* Layer 1 (z-10): Opaque cream backdrop BELOW the z-30 3D WebGL bottle */}
      <div
        className={`fixed inset-0 z-10 flex items-center justify-center overflow-hidden select-none transition-opacity duration-700 ${
          blooming ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
        style={{
          background:
            "radial-gradient(circle at 50% 48%, #fbf6ef 0%, #efe4d7 58%, #e4d4c2 100%)",
        }}
        onPointerDown={() => {
          holdRef.current = true;
          onSprayStart();
        }}
      >
        <span className="pointer-events-none font-condensed text-[20vw] leading-none uppercase tracking-tight text-[#4e2a18]/[0.05] whitespace-nowrap">
          AIR FRESHENER
        </span>
      </div>

      {/* Layer 2 (z-40): Crisp UI controls ABOVE the 3D bottle */}
      <div
        className={`pointer-events-none fixed inset-0 z-40 flex flex-col items-center justify-between px-6 py-8 md:py-10 select-none transition-opacity duration-500 ${
          blooming ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* Top brand mark */}
        <div className="flex flex-col items-center text-center">
          <MehakvaEmblem className="h-6 w-6 mb-1.5" color="#9e4b1c" />
          <p className="font-display text-lg tracking-[0.28em] text-[#26150e]">
            {BRAND.name}
          </p>
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#7a5038] mt-1">
            B2B Commercial Air Care · {BRAND.origin}
          </p>
        </div>

        {/* Bottom hold-to-spray control */}
        <div className="pointer-events-auto flex flex-col items-center gap-3.5">
          <button
            type="button"
            onPointerDown={(e) => {
              e.stopPropagation();
              holdRef.current = true;
              onSprayStart();
            }}
            className="relative flex h-28 w-28 items-center justify-center rounded-full cursor-pointer transition-transform active:scale-95"
            aria-label="Hold to spray air freshener mist"
          >
            <svg viewBox="0 0 110 110" className="h-full w-full -rotate-90">
              <circle
                cx="55"
                cy="55"
                r={ringRadius}
                stroke="#26150e"
                strokeOpacity="0.16"
                strokeWidth="2.5"
                fill="rgba(250,245,240,0.82)"
              />
              <circle
                cx="55"
                cy="55"
                r={ringRadius}
                stroke="#9e4b1c"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="transition-[stroke-dashoffset] duration-75"
              />
            </svg>
            <span className="absolute text-center text-[10px] font-extrabold uppercase leading-tight tracking-[0.2em] text-[#26150e]">
              {spraying ? `${Math.round(progress * 100)}%` : "Hold\nto Spray"}
            </span>
          </button>

          <p className="text-[11px] font-medium tracking-[0.05em] text-[#5e3f2d] rounded-full bg-[#faf5f0]/80 px-4 py-1 backdrop-blur-sm">
            Press &amp; hold to mist the room — or{" "}
            <button
              data-skip="true"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSkip();
              }}
              className="underline underline-offset-4 font-bold text-[#9e4b1c] hover:text-[#26150e] cursor-pointer"
            >
              skip intro
            </button>
          </p>
        </div>
      </div>

      {/* Layer 3 (z-50): Ivory bloom flash when ring hits 100% */}
      <div
        className="pointer-events-none fixed inset-0 z-50 transition-opacity duration-500"
        style={{
          backgroundColor: "#faf5f0",
          opacity: blooming ? 1 : Math.pow(progress, 3) * 0.42,
        }}
      />
    </>
  );
}
