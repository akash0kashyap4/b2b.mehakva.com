"use client";

import React from "react";
import type { AirFreshenerProduct } from "@/data/products";

export function BotanicalProps({ kind }: { kind: AirFreshenerProduct["propKind"] }) {
  if (kind === "coffee") {
    return (
      <div className="pointer-events-none absolute inset-x-0 -top-10 flex items-end justify-center gap-48 md:gap-72 z-20" aria-hidden="true">
        {/* Left roasted beans + leaf */}
        <svg viewBox="0 0 180 120" className="w-32 md:w-44 drop-shadow-md">
          <path d="M18 65 C38 15, 98 10, 128 52 C92 78, 42 84, 18 65Z" fill="#5e321a" fillOpacity="0.92" />
          <path d="M24 62 C55 44, 88 43, 122 52" stroke="#c48a54" strokeWidth="1.6" fill="none" opacity="0.6" />
          <ellipse cx="95" cy="92" rx="18" ry="11" transform="rotate(-18 95 92)" fill="#4a2612" />
          <path d="M80 92 Q95 86 110 92" stroke="#241006" strokeWidth="2.4" fill="none" />
          <ellipse cx="132" cy="98" rx="16" ry="10" transform="rotate(14 132 98)" fill="#5c3118" />
          <path d="M119 98 Q132 93 145 98" stroke="#241006" strokeWidth="2.2" fill="none" />
          <ellipse cx="64" cy="100" rx="15" ry="9" transform="rotate(10 64 100)" fill="#3b1d0d" />
          <path d="M51 100 Q64 95 77 100" stroke="#1e0d05" strokeWidth="2" fill="none" />
        </svg>
        {/* Right dried leaf */}
        <svg viewBox="0 0 160 120" className="w-28 md:w-40 drop-shadow-md -scale-x-100">
          <path d="M15 95 C42 20, 110 15, 148 34 C126 88, 72 108, 15 95Z" fill="#7c4322" fillOpacity="0.9" />
          <path d="M20 92 C60 66, 98 48, 142 36" stroke="#d9a46c" strokeWidth="1.6" fill="none" opacity="0.55" />
          <circle cx="42" cy="102" r="6" fill="#3e1e0d" />
          <circle cx="58" cy="106" r="4.5" fill="#522912" />
        </svg>
      </div>
    );
  }

  if (kind === "vanilla") {
    return (
      <div className="pointer-events-none absolute inset-x-0 -top-12 flex items-end justify-center gap-44 md:gap-72 z-20" aria-hidden="true">
        {/* Left vanilla orchid */}
        <svg viewBox="0 0 180 130" className="w-32 md:w-44 drop-shadow-md">
          <path d="M22 112 C62 102, 112 96, 162 110" stroke="#422813" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M35 118 C82 106, 128 104, 168 118" stroke="#593618" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <g transform="translate(86,58)">
            <ellipse cx="0" cy="-26" rx="13" ry="25" fill="#fff7e2" stroke="#dfc27a" />
            <ellipse cx="26" cy="-6" rx="12" ry="24" transform="rotate(66 26 -6)" fill="#fff4d6" stroke="#dfc27a" />
            <ellipse cx="-26" cy="-6" rx="12" ry="24" transform="rotate(-66 -26 -6)" fill="#fff4d6" stroke="#dfc27a" />
            <ellipse cx="16" cy="22" rx="11" ry="22" transform="rotate(142 16 22)" fill="#fff8e8" stroke="#dfc27a" />
            <ellipse cx="-16" cy="22" rx="11" ry="22" transform="rotate(-142 -16 22)" fill="#fff8e8" stroke="#dfc27a" />
            <circle cx="0" cy="0" r="8" fill="#d99f26" />
          </g>
        </svg>
        {/* Right golden amber blossom */}
        <svg viewBox="0 0 140 120" className="w-24 md:w-36 drop-shadow-md">
          <path d="M20 96 C54 22, 108 18, 128 50 C100 94, 58 110, 20 96Z" fill="#b5832c" fillOpacity="0.82" />
          <path d="M24 94 C62 66, 94 52, 122 50" stroke="#fff3c9" strokeWidth="1.6" fill="none" opacity="0.65" />
        </svg>
      </div>
    );
  }

  if (kind === "aqua") {
    return (
      <div className="pointer-events-none absolute inset-x-0 -top-12 flex items-end justify-center gap-44 md:gap-72 z-20" aria-hidden="true">
        <svg viewBox="0 0 170 130" className="w-32 md:w-44 drop-shadow-sm">
          <path d="M18 106 Q42 42 66 86 Q82 14 106 82 Q132 58 152 106 Z" fill="#63cae8" fillOpacity="0.34" stroke="#0d7490" strokeWidth="1.5" strokeOpacity="0.45" />
          <circle cx="48" cy="40" r="8" fill="#a8e8fb" fillOpacity="0.7" stroke="#ffffff" strokeWidth="1.2" />
          <circle cx="118" cy="30" r="5" fill="#c7f2ff" fillOpacity="0.8" />
          <circle cx="136" cy="54" r="9" fill="#8bdcf5" fillOpacity="0.5" stroke="#ffffff" strokeWidth="1.2" />
        </svg>
        <svg viewBox="0 0 140 120" className="w-24 md:w-36 drop-shadow-sm">
          <circle cx="66" cy="76" r="28" fill="url(#aquaOrb)" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.75" />
          <defs>
            <radialGradient id="aquaOrb" cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#6ed3f0" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#0d7490" stopOpacity="0.35" />
            </radialGradient>
          </defs>
          <circle cx="104" cy="44" r="7" fill="#c9f3ff" fillOpacity="0.8" />
        </svg>
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-x-0 -top-12 flex items-end justify-center gap-44 md:gap-72 z-20" aria-hidden="true">
      {/* Left lavender sprigs */}
      <svg viewBox="0 0 180 130" className="w-32 md:w-44 drop-shadow-md">
        <path d="M16 112 Q84 72 152 38" stroke="#4f6148" strokeWidth="2.8" fill="none" />
        <path d="M26 118 Q92 86 164 62" stroke="#5d7055" strokeWidth="2.4" fill="none" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <ellipse key={`a${i}`} cx={78 + i * 13} cy={76 - i * 7} rx="7" ry="4" transform={`rotate(-30 ${78 + i * 13} ${76 - i * 7})`} fill={i % 2 === 0 ? "#7c52a8" : "#9d78c4"} />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse key={`b${i}`} cx={94 + i * 14} cy={88 - i * 5} rx="6.5" ry="3.8" transform={`rotate(-22 ${94 + i * 14} ${88 - i * 5})`} fill={i % 2 === 0 ? "#8a62b5" : "#6c4391"} />
        ))}
      </svg>
      <svg viewBox="0 0 140 120" className="w-24 md:w-36 drop-shadow-md -scale-x-100">
        <path d="M20 104 Q72 62 118 32" stroke="#4f6148" strokeWidth="2.6" fill="none" />
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse key={`c${i}`} cx={64 + i * 12} cy={72 - i * 8} rx="7" ry="4" transform={`rotate(-35 ${64 + i * 12} ${72 - i * 8})`} fill={i % 2 === 0 ? "#7c52a8" : "#b291d6"} />
        ))}
      </svg>
    </div>
  );
}
