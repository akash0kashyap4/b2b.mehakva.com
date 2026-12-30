"use client";

import React from "react";

interface StarSealProps {
  sealColor: string;
  goldColor?: string;
  manifesto: string;
  notesRing?: string;
  className?: string;
}

/**
 * Generates an 8-point concave scalloped star-seal path matching the ÉCORCE hero centerpiece.
 */
function buildStarSealPath(cx: number, cy: number, rOuter: number, rInner: number, points = 8) {
  let d = "";
  const step = (Math.PI * 2) / points;
  for (let i = 0; i < points; i++) {
    const a0 = i * step - Math.PI / 2;
    const aMid = a0 + step / 2;
    const a1 = (i + 1) * step - Math.PI / 2;

    const x0 = cx + Math.cos(a0) * rOuter;
    const y0 = cy + Math.sin(a0) * rOuter;
    const xc = cx + Math.cos(aMid) * rInner;
    const yc = cy + Math.sin(aMid) * rInner;
    const x1 = cx + Math.cos(a1) * rOuter;
    const y1 = cy + Math.sin(a1) * rOuter;

    if (i === 0) {
      d += `M ${x0.toFixed(1)} ${y0.toFixed(1)} `;
    }
    d += `Q ${xc.toFixed(1)} ${yc.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)} `;
  }
  return d + "Z";
}

export function StarSeal({
  sealColor,
  goldColor = "#d9b44a",
  manifesto,
  notesRing = "ROASTED COFFEE • VANILLA CREAM • MARINE BREEZE • FRENCH LAVENDER",
  className = "",
}: StarSealProps) {
  const outerPath = buildStarSealPath(500, 500, 468, 348, 8);
  const innerPath = buildStarSealPath(500, 500, 444, 328, 8);

  // Clean non-overlapping text lengths computed against circle circumferences:
  // Outer ring r = 282 -> C = 1771
  // Inner ring r = 212 -> C = 1332
  const cleanManifesto = manifesto.replace(/•\s*$/, "").trim();
  const cleanNotes = notesRing.replace(/•\s*$/, "").trim();

  return (
    <svg viewBox="0 0 1000 1000" className={className} aria-hidden="true">
      <defs>
        <path
          id="sealOuterManifesto"
          d="M 500, 500 m -282, 0 a 282,282 0 1,1 564,0 a 282,282 0 1,1 -564,0"
        />
        <path
          id="sealInnerNotes"
          d="M 500, 500 m -212, 0 a 212,212 0 1,1 424,0 a 212,212 0 1,1 -424,0"
        />
        <filter id="sealGrain" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="2" result="noise" />
          <feColorMatrix
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.08 0"
          />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>

      {/* Filled scalloped star silhouette */}
      <path
        d={outerPath}
        fill={sealColor}
        style={{ transition: "fill 450ms ease" }}
      />
      <path d={outerPath} fill="#ffffff" filter="url(#sealGrain)" opacity="0.6" />

      {/* Gold hairline inner border */}
      <path
        d={innerPath}
        fill="none"
        stroke={goldColor}
        strokeWidth="2.4"
        strokeOpacity="0.68"
      />

      {/* Precision compass dial ticks */}
      <circle
        cx="500"
        cy="500"
        r="242"
        fill="none"
        stroke={goldColor}
        strokeWidth="1.2"
        strokeOpacity="0.45"
        strokeDasharray="2 10"
      />
      <circle
        cx="500"
        cy="500"
        r="190"
        fill="none"
        stroke={goldColor}
        strokeWidth="1"
        strokeOpacity="0.32"
      />

      {/* Rotating manifesto ring (single clean pass — ZERO overlap) */}
      <g className="seal-spin" style={{ transformOrigin: "500px 500px" }}>
        <text
          fill="#f6ead7"
          fontSize="24"
          fontWeight="600"
          letterSpacing="5.5"
          fontFamily="var(--font-display), Georgia, serif"
        >
          <textPath href="#sealOuterManifesto" startOffset="0%" textLength="1700" lengthAdjust="spacing">
            {`${cleanManifesto}  ✦  ${cleanManifesto}`}
          </textPath>
        </text>
      </g>

      {/* Counter-rotating aroma notes ring (single clean pass — ZERO overlap) */}
      <g className="seal-spin-reverse" style={{ transformOrigin: "500px 500px" }}>
        <text
          fill={goldColor}
          fillOpacity="0.92"
          fontSize="14.5"
          fontWeight="700"
          letterSpacing="3.8"
          fontFamily="var(--font-sans), Arial, sans-serif"
        >
          <textPath href="#sealInnerNotes" startOffset="0%" textLength="1270" lengthAdjust="spacing">
            {`${cleanNotes}  •  ${cleanNotes}`}
          </textPath>
        </text>
      </g>
    </svg>
  );
}
