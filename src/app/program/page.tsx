"use client";

import React, { useState } from "react";
import {
  Calendar,
  Car,
  Check,
  CheckCircle2,
  Clock,
  Droplets,
  MapPin,
  ShieldCheck,
  Sparkles,
  Ticket,
  VolumeX,
  X,
} from "lucide-react";
import { SEVEN_DAY_SCHEDULE, TICKET_TIERS, TicketTier } from "@/lib/data";

export default function ProgramPage() {
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [currency, setCurrency] = useState<"AED" | "USD">("AED");
  const [bookingTicket, setBookingTicket] = useState<TicketTier | null>(null);
  const [qty, setQty] = useState(2);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [bringingPet, setBringingPet] = useState(true);
  const [orderConfirmed, setOrderConfirmed] = useState<string | null>(null);

  const activeDay = SEVEN_DAY_SCHEDULE[selectedDayIdx];

  const handleConfirmTicket = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderConfirmed(`TPC-TKT-${Math.floor(10000 + Math.random() * 89999)}`);
  };

  return (
    <div className="bg-[#0D0C0A] text-[#FBF9F5] pt-24">
      {/* HERO */}
      <section className="relative py-20 lg:py-28 border-b border-[#C59B38]/20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/gala-coronation.jpg"
            alt="The Grand Coronation Gala at Dubai Sports City"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#11100E] via-[#11100E]/75 to-[#11100E]/85" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 border border-[#C59B38]/40 text-[10px] uppercase tracking-[0.26em] text-[#E6C675]">
              <Calendar className="w-3.5 h-3.5" />
              October 24 – 30, 2027 · 16:00 – 23:00 Evening Edition
            </span>
            <h1 className="font-[family-name:var(--font-cinzel)] text-4xl sm:text-6xl leading-[1.08]">
              7-Day Program, <br />
              <span className="text-gold-gradient">Tickets &amp; Gala Tables</span>
            </h1>
            <p className="font-[family-name:var(--font-cormorant)] italic text-xl sm:text-2xl text-[#FBF9F5]/85">
              From Sunday&apos;s electric Red Runway Semi-Final to Saturday&apos;s black-tie Grand
              Coronation Gala under the stars of Dubai Sports City.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a href="#tickets" className="btn-gold px-7 py-4 text-xs rounded-sm">
                Book Passes &amp; Gala Tables
              </a>
              <a href="#schedule" className="btn-gold-outline px-7 py-4 text-xs rounded-sm">
                Explore 7-Day Schedule
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7-DAY INTERACTIVE SCHEDULE (#schedule) */}
      <section id="schedule" className="py-24 bg-[#FBF9F5] text-[#171513]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#9E7822] font-semibold mb-2">
              OUTDOOR EVENING EDITION · 16:00 – 23:00 GST
            </p>
            <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl text-[#11100E]">
              Official 7-Day Schedule
            </h2>
          </div>

          {/* Day Selector Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 mb-10">
            {SEVEN_DAY_SCHEDULE.map((d, idx) => {
              const active = idx === selectedDayIdx;
              return (
                <button
                  key={d.day}
                  type="button"
                  onClick={() => setSelectedDayIdx(idx)}
                  className={`p-3.5 rounded-sm border text-left transition-all cursor-pointer ${
                    active
                      ? "bg-[#0D0C0A] text-[#E6C675] border-[#11100E] shadow-lg"
                      : d.highlight
                      ? "bg-[#9E1B24]/10 border-[#9E1B24]/40 text-[#11100E] hover:bg-[#9E1B24]/15"
                      : "bg-white border-[#C59B38]/25 text-[#171513] hover:border-[#9E7822]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-[family-name:var(--font-cinzel)] text-xs font-bold">
                      {d.day}
                    </span>
                    {d.highlight && (
                      <Sparkles
                        className={`w-3.5 h-3.5 ${active ? "text-[#E6C675]" : "text-[#9E1B24]"}`}
                      />
                    )}
                  </div>
                  <p
                    className={`text-[10px] mt-1 ${
                      active ? "text-[#FBF9F5]/80" : "text-[#171513]/65"
                    }`}
                  >
                    {d.date.replace(", 2027", "")}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Day Timeline Card */}
          <div className="bg-white border border-[#C59B38]/35 rounded-sm overflow-hidden shadow-xl">
            <div className="bg-[#0D0C0A] text-[#FBF9F5] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#E6C675]">
                  {activeDay.day} · {activeDay.date}
                </span>
                <h3 className="font-[family-name:var(--font-cinzel)] text-2xl sm:text-3xl mt-1">
                  {activeDay.title}
                </h3>
              </div>
              <span className="px-4 py-1.5 bg-[#9E1B24] text-white text-[10px] uppercase tracking-[0.2em] self-start sm:self-center">
                {activeDay.theme}
              </span>
            </div>

            <div className="divide-y divide-[#171513]/10">
              {activeDay.events.map((ev) => (
                <div
                  key={ev.time + ev.title}
                  className="p-6 sm:px-9 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FBF9F5] transition-colors"
                >
                  <div className="flex items-start sm:items-center gap-5">
                    <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-cinzel)] text-sm font-semibold text-[#9E7822] min-w-[76px]">
                      <Clock className="w-3.5 h-3.5" />
                      {ev.time}
                    </span>
                    <p className="font-medium text-sm sm:text-base text-[#11100E]">{ev.title}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#171513]/65">
                    <MapPin className="w-3.5 h-3.5 text-[#9E1B24]" />
                    {ev.location}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TICKET BOOKING ENGINE (#tickets) */}
      <section id="tickets" className="py-24 bg-[#0D0C0A] border-y border-[#C59B38]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#C59B38] mb-2">
                EARLY BIRD &amp; VIP GALA RESERVATIONS
              </p>
              <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl">
                Passes &amp; Coronation Gala Tables
              </h2>
            </div>

            <div className="inline-flex p-1 rounded-sm border border-[#C59B38]/30 bg-[#1A1816] self-start">
              {(["AED", "USD"] as const).map((cur) => (
                <button
                  key={cur}
                  type="button"
                  onClick={() => setCurrency(cur)}
                  className={`px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] rounded-sm cursor-pointer ${
                    currency === cur ? "bg-[#C59B38] text-[#11100E] font-semibold" : "text-[#FBF9F5]/70"
                  }`}
                >
                  {cur}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TICKET_TIERS.map((ticket) => (
              <div
                key={ticket.id}
                className={`rounded-sm p-7 flex flex-col justify-between border ${
                  ticket.vip
                    ? "bg-gradient-to-b from-[#241617] via-[#1A1816] to-[#11100E] border-[#E6C675] shadow-[0_20px_60px_rgba(158,27,36,0.28)]"
                    : "luxury-card"
                }`}
              >
                <div>
                  {ticket.badge && (
                    <span
                      className={`inline-block px-2.5 py-1 text-[9px] uppercase tracking-[0.18em] mb-3 ${
                        ticket.vip
                          ? "bg-[#9E1B24] text-white"
                          : "bg-[#C59B38]/20 text-[#E6C675] border border-[#C59B38]/40"
                      }`}
                    >
                      {ticket.badge}
                    </span>
                  )}
                  <h3 className="font-[family-name:var(--font-cinzel)] text-xl text-[#FBF9F5]">
                    {ticket.name}
                  </h3>
                  <p className="font-[family-name:var(--font-cinzel)] text-3xl font-semibold text-gold-gradient mt-3">
                    {currency === "AED" ? `${ticket.priceAed} AED` : `$${ticket.priceUsd} USD`}
                  </p>
                  <p className="text-xs text-[#FBF9F5]/60 mt-2 mb-6">{ticket.subtitle}</p>

                  <ul className="space-y-2.5 text-xs text-[#FBF9F5]/80 mb-8">
                    {ticket.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#C59B38] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setBookingTicket(ticket);
                    setQty(ticket.vip ? 1 : 2);
                    setOrderConfirmed(null);
                  }}
                  className={`${
                    ticket.vip ? "btn-gold" : "btn-gold-outline"
                  } w-full py-3.5 text-xs rounded-sm inline-flex items-center justify-center gap-2 cursor-pointer`}
                >
                  <Ticket className="w-4 h-4" />
                  <span>Reserve {ticket.vip ? "VIP Gala" : "Pass"}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISITOR PET POLICY, VENUE & VELVET CAT PAVILION */}
      <section className="py-24 bg-[#1A1816]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C59B38]">
                DUBAI SPORTS CITY · VISITOR GUIDE &amp; PET POLICY
              </p>
              <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-4xl text-[#FBF9F5]">
                Designed for Comfort, Safety &amp; Feline Tranquility
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    icon: ShieldCheck,
                    title: "Vaccination Check-In",
                    desc: "Digital or booklet pet vaccination passport required at Dubai Sports City gates.",
                  },
                  {
                    icon: Droplets,
                    title: "Cooling & Hydration Zones",
                    desc: "Evening hours (16:00–23:00) plus chilled mist arches & fresh filtered water lounges.",
                  },
                  {
                    icon: VolumeX,
                    title: "The Velvet Cat Pavilion",
                    desc: "Dedicated sound-insulated, dog-free sanctuary engineered for calm feline visits.",
                  },
                  {
                    icon: Car,
                    title: "VIP Valet & Parking",
                    desc: "2,500+ complimentary visitor bays at Dubai Sports City + dedicated VIP Gala Valet.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="p-5 rounded-sm bg-[#0D0C0A] border border-[#C59B38]/20 space-y-2"
                  >
                    <item.icon className="w-5 h-5 text-[#E6C675]" />
                    <h3 className="font-[family-name:var(--font-cinzel)] text-sm text-[#FBF9F5]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#FBF9F5]/65 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-sm overflow-hidden border border-[#C59B38]/35 shadow-2xl">
                <img
                  src="/images/velvet-cat-pavilion.jpg"
                  alt="The Velvet Cat Pavilion Interior Sanctuary"
                  className="w-full aspect-video object-cover"
                />
                <div className="p-6 bg-[#0D0C0A] border-t border-[#C59B38]/20">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#E6C675]">
                    PAV-07 · ARCHITECTURAL SANCTUARY
                  </p>
                  <h3 className="font-[family-name:var(--font-cinzel)] text-xl text-[#FBF9F5] mt-1">
                    The Velvet Cat Pavilion
                  </h3>
                  <p className="text-xs text-[#FBF9F5]/70 mt-2 leading-relaxed">
                    Fluted walnut acoustic walls, climate-controlled glass galleries, and luxury
                    feline ateliers ensure visiting and competing cats experience serene five-star
                    hospitality completely separated from canine zones.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TICKET RESERVATION MODAL */}
      {bookingTicket && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-md rounded-sm border border-[#C59B38]/40 bg-[#1A1816] p-7 shadow-2xl">
            <button
              type="button"
              onClick={() => setBookingTicket(null)}
              className="absolute top-4 right-4 text-[#FBF9F5]/60 hover:text-[#E6C675] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {orderConfirmed ? (
              <div className="text-center py-6 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#E6C675]">
                  RFID Pass Reservation Confirmed
                </p>
                <h3 className="font-[family-name:var(--font-cinzel)] text-2xl text-[#FBF9F5]">
                  {orderConfirmed}
                </h3>
                <p className="text-xs text-[#FBF9F5]/75">
                  Reserved <strong>{qty}× {bookingTicket.name}</strong> for{" "}
                  <strong>{guestName}</strong>. Your digital QR &amp; RFID wristband pickup pass has
                  been dispatched to {guestEmail}.
                </p>
                <button
                  type="button"
                  onClick={() => setBookingTicket(null)}
                  className="btn-gold px-7 py-3 text-xs rounded-sm cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirmTicket} className="space-y-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#C59B38]">
                    Dubai Sports City · Oct 2027
                  </p>
                  <h3 className="font-[family-name:var(--font-cinzel)] text-2xl text-[#FBF9F5] mt-1">
                    {bookingTicket.name}
                  </h3>
                </div>

                <div className="flex items-center justify-between p-4 bg-[#0D0C0A] border border-white/10 rounded-sm">
                  <span className="text-xs uppercase tracking-[0.16em] text-[#FBF9F5]/70">
                    Quantity
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="w-8 h-8 border border-[#C59B38]/40 text-[#E6C675] cursor-pointer"
                    >
                      −
                    </button>
                    <span className="font-[family-name:var(--font-cinzel)] text-base w-6 text-center">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.min(12, q + 1))}
                      className="w-8 h-8 border border-[#C59B38]/40 text-[#E6C675] cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <input
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Primary Guest Full Name *"
                  className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 text-xs rounded-sm"
                />
                <input
                  type="email"
                  required
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="Email for Digital RFID Pass *"
                  className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 text-xs rounded-sm"
                />

                <label className="flex items-center gap-2.5 text-xs text-[#FBF9F5]/75 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={bringingPet}
                    onChange={(e) => setBringingPet(e.target.checked)}
                    className="accent-[#C59B38]"
                  />
                  <span>Registering a vaccinated companion pet (complimentary gate check-in)</span>
                </label>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.16em] text-[#FBF9F5]/65">Total</span>
                  <span className="font-[family-name:var(--font-cinzel)] text-2xl text-gold-gradient font-semibold">
                    {currency === "AED"
                      ? `${(bookingTicket.priceAed * qty).toLocaleString()} AED`
                      : `$${(bookingTicket.priceUsd * qty).toLocaleString()} USD`}
                  </span>
                </div>

                <button
                  type="submit"
                  className="btn-gold w-full py-3.5 text-xs rounded-sm cursor-pointer"
                >
                  Confirm Ticket Reservation
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
