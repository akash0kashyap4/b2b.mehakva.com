"use client";

import React, { useState } from "react";

interface ProductImageProps {
  src: string;
  alt: string;
  name: string;
  color: string;
  className?: string;
  priority?: boolean;
}

/**
 * Displays product imagery using object-fit: contain so bottles are never cropped.
 * Falls back cleanly to a minimal styled placeholder tinted in the scent's hex color
 * if the image file is missing or fails to load.
 */
export function ProductImage({
  src,
  alt,
  name,
  color,
  className = "",
  priority = false,
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center p-6 text-center ${className}`}
        style={{ backgroundColor: `${color}14` }}
        role="img"
        aria-label={alt}
      >
        <div
          className="mb-3 flex h-28 w-20 flex-col items-center justify-center rounded-xl border-2 bg-[#fcf9f4] px-2 shadow-sm"
          style={{ borderColor: color }}
        >
          <span className="font-display text-[10px] font-semibold tracking-[0.18em] text-[#2b1416]">
            MEHAKVA
          </span>
          <span
            className="mt-1 font-display italic text-[11px] leading-tight"
            style={{ color }}
          >
            {name}
          </span>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#2b1416]/60">
          {color}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      onError={() => setFailed(true)}
      className={`h-full w-full object-contain ${className}`}
    />
  );
}
