"use client";

import React, { useState } from "react";
import {
  Camera,
  CheckCircle2,
  ChevronDown,
  Download,
  FileText,
  Mail,
  MapPin,
  Newspaper,
  Phone,
} from "lucide-react";
import { FAQ_ITEMS } from "@/lib/data";

export default function PressPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [accredSubmitted, setAccredSubmitted] = useState(false);
  const [pressForm, setPressForm] = useState({
    name: "",
    outlet: "",
    role: "Luxury Print / Editorial Journalist",
    email: "",
    portfolio: "",
  });

  const PRESS_RELEASE_PDF = "/downloads/The_Pet_Carpet_Dubai_2027_Press_Release.pdf";

  return (
    <div className="bg-[#0D0C0A] text-[#FBF9F5] pt-24">
      {/* HERO */}
      <section className="py-20 lg:py-24 border-b border-[#C59B38]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 border border-[#C59B38]/40 text-[10px] uppercase tracking-[0.26em] text-[#E6C675] mb-5">
            <Newspaper className="w-3.5 h-3.5" />
            Press Room, Media Kit &amp; Global Contact
          </span>
          <h1 className="font-[family-name:var(--font-cinzel)] text-4xl sm:text-6xl">
            Press, Media &amp; <span className="text-gold-gradient">Production Desk</span>
          </h1>
          <p className="font-[family-name:var(--font-cormorant)] italic text-xl sm:text-2xl text-[#FBF9F5]/80 mt-4">
            Official accreditation for international fashion press, broadcast crews, luxury
            photographers, and global media partners.
          </p>
        </div>
      </section>

      {/* MEDIA KIT DOWNLOADS */}
      <section className="py-16 bg-[#1A1816] border-b border-[#C59B38]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C59B38] mb-6 text-center">
            OFFICIAL 2027 DOWNLOADABLE MEDIA KIT
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-sm bg-[#0D0C0A] border border-[#C59B38]/25 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center gap-4 bg-[#141210] border border-[#C59B38]/20 p-3 justify-center">
                  <img
                    src="/images/logo-full.png"
                    alt="Official Full Logo"
                    className="h-16 object-contain"
                  />
                  <img
                    src="/images/logo-emblem.png"
                    alt="Official Crowned Paw Emblem"
                    className="h-14 object-contain"
                  />
                </div>
                <h3 className="font-[family-name:var(--font-cinzel)] text-lg">
                  Official Gold Logos (Transparent PNG)
                </h3>
                <p className="text-xs text-[#FBF9F5]/65">
                  High-resolution transparent PNG files of the official Full Lockup and Crowned
                  Gold Paw Emblem for print, press, and broadcast.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="/images/logo-full.png"
                  download="The_Pet_Carpet_Official_Full_Logo.png"
                  className="btn-gold-outline py-2.5 px-2 text-[10px] rounded-none inline-flex items-center justify-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>Full Logo</span>
                </a>
                <a
                  href="/images/logo-emblem.png"
                  download="The_Pet_Carpet_Official_Emblem.png"
                  className="btn-gold-outline py-2.5 px-2 text-[10px] rounded-none inline-flex items-center justify-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>Emblem</span>
                </a>
              </div>
            </div>

            <div className="p-7 rounded-sm bg-[#0D0C0A] border border-[#C59B38]/25 flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <FileText className="w-6 h-6 text-[#E6C675]" />
                <h3 className="font-[family-name:var(--font-cinzel)] text-lg">
                  Official Press Release 2027
                </h3>
                <p className="text-xs text-[#FBF9F5]/65">
                  Verified editorial factsheet, Dubai Sports City event overview, and production
                  quotes from COMCOM Group &amp; WINKOM.
                </p>
              </div>
              <a
                href={PRESS_RELEASE_PDF}
                download="The_Pet_Carpet_Dubai_2027_Press_Release.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-outline py-3 text-[11px] rounded-none inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Press Release (PDF)</span>
              </a>
            </div>

            <div className="p-7 rounded-sm bg-[#0D0C0A] border border-[#C59B38]/25 flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <Camera className="w-6 h-6 text-[#E6C675]" />
                <h3 className="font-[family-name:var(--font-cinzel)] text-lg">
                  Trophy &amp; Runway Campaign Stills
                </h3>
                <p className="text-xs text-[#FBF9F5]/65">
                  High-resolution studio imagery of the Crystal &amp; Gold Grand Laureate 2027
                  Trophies and Luxury Niche Booths.
                </p>
              </div>
              <a
                href="/images/trophy-crown.jpg"
                download="The_Pet_Carpet_2027_Trophy_Still.jpg"
                className="btn-gold-outline py-3 text-[11px] rounded-sm inline-flex items-center justify-center gap-2"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Trophy High-Res</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PRESS ACCREDITATION & OFFICES */}
      <section className="py-24 bg-[#0D0C0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Accreditation Form */}
          <div className="lg:col-span-7 rounded-sm border border-[#C59B38]/30 bg-[#1A1816] p-8 sm:p-10">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#E6C675] mb-2">
              PRESS PIT &amp; BACKSTAGE ACCESS
            </p>
            <h2 className="font-[family-name:var(--font-cinzel)] text-2xl sm:text-3xl mb-6">
              Press &amp; Media Accreditation
            </h2>

            {accredSubmitted ? (
              <div className="p-8 text-center rounded-sm border border-emerald-500/35 bg-emerald-950/25 space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h3 className="font-[family-name:var(--font-cinzel)] text-xl">
                  Press Pass Application Logged
                </h3>
                <p className="text-xs text-[#FBF9F5]/75">
                  Our PR desk will verify credentials for <strong>{pressForm.outlet}</strong> and
                  issue press pit &amp; backstage lounge passes.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setAccredSubmitted(true);
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    value={pressForm.name}
                    onChange={(e) => setPressForm({ ...pressForm, name: e.target.value })}
                    placeholder="Full Name *"
                    className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 text-sm rounded-sm"
                  />
                  <input
                    required
                    value={pressForm.outlet}
                    onChange={(e) => setPressForm({ ...pressForm, outlet: e.target.value })}
                    placeholder="Publication / TV Channel / Agency *"
                    className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 text-sm rounded-sm"
                  />
                  <select
                    value={pressForm.role}
                    onChange={(e) => setPressForm({ ...pressForm, role: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 text-sm rounded-sm"
                  >
                    <option>Luxury Print / Editorial Journalist</option>
                    <option>Runway Photographer / Videographer</option>
                    <option>Broadcast / TV Correspondent</option>
                    <option>Verified Luxury Pet / Fashion Creator</option>
                  </select>
                  <input
                    type="email"
                    required
                    value={pressForm.email}
                    onChange={(e) => setPressForm({ ...pressForm, email: e.target.value })}
                    placeholder="Press Email *"
                    className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 text-sm rounded-sm"
                  />
                </div>
                <input
                  value={pressForm.portfolio}
                  onChange={(e) => setPressForm({ ...pressForm, portfolio: e.target.value })}
                  placeholder="Publication Website / Instagram / Press Credentials URL"
                  className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 text-sm rounded-sm"
                />
                <button
                  type="submit"
                  className="btn-gold px-8 py-4 text-xs rounded-sm cursor-pointer"
                >
                  Apply for Media Accreditation
                </button>
              </form>
            )}
          </div>

          {/* Production Offices */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-sm border border-[#C59B38]/25 bg-[#1A1816] space-y-4">
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#E6C675]">
                UAE HEADQUARTERS · CO-PRODUCER
              </span>
              <h3 className="font-[family-name:var(--font-cinzel)] text-2xl">
                COMCOM Group (UAE)
              </h3>
              <div className="space-y-2.5 text-xs text-[#FBF9F5]/75">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C59B38] shrink-0 mt-0.5" />
                  <span>Dubai Sports City &amp; Business Bay Executive Tower, Dubai, UAE</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#C59B38]" />
                  <span>dubai@thepetcarpet.com</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#C59B38]" />
                  <span>+971 4 000 2027</span>
                </p>
              </div>
            </div>

            <div className="p-7 rounded-sm border border-[#C59B38]/25 bg-[#1A1816] space-y-4">
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#E6C675]">
                INTERNATIONAL PRODUCTION · CO-PRODUCER
              </span>
              <h3 className="font-[family-name:var(--font-cinzel)] text-2xl">
                WINKOM (Tunisia)
              </h3>
              <div className="space-y-2.5 text-xs text-[#FBF9F5]/75">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C59B38] shrink-0 mt-0.5" />
                  <span>Les Berges du Lac, Tunis, Tunisia · Creative &amp; Digital Production</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#C59B38]" />
                  <span>production@thepetcarpet.com</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#C59B38]" />
                  <span>+216 71 000 2027</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL FAQ (WARM ALABASTER) */}
      <section className="py-24 bg-[#FBF9F5] text-[#171513]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#9E7822] font-semibold mb-2">
              ESSENTIAL INFORMATION
            </p>
            <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl text-[#11100E]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="bg-white border border-[#C59B38]/25 rounded-sm overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-[family-name:var(--font-cinzel)] text-sm sm:text-base font-semibold text-[#11100E]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#9E7822] shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm text-[#171513]/75 leading-relaxed border-t border-[#171513]/5 pt-4">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
