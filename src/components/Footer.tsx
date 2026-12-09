"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Leaf, MapPin, Mail, Phone, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useLanguage } from "@/components/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#090807] border-t border-[#C59B38]/20 text-[#FBF9F5]">
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#E6C675]/60 to-transparent" />

      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 xl:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <BrandLogo />
            <p className="text-sm text-[#FBF9F5]/65 leading-relaxed max-w-sm">
              {t.footer.production}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[9px] uppercase tracking-[0.18em] border border-[#C59B38]/30 bg-[#141210] text-[#E6C675] whitespace-nowrap">
                <ShieldCheck className="w-3.5 h-3.5" />
                MOCCAE Welfare Certified
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[9px] uppercase tracking-[0.18em] border border-emerald-500/30 bg-emerald-950/25 text-emerald-300 whitespace-nowrap">
                <Leaf className="w-3.5 h-3.5" />
                Zero Plastic Fest
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-[family-name:var(--font-cinzel)] text-[11px] uppercase tracking-[0.28em] text-[#E6C675]">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-3 text-sm text-[#FBF9F5]/65">
              <li>
                <Link href="/competition" className="hover:text-[#F5E5B8] transition-colors">
                  Miss &amp; Mr Dog / Cat Competition
                </Link>
              </li>
              <li>
                <Link href="/competition#voting" className="hover:text-[#F5E5B8] transition-colors">
                  Public Voting Gallery (2027)
                </Link>
              </li>
              <li>
                <Link href="/program" className="hover:text-[#F5E5B8] transition-colors">
                  7-Day Evening Schedule &amp; Gala
                </Link>
              </li>
              <li>
                <Link href="/program#tickets" className="hover:text-[#F5E5B8] transition-colors">
                  Visitor Passes &amp; VIP Gala Tables
                </Link>
              </li>
            </ul>
          </div>

          {/* B2B Partnerships */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-[family-name:var(--font-cinzel)] text-[11px] uppercase tracking-[0.28em] text-[#E6C675]">
              {t.footer.partnerships}
            </h3>
            <ul className="space-y-3 text-sm text-[#FBF9F5]/65">
              <li>
                <Link href="/expo" className="hover:text-[#F5E5B8] transition-colors">
                  Luxury Niche Booths
                </Link>
              </li>
              <li>
                <Link href="/sponsors" className="hover:text-[#F5E5B8] transition-colors">
                  Sponsorship Tiers (AED)
                </Link>
              </li>
              <li>
                <Link href="/competition#designers" className="hover:text-[#F5E5B8] transition-colors">
                  Runway Designer Showcase
                </Link>
              </li>
              <li>
                <Link href="/press" className="hover:text-[#F5E5B8] transition-colors">
                  Press Kit &amp; Accreditation
                </Link>
              </li>
            </ul>
          </div>

          {/* Production Offices */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-[family-name:var(--font-cinzel)] text-[11px] uppercase tracking-[0.28em] text-[#E6C675]">
              {t.footer.contact}
            </h3>
            <div className="space-y-3.5 text-sm text-[#FBF9F5]/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C59B38] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#FBF9F5]">COMCOM Group (UAE)</p>
                  <p className="text-xs text-[#FBF9F5]/55">Dubai Sports City &amp; Business Bay, Dubai</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C59B38] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#FBF9F5]">WINKOM (Tunisia)</p>
                  <p className="text-xs text-[#FBF9F5]/55">Creative &amp; International Production, Tunis</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <Mail className="w-4 h-4 text-[#C59B38] shrink-0" />
                <a href="mailto:concierge@thepetcarpet.com" className="text-xs hover:text-[#F5E5B8]">
                  concierge@thepetcarpet.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C59B38] shrink-0" />
                <span className="text-xs">+971 4 000 2027 · VIP WhatsApp Desk</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FBF9F5]/45">
          <p>© 2026–2027 The Pet Carpet — Pets Fashion Week Dubai. {t.footer.rights}</p>
          <Link
            href="/sponsors"
            className="inline-flex items-center gap-1.5 text-[#E6C675] hover:text-[#F5E5B8] uppercase tracking-[0.2em] text-[10px] whitespace-nowrap"
          >
            <span>2027 Sponsoring Dossier</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
