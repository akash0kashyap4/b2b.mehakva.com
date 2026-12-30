import * as THREE from "three";
import type { AirFreshenerProduct } from "@/data/products";

const textureCache = new Map<string, THREE.CanvasTexture>();

function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * Generates a high-resolution brushed metallic gold MEHAKVA label texture
 * matching the physical 300ML trigger-spray bottles.
 */
export function getMehakvaLabelTexture(product: AirFreshenerProduct): THREE.CanvasTexture {
  const cached = textureCache.get(product.slug);
  if (cached) return cached;

  const w = 1024;
  const h = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  // Background transparent outside rounded rect
  ctx.clearRect(0, 0, w, h);

  const pad = 34;
  const lw = w - pad * 2;
  const lh = h - pad * 2;

  // Metallic brushed-gold gradient
  ctx.save();
  roundedRect(ctx, pad, pad, lw, lh, 56);
  ctx.clip();

  const grad = ctx.createLinearGradient(0, 0, w, h * 0.25);
  grad.addColorStop(0, "#b88a18");
  grad.addColorStop(0.22, "#f0d359");
  grad.addColorStop(0.42, "#d8af2e");
  grad.addColorStop(0.62, "#f8e27c");
  grad.addColorStop(0.84, "#cfa424");
  grad.addColorStop(1, "#a97b14");
  ctx.fillStyle = grad;
  ctx.fillRect(pad, pad, lw, lh);

  // Subtle vertical specular highlight across center
  const spec = ctx.createLinearGradient(w * 0.25, 0, w * 0.78, 0);
  spec.addColorStop(0, "rgba(255,255,255,0)");
  spec.addColorStop(0.48, "rgba(255,252,220,0.34)");
  spec.addColorStop(0.54, "rgba(255,252,220,0.16)");
  spec.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = spec;
  ctx.fillRect(pad, pad, lw, lh);

  // Fine horizontal brushed lines
  ctx.strokeStyle = "rgba(95, 68, 8, 0.08)";
  ctx.lineWidth = 1;
  for (let y = pad; y < h - pad; y += 3) {
    if ((y * 17) % 5 === 0) {
      ctx.beginPath();
      ctx.moveTo(pad, y);
      ctx.lineTo(w - pad, y);
      ctx.stroke();
    }
  }

  // Thin inner black frame border (matching actual MEHAKVA bottle label)
  roundedRect(ctx, pad + 26, pad + 26, lw - 52, lh - 52, 42);
  ctx.strokeStyle = "#161108";
  ctx.lineWidth = 9;
  ctx.stroke();

  // Outer hair border
  roundedRect(ctx, pad + 8, pad + 8, lw - 16, lh - 16, 50);
  ctx.strokeStyle = "rgba(22, 17, 8, 0.42)";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Wordmark: MEHAKVA
  ctx.fillStyle = "#140f08";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "600 128px Georgia, 'Times New Roman', serif";
  ctx.fillText("MEHAKVA", w / 2, 185);

  // Subtle decorative emblem (bottle ring + diamond crown + flame/leaf drop)
  const cx = w / 2;
  const cy = 435;
  ctx.strokeStyle = "#140f08";
  ctx.fillStyle = "#140f08";

  // Diamond stopper at top of circle
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(cx - 58, cy - 196);
  ctx.lineTo(cx + 58, cy - 196);
  ctx.lineTo(cx + 76, cy - 164);
  ctx.lineTo(cx + 42, cy - 128);
  ctx.lineTo(cx - 42, cy - 128);
  ctx.lineTo(cx - 76, cy - 164);
  ctx.closePath();
  ctx.stroke();

  // Open circle body
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.arc(cx, cy, 134, -Math.PI * 0.37, Math.PI * 1.37);
  ctx.stroke();

  // Inner flame / botanical leaf silhouette
  ctx.beginPath();
  ctx.moveTo(cx, cy - 92);
  ctx.bezierCurveTo(cx - 26, cy - 35, cx - 32, cy + 45, cx - 10, cy + 102);
  ctx.bezierCurveTo(cx + 12, cy + 68, cx + 24, cy + 10, cx + 10, cy - 42);
  ctx.bezierCurveTo(cx + 16, cy - 55, cx + 12, cy - 82, cx, cy - 92);
  ctx.fill();

  // Left leaf
  ctx.beginPath();
  ctx.moveTo(cx - 18, cy + 104);
  ctx.bezierCurveTo(cx - 88, cy + 72, cx - 102, cy + 12, cx - 72, cy - 22);
  ctx.bezierCurveTo(cx - 52, cy + 28, cx - 32, cy + 64, cx - 18, cy + 104);
  ctx.fill();

  // Right leaf
  ctx.beginPath();
  ctx.moveTo(cx + 16, cy + 104);
  ctx.bezierCurveTo(cx + 84, cy + 68, cx + 98, cy + 14, cx + 68, cy - 18);
  ctx.bezierCurveTo(cx + 48, cy + 26, cx + 30, cy + 64, cx + 16, cy + 104);
  ctx.fill();

  // Inner tiny curl accent
  ctx.beginPath();
  ctx.moveTo(cx + 4, cy + 92);
  ctx.bezierCurveTo(cx + 46, cy + 52, cx + 52, cy + 8, cx + 28, cy - 14);
  ctx.bezierCurveTo(cx + 30, cy + 16, cx + 18, cy + 52, cx + 4, cy + 92);
  ctx.fill();

  // Scent Name (uppercase crisp sans)
  ctx.fillStyle = "#140f08";
  const nameText = product.name.toUpperCase();
  const nameFontSize = nameText.length > 15 ? 50 : nameText.length > 12 ? 58 : 66;
  ctx.font = `700 ${nameFontSize}px Manrope, Arial, sans-serif`;
  ctx.fillText(nameText, w / 2, 688);

  // AIR FRESHENER subtitle
  ctx.font = "700 40px Manrope, Arial, sans-serif";
  ctx.fillText("AIR FRESHENER", w / 2, 766);

  // Thin divider rule
  ctx.fillRect(w / 2 - 110, 810, 220, 4);

  // Volume text
  ctx.font = "700 35px Manrope, Arial, sans-serif";
  ctx.fillText("300ML", w / 2, 858);
  ctx.font = "700 32px Manrope, Arial, sans-serif";
  ctx.fillText("10.14 US. FL. OZ.", w / 2, 902);

  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;

  textureCache.set(product.slug, texture);
  return texture;
}
