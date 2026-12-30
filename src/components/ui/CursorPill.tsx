"use client";

import React, { useEffect, useRef } from "react";
import { useShowcaseStore } from "@/store/useShowcaseStore";

export function CursorPill() {
  const cursorLabel = useShowcaseStore((s) => s.cursorLabel);
  const pillRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -200, y: -200, tx: -200, ty: -200 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pos.current.tx = e.clientX;
      pos.current.ty = e.clientY;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    const loop = () => {
      pos.current.x += (pos.current.tx - pos.current.x) * 0.2;
      pos.current.y += (pos.current.ty - pos.current.y) * 0.2;
      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={pillRef}
      className={`pointer-events-none fixed left-0 top-0 z-[70] hidden md:flex items-center justify-center rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition-opacity duration-200 ${
        cursorLabel ? "opacity-100 scale-100" : "opacity-0 scale-75"
      }`}
      style={{
        backgroundColor: "#26150e",
        color: "#faf5f0",
        boxShadow: "0 8px 28px rgba(38, 21, 14, 0.22)",
      }}
      aria-hidden="true"
    >
      {cursorLabel}
    </div>
  );
}
