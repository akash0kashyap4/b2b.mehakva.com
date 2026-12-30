# MEHAKVA Air Care — B2B Room & Air Freshener Showcase

Scroll-driven 3D B2B product showcase for **MEHAKVA** 300ML aerosol-free trigger spray air fresheners — built for hospitality, corporate offices, cafés, spas, car fleets, retail spaces, and bulk distributors across India.

> **Positioning:** Non-ecommerce B2B showcase (no cart, checkout, or D2C discount badges). Every primary action drives **Sample Box requests, Bulk Quotes (WhatsApp / Email), and printable B2B Line Sheets**.

## Tech Stack
- **Next.js 15** (App Router, TypeScript)
- **React Three Fiber + drei (`three.js`)** — Persistent fixed WebGL canvas with a procedural 300ML clear apothecary bottle, internal dip tube, colored liquid core, translucent pistol trigger-spray head, mist particles, and dynamic brushed-gold `CanvasTexture` MEHAKVA labels
- **Lenis** smooth scroll
- **Zustand** state management
- **Tailwind CSS v4**

## Signature Sections
1. **Trigger-Mist Preloader** — Press & hold to squeeze the 3D trigger sprayer, emit mist particles, and bloom into the showcase (with instant Skip option)
2. **Home Diagonal Carousel** — All 4 signature air fresheners on a diagonal arc over a rotating scalloped star-seal with dynamic per-scent mood blending
3. **Product Still-Life Hero** — Diagonal editorial lockup, swaying sunlit leaf shadows, travertine plinth, botanical accents, and floating space cards
4. **Performance Story** — Scroll-revealed words, velocity-reactive marquee, 360° bottle showcase turn, and interactive mist test
5. **Other Variants & B2B Packs** — Full-width concave draggable perspective arc with the active scent docked in the center dashed slot
6. **Into the Air (3D Word Tunnel)** — Pinned scroll tunnel with radiating aroma & space keywords
7. **Composition & Commercial Spec Sheet** — Circular rotating note ring, Top / Heart / Base pyramid, and editable B2B procurement specs
8. **Built for Spaces** — Filterable draggable arc (`HOTELS`, `OFFICES`, `CAFÉS`, `SPAS`, `CAR FLEETS`, `RETAIL`)
9. **B2B Footer CTA & Magnetic Quote Orb** — Cursor mist canvas, WhatsApp (`+91-8287725668`), copy-email (`support@mehakva.com`), and printable **`/catalog`** Line Sheet

## Single Source of Truth
Edit all product copy, aroma notes, colors, MOQ, master carton counts, shelf life, and contact info in:
- [`src/data/products.ts`](src/data/products.ts)

## Local Development
```bash
npm install
npm run dev
```
Build for production:
```bash
npm run build
npm start
```
