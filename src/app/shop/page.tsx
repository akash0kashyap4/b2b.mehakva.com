import React, { Suspense } from "react";
import { ShopClient } from "@/components/ShopClient";

export const metadata = {
  title: "Shop All 19 Scents — MEHAKVA Home Fragrances",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#2b1416]/60">
          Loading collection...
        </div>
      }
    >
      <ShopClient />
    </Suspense>
  );
}
