import type { Metadata } from "next";
import { Fraunces, Manrope, Anton } from "next/font/google";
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
  title: "MEHAKVA Air Care — B2B Room & Air Freshener Showcase",
  description:
    "Commercial B2B showcase of MEHAKVA 300ML aerosol-free trigger spray air fresheners. Built for hotels, corporate offices, cafés, spas, car fleets, and bulk distributors across India.",
  keywords: [
    "MEHAKVA",
    "B2B air freshener",
    "room freshener wholesale India",
    "aerosol-free air freshener",
    "hospitality room spray",
    "corporate air care",
    "300ml trigger spray air freshener",
  ],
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
      <body className="antialiased selection:bg-[#9e4b1c] selection:text-[#faf5f0]">
        {children}
      </body>
    </html>
  );
}
