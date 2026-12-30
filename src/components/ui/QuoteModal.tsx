"use client";

import React, { useEffect, useState } from "react";
import { Check, MessageCircle, Mail, X, Send, Sparkles } from "lucide-react";
import { BRAND, PRODUCTS } from "@/data/products";
import { useShowcaseStore } from "@/store/useShowcaseStore";

export function QuoteModal() {
  const quoteOpen = useShowcaseStore((s) => s.quoteOpen);
  const closeQuote = useShowcaseStore((s) => s.closeQuote);
  const sampleList = useShowcaseStore((s) => s.sampleList);
  const toggleSampleItem = useShowcaseStore((s) => s.toggleSampleItem);
  const addAllSamples = useShowcaseStore((s) => s.addAllSamples);

  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [sector, setSector] = useState("Hotel / Hospitality");
  const [quantity, setQuantity] = useState("50–200 bottles (Starter Bulk)");
  const [privateLabel, setPrivateLabel] = useState(false);
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (quoteOpen) {
      setSubmitted(false);
    }
  }, [quoteOpen]);

  if (!quoteOpen) return null;

  const selectedNames =
    sampleList.length > 0
      ? PRODUCTS.filter((p) => sampleList.includes(p.slug)).map((p) => `${p.name} (300ML)`)
      : ["4-in-1 B2B Discovery Sample Kit (All 4 variants)"];

  const inquiryText = [
    `Hello MEHAKVA B2B Team,`,
    ``,
    `Inquiry Type: ${quantity === "4-in-1 Sample Kit (Evaluation)" ? "Sample Kit Request" : "Bulk Wholesale Quote"}`,
    `Company: ${company || "-"}`,
    `Contact: ${name || "-"}`,
    `Phone: ${phone || "-"}`,
    `Email: ${email || "-"}`,
    `Business Sector: ${sector}`,
    `Estimated Volume: ${quantity}`,
    `Variants Interested: ${selectedNames.join(", ")}`,
    `Private Label / Custom Branding: ${privateLabel ? "Yes, please share MOQ" : "No, MEHAKVA branded"}`,
    notes ? `Notes: ${notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    inquiryText
  )}`;
  const mailtoUrl = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `B2B Inquiry — ${company || name || "MEHAKVA Air Care"}`
  )}&body=${encodeURIComponent(inquiryText)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#1a0f0a]/65 backdrop-blur-sm p-4 md:p-6 overflow-y-auto"
      onClick={closeQuote}
    >
      <div
        className="relative w-full max-w-2xl rounded-[28px] bg-[#faf5f0] text-[#26150e] shadow-2xl border border-[#26150e]/10 overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between border-b border-[#26150e]/10 px-6 py-5 md:px-8">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#9e4b1c]">
              Wholesale · Samples · Private Label
            </p>
            <h2 className="font-display text-2xl md:text-3xl leading-tight mt-1">
              Request B2B <span className="italic text-[#9e4b1c]">Quote</span>
            </h2>
          </div>
          <button
            onClick={closeQuote}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#26150e]/15 hover:bg-[#26150e] hover:text-[#faf5f0] transition cursor-pointer"
            aria-label="Close Quote Modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="p-6 md:p-8 flex flex-col items-center text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#9e4b1c] text-[#faf5f0]">
              <Check className="h-7 w-7" />
            </div>
            <h3 className="font-display text-2xl md:text-3xl mb-2">
              Your inquiry summary is <span className="italic text-[#9e4b1c]">ready.</span>
            </h3>
            <p className="text-sm text-[#5c4334] max-w-md leading-relaxed mb-6">
              Because this is a direct B2B showcase without checkout, send your pre-filled brief directly to our team via WhatsApp or Email for the fastest quote.
            </p>

            <div className="w-full rounded-2xl bg-[#efe6dc] border border-[#26150e]/10 p-4 text-left text-xs font-mono text-[#3a2419] whitespace-pre-wrap mb-6 max-h-48 overflow-y-auto">
              {inquiryText}
            </div>

            <div className="flex flex-wrap justify-center gap-3 w-full">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full bg-[#1a7f4b] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white hover:bg-[#15693d] transition"
              >
                <MessageCircle className="h-4 w-4" />
                Send on WhatsApp
              </a>
              <a
                href={mailtoUrl}
                className="flex items-center gap-2 rounded-full bg-[#26150e] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#faf5f0] hover:bg-[#3d2318] transition"
              >
                <Mail className="h-4 w-4" />
                Send via Email
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col max-h-[calc(92vh-88px)]">
            <div className="p-5 md:px-8 md:py-5 space-y-4 overflow-y-auto flex-1">
            {/* Variant selector */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5c4334]">
                  Variants for Sample / Quote
                </label>
                <button
                  type="button"
                  onClick={addAllSamples}
                  className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#9e4b1c] hover:underline cursor-pointer"
                >
                  <Sparkles className="h-3 w-3" />
                  Select All 4
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {PRODUCTS.map((p) => {
                  const active = sampleList.includes(p.slug);
                  return (
                    <button
                      type="button"
                      key={p.slug}
                      onClick={() => toggleSampleItem(p.slug)}
                      className="rounded-xl border px-3 py-2 text-left text-xs font-semibold transition cursor-pointer"
                      style={{
                        borderColor: active ? p.mood.accent : "rgba(38,21,14,0.14)",
                        backgroundColor: active ? `${p.mood.accent}18` : "#ffffff",
                        color: active ? p.mood.ink : "#5c4334",
                      }}
                    >
                      <span
                        className="inline-block h-2 w-2 rounded-full mr-1.5"
                        style={{ backgroundColor: p.mood.liquid }}
                      />
                      {p.shortName}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#5c4334]">
                  Company / Property Name *
                </span>
                <input
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g., Grand Courtyard Hotel"
                  className="mt-1.5 w-full rounded-xl border border-[#26150e]/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#9e4b1c]"
                />
              </label>

              <label className="block">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#5c4334]">
                  Contact Person *
                </span>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="mt-1.5 w-full rounded-xl border border-[#26150e]/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#9e4b1c]"
                />
              </label>

              <label className="block">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#5c4334]">
                  Phone / WhatsApp *
                </span>
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="mt-1.5 w-full rounded-xl border border-[#26150e]/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#9e4b1c]"
                />
              </label>

              <label className="block">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#5c4334]">
                  Work Email
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="procurement@company.com"
                  className="mt-1.5 w-full rounded-xl border border-[#26150e]/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#9e4b1c]"
                />
              </label>

              <label className="block">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#5c4334]">
                  Business Sector
                </span>
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#26150e]/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#9e4b1c]"
                >
                  <option>Hotel / Hospitality</option>
                  <option>Corporate Office / Coworking</option>
                  <option>Café / Restaurant / Lounge</option>
                  <option>Spa / Salon / Wellness</option>
                  <option>Car Showroom / Detailing / Fleet</option>
                  <option>Retail / Boutique</option>
                  <option>Distributor / Reseller</option>
                </select>
              </label>

              <label className="block">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#5c4334]">
                  Estimated Volume
                </span>
                <select
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#26150e]/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#9e4b1c]"
                >
                  <option>4-in-1 Sample Kit (Evaluation)</option>
                  <option>50–200 bottles (Starter Bulk)</option>
                  <option>200–1,000 bottles (Master Cartons)</option>
                  <option>1,000+ bottles (Recurring / Contract)</option>
                  <option>Private Label / Custom OEM</option>
                </select>
              </label>
            </div>

            <label className="flex items-center gap-2.5 text-xs font-medium text-[#4a3123] cursor-pointer">
              <input
                type="checkbox"
                checked={privateLabel}
                onChange={(e) => setPrivateLabel(e.target.checked)}
                className="h-4 w-4 accent-[#9e4b1c]"
              />
              Interested in Private Label / Co-Branded Custom Labels
            </label>

            <label className="block">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#5c4334]">
                Delivery City &amp; Notes
              </span>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="City, GST details, preferred delivery timeline..."
                className="mt-1.5 w-full rounded-xl border border-[#26150e]/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#9e4b1c] resize-none"
              />
            </label>

            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 md:px-8 border-t border-[#26150e]/10 bg-[#faf5f0] shrink-0">
              <p className="text-[11px] text-[#6d5242]">
                Direct desk: <span className="font-semibold">{BRAND.phone}</span>
              </p>
              <div className="flex items-center gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 rounded-full border border-[#1a7f4b]/30 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#1a7f4b] hover:bg-[#1a7f4b]/10 transition"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Quick WhatsApp
                </a>
                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-full bg-[#26150e] px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#faf5f0] hover:bg-[#9e4b1c] transition cursor-pointer"
                >
                  Prepare Inquiry
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
