# MEHAKVA — Home Fragrance Showcase

> **Mehak jo yaad rahe**

A 19-scent home fragrance showcase for **MEHAKVA** (room spray, diffuser oil, vaporizer oil, car hanging pods, plug-in diffuser), inspired by the visual system and editorial layout of `perfume-ecorce-showcase` (`DESIGN.md` Rouge Oxblood palette, `Fraunces` + `Anton` + `Manrope` typography, rotating scalloped star-seal, clean product focus, giant wordmark footer).

## Run Locally

```bash
npm install && npm run dev
```

Open `http://localhost:3000`.

Production build:

```bash
npm run build && npm start
```

## Pages & Features

- **Home (`/`)** — Large uncropped hero lineup (`pink-blossom-hero.jpg`), Brand Story with rotating star seal, Featured Scents grid, Mood/Notes filter shortcuts, Contact Footer (`hello@mehakva.com`, `www.mehakva.com`).
- **Shop (`/shop`)** — All **19 scents**, filter by mood/note or search, responsive grid (1 col mobile, 2 sm, 3 lg, 4 xl). Every card uses a fixed `1:1` plain surface with `object-fit: contain` (never cropped) and subtle `scale(1.05)` hover zoom.
- **Product Detail (`/products/[slug]`)** — Large `1:1` `object-contain` product image, scent notes, description, interactive **Size Table** (`Room Spray 200 ml`, `Mist Humidifier Oil 1 L`, `Diffuser Oil 100 ml / 1 L`, `Vaporizer Oil (RTU) 100 ml / 1 L`, `Car Hanging Pods 10 ml`, `Plug In 45 ml`), quantity picker, and working slide-over **Add to Cart** drawer (demo checkout — no live payment).

## How to Replace Product Images

1. Prepare your square (`1:1`, e.g., `800×800` or `1200×1200`) product photo on a plain light background.
2. Save it with the exact slug filename in **`public/products/{scent-slug}.png`**, overwriting the placeholder:
   - `lemongrass-trail.png`, `lavender-hush.png`, `orchard-mandarin.png`, `oudh-ember.png`, `sea-breeze.png`, `mocha-grove.png`, `rose-velvet.png`, `amber-mukhallat.png`, `vanilla-dusk.png`, `sandal-dream.png`, `lemon-zest-grove.png`, `velvet-musk.png`, `pink-blossom.png` *(already uses the real studio photo)*, `melon-splash.png`, `dhoop-smoke.png`, `tropical-basket.png`, `cinnamon-glow.png`, `jasmine-mist.png`, `caramel-toast.png`
3. If an image file is deleted or fails to load, `<ProductImage />` automatically shows a clean styled placeholder with `MEHAKVA`, the scent name, and its hex color.
4. To replace the wide Home hero image, overwrite `public/images/scents/pink-blossom-hero.jpg`.

## How to Edit Product Data & Prices

All 19 scents live in a single file: **`src/data/products.json`**.

```json
{
  "slug": "lemongrass-trail",
  "name": "Lemongrass Trail",
  "notes": ["citrus", "herbal", "fresh"],
  "color": "#7A9A3A",
  "description": "Crisp crushed lemongrass stalks...",
  "image": "/products/lemongrass-trail.png",
  "sizes": [
    { "type": "Room Spray", "size": "200 ml", "price": 349 }
  ]
}
```

*Note:* Current prices are placeholder INR values — update them directly in `src/data/products.json`. Adding or removing a scent automatically updates `/shop`, mood filter pills, and static `/products/[slug]` routes.
