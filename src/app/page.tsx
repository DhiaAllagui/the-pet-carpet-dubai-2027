"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Calendar,
  CheckCircle2,
  Crown,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";
import { CountdownTimer } from "@/components/CountdownTimer";
import { CrownedPawEmblem } from "@/components/BrandLogo";
import { useLanguage } from "@/components/LanguageProvider";
import { PAVILIONS, ROADMAP_PHASES, TROPHY_TITLES } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const MARQUEE_ITEMS = [
  "THE RED RUNWAY",
  "150+ LUXURY MAISONS",
  "8 ARCHITECTURAL PAVILIONS",
  "DUBAI SPORTS CITY · OCT 24–30, 2027",
  "THE VELVET CAT PAVILION",
  "GRAND CORONATION GALA · OCT 30",
  "100% CASHLESS RFID ECOSYSTEM",
  "ZERO PLASTIC FEST CHARTER",
  "MOCCAE WELFARE CERTIFIED",
  "COMCOM GROUP (UAE) × WINKOM (TUNISIA)",
];

const ROMAN = ["I", "II", "III"];

export default function HomePage() {
  const { t } = useLanguage();
  const [activePhase, setActivePhase] = useState(0);
  const [pavilionFilter, setPavilionFilter] = useState<string>("all");
  const [activeTrophy, setActiveTrophy] = useState(0);
  const [vipEmail, setVipEmail] = useState("");
  const [vipWhatsApp, setVipWhatsApp] = useState("");
  const [vipRole, setVipRole] = useState("Contestant / Pet Owner");
  const [vipSubmitted, setVipSubmitted] = useState(false);

  const filteredPavilions =
    pavilionFilter === "all"
      ? PAVILIONS
      : PAVILIONS.filter((p) => p.category === pavilionFilter);

  const currentTrophy = TROPHY_TITLES[activeTrophy];
  const currentPhase = ROADMAP_PHASES[activePhase];

  const handleVipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vipEmail.trim()) return;
    setVipSubmitted(true);
  };

  return (
    <div className="bg-[#0D0C0A] text-[#FBF9F5]">
      {/* ============================================================
          1. CINEMATIC VOGUE / MET GALA HERO
      ============================================================ */}
      <section className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden pt-28 pb-12">
        {/* Background Cinema Visual */}
        <motion.div
          initial={{ scale: 1.07 }}
          animate={{ scale: 1.0 }}
          transition={{ duration: 14, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img
            src="/images/hero-runway.jpg"
            alt="The Pet Carpet Dubai 2027 Outdoor Red Runway at Twilight"
            className="w-full h-full object-cover object-center brightness-[0.82] contrast-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0D0C0A]/85 via-[#0D0C0A]/38 to-[#0D0C0A]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D0C0A]/75 via-transparent to-[#0D0C0A]/75" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(158,27,36,0.16)_0%,transparent_60%)]" />
        </motion.div>

        {/* Subtle Architectural Side Framing Lines */}
        <div className="pointer-events-none absolute inset-y-0 left-6 xl:left-12 w-[1px] bg-gradient-to-b from-transparent via-[#C59B38]/20 to-transparent hidden lg:block" />
        <div className="pointer-events-none absolute inset-y-0 right-6 xl:right-12 w-[1px] bg-gradient-to-b from-transparent via-[#C59B38]/20 to-transparent hidden lg:block" />

        {/* Center Hero Stage */}
        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 text-center my-auto py-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            {/* Official Crowned Gold Paw Emblem */}
            <CrownedPawEmblem className="w-24 h-24 sm:w-28 sm:h-28 mb-4 drop-shadow-[0_0_36px_rgba(230,198,117,0.55)]" />

            <div className="flex items-center gap-4 mb-7">
              <span className="h-[1px] w-8 sm:w-14 bg-gradient-to-r from-transparent to-[#C59B38]/70" />
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.32em] text-[#F5E5B8]/90 font-medium">
                {t.hero.kicker}
              </span>
              <span className="h-[1px] w-8 sm:w-14 bg-gradient-to-l from-transparent to-[#C59B38]/70" />
            </div>

            {/* Monumental 3-Line Haute Couture Title */}
            <h1 className="font-[family-name:var(--font-cinzel)] uppercase leading-[1.03]">
              <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-[84px] font-medium tracking-[0.14em] text-gold-gradient drop-shadow-[0_8px_35px_rgba(0,0,0,0.9)]">
                THE PET CARPET
              </span>
              <span className="block text-lg sm:text-2xl md:text-3xl font-normal tracking-[0.38em] text-[#FBF9F5]/95 mt-3">
                PETS FASHION WEEK
              </span>
              <span className="block text-xs sm:text-base tracking-[0.58em] text-[#E6C675] mt-2.5">
                DUBAI · 2027
              </span>
            </h1>

            <p className="font-[family-name:var(--font-cormorant)] italic text-xl sm:text-2xl lg:text-[30px] text-[#FBF9F5]/90 max-w-3xl mt-7 leading-[1.35] font-normal">
              {t.hero.tagline}
            </p>

            {/* Primary Haute Couture CTAs */}
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <Link
                href="/competition#register"
                className="btn-gold w-full sm:w-auto px-9 py-4 text-[11px] rounded-none inline-flex items-center justify-center gap-3"
              >
                <Crown className="w-3.5 h-3.5" />
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/expo"
                className="btn-gold-outline w-full sm:w-auto px-9 py-4 text-[11px] rounded-none inline-flex items-center justify-center gap-3"
              >
                <span>{t.hero.ctaSecondary}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Frameless Editorial Countdown */}
            <div className="mt-12 w-full">
              <CountdownTimer />
            </div>
          </motion.div>
        </div>

        {/* Bottom Editorial Footer Bar inside Hero */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 xl:px-12 pt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-[#FBF9F5]/50">
          <span className="hidden sm:inline">COMCOM GROUP (UAE) × WINKOM (TUNISIA)</span>
          <a
            href="#dual-engine"
            className="mx-auto sm:mx-0 inline-flex items-center gap-2 text-[#E6C675]/80 hover:text-[#F5E5B8] transition-colors"
          >
            <span>{t.hero.scrollPrompt}</span>
            <span className="w-5 h-[1px] bg-[#E6C675]/60" />
          </a>
          <span className="hidden sm:inline">EVENING EDITION · 16:00 – 23:00</span>
        </div>
      </section>

      {/* ============================================================
          HYPNOTIC LUXURY MARQUEE RIBBON
      ============================================================ */}
      <div className="border-y border-[#C59B38]/25 bg-[#12100E] py-4 overflow-hidden select-none">
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center shrink-0">
              <span className="font-[family-name:var(--font-cinzel)] text-[11px] tracking-[0.32em] text-[#E6C675]/85 px-6 whitespace-nowrap">
                {item}
              </span>
              <span className="text-[#9E1B24] text-xs">◆</span>
            </div>
          ))}
        </div>
      </div>

      {/* ============================================================
          2. THE DUAL-ENGINE CONCEPT — VOGUE MAGAZINE SPREADS
      ============================================================ */}
      <section id="dual-engine" className="py-28 lg:py-36 relative overflow-hidden">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 xl:px-12">
          {/* Section Header */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-24 pb-10 border-b border-[#C59B38]/20"
          >
            <div className="lg:col-span-7">
              <p className="text-[10px] uppercase tracking-[0.36em] text-[#C59B38] mb-4">
                {t.dualEngine.kicker}
              </p>
              <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl lg:text-6xl leading-[1.08] font-normal text-[#FBF9F5]">
                {t.dualEngine.title}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="font-[family-name:var(--font-cormorant)] italic text-xl sm:text-2xl text-[#FBF9F5]/75 leading-relaxed">
                {t.dualEngine.subtitle}
              </p>
            </div>
          </motion.div>

          {/* SPREAD 01 — THE RED RUNWAY */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-32"
          >
            {/* Layered Editorial Portraits */}
            <div className="lg:col-span-7 relative">
              <div className="grid grid-cols-12 gap-4 items-end">
                <div className="col-span-8 relative group overflow-hidden border border-[#C59B38]/25">
                  <img
                    src="/images/couture-dog.jpg"
                    alt="Haute Couture Canine Portrait — The Red Runway"
                    className="w-full aspect-[3/4] object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0A]/70 via-transparent to-transparent" />
                  <span className="absolute top-5 left-5 px-3 py-1 bg-[#9E1B24] text-[9px] uppercase tracking-[0.26em] text-[#FBF9F5]">
                    Miss &amp; Mr Dog
                  </span>
                </div>
                <div className="col-span-4 space-y-4">
                  <div className="relative group overflow-hidden border border-[#C59B38]/30 shadow-2xl">
                    <img
                      src="/images/couture-cat.jpg"
                      alt="Haute Couture Feline Portrait — The Velvet Cat Pavilion"
                      className="w-full aspect-[3/4] object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 inset-x-3 text-center py-1 bg-[#0D0C0A]/80 border border-[#C59B38]/30 text-[8px] uppercase tracking-[0.24em] text-[#E6C675]">
                      Miss &amp; Mr Cat
                    </span>
                  </div>
                  <div className="p-4 border border-[#C59B38]/20 bg-[#141210]">
                    <p className="font-[family-name:var(--font-cinzel)] text-2xl text-gold-gradient">
                      04
                    </p>
                    <p className="text-[9px] uppercase tracking-[0.22em] text-[#FBF9F5]/60 mt-1">
                      Official 2027 Grand Crowns
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Editorial Copy */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <span className="font-[family-name:var(--font-cinzel)] text-xs tracking-[0.28em] text-[#9E1B24] font-semibold">
                  ACT I
                </span>
                <span className="h-[1px] flex-1 bg-[#C59B38]/25" />
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#E6C675]">
                  {t.dualEngine.runwaySubtitle}
                </span>
              </div>

              <h3 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl text-[#FBF9F5] leading-[1.1]">
                {t.dualEngine.runwayTitle}
              </h3>

              <p className="text-sm sm:text-base text-[#FBF9F5]/70 leading-relaxed">
                {t.dualEngine.runwayDesc}
              </p>

              <div className="divide-y divide-[#C59B38]/15 border-y border-[#C59B38]/15">
                {[
                  "International Division & UAE Division Championships",
                  "Best Couture Look, Best Grooming & People's Choice Awards",
                  "Designer Capsule Showcases · Oct 25–29 Twilight Shows",
                ].map((line) => (
                  <div key={line} className="py-3.5 flex items-center gap-3 text-xs text-[#FBF9F5]/85">
                    <Sparkles className="w-3.5 h-3.5 text-[#C59B38] shrink-0" />
                    <span>{line}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/competition"
                  className="btn-gold px-7 py-3.5 text-[11px] inline-flex items-center gap-2.5"
                >
                  <span>{t.dualEngine.exploreRunway}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/competition#voting"
                  className="btn-gold-outline px-6 py-3.5 text-[11px] inline-flex items-center gap-2"
                >
                  <span>Voting Gallery</span>
                </Link>
              </div>
            </div>
          </motion.div>

          {/* SPREAD 02 — MEGA OUTDOOR EXPO VILLAGE */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
          >
            {/* Copy First on Desktop */}
            <div className="lg:col-span-5 order-2 lg:order-1 space-y-6">
              <div className="flex items-center gap-3">
                <span className="font-[family-name:var(--font-cinzel)] text-xs tracking-[0.28em] text-[#E6C675] font-semibold">
                  ACT II
                </span>
                <span className="h-[1px] flex-1 bg-[#C59B38]/25" />
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#E6C675]">
                  {t.dualEngine.expoSubtitle}
                </span>
              </div>

              <h3 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl text-[#FBF9F5] leading-[1.1]">
                {t.dualEngine.expoTitle}
              </h3>

              <p className="text-sm sm:text-base text-[#FBF9F5]/70 leading-relaxed">
                {t.dualEngine.expoDesc}
              </p>

              <div className="grid grid-cols-2 gap-4 py-2">
                <div className="border-l border-[#C59B38]/50 pl-4">
                  <p className="font-[family-name:var(--font-cinzel)] text-2xl text-gold-gradient">
                    150+
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#FBF9F5]/60 mt-1">
                    Curated Global Brands
                  </p>
                </div>
                <div className="border-l border-[#C59B38]/50 pl-4">
                  <p className="font-[family-name:var(--font-cinzel)] text-2xl text-gold-gradient">
                    9–54 m²+
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#FBF9F5]/60 mt-1">
                    Wood &amp; Gold Niches
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/expo"
                  className="btn-gold px-7 py-3.5 text-[11px] inline-flex items-center gap-2.5"
                >
                  <span>{t.dualEngine.exploreExpo}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/sponsors"
                  className="btn-gold-outline px-6 py-3.5 text-[11px] inline-flex items-center gap-2"
                >
                  <span>Sponsor Tiers</span>
                </Link>
              </div>
            </div>

            {/* Architectural Photography */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-4">
              <div className="relative group overflow-hidden border border-[#C59B38]/30 shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
                <img
                  src="/images/luxury-niche-booth.jpg"
                  alt="The Pet Carpet Luxury Niche Booths at Twilight"
                  className="w-full aspect-[16/10] object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0A]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 inset-x-6 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.28em] text-[#E6C675]">
                      ARCHITECTURAL SIGNATURE
                    </p>
                    <p className="font-[family-name:var(--font-cinzel)] text-lg sm:text-xl text-[#FBF9F5]">
                      Custom Walnut &amp; Brushed Gold Luxury Niches
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-[#0D0C0A]/80 border border-[#C59B38]/40 text-[9px] uppercase tracking-[0.22em] text-[#F5E5B8]">
                    From 16,000 AED
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative overflow-hidden border border-[#C59B38]/20 h-36 group">
                  <img
                    src="/images/velvet-cat-pavilion.jpg"
                    alt="The Velvet Cat Pavilion"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#0D0C0A]/55 flex flex-col justify-end p-4">
                    <span className="text-[9px] uppercase tracking-[0.24em] text-[#E6C675]">
                      PAV-07 SANCTUARY
                    </span>
                    <span className="font-[family-name:var(--font-cinzel)] text-sm text-[#FBF9F5]">
                      The Velvet Cat Pavilion
                    </span>
                  </div>
                </div>
                <div className="border border-[#C59B38]/20 bg-[#141210] p-5 flex flex-col justify-between">
                  <span className="text-[9px] uppercase tracking-[0.24em] text-[#C59B38]">
                    INNOVATION &amp; ESG
                  </span>
                  <p className="font-[family-name:var(--font-cormorant)] italic text-lg text-[#FBF9F5]/90 leading-snug">
                    100% Cashless RFID/NFC wristband commerce &amp; certified Zero Plastic Fest village.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================
          3. INTERACTIVE 3-PHASE ROADMAP — ARCHITECTURAL STAGE RAIL
      ============================================================ */}
      <section className="py-28 bg-[#141210] border-y border-[#C59B38]/20 bg-editorial-grid">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 xl:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
            <div>
              <p className="text-[10px] uppercase tracking-[0.34em] text-[#C59B38] mb-3">
                {t.roadmap.kicker}
              </p>
              <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl text-[#FBF9F5]">
                {t.roadmap.title}
              </h2>
            </div>
            <p className="text-sm text-[#FBF9F5]/65 max-w-md leading-relaxed">
              {t.roadmap.subtitle}
            </p>
          </div>

          {/* Horizontal Roman Numeral Stage Rail */}
          <div className="grid grid-cols-1 md:grid-cols-3 border-b border-[#C59B38]/20 mb-12">
            {ROADMAP_PHASES.map((phase, idx) => {
              const active = activePhase === idx;
              return (
                <button
                  key={phase.number}
                  type="button"
                  onClick={() => setActivePhase(idx)}
                  className={`relative text-left py-6 px-4 sm:px-6 transition-all cursor-pointer group ${
                    active ? "bg-[#0D0C0A]/75" : "hover:bg-[#0D0C0A]/35"
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-[family-name:var(--font-cinzel)] text-3xl sm:text-4xl transition-colors ${
                        active ? "text-gold-gradient" : "text-[#FBF9F5]/25 group-hover:text-[#C59B38]/70"
                      }`}
                    >
                      {ROMAN[idx]}
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#E6C675]">
                        {phase.dates}
                      </p>
                      <p
                        className={`font-[family-name:var(--font-cinzel)] text-sm sm:text-base mt-1 ${
                          active ? "text-[#FBF9F5]" : "text-[#FBF9F5]/60"
                        }`}
                      >
                        {phase.badge}
                      </p>
                    </div>
                  </div>
                  {active && (
                    <motion.span
                      layoutId="roadmap-active-rail"
                      className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#9E1B24] via-[#E6C675] to-[#C59B38]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Animated Editorial Stage Detail */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPhase.number}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#0D0C0A] border border-[#C59B38]/25 p-8 sm:p-12"
            >
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-4 text-xs">
                  <span className="inline-flex items-center gap-2 text-[#E6C675] uppercase tracking-[0.2em]">
                    <Calendar className="w-3.5 h-3.5" />
                    {currentPhase.dates}
                  </span>
                  <span className="text-[#C59B38]/35">|</span>
                  <span className="inline-flex items-center gap-1.5 text-[#FBF9F5]/65">
                    <MapPin className="w-3.5 h-3.5 text-[#9E1B24]" />
                    {currentPhase.location}
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-cinzel)] text-2xl sm:text-4xl text-[#FBF9F5]">
                  {currentPhase.title}
                </h3>

                <p className="font-[family-name:var(--font-cormorant)] italic text-xl text-[#FBF9F5]/80 leading-relaxed">
                  {currentPhase.summary}
                </p>

                <div className="pt-2">
                  <Link
                    href={activePhase === 2 ? "/program" : "/competition#register"}
                    className="btn-gold px-7 py-3.5 text-[11px] inline-flex items-center gap-2.5"
                  >
                    <span>
                      {activePhase === 2
                        ? "Explore 7-Day Program & Tickets"
                        : `Enter Phase ${currentPhase.number}`}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[#C59B38]/20 pt-6 lg:pt-0 lg:pl-10 space-y-4">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#C59B38]">
                  Phase {currentPhase.number} Milestones
                </p>
                {currentPhase.highlights.map((h, i) => (
                  <div key={h} className="flex items-start gap-3.5">
                    <span className="font-[family-name:var(--font-cinzel)] text-xs text-[#E6C675] mt-0.5">
                      0{i + 1}
                    </span>
                    <p className="text-sm text-[#FBF9F5]/80 leading-relaxed">{h}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ============================================================
          4. THE 8 EXPO PAVILIONS — PARISIAN MUSEUM CATALOGUE (ALABASTER)
      ============================================================ */}
      <section className="py-28 lg:py-36 bg-[#FBF9F5] text-[#141210]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 xl:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 pb-8 border-b border-[#141210]/15">
            <div className="max-w-2xl">
              <p className="text-[10px] uppercase tracking-[0.34em] text-[#9E7822] font-semibold mb-3">
                {t.pavilions.kicker}
              </p>
              <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl text-[#0D0C0A]">
                {t.pavilions.title}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#141210]/70 leading-relaxed">
                {t.pavilions.subtitle}
              </p>
            </div>

            {/* Minimal Underline Filter Bar */}
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {[
                { id: "all", label: t.pavilions.all },
                { id: "couture", label: "Couture" },
                { id: "lifestyle", label: "Lifestyle" },
                { id: "wellness", label: "Health & Tech" },
                { id: "sanctuary", label: "Sanctuary" },
              ].map((cat) => {
                const active = pavilionFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setPavilionFilter(cat.id)}
                    className={`pb-2 text-[11px] uppercase tracking-[0.2em] transition-all cursor-pointer border-b-2 whitespace-nowrap ${
                      active
                        ? "border-[#9E1B24] text-[#0D0C0A] font-semibold"
                        : "border-transparent text-[#141210]/55 hover:text-[#0D0C0A]"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hairline Architectural Directory Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#141210]/12">
            {filteredPavilions.map((pav, index) => (
              <Link
                key={pav.id}
                href={`/expo?pavilion=${pav.id}`}
                className="group relative bg-[#FBF9F5] hover:bg-white border-r border-b border-[#141210]/12 p-7 flex flex-col justify-between min-h-[290px] transition-all duration-300"
              >
                <span className="absolute top-0 left-0 h-[2px] w-0 bg-[#9E1B24] group-hover:w-full transition-all duration-500" />
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-[family-name:var(--font-cinzel)] text-2xl text-[#9E7822]/45 group-hover:text-[#9E7822] transition-colors">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.2em] text-[#141210]/55">
                      {pav.boothCount}
                    </span>
                  </div>

                  <h3 className="font-[family-name:var(--font-cinzel)] text-lg font-semibold text-[#0D0C0A] mb-2">
                    {pav.name}
                  </h3>
                  <p className="font-[family-name:var(--font-cormorant)] italic text-base text-[#9E1B24] mb-3 leading-snug">
                    {pav.tagline}
                  </p>
                  <p className="text-xs text-[#141210]/68 leading-relaxed">{pav.description}</p>
                </div>

                <div className="pt-5 mt-5 border-t border-[#141210]/10 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#9E7822] font-semibold">
                  <span>Inspect Niches</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          5. THE CROWN & TROPHIES — HIGH-JEWELRY CAMPAIGN SPOTLIGHT
      ============================================================ */}
      <section className="py-28 lg:py-36 bg-[#0D0C0A] relative overflow-hidden">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            {/* High-Jewelry Studio Frame with Subtle Rotating Gold Halo */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              <div className="pointer-events-none absolute w-[92%] aspect-square rounded-full border border-[#C59B38]/15 animate-slow-spin" />
              <div className="relative w-full max-w-lg overflow-hidden border border-[#C59B38]/35 bg-[#141210] shadow-[0_40px_100px_rgba(0,0,0,0.9)]">
                <img
                  src="/images/trophy-crown.jpg"
                  alt="Grand Laureate 2027 Crystal and 24k Gold Trophy"
                  className="w-full aspect-square object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0A] via-transparent to-transparent" />
                <div className="absolute bottom-6 inset-x-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.3em] text-[#E6C675]">
                      24K GOLD &amp; OPTICAL CRYSTAL
                    </p>
                    <p className="font-[family-name:var(--font-cinzel)] text-2xl text-[#FBF9F5] mt-1">
                      {currentTrophy.title}
                    </p>
                  </div>
                  <Trophy className="w-6 h-6 text-[#E6C675] shrink-0" />
                </div>
              </div>
            </div>

            {/* Interactive Laureate Showcase */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <p className="text-[10px] uppercase tracking-[0.34em] text-[#C59B38] mb-3">
                  {t.trophies.kicker}
                </p>
                <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl text-[#FBF9F5]">
                  {t.trophies.title}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#FBF9F5]/70 leading-relaxed">
                  {t.trophies.subtitle}
                </p>
              </div>

              {/* Minimal Editorial Crown Tabs */}
              <div className="flex flex-wrap gap-x-6 gap-y-3 border-b border-[#C59B38]/20">
                {TROPHY_TITLES.map((trophy, idx) => {
                  const active = activeTrophy === idx;
                  return (
                    <button
                      key={trophy.id}
                      type="button"
                      onClick={() => setActiveTrophy(idx)}
                      className={`pb-3 text-[11px] uppercase tracking-[0.22em] transition-all cursor-pointer border-b-2 whitespace-nowrap ${
                        active
                          ? "border-[#E6C675] text-[#F5E5B8] font-semibold"
                          : "border-transparent text-[#FBF9F5]/45 hover:text-[#FBF9F5]/85"
                      }`}
                    >
                      {trophy.title.replace(" 2027", "")}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTrophy.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-5"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-[family-name:var(--font-cinzel)] text-2xl sm:text-3xl text-gold-gradient">
                        {currentTrophy.title}
                      </h3>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[#E6C675]/75 mt-1">
                        {currentTrophy.subtitle} · {currentTrophy.division}
                      </p>
                    </div>
                    <Award className="w-6 h-6 text-[#C59B38]" />
                  </div>

                  <p className="font-[family-name:var(--font-cormorant)] italic text-xl text-[#FBF9F5]/85 leading-relaxed">
                    {currentTrophy.prizeNote}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-[#C59B38]/20 divide-y sm:divide-y-0 sm:divide-x divide-[#C59B38]/20">
                    {currentTrophy.specs.map((spec) => (
                      <div key={spec} className="py-3.5 sm:px-4 first:sm:pl-0 text-xs text-[#FBF9F5]/75">
                        {spec}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <div className="inline-flex items-center gap-2 text-xs text-emerald-300/90">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{t.trophies.welfareSeal}</span>
                </div>
                <Link
                  href="/competition#register"
                  className="btn-gold px-7 py-3.5 text-[11px] inline-flex items-center justify-center gap-2"
                >
                  <span>Nominate Your Pet</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          6. GRAND CORONATION GALA — FULL-BLEED CINEMATIC BAND
      ============================================================ */}
      <section className="relative py-32 overflow-hidden border-y border-[#C59B38]/25">
        <div className="absolute inset-0">
          <img
            src="/images/gala-coronation.jpg"
            alt="Saturday October 30 Grand Coronation Gala Dinner in Dubai"
            className="w-full h-full object-cover brightness-[0.55]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D0C0A]/92 via-[#0D0C0A]/65 to-[#0D0C0A]/80" />
        </div>

        <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 xl:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-5">
            <span className="inline-block px-3.5 py-1 bg-[#9E1B24] text-[10px] uppercase tracking-[0.28em] text-[#FBF9F5]">
              SATURDAY · OCTOBER 30, 2027 · BLACK-TIE EXCLUSIVE
            </span>
            <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl lg:text-6xl text-[#FBF9F5] leading-[1.08]">
              The Grand Coronation <span className="text-gold-gradient">Gala Dinner</span>
            </h2>
            <p className="font-[family-name:var(--font-cormorant)] italic text-xl sm:text-2xl text-[#FBF9F5]/85 max-w-2xl">
              An unforgettable open-air evening of fine dining, haute couture finale walks, and the
              official crowning of Dubai&apos;s 2027 Grand Laureates.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href="/program#tickets"
              className="btn-gold px-9 py-4 text-[11px] inline-flex items-center gap-3"
            >
              <span>Reserve VIP Gala Table</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================
          7. PRIVATE CONCIERGE INVITATION CARD & PRODUCTION STRIP
      ============================================================ */}
      <section className="py-28 bg-[#12100E]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          {/* Double-Border Atelier Invitation Card */}
          <div className="p-2 border border-[#C59B38]/30 bg-[#0D0C0A]">
            <div className="border border-[#C59B38]/20 p-8 sm:p-14 text-center">
              <CrownedPawEmblem className="w-16 h-16 mx-auto mb-5" />
              <p className="text-[10px] uppercase tracking-[0.34em] text-[#E6C675] mb-3">
                {t.vipAlert.kicker}
              </p>
              <h2 className="font-[family-name:var(--font-cinzel)] text-2xl sm:text-4xl text-[#FBF9F5] mb-4">
                {t.vipAlert.title}
              </h2>
              <p className="font-[family-name:var(--font-cormorant)] italic text-lg sm:text-xl text-[#FBF9F5]/75 max-w-2xl mx-auto mb-9">
                {t.vipAlert.subtitle}
              </p>

              {vipSubmitted ? (
                <div className="p-6 border border-emerald-500/35 bg-emerald-950/25 text-emerald-200 max-w-xl mx-auto">
                  <CheckCircle2 className="w-7 h-7 mx-auto mb-2 text-emerald-400" />
                  <p className="font-medium text-sm">{t.vipAlert.success}</p>
                  <p className="text-xs text-emerald-200/75 mt-1">
                    {vipRole} · {vipEmail} {vipWhatsApp ? `· ${vipWhatsApp}` : ""}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleVipSubmit} className="space-y-5 max-w-2xl mx-auto">
                  <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
                    {[
                      "Contestant / Pet Owner",
                      "Luxury Brand Exhibitor",
                      "VIP Sponsor",
                      "Press & Gala Guest",
                    ].map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setVipRole(role)}
                        className={`pb-1 text-[10px] uppercase tracking-[0.2em] border-b transition-colors cursor-pointer ${
                          vipRole === role
                            ? "border-[#E6C675] text-[#F5E5B8] font-semibold"
                            : "border-transparent text-[#FBF9F5]/50 hover:text-[#FBF9F5]"
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="email"
                      required
                      value={vipEmail}
                      onChange={(e) => setVipEmail(e.target.value)}
                      placeholder={t.vipAlert.emailPlaceholder}
                      className="w-full px-4 py-3.5 bg-[#141210] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-sm text-[#FBF9F5] placeholder:text-[#FBF9F5]/40"
                    />
                    <div className="relative">
                      <MessageCircle className="w-4 h-4 text-[#C59B38] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        value={vipWhatsApp}
                        onChange={(e) => setVipWhatsApp(e.target.value)}
                        placeholder={t.vipAlert.whatsappPlaceholder}
                        className="w-full pl-10 pr-4 py-3.5 bg-[#141210] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-sm text-[#FBF9F5] placeholder:text-[#FBF9F5]/40"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn-gold w-full sm:w-auto px-12 py-4 text-[11px] cursor-pointer"
                  >
                    {t.vipAlert.submit}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Co-Production Signature */}
          <div className="mt-14 text-center space-y-3">
            <p className="text-[9px] uppercase tracking-[0.38em] text-[#C59B38]/80">
              OFFICIAL INTERNATIONAL CO-PRODUCTION
            </p>
            <p className="font-[family-name:var(--font-cinzel)] text-xs sm:text-sm tracking-[0.3em] text-[#FBF9F5]/70">
              COMCOM GROUP (UAE) &nbsp;·&nbsp; WINKOM (TUNISIA) &nbsp;·&nbsp; DUBAI SPORTS CITY
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
