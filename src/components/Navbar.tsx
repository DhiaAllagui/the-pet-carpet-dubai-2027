"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "@/components/BrandLogo";
import { useLanguage } from "@/components/LanguageProvider";
import { Locale } from "@/lib/i18n";

export function Navbar() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/competition", label: t.nav.competition },
    { href: "/expo", label: t.nav.expo },
    { href: "/sponsors", label: t.nav.sponsors },
    { href: "/program", label: t.nav.program },
    { href: "/press", label: t.nav.press },
  ];

  const locales: { code: Locale; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "fr", label: "FR" },
    { code: "ar", label: "AR" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0D0C0A]/90 backdrop-blur-2xl border-b border-[#C59B38]/20 shadow-[0_14px_45px_rgba(0,0,0,0.7)]"
          : "bg-gradient-to-b from-[#0D0C0A]/92 via-[#0D0C0A]/55 to-transparent"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12 h-20 flex items-center justify-between gap-4 flex-nowrap">
        {/* Left: Brand Lockup (strictly single-row, no wrap) */}
        <Link href="/" className="shrink-0 whitespace-nowrap group">
          <BrandLogo compact />
        </Link>

        {/* Center: Ultra-clean single-line editorial navigation */}
        <nav
          className="hidden lg:flex items-center justify-center gap-5 xl:gap-8 flex-nowrap min-w-0"
          aria-label="Main Navigation"
        >
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap shrink-0 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors duration-300 py-2 ${
                  active ? "text-[#E6C675]" : "text-[#FBF9F5]/75 hover:text-[#FBF9F5]"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-gold-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#E6C675] to-transparent"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Minimal Language Switcher + Single-Line Couture CTA */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-6 shrink-0 flex-nowrap">
          <div className="flex items-center gap-1.5 text-[10px] tracking-[0.16em] whitespace-nowrap">
            {locales.map((l, idx) => (
              <React.Fragment key={l.code}>
                <button
                  type="button"
                  onClick={() => setLocale(l.code)}
                  className={`px-1 py-0.5 transition-colors cursor-pointer whitespace-nowrap ${
                    locale === l.code
                      ? "text-[#E6C675] font-semibold"
                      : "text-[#FBF9F5]/45 hover:text-[#FBF9F5]/90"
                  }`}
                >
                  {l.label}
                </button>
                {idx < locales.length - 1 && (
                  <span className="text-[#C59B38]/30 select-none">/</span>
                )}
              </React.Fragment>
            ))}
          </div>

          <span className="h-4 w-[1px] bg-[#C59B38]/25" aria-hidden="true" />

          <Link
            href="/competition#register"
            className="btn-gold px-5 py-2.5 text-[10px] rounded-none inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span className="whitespace-nowrap">{t.nav.enterCta}</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-3 shrink-0">
          <div className="flex items-center gap-1 text-[10px] tracking-[0.14em]">
            {locales.map((l, idx) => (
              <React.Fragment key={l.code}>
                <button
                  type="button"
                  onClick={() => setLocale(l.code)}
                  className={`px-1 ${
                    locale === l.code ? "text-[#E6C675] font-semibold" : "text-[#FBF9F5]/55"
                  }`}
                >
                  {l.label}
                </button>
                {idx < locales.length - 1 && <span className="text-[#C59B38]/30">/</span>}
              </React.Fragment>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 border border-[#C59B38]/35 text-[#E6C675] bg-[#141310]/85"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-[#0D0C0A]/98 backdrop-blur-2xl border-b border-[#C59B38]/25 overflow-hidden"
          >
            <div className="px-6 py-7 flex flex-col gap-1">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`py-3.5 text-xs uppercase tracking-[0.24em] border-b border-white/5 flex items-center justify-between ${
                      active ? "text-[#E6C675] font-semibold" : "text-[#FBF9F5]/80"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="w-1.5 h-1.5 rounded-full bg-[#E6C675]" />}
                  </Link>
                );
              })}
              <div className="pt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Link
                  href="/competition#register"
                  className="btn-gold py-3.5 text-center text-[11px] whitespace-nowrap"
                >
                  {t.hero.ctaPrimary}
                </Link>
                <Link
                  href="/expo"
                  className="btn-gold-outline py-3.5 text-center text-[11px] whitespace-nowrap"
                >
                  {t.hero.ctaSecondary}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
