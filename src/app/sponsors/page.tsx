"use client";

import React, { useState } from "react";
import {
  Check,
  CheckCircle2,
  Crown,
  Download,
  Leaf,
  Lock,
  Radio,
  TrendingUp,
} from "lucide-react";
import { SPONSOR_TIERS } from "@/lib/data";

export default function SponsorsPage() {
  const [selectedTier, setSelectedTier] = useState("Title Sponsor (750,000 AED)");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    company: "",
    name: "",
    role: "",
    email: "",
    phone: "",
    sector: "",
  });

  const SPONSOR_PDF = {
    EN: "/downloads/The_Pet_Carpet_Dubai_2027_Sponsoring_Dossier_EN.pdf",
    FR: "/downloads/The_Pet_Carpet_Dubai_2027_Sponsoring_Dossier_FR.pdf",
  };

  return (
    <div className="bg-[#0D0C0A] text-[#FBF9F5] pt-24">
      {/* HERO */}
      <section className="py-20 lg:py-28 border-b border-[#C59B38]/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(197,155,56,0.14),transparent_60%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#C59B38]/40 text-[10px] uppercase tracking-[0.26em] text-[#E6C675] mb-6">
            <Crown className="w-3.5 h-3.5" />
            VIP Partnerships &amp; Category Exclusivity
          </span>
          <h1 className="font-[family-name:var(--font-cinzel)] text-4xl sm:text-6xl leading-[1.08] max-w-4xl mx-auto">
            Align Your Maison With <br />
            <span className="text-gold-gradient">Dubai&apos;s Defining Luxury Event</span>
          </h1>
          <p className="font-[family-name:var(--font-cormorant)] italic text-xl sm:text-2xl text-[#FBF9F5]/85 max-w-3xl mx-auto mt-5">
            Capture high-net-worth UAE households, international media coverage, and 360° digital
            engagement from March 2027 through the October 30 Grand Coronation Gala.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={SPONSOR_PDF.EN}
              download="The_Pet_Carpet_Dubai_2027_Sponsoring_Dossier_EN.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-7 py-4 text-xs rounded-none inline-flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Sponsoring Dossier EN (PDF)</span>
            </a>
            <a
              href={SPONSOR_PDF.FR}
              download="The_Pet_Carpet_Dubai_2027_Sponsoring_Dossier_FR.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-outline px-7 py-4 text-xs rounded-none inline-flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Dossier Sponsoring FR (PDF)</span>
            </a>
          </div>
        </div>
      </section>

      {/* UAE PET MARKET INSIGHTS */}
      <section className="py-16 bg-[#1A1816] border-b border-[#C59B38]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#C59B38] mb-10">
            <TrendingUp className="w-4 h-4" />
            <span>UAE Luxury Pet Market Intelligence</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                stat: "~1.5M",
                title: "Pet Owners Across the UAE",
                desc: "One of the fastest-growing luxury lifestyle demographics in the Middle East, concentrated in Dubai & Abu Dhabi.",
              },
              {
                stat: "500–2,000 AED",
                title: "Average Monthly Spend Per Pet",
                desc: "Exceptional disposable income allocated to organic nutrition, bespoke grooming, couture accessories, and longevity care.",
              },
              {
                stat: "~60%",
                title: "Premium & Organic Preference",
                desc: "Dubai pet households overwhelmingly select certified organic, luxury-positioned, and international flagship brands.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-8 rounded-sm bg-[#0D0C0A] border border-[#C59B38]/25 text-center space-y-2"
              >
                <p className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-4xl font-semibold text-gold-gradient">
                  {item.stat}
                </p>
                <h3 className="font-[family-name:var(--font-cinzel)] text-base text-[#FBF9F5]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#FBF9F5]/65 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPONSORSHIP TIERS */}
      <section className="py-24 bg-[#0D0C0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#C59B38] mb-3">
              2027 OFFICIAL PARTNERSHIP ARCHITECTURE
            </p>
            <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl">
              Sponsorship Tiers &amp; Exclusivity
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {SPONSOR_TIERS.map((tier) => (
              <div
                key={tier.id}
                className="luxury-card rounded-sm overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className={`h-1.5 w-full bg-gradient-to-r ${tier.accent}`} />
                  <div className="p-8 space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.22em] text-[#E6C675]">
                          {tier.slots}
                        </span>
                        <h3 className="font-[family-name:var(--font-cinzel)] text-2xl sm:text-3xl text-[#FBF9F5] mt-1">
                          {tier.name}
                        </h3>
                      </div>
                      <div className="text-right">
                        <p className="font-[family-name:var(--font-cinzel)] text-2xl sm:text-3xl font-semibold text-gold-gradient">
                          {tier.price}
                        </p>
                        <p className="text-[10px] uppercase tracking-[0.16em] text-[#FBF9F5]/55">
                          {tier.exclusivity}
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-3 pt-4 border-t border-white/10">
                      {tier.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-[#FBF9F5]/80">
                          <Check className="w-4 h-4 text-[#C59B38] shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-8 pb-8">
                  <a
                    href="#executive-inquiry"
                    onClick={() => setSelectedTier(`${tier.name} (${tier.price})`)}
                    className="btn-gold-outline w-full py-3.5 text-center text-xs rounded-sm block"
                  >
                    Request {tier.name} Term Sheet
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH & SUSTAINABILITY PILLARS (WARM ALABASTER) */}
      <section className="py-20 bg-[#FBF9F5] text-[#171513]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#9E7822] font-semibold mb-2">
              MODERN EVENT INFRASTRUCTURE
            </p>
            <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-4xl text-[#11100E]">
              Technology, Exclusivity &amp; Sustainability
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-8 border border-[#C59B38]/25 rounded-sm space-y-3">
              <Radio className="w-7 h-7 text-[#9E7822]" />
              <h3 className="font-[family-name:var(--font-cinzel)] text-lg font-semibold text-[#11100E]">
                100% Cashless RFID / NFC Ecosystem
              </h3>
              <p className="text-xs text-[#171513]/75 leading-relaxed">
                Branded RFID visitor wristbands unlock frictionless village purchases, interactive
                booth check-ins, and verified post-event sponsor ROI &amp; footfall attribution.
              </p>
            </div>
            <div className="bg-white p-8 border border-[#C59B38]/25 rounded-sm space-y-3">
              <Lock className="w-7 h-7 text-[#9E1B24]" />
              <h3 className="font-[family-name:var(--font-cinzel)] text-lg font-semibold text-[#11100E]">
                Strict Sector Exclusivity
              </h3>
              <p className="text-xs text-[#171513]/75 leading-relaxed">
                Title, Platinum, and Pavilion Partners enjoy contractual category protection across
                automotive, banking, private aviation, luxury pet food, and clinical vet networks.
              </p>
            </div>
            <div className="bg-white p-8 border border-[#C59B38]/25 rounded-sm space-y-3">
              <Leaf className="w-7 h-7 text-emerald-700" />
              <h3 className="font-[family-name:var(--font-cinzel)] text-lg font-semibold text-[#11100E]">
                Zero Plastic Fest Charter
              </h3>
              <p className="text-xs text-[#171513]/75 leading-relaxed">
                Zero single-use plastics across Dubai Sports City: glass water stations, reusable
                architectural walnut niches, and ESG-aligned sustainability reporting for partners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EXECUTIVE INQUIRY FORM */}
      <section id="executive-inquiry" className="py-24 bg-[#0D0C0A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm border border-[#C59B38]/35 bg-[#1A1816] p-8 sm:p-12">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#E6C675] mb-2">
              DIRECT EXECUTIVE DESK · COMCOM GROUP &amp; WINKOM
            </p>
            <h2 className="font-[family-name:var(--font-cinzel)] text-3xl text-[#FBF9F5] mb-6">
              Schedule a Private Sponsorship Briefing
            </h2>

            {submitted ? (
              <div className="p-8 text-center rounded-sm border border-emerald-500/35 bg-emerald-950/25 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="font-[family-name:var(--font-cinzel)] text-2xl text-[#FBF9F5]">
                  Executive Briefing Request Confirmed
                </h3>
                <p className="text-sm text-[#FBF9F5]/75">
                  Our Managing Partner will reach out to <strong>{form.name}</strong> ({form.company})
                  regarding <strong>{selectedTier}</strong>.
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
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-[#FBF9F5]/70 mb-1.5">
                    Partnership Tier of Interest
                  </label>
                  <select
                    value={selectedTier}
                    onChange={(e) => setSelectedTier(e.target.value)}
                    className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/30 text-sm rounded-sm"
                  >
                    <option>Title Sponsor (750,000 AED)</option>
                    <option>Platinum Partner (400,000 AED)</option>
                    <option>Gold Partner (220,000 AED)</option>
                    <option>Category / Pavilion Partner (110,000 AED)</option>
                    <option>Custom Luxury Activation / Gala Table Patron</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Organization / Brand Name *"
                    className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-sm rounded-sm"
                  />
                  <input
                    required
                    value={form.sector}
                    onChange={(e) => setForm({ ...form, sector: e.target.value })}
                    placeholder="Industry Sector (for Exclusivity Check) *"
                    className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-sm rounded-sm"
                  />
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Executive Name & Title *"
                    className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-sm rounded-sm"
                  />
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Executive Email *"
                    className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-sm rounded-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-gold px-10 py-4 text-xs rounded-sm cursor-pointer"
                >
                  Request Private Executive Deck &amp; Call
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
