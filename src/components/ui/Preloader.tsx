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
    <div
      className={`fixed inset-0 z-40 flex flex-col items-center justify-between px-6 py-8 md:py-10 select-none transition-opacity duration-700 ${
        blooming ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{
        background:
          "radial-gradient(circle at 50% 48%, #f8f2ea 0%, #efe4d7 58%, #e4d4c2 100%)",
      }}
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest("button[data-skip]")) return;
        holdRef.current = true;
        onSprayStart();
      }}
    >
      {/* Top brand mark */}
      <div className="flex flex-col items-center text-center pointer-events-none">
        <MehakvaEmblem className="h-6 w-6 mb-1.5" color="#9e4b1c" />
        <p className="font-display text-lg tracking-[0.28em] text-[#26150e]">
          {BRAND.name}
        </p>
        <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#7a5038] mt-1">
          B2B Commercial Air Care · {BRAND.origin}
        </p>
      </div>

      {/* Subtle backdrop typographic scenery behind 3D bottle */}
      <div className="pointer-events-none fixed inset-0 flex items-center justify-center overflow-hidden">
        <span className="font-condensed text-[20vw] leading-none uppercase tracking-tight text-[#4e2a18]/[0.045] whitespace-nowrap">
          AIR FRESHENER
        </span>
      </div>

      {/* Bottom hold-to-spray control */}
      <div className="relative z-50 flex flex-col items-center gap-4">
        <div className="relative flex h-28 w-28 items-center justify-center">
          <svg
            viewBox="0 0 110 110"
            className="h-full w-full -rotate-90"
          >
            <circle
              cx="55"
              cy="55"
              r={ringRadius}
              stroke="#26150e"
              strokeOpacity="0.14"
              strokeWidth="2.5"
              fill="rgba(250,245,240,0.68)"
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
        </div>

        <p className="text-[11px] font-medium tracking-[0.06em] text-[#5e3f2d]">
          Press &amp; hold anywhere to mist the room — or{" "}
          <button
            data-skip="true"
            onClick={(e) => {
              e.stopPropagation();
              onSkip();
            }}
            className="underline underline-offset-4 font-semibold text-[#9e4b1c] hover:text-[#26150e] cursor-pointer"
          >
            skip intro
          </button>
        </p>
      </div>

      {/* Bloom flash overlay when ring reaches 100% */}
      <div
        className="pointer-events-none fixed inset-0 z-[60] transition-opacity duration-500"
        style={{
          backgroundColor: "#faf5f0",
          opacity: blooming ? 1 : Math.pow(progress, 3) * 0.45,
        }}
      />
    </div>
  );
}
