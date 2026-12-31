"use client";

import React, { useState } from "react";
import { Check, Mail, Send, Sparkles, X } from "lucide-react";
import { B2B_FORMATS, BRAND, PRODUCTS } from "@/lib/products";
import { useB2BStore } from "@/store/useB2BStore";

export function QuoteModal() {
  const quoteOpen = useB2BStore((s) => s.quoteOpen);
  const closeQuote = useB2BStore((s) => s.closeQuote);
  const sampleList = useB2BStore((s) => s.sampleList);
  const toggleSample = useB2BStore((s) => s.toggleSample);
  const selectAllSamples = useB2BStore((s) => s.selectAllSamples);

  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [format, setFormat] = useState("All Formats / Discovery Kit");
  const [sector, setSector] = useState("Hotels & Resorts");
  const [volume, setVolume] = useState("Sample Kit + MOQ Tier Pricing");
  const [submitted, setSubmitted] = useState(false);

  if (!quoteOpen) return null;

  const chosenNames =
    sampleList.length > 0
      ? PRODUCTS.filter((p) => sampleList.includes(p.slug)).map((p) => p.name)
      : ["All 19 Scents Discovery Evaluation"];

  const brief = [
    `MEHAKVA B2B Inquiry (${BRAND.website})`,
    `Company: ${company || "-"}`,
    `Contact: ${name || "-"} | ${phone || "-"} | ${email || "-"}`,
    `Sector: ${sector}`,
    `Format Interest: ${format}`,
    `Volume / Goal: ${volume}`,
    `Scents (${sampleList.length || "All"}): ${chosenNames.join(", ")}`,
  ].join("\n");

  const mailtoUrl = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `B2B Inquiry — ${company || name || "MEHAKVA"}`
  )}&body=${encodeURIComponent(brief)}`;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#2b1416]/65 backdrop-blur-sm p-4"
      onClick={() => {
        setSubmitted(false);
        closeQuote();
      }}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#2b1416]/15 bg-[#f6f0e9] text-[#2b1416] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-[#2b1416]/12 px-6 py-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#b3261e]">
              Wholesale · Sample Kit · Private Label
            </p>
            <h2 className="font-display text-2xl mt-0.5">
              Request B2B <span className="italic text-[#6e1a1e]">Quote</span>
            </h2>
          </div>
          <button
            onClick={() => {
              setSubmitted(false);
              closeQuote();
            }}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#2b1416]/15 hover:bg-[#6e1a1e] hover:text-[#f6f0e9] transition cursor-pointer"
            aria-label="Close quote modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="p-6 md:p-8 text-center space-y-4 overflow-y-auto">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#6e1a1e] text-[#f6f0e9]">
              <Check className="h-6 w-6" />
            </div>
            <h3 className="font-display text-2xl">
              Your B2B brief is <span className="italic text-[#b3261e]">ready.</span>
            </h3>
            <pre className="rounded-2xl border border-[#2b1416]/12 bg-white p-4 text-left text-xs whitespace-pre-wrap max-h-48 overflow-y-auto">
              {brief}
            </pre>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <a
                href={mailtoUrl}
                className="inline-flex items-center gap-2 rounded-full bg-[#6e1a1e] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f6f0e9] hover:bg-[#b3261e] transition"
              >
                <Mail className="h-4 w-4" />
                Send to {BRAND.email}
              </a>
            </div>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="flex flex-1 flex-col overflow-hidden"
          >
            <div className="flex-1 space-y-4 overflow-y-auto p-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#2b1416]/70">
                    Select Scents ({sampleList.length}/19)
                  </span>
                  <button
                    type="button"
                    onClick={() => selectAllSamples(PRODUCTS.map((p) => p.slug))}
                    className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#b3261e] hover:underline cursor-pointer"
                  >
                    <Sparkles className="h-3 w-3" />
                    Select All 19
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto rounded-xl border border-[#2b1416]/10 bg-white/70 p-2.5">
                  {PRODUCTS.map((p) => {
                    const on = sampleList.includes(p.slug);
                    return (
                      <button
                        type="button"
                        key={p.slug}
                        onClick={() => toggleSample(p.slug)}
                        className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold transition cursor-pointer"
                        style={{
                          borderColor: on ? p.color : "rgba(43,20,22,0.16)",
                          backgroundColor: on ? `${p.color}20` : "#ffffff",
                        }}
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: p.color }}
                        />
                        {p.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <input
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company / Property Name *"
                  className="rounded-xl border border-[#2b1416]/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#6e1a1e]"
                />
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contact Person *"
                  className="rounded-xl border border-[#2b1416]/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#6e1a1e]"
                />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Work Email *"
                  className="rounded-xl border border-[#2b1416]/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#6e1a1e]"
                />
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone / WhatsApp *"
                  className="rounded-xl border border-[#2b1416]/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#6e1a1e]"
                />
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="rounded-xl border border-[#2b1416]/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#6e1a1e]"
                >
                  <option>Hotels &amp; Resorts</option>
                  <option>Corporate Offices &amp; Coworking</option>
                  <option>Cafés, Lounges &amp; Retail</option>
                  <option>Spas, Clinics &amp; Wellness</option>
                  <option>Car Showrooms &amp; Fleets</option>
                  <option>Distributor / Private Label</option>
                </select>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  className="rounded-xl border border-[#2b1416]/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#6e1a1e]"
                >
                  <option>All Formats / Discovery Kit</option>
                  {B2B_FORMATS.map((f) => (
                    <option key={f.name}>
                      {f.name} ({f.size})
                    </option>
                  ))}
                </select>
              </div>

              <select
                value={volume}
                onChange={(e) => setVolume(e.target.value)}
                className="w-full rounded-xl border border-[#2b1416]/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#6e1a1e]"
              >
                <option>Sample Kit + MOQ Tier Pricing</option>
                <option>50–250 units (Starter Wholesale)</option>
                <option>250–1,000+ units (Master Cartons / Contract)</option>
                <option>Private Label / Custom OEM Supply</option>
              </select>
            </div>

            <div className="flex items-center justify-between border-t border-[#2b1416]/12 bg-[#eee4da] px-6 py-4">
              <span className="text-xs text-[#2b1416]/65">{BRAND.email}</span>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#6e1a1e] px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f6f0e9] hover:bg-[#b3261e] transition cursor-pointer"
              >
                Prepare B2B Quote
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
