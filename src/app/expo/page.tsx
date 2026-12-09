"use client";

import React, { useState } from "react";
import {
  Building2,
  Check,
  CheckCircle2,
  Download,
  Layers,
  MapPin,
  Sparkles,
  Store,
  X,
} from "lucide-react";
import { BOOTH_TIERS, PAVILIONS } from "@/lib/data";

export default function ExpoPage() {
  const [selectedPavilion, setSelectedPavilion] = useState(PAVILIONS[0]);
  const [selectedTier, setSelectedTier] = useState(BOOTH_TIERS[1].id);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    brandName: "",
    contactName: "",
    email: "",
    phone: "",
    country: "United Arab Emirates",
    notes: "",
  });

  const activeTierObj = BOOTH_TIERS.find((b) => b.id === selectedTier) ?? BOOTH_TIERS[0];

  const EXHIBITOR_PDF_URL = "/downloads/The_Pet_Carpet_Dubai_2027_Exhibitor_Brochure.pdf";

  return (
    <div className="bg-[#0D0C0A] text-[#FBF9F5] pt-24">
      {/* HERO */}
      <section className="relative py-20 lg:py-28 border-b border-[#C59B38]/20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/luxury-niche-booth.jpg"
            alt="The Pet Carpet Luxury Niche Booths Architecture"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#11100E] via-[#11100E]/88 to-[#11100E]/65" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 border border-[#C59B38]/40 text-[10px] uppercase tracking-[0.26em] text-[#E6C675]">
              <Store className="w-3.5 h-3.5" />
              B2B Exhibitors · 150+ Luxury Brands
            </span>
            <h1 className="font-[family-name:var(--font-cinzel)] text-4xl sm:text-6xl leading-[1.08]">
              Mega Expo Village &amp; <br />
              <span className="text-gold-gradient">Luxury Niche Booths</span>
            </h1>
            <p className="font-[family-name:var(--font-cormorant)] italic text-xl sm:text-2xl text-[#FBF9F5]/85">
              Reinventing the exhibition experience: open-air twilight architectural boutiques crafted
              in walnut wood and brushed champagne gold at Dubai Sports City.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a href="#apply" className="btn-gold px-7 py-4 text-xs rounded-sm">
                Reserve a Luxury Niche
              </a>
              <a
                href={EXHIBITOR_PDF_URL}
                download="The_Pet_Carpet_Dubai_2027_Exhibitor_Brochure.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-outline px-7 py-4 text-xs rounded-none inline-flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Brochure (PDF)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ARCHITECTURAL COMPARISON: STANDARD VS LUXURY NICHE */}
      <section className="py-20 bg-[#1A1816] border-b border-[#C59B38]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#C59B38] mb-2">
              THE ARCHITECTURAL DIFFERENCE
            </p>
            <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl">
              Why Luxury Niche Booths Outperform Standard Expos
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 rounded-sm border border-white/10 bg-[#0D0C0A]/70 p-8 space-y-5">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#FBF9F5]/50">
                Conventional Trade Shows
              </span>
              <h3 className="font-[family-name:var(--font-cinzel)] text-2xl text-[#FBF9F5]/70">
                Standard Shell-Scheme Booths
              </h3>
              <ul className="space-y-3.5 text-sm text-[#FBF9F5]/55">
                {[
                  "White aluminum octanorm partitions & sterile fluorescent lights",
                  "Closed-off cubicles that discourage browsing and luxury dwell time",
                  "High custom build-out costs required just to look presentable",
                  "Noisy indoor exhibition halls stressful for pets and VIP buyers",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <X className="w-4 h-4 text-[#9E1B24] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 rounded-sm border border-[#E6C675]/50 bg-[#0D0C0A] overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-[0_25px_65px_rgba(0,0,0,0.65)]">
              <div className="md:col-span-5 relative min-h-[240px]">
                <img
                  src="/images/luxury-niche-booth.jpg"
                  alt="Custom Wood and Gold Luxury Niche Booth"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:col-span-7 p-8 space-y-5">
                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#E6C675]">
                  <Sparkles className="w-3.5 h-3.5" />
                  The Pet Carpet Signature Standard
                </span>
                <h3 className="font-[family-name:var(--font-cinzel)] text-2xl text-gold-gradient">
                  Custom Wood &amp; Gold Luxury Niches
                </h3>
                <ul className="space-y-3 text-sm text-[#FBF9F5]/85">
                  {[
                    "Turnkey dark walnut arches & brushed champagne gold trim included",
                    "Gallery-grade warm directional spotlights & museum vitrines",
                    "Open boutique promenade inviting Dubai's HNW pet owners",
                    "Built-in 100% Cashless RFID/NFC checkout & twilight outdoor ambiance",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-[#E6C675] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE VILLAGE FLOORPLAN */}
      <section className="py-24 bg-[#0D0C0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#C59B38] mb-2">
                DUBAI SPORTS CITY · INTERACTIVE ARCHITECTURAL MAP
              </p>
              <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl">
                Explore the Village Floorplan
              </h2>
            </div>
            <p className="text-xs text-[#FBF9F5]/65 max-w-md">
              Select any Pavilion district below to inspect niche availability, footfall adjacency to
              The Red Runway, and reserve directly for your brand.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Interactive Architectural Map */}
            <div className="lg:col-span-8 rounded-sm border border-[#C59B38]/30 bg-[#1A1816] p-5 sm:p-8 bg-editorial-grid">
              {/* Top Stage Bar */}
              <div className="mb-6 p-4 rounded-sm bg-gradient-to-r from-[#6E1017] via-[#9E1B24] to-[#6E1017] border border-[#E6C675]/50 text-center">
                <p className="font-[family-name:var(--font-cinzel)] text-xs sm:text-sm tracking-[0.28em] text-[#FBF9F5] font-semibold">
                  THE RED RUNWAY &amp; GRAND CORONATION GALA STAGE
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#F3DFAB] mt-0.5">
                  Central Fashion Spine · 16:00 – 23:00 Live Showcases
                </p>
              </div>

              {/* 8 Pavilion Interactive Blocks */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {PAVILIONS.map((pav) => {
                  const active = selectedPavilion.id === pav.id;
                  return (
                    <button
                      key={pav.id}
                      type="button"
                      onClick={() => setSelectedPavilion(pav)}
                      className={`p-4 rounded-sm border text-left transition-all cursor-pointer min-h-[118px] flex flex-col justify-between ${
                        active
                          ? "bg-[#C59B38]/20 border-[#E6C675] shadow-[0_0_28px_rgba(197,155,56,0.28)]"
                          : "bg-[#0D0C0A]/85 border-[#C59B38]/20 hover:border-[#C59B38]/55"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-[#E6C675]">{pav.code}</span>
                        <span className="w-2 h-2 rounded-full bg-emerald-400" title="Niches Open" />
                      </div>
                      <div>
                        <p className="font-[family-name:var(--font-cinzel)] text-xs font-semibold text-[#FBF9F5] leading-snug">
                          {pav.name}
                        </p>
                        <p className="text-[10px] text-[#FBF9F5]/55 mt-1">{pav.boothCount}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* South Entrance Strip */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-[10px] uppercase tracking-[0.18em]">
                <div className="p-3 bg-[#0D0C0A] border border-white/10 text-[#FBF9F5]/70">
                  VIP Valet &amp; Pet Check-In Gate
                </div>
                <div className="p-3 bg-[#0D0C0A] border border-emerald-500/25 text-emerald-300">
                  Vet Welfare &amp; Hydration Plaza
                </div>
                <div className="p-3 bg-[#0D0C0A] border border-[#C59B38]/25 text-[#E6C675]">
                  Country Delegations Plaza (54 m²+)
                </div>
              </div>
            </div>

            {/* Selected Pavilion Detail Inspector */}
            <div className="lg:col-span-4 rounded-sm border border-[#E6C675]/40 bg-[#1A1816] p-7 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#E6C675]">
                  {selectedPavilion.code} · Active Zone
                </span>
                <span className="px-2.5 py-1 bg-emerald-950/50 border border-emerald-500/35 text-emerald-300 text-[10px] uppercase tracking-[0.14em]">
                  Booking Open
                </span>
              </div>
              <h3 className="font-[family-name:var(--font-cinzel)] text-2xl text-gold-gradient">
                {selectedPavilion.name}
              </h3>
              <p className="font-[family-name:var(--font-cormorant)] italic text-lg text-[#FBF9F5]/90">
                {selectedPavilion.tagline}
              </p>
              <p className="text-xs text-[#FBF9F5]/75 leading-relaxed">
                {selectedPavilion.description}
              </p>

              <div className="p-4 bg-[#0D0C0A] border border-white/10 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#FBF9F5]/60">Total Capacity:</span>
                  <span className="text-[#E6C675] font-medium">{selectedPavilion.boothCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#FBF9F5]/60">District Highlight:</span>
                  <span className="text-[#FBF9F5] text-right max-w-[180px]">
                    {selectedPavilion.highlight}
                  </span>
                </div>
              </div>

              <a
                href="#apply"
                className="btn-gold w-full py-3.5 text-center text-xs rounded-sm block"
              >
                Request Niche in {selectedPavilion.name}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* BOOTH TIERS (WARM ALABASTER HIGH-READABILITY SPECS) */}
      <section className="py-24 bg-[#FBF9F5] text-[#171513]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#9E7822] font-semibold mb-2">
              TRANSPARENT ARCHITECTURAL PRICING · AED
            </p>
            <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl text-[#11100E]">
              Luxury Niche Booth Tiers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BOOTH_TIERS.map((tier) => {
              const isSelected = selectedTier === tier.id;
              return (
                <div
                  key={tier.id}
                  className={`rounded-sm p-7 flex flex-col justify-between border transition-all ${
                    tier.featured
                      ? "bg-[#0D0C0A] text-[#FBF9F5] border-[#C59B38] shadow-2xl"
                      : "bg-white text-[#171513] border-[#C59B38]/30"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`text-[10px] uppercase tracking-[0.18em] font-semibold ${
                          tier.featured ? "text-[#E6C675]" : "text-[#9E7822]"
                        }`}
                      >
                        {tier.area}
                      </span>
                      {tier.featured && (
                        <span className="px-2 py-0.5 bg-[#9E1B24] text-white text-[9px] uppercase tracking-[0.14em]">
                          Recommended
                        </span>
                      )}
                    </div>
                    <h3 className="font-[family-name:var(--font-cinzel)] text-xl font-semibold mb-2">
                      {tier.name}
                    </h3>
                    <p
                      className={`font-[family-name:var(--font-cinzel)] text-2xl font-bold mb-2 ${
                        tier.featured ? "text-gold-gradient" : "text-[#11100E]"
                      }`}
                    >
                      {tier.priceDisplay}
                    </p>
                    <p
                      className={`text-xs mb-6 ${
                        tier.featured ? "text-[#FBF9F5]/65" : "text-[#171513]/65"
                      }`}
                    >
                      {tier.bestFor}
                    </p>

                    <ul className="space-y-2.5 text-xs mb-8">
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#C59B38] shrink-0 mt-0.5" />
                          <span className={tier.featured ? "text-[#FBF9F5]/85" : "text-[#171513]/80"}>
                            {f}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#apply"
                    onClick={() => setSelectedTier(tier.id)}
                    className={`w-full py-3 text-center text-[11px] uppercase tracking-[0.18em] font-semibold rounded-sm transition-colors ${
                      isSelected
                        ? "bg-[#C59B38] text-[#11100E]"
                        : tier.featured
                        ? "btn-gold"
                        : "bg-[#0D0C0A] text-[#E6C675] hover:bg-[#1A1816]"
                    }`}
                  >
                    {isSelected ? "Selected Below" : "Select This Tier"}
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* EXHIBITOR APPLICATION FORM (#apply) */}
      <section id="apply" className="py-24 bg-[#0D0C0A] border-t border-[#C59B38]/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm border border-[#C59B38]/35 bg-[#1A1816] p-8 sm:p-12">
            <div className="mb-8">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#E6C675] mb-2">
                EXHIBITOR RESERVATION DESK
              </p>
              <h2 className="font-[family-name:var(--font-cinzel)] text-3xl text-[#FBF9F5]">
                Apply for Your Luxury Niche Booth
              </h2>
              <p className="text-xs text-[#FBF9F5]/65 mt-2">
                Currently pre-selected:{" "}
                <strong className="text-[#E6C675]">
                  {activeTierObj.name} ({activeTierObj.priceDisplay})
                </strong>{" "}
                in <strong className="text-[#E6C675]">{selectedPavilion.name}</strong>.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 text-center rounded-sm border border-emerald-500/35 bg-emerald-950/25 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="font-[family-name:var(--font-cinzel)] text-2xl text-[#FBF9F5]">
                  Exhibitor Reservation Received
                </h3>
                <p className="text-sm text-[#FBF9F5]/75 max-w-lg mx-auto">
                  Thank you, <strong>{form.brandName}</strong>. Our COMCOM Group UAE &amp; WINKOM
                  Exhibitor Relations Director will dispatch your architectural floorplan proposal
                  within 24 business hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#FBF9F5]/70 mb-1.5">
                      Selected Niche Tier
                    </label>
                    <select
                      value={selectedTier}
                      onChange={(e) => setSelectedTier(e.target.value)}
                      className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/30 text-sm rounded-sm"
                    >
                      {BOOTH_TIERS.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name} — {t.area} ({t.priceDisplay})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#FBF9F5]/70 mb-1.5">
                      Preferred Expo Pavilion
                    </label>
                    <select
                      value={selectedPavilion.id}
                      onChange={(e) => {
                        const found = PAVILIONS.find((p) => p.id === e.target.value);
                        if (found) setSelectedPavilion(found);
                      }}
                      className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/30 text-sm rounded-sm"
                    >
                      {PAVILIONS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.code} · {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <input
                    required
                    value={form.brandName}
                    onChange={(e) => setForm({ ...form, brandName: e.target.value })}
                    placeholder="Brand / Company Name *"
                    className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-sm rounded-sm"
                  />
                  <input
                    required
                    value={form.contactName}
                    onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                    placeholder="Executive Contact Name *"
                    className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-sm rounded-sm"
                  />
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Corporate Email *"
                    className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-sm rounded-sm"
                  />
                  <input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="Direct Phone / WhatsApp (+971...)"
                    className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-sm rounded-sm"
                  />
                </div>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Tell us about your products, bespoke display needs, or runway collaboration interest..."
                  className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-sm rounded-sm"
                />
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <button
                    type="submit"
                    className="btn-gold px-9 py-4 text-xs rounded-sm cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <Building2 className="w-4 h-4" />
                    <span>Submit Niche Reservation Request</span>
                  </button>
                  <a
                    href={EXHIBITOR_PDF_URL}
                    download="The_Pet_Carpet_Dubai_2027_Exhibitor_Brochure.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-outline px-7 py-4 text-xs rounded-none cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <Layers className="w-4 h-4" />
                    <span>Download Brochure (PDF)</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
