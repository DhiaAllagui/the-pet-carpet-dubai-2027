"use client";

import React from "react";

interface BrandLogoProps {
  compact?: boolean;
  centered?: boolean;
  className?: string;
}

export function CrownedPawEmblem({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <img
      src="/images/logo-emblem.png"
      alt="The Pet Carpet Official Crowned Gold Paw Emblem"
      className={`object-contain select-none drop-shadow-[0_0_16px_rgba(230,198,117,0.35)] ${className}`}
    />
  );
}

export function OfficialFullLogo({ className = "w-56 h-auto" }: { className?: string }) {
  return (
    <img
      src="/images/logo-full.png"
      alt="The Pet Carpet — Pets Fashion Week Dubai Official Logo"
      className={`object-contain select-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] ${className}`}
    />
  );
}

export function BrandLogo({ compact = false, centered = false, className = "" }: BrandLogoProps) {
  return (
    <div
      className={`inline-flex items-center whitespace-nowrap ${
        centered ? "flex-col text-center gap-2" : "flex-row gap-2.5"
      } ${className}`}
    >
      <CrownedPawEmblem className={compact ? "w-9 h-9 shrink-0" : "w-13 h-13 shrink-0"} />
      <div className={`flex flex-col leading-none ${centered ? "items-center" : "items-start"}`}>
        <span
          className={`font-[family-name:var(--font-cinzel)] font-semibold whitespace-nowrap text-gold-gradient ${
            compact ? "text-[12px] tracking-[0.2em]" : "text-base sm:text-lg tracking-[0.22em]"
          }`}
        >
          THE PET CARPET
        </span>
        <span
          className={`font-[family-name:var(--font-cinzel)] whitespace-nowrap text-[#FBF9F5]/85 ${
            compact ? "text-[7px] tracking-[0.28em] mt-0.5" : "text-[10px] tracking-[0.3em] mt-1"
          }`}
        >
          PETS FASHION WEEK
        </span>
        <span
          className={`font-[family-name:var(--font-jakarta)] font-medium whitespace-nowrap text-[#C59B38] ${
            compact ? "text-[7px] tracking-[0.36em] mt-0.5" : "text-[9px] tracking-[0.38em] mt-1"
          }`}
        >
          DUBAI 2027
        </span>
      </div>
    </div>
  );
}
