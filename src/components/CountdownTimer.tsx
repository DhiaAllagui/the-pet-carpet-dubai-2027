"use client";

import React, { useEffect, useState } from "react";
import { MILESTONES } from "@/lib/data";
import { useLanguage } from "@/components/LanguageProvider";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calcTimeLeft(targetIso: string): TimeLeft {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function CountdownTimer() {
  const { t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 81,
    hours: 17,
    minutes: 44,
    seconds: 10,
  });

  const activeMilestone = MILESTONES[selectedIndex];

  useEffect(() => {
    setMounted(true);
    setTimeLeft(calcTimeLeft(activeMilestone.targetDate));
    const interval = setInterval(() => {
      setTimeLeft(calcTimeLeft(activeMilestone.targetDate));
    }, 1000);
    return () => clearInterval(interval);
  }, [activeMilestone.targetDate]);

  const units = [
    { value: timeLeft.days, label: t.hero.days },
    { value: timeLeft.hours, label: t.hero.hours },
    { value: timeLeft.minutes, label: t.hero.mins },
    { value: timeLeft.seconds, label: t.hero.secs },
  ];

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Ultra-Minimal Frameless Milestone Switcher */}
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-5">
        {MILESTONES.map((m, idx) => {
          const active = idx === selectedIndex;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`relative pb-1.5 text-[10px] uppercase tracking-[0.22em] transition-colors cursor-pointer whitespace-nowrap ${
                active ? "text-[#F5E5B8] font-semibold" : "text-[#FBF9F5]/45 hover:text-[#FBF9F5]/80"
              }`}
            >
              {idx === 0
                ? "I · Phase 1 Casting"
                : idx === 1
                ? "II · Semi-Final Oct 24"
                : "III · Grand Gala Oct 30"}
              {active && (
                <span className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#E6C675] to-transparent" />
              )}
            </button>
          );
        })}
      </div>

      {/* Editorial Glass Hairline Ribbon */}
      <div className="border-y border-[#C59B38]/30 bg-[#0D0C0A]/55 backdrop-blur-md py-5 px-4 sm:px-8">
        <div className="grid grid-cols-4 divide-x divide-[#C59B38]/20">
          {units.map((u) => (
            <div key={u.label} className="flex flex-col items-center justify-center px-2">
              <span className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl font-normal text-gold-gradient tabular-nums tracking-[0.06em] leading-none">
                {mounted ? String(u.value).padStart(2, "0") : "--"}
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.28em] text-[#FBF9F5]/55 mt-2">
                {u.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="text-center text-[10px] uppercase tracking-[0.28em] text-[#E6C675]/75 mt-3">
        {activeMilestone.sublabel}
      </p>
    </div>
  );
}
