import type { Metadata } from "next";
import { Fraunces, Manrope, Anton } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MenuOverlay } from "@/components/MenuOverlay";
import { QuoteModal } from "@/components/QuoteModal";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
});

const anton = Anton({
  subsets: ["latin"],
  variable: "--font-anton",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "MEHAKVA — Mehak jo yaad rahe | B2B Home & Commercial Fragrances",
  description:
    "B2B product showcase of 19 signature MEHAKVA home fragrances across room sprays, diffuser oils, vaporizer oils, car hanging pods, and plug-in diffusers.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} ${anton.variable}`}
    >
      <body className="min-h-screen bg-[#eee4da] text-[#2b1416] antialiased selection:bg-[#6e1a1e] selection:text-[#f6f0e9]">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <MenuOverlay />
        <QuoteModal />
      </body>
    </html>
  );
}
