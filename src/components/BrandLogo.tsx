"use client";

import React from "react";

interface BrandLogoProps {
  compact?: boolean;
  centered?: boolean;
  className?: string;
}

export function CrownedPawEmblem({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="tpcGoldGrad" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9E7822" />
          <stop offset="45%" stopColor="#E6C675" />
          <stop offset="65%" stopColor="#F5E5B8" />
          <stop offset="100%" stopColor="#B88B29" />
        </linearGradient>
      </defs>
      {/* Royal Crown */}
      <path
        d="M17 22L21 11L28 17L32 8L36 17L43 11L47 22H17Z"
        stroke="url(#tpcGoldGrad)"
        strokeWidth="1.9"
        strokeLinejoin="round"
        fill="url(#tpcGoldGrad)"
        fillOpacity="0.16"
      />
      <circle cx="32" cy="7" r="1.7" fill="#F5E5B8" />
      <circle cx="21" cy="9.5" r="1.3" fill="#E6C675" />
      <circle cx="43" cy="9.5" r="1.3" fill="#E6C675" />
      <line x1="17" y1="25" x2="47" y2="25" stroke="url(#tpcGoldGrad)" strokeWidth="1.4" />

      {/* Minimalist Couture Paw Emblem */}
      <ellipse cx="21" cy="36" rx="3.2" ry="4.4" transform="rotate(-14 21 36)" stroke="url(#tpcGoldGrad)" strokeWidth="1.7" />
      <ellipse cx="28.5" cy="31.5" rx="3" ry="4.3" transform="rotate(-5 28.5 31.5)" stroke="url(#tpcGoldGrad)" strokeWidth="1.7" />
      <ellipse cx="36.5" cy="31.5" rx="3" ry="4.3" transform="rotate(5 36.5 31.5)" stroke="url(#tpcGoldGrad)" strokeWidth="1.7" />
      <ellipse cx="43.5" cy="36" rx="3.2" ry="4.4" transform="rotate(14 43.5 36)" stroke="url(#tpcGoldGrad)" strokeWidth="1.7" />

      <path
        d="M32 39.5C26.5 39.5 22 44.2 22.8 49.2C23.5 53.2 27.6 54.5 32 52.8C36.4 54.5 40.5 53.2 41.2 49.2C42 44.2 37.5 39.5 32 39.5Z"
        stroke="url(#tpcGoldGrad)"
        strokeWidth="1.8"
        fill="url(#tpcGoldGrad)"
        fillOpacity="0.12"
      />
    </svg>
  );
}

export function BrandLogo({ compact = false, centered = false, className = "" }: BrandLogoProps) {
  return (
    <div
      className={`inline-flex items-center whitespace-nowrap ${
        centered ? "flex-col text-center gap-2" : "flex-row gap-2.5"
      } ${className}`}
    >
      <CrownedPawEmblem className={compact ? "w-7 h-7 shrink-0" : "w-11 h-11 shrink-0"} />
      <div className={`flex flex-col leading-none ${centered ? "items-center" : "items-start"}`}>
        <span
          className={`font-[family-name:var(--font-cinzel)] font-semibold whitespace-nowrap text-gold-gradient ${
            compact ? "text-[12px] tracking-[0.2em]" : "text-base sm:text-lg tracking-[0.22em]"
          }`}
        >
          THE PET CARPET
        </span>
        <span
          className={`font-[family-name:var(--font-cinzel)] whitespace-nowrap text-[#FBF9F5]/80 ${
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
