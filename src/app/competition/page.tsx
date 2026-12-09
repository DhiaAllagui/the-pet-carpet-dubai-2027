"use client";

import React, { useMemo, useState } from "react";
import {
  Award,
  Camera,
  Check,
  CheckCircle2,
  CreditCard,
  Crown,
  Download,
  FileCheck2,
  Globe,
  Heart,
  Scissors,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { Contestant, INITIAL_CONTESTANTS } from "@/lib/data";

const ENTRY_PHASES = [
  {
    id: "phase1",
    label: "Phase 1 · Online Pre-Selection",
    dates: "March – May 2027",
    aed: 350,
    usd: 95,
    note: "Includes digital contestant profile, public voting listing & jury review",
  },
  {
    id: "phase2",
    label: "Phase 2 · UAE Indoor Casting Tour",
    dates: "Sept 10 – Oct 10, 2027",
    aed: 650,
    usd: 177,
    note: "Includes studio portrait shoot, live runway casting & vet welfare check",
  },
  {
    id: "phase3",
    label: "Phase 3 · Direct Semi-Final Fast-Track",
    dates: "Oct 24, 2027 · Dubai Sports City",
    aed: 1250,
    usd: 340,
    note: "Subject to jury portfolio approval · Includes backstage styling & 2 VIP passes",
  },
];

export default function CompetitionPage() {
  // Registration multi-step state
  const [step, setStep] = useState(1);
  const [currency, setCurrency] = useState<"AED" | "USD">("AED");
  const [entryPhase, setEntryPhase] = useState(ENTRY_PHASES[0].id);
  const [paymentMethod, setPaymentMethod] = useState<"stripe" | "telr" | "network">("stripe");
  const [registrationComplete, setRegistrationComplete] = useState<string | null>(null);

  const [form, setForm] = useState({
    ownerName: "",
    ownerEmail: "",
    ownerWhatsapp: "",
    country: "United Arab Emirates",
    division: "UAE" as "UAE" | "International",
    petName: "",
    category: "Miss Dog" as "Miss Dog" | "Mr Dog" | "Miss Cat" | "Mr Cat",
    breed: "",
    age: "",
    microchip: "",
    vaccinated: true,
    coutureHouse: "",
    photoPreview: "/images/couture-dog.jpg",
    videoFileName: "",
    welfareAgreed: true,
  });

  // Voting Gallery state
  const [contestants, setContestants] = useState<Contestant[]>(INITIAL_CONTESTANTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [divisionFilter, setDivisionFilter] = useState<string>("All");
  const [votingTarget, setVotingTarget] = useState<Contestant | null>(null);
  const [voteOtpEmail, setVoteOtpEmail] = useState("");
  const [votePack, setVotePack] = useState<"free" | "boost10" | "boost50">("free");
  const [voteConfirmed, setVoteConfirmed] = useState(false);

  // Share Card modal state
  const [shareTarget, setShareTarget] = useState<Contestant | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  // Runway Designer application state
  const [designerForm, setDesignerForm] = useState({
    atelierName: "",
    contactName: "",
    email: "",
    city: "",
    piecesCount: "6–10 Couture Looks",
  });
  const [designerSubmitted, setDesignerSubmitted] = useState(false);

  const selectedPhaseObj = ENTRY_PHASES.find((p) => p.id === entryPhase) ?? ENTRY_PHASES[0];

  const filteredContestants = useMemo(() => {
    return contestants
      .filter((c) => (categoryFilter === "All" ? true : c.category === categoryFilter))
      .filter((c) => (divisionFilter === "All" ? true : c.division === divisionFilter))
      .filter((c) => {
        const q = searchQuery.toLowerCase().trim();
        if (!q) return true;
        return (
          c.name.toLowerCase().includes(q) ||
          c.breed.toLowerCase().includes(q) ||
          c.country.toLowerCase().includes(q) ||
          c.owner.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => b.votes - a.votes);
  }, [contestants, categoryFilter, divisionFilter, searchQuery]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setForm((prev) => ({ ...prev, photoPreview: url }));
  };

  const handleCompleteRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = `TPC-27-${Math.floor(100 + Math.random() * 899)}`;
    const newContestant: Contestant = {
      id: newId,
      name: form.petName || "Royal Nominee",
      owner: form.ownerName || "VIP Owner",
      category: form.category,
      division: form.division,
      country: form.country || "UAE",
      breed: form.breed || "Pedigree Champion",
      age: form.age || "2 Years",
      votes: 1,
      image:
        form.photoPreview ||
        (form.category.includes("Cat") ? "/images/couture-cat.jpg" : "/images/couture-dog.jpg"),
      coutureHouse: form.coutureHouse || "Independent Couture",
      verified: true,
    };
    setContestants((prev) => [newContestant, ...prev]);
    setRegistrationComplete(newId);
  };

  const handleCastVote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!votingTarget || !voteOtpEmail.trim()) return;
    const increment = votePack === "free" ? 1 : votePack === "boost10" ? 10 : 50;
    setContestants((prev) =>
      prev.map((c) => (c.id === votingTarget.id ? { ...c, votes: c.votes + increment } : c))
    );
    setVoteConfirmed(true);
  };

  const RULES_PDF_URL = "/downloads/The_Pet_Carpet_Dubai_2027_Official_Rules_and_MOCCAE_Guide.pdf";

  return (
    <div className="bg-[#0D0C0A] text-[#FBF9F5] pt-24">
      {/* ============================================================
          HERO HEADER
      ============================================================ */}
      <section className="relative py-20 lg:py-28 border-b border-[#C59B38]/20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(158,27,36,0.18),transparent_55%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 border border-[#C59B38]/40 text-[10px] uppercase tracking-[0.25em] text-[#E6C675]">
                <Crown className="w-3.5 h-3.5" />
                The Red Runway · Official 2027 Pageant
              </span>
              <h1 className="font-[family-name:var(--font-cinzel)] text-4xl sm:text-6xl leading-[1.08] text-[#FBF9F5]">
                Miss &amp; Mr Dog <br />
                <span className="text-gold-gradient">Miss &amp; Mr Cat 2027</span>
              </h1>
              <p className="font-[family-name:var(--font-cormorant)] italic text-xl sm:text-2xl text-[#FBF9F5]/85 max-w-2xl">
                International &amp; UAE Divisions judged on aristocratic poise, couture elegance,
                grooming mastery, and exemplary animal wellness.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a href="#register" className="btn-gold px-7 py-3.5 text-xs rounded-sm">
                  Register Your Pet
                </a>
                <a href="#voting" className="btn-gold-outline px-7 py-3.5 text-xs rounded-sm">
                  Public Voting Gallery
                </a>
                <a
                  href="#designers"
                  className="px-6 py-3.5 text-xs uppercase tracking-[0.16em] text-[#FBF9F5]/80 hover:text-[#E6C675] border border-white/15 rounded-sm transition-colors"
                >
                  Runway Designers
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="rounded-sm overflow-hidden border border-[#C59B38]/30 shadow-2xl">
                <img
                  src="/images/couture-dog.jpg"
                  alt="Miss & Mr Dog Couture Portrait"
                  className="w-full aspect-[3/4] object-cover"
                />
                <div className="bg-[#1A1816] px-4 py-3 text-center">
                  <p className="font-[family-name:var(--font-cinzel)] text-xs tracking-[0.18em] text-[#E6C675]">
                    MISS &amp; MR DOG
                  </p>
                </div>
              </div>
              <div className="rounded-sm overflow-hidden border border-[#C59B38]/30 shadow-2xl translate-y-6">
                <img
                  src="/images/couture-cat.jpg"
                  alt="Miss & Mr Cat Couture Portrait"
                  className="w-full aspect-[3/4] object-cover"
                />
                <div className="bg-[#1A1816] px-4 py-3 text-center">
                  <p className="font-[family-name:var(--font-cinzel)] text-xs tracking-[0.18em] text-[#E6C675]">
                    MISS &amp; MR CAT
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          DIVISIONS & SPECIAL RUNWAY AWARDS
      ============================================================ */}
      <section className="py-16 bg-[#1A1816] border-b border-[#C59B38]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                icon: Globe,
                title: "International Division",
                desc: "Global nominees from Europe, Americas, MENA & Asia competing for the World Crown.",
              },
              {
                icon: Crown,
                title: "UAE Division",
                desc: "Dedicated national prestige championship for Dubai, Abu Dhabi & Emirates residents.",
              },
              {
                icon: Sparkles,
                title: "Best Couture Look",
                desc: "Awarded to the most extraordinary tailored silhouette & designer collaboration.",
              },
              {
                icon: Scissors,
                title: "Best Grooming",
                desc: "Judged by international master stylists on coat health, cut precision & sheen.",
              },
              {
                icon: Heart,
                title: "People's Choice",
                desc: "Decided by verified public votes across Phase 1 & Phase 2 digital galleries.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-5 rounded-sm bg-[#0D0C0A] border border-[#C59B38]/20 space-y-2.5"
              >
                <item.icon className="w-5 h-5 text-[#C59B38]" />
                <h3 className="font-[family-name:var(--font-cinzel)] text-sm text-[#E6C675]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#FBF9F5]/65 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          MULTI-STEP PAID REGISTRATION PORTAL (#register)
      ============================================================ */}
      <section id="register" className="py-24 bg-[#0D0C0A]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#C59B38] mb-3">
              OFFICIAL CONTESTANT PORTAL · 3-PHASE FUNNEL
            </p>
            <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl text-[#FBF9F5]">
              Register for The Red Runway
            </h2>
            <p className="mt-3 text-sm text-[#FBF9F5]/65">
              Complete your pet&apos;s official dossier, upload editorial media, and secure your casting slot in AED or USD.
            </p>

            {/* Currency Switcher */}
            <div className="inline-flex items-center gap-1 mt-6 p-1 rounded-sm border border-[#C59B38]/30 bg-[#1A1816]">
              {(["AED", "USD"] as const).map((cur) => (
                <button
                  key={cur}
                  type="button"
                  onClick={() => setCurrency(cur)}
                  className={`px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] rounded-sm cursor-pointer transition-all ${
                    currency === cur
                      ? "bg-[#C59B38] text-[#11100E] font-semibold"
                      : "text-[#FBF9F5]/70 hover:text-[#FBF9F5]"
                  }`}
                >
                  Pay in {cur}
                </button>
              ))}
            </div>
          </div>

          {/* Step Indicator */}
          {!registrationComplete && (
            <div className="grid grid-cols-4 gap-2 mb-8">
              {[
                { num: 1, label: "Owner Details" },
                { num: 2, label: "Pet Profile" },
                { num: 3, label: "Category & Media" },
                { num: 4, label: "Payment & Confirm" },
              ].map((s) => (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setStep(s.num)}
                  className={`py-3 px-2 text-center rounded-sm border transition-all cursor-pointer ${
                    step === s.num
                      ? "border-[#E6C675] bg-[#C59B38]/15 text-[#E6C675]"
                      : step > s.num
                      ? "border-emerald-500/40 bg-emerald-950/20 text-emerald-300"
                      : "border-white/10 bg-[#1A1816] text-[#FBF9F5]/50"
                  }`}
                >
                  <span className="block font-[family-name:var(--font-cinzel)] text-xs font-semibold">
                    0{s.num}
                  </span>
                  <span className="hidden sm:block text-[10px] uppercase tracking-[0.14em] mt-0.5">
                    {s.label}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Form Card */}
          <div className="rounded-sm border border-[#C59B38]/30 bg-[#1A1816] p-6 sm:p-10 shadow-2xl">
            {registrationComplete ? (
              <div className="text-center py-8 space-y-5">
                <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" />
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#E6C675]">
                  Registration Confirmed · Added to Voting Gallery
                </p>
                <h3 className="font-[family-name:var(--font-cinzel)] text-3xl text-[#FBF9F5]">
                  Welcome to The Pet Carpet 2027, {form.petName || "Champion"}!
                </h3>
                <div className="inline-block px-6 py-3 bg-[#0D0C0A] border border-[#C59B38]/40 rounded-sm">
                  <span className="text-xs text-[#FBF9F5]/60 uppercase tracking-[0.16em]">
                    Official Contestant ID:{" "}
                  </span>
                  <span className="font-[family-name:var(--font-cinzel)] text-lg text-[#E6C675] font-semibold">
                    {registrationComplete}
                  </span>
                </div>
                <p className="text-sm text-[#FBF9F5]/70 max-w-xl mx-auto">
                  A confirmation dossier and WhatsApp casting alert have been queued for{" "}
                  <strong className="text-[#FBF9F5]">{form.ownerEmail || "your email"}</strong>. Your
                  contestant card is now live in the Public Voting Gallery preview below.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-3">
                  <a href="#voting" className="btn-gold px-7 py-3 text-xs rounded-sm">
                    View in Voting Gallery
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setRegistrationComplete(null);
                      setStep(1);
                    }}
                    className="btn-gold-outline px-6 py-3 text-xs rounded-sm cursor-pointer"
                  >
                    Register Another Pet
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCompleteRegistration} className="space-y-6">
                {/* STEP 1: OWNER */}
                {step === 1 && (
                  <div className="space-y-5">
                    <h3 className="font-[family-name:var(--font-cinzel)] text-xl text-[#E6C675]">
                      Step 01 · Owner &amp; Division Details
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.16em] text-[#FBF9F5]/70 mb-2">
                          Owner Full Name *
                        </label>
                        <input
                          required
                          value={form.ownerName}
                          onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                          placeholder="e.g. Amira Al-Fayed"
                          className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-sm rounded-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.16em] text-[#FBF9F5]/70 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={form.ownerEmail}
                          onChange={(e) => setForm({ ...form, ownerEmail: e.target.value })}
                          placeholder="owner@domain.com"
                          className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-sm rounded-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.16em] text-[#FBF9F5]/70 mb-2">
                          WhatsApp Number (Casting Alerts)
                        </label>
                        <input
                          value={form.ownerWhatsapp}
                          onChange={(e) => setForm({ ...form, ownerWhatsapp: e.target.value })}
                          placeholder="+971 50 000 0000"
                          className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-sm rounded-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.16em] text-[#FBF9F5]/70 mb-2">
                          Country of Residence
                        </label>
                        <input
                          value={form.country}
                          onChange={(e) => setForm({ ...form, country: e.target.value })}
                          placeholder="United Arab Emirates / France / UK..."
                          className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-sm rounded-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.16em] text-[#FBF9F5]/70 mb-2">
                        Competition Division
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {(["UAE", "International"] as const).map((div) => (
                          <button
                            key={div}
                            type="button"
                            onClick={() => setForm({ ...form, division: div })}
                            className={`p-4 text-left rounded-sm border cursor-pointer transition-all ${
                              form.division === div
                                ? "border-[#E6C675] bg-[#C59B38]/15"
                                : "border-white/10 bg-[#0D0C0A]"
                            }`}
                          >
                            <p className="font-[family-name:var(--font-cinzel)] text-sm text-[#E6C675]">
                              {div} Division
                            </p>
                            <p className="text-xs text-[#FBF9F5]/60 mt-1">
                              {div === "UAE"
                                ? "Residents across Dubai, Abu Dhabi & Emirates"
                                : "Global contestants with MOCCAE relocation guidance"}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-end pt-4">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="btn-gold px-8 py-3.5 text-xs rounded-sm cursor-pointer"
                      >
                        Continue to Pet Profile
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2: PET PROFILE */}
                {step === 2 && (
                  <div className="space-y-5">
                    <h3 className="font-[family-name:var(--font-cinzel)] text-xl text-[#E6C675]">
                      Step 02 · Pet Profile &amp; Veterinary Identification
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.16em] text-[#FBF9F5]/70 mb-2">
                          Pet&apos;s Official Stage Name *
                        </label>
                        <input
                          required
                          value={form.petName}
                          onChange={(e) => setForm({ ...form, petName: e.target.value })}
                          placeholder="e.g. Marquise Bijou"
                          className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-sm rounded-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.16em] text-[#FBF9F5]/70 mb-2">
                          Crown Category *
                        </label>
                        <select
                          value={form.category}
                          onChange={(e) => {
                            const nextCat = e.target.value as Contestant["category"];
                            setForm({
                              ...form,
                              category: nextCat,
                              photoPreview: nextCat.includes("Cat")
                                ? "/images/couture-cat.jpg"
                                : "/images/couture-dog.jpg",
                            });
                          }}
                          className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-sm rounded-sm text-[#FBF9F5]"
                        >
                          <option value="Miss Dog">Miss Dog 2027</option>
                          <option value="Mr Dog">Mr Dog 2027</option>
                          <option value="Miss Cat">Miss Cat 2027</option>
                          <option value="Mr Cat">Mr Cat 2027</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.16em] text-[#FBF9F5]/70 mb-2">
                          Breed *
                        </label>
                        <input
                          required
                          value={form.breed}
                          onChange={(e) => setForm({ ...form, breed: e.target.value })}
                          placeholder="e.g. Standard Poodle / Persian / Saluki"
                          className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-sm rounded-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.16em] text-[#FBF9F5]/70 mb-2">
                          Age
                        </label>
                        <input
                          value={form.age}
                          onChange={(e) => setForm({ ...form, age: e.target.value })}
                          placeholder="e.g. 2.5 Years"
                          className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-sm rounded-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.16em] text-[#FBF9F5]/70 mb-2">
                          15-Digit ISO Microchip Number *
                        </label>
                        <input
                          required
                          value={form.microchip}
                          onChange={(e) => setForm({ ...form, microchip: e.target.value })}
                          placeholder="900123456789012"
                          className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-sm rounded-sm font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.16em] text-[#FBF9F5]/70 mb-2">
                          Couture Atelier / Stylist (Optional)
                        </label>
                        <input
                          value={form.coutureHouse}
                          onChange={(e) => setForm({ ...form, coutureHouse: e.target.value })}
                          placeholder="e.g. Maison Velours Dubai"
                          className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-sm rounded-sm"
                        />
                      </div>
                    </div>

                    <label className="flex items-start gap-3 p-4 rounded-sm bg-[#0D0C0A] border border-emerald-500/25 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.vaccinated}
                        onChange={(e) => setForm({ ...form, vaccinated: e.target.checked })}
                        className="mt-1 accent-[#C59B38]"
                      />
                      <span className="text-xs text-[#FBF9F5]/80 leading-relaxed">
                        I certify that my pet holds current Rabies &amp; core vaccinations and meets
                        UAE MOCCAE health passport requirements for casting and Dubai Sports City entry.
                      </span>
                    </label>

                    <div className="flex justify-between pt-4">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="btn-gold-outline px-6 py-3 text-xs rounded-sm cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="btn-gold px-8 py-3.5 text-xs rounded-sm cursor-pointer"
                      >
                        Continue to Media &amp; Phase
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3: PHASE & MEDIA */}
                {step === 3 && (
                  <div className="space-y-6">
                    <h3 className="font-[family-name:var(--font-cinzel)] text-xl text-[#E6C675]">
                      Step 03 · Entry Phase &amp; Editorial Media Upload
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {ENTRY_PHASES.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setEntryPhase(p.id)}
                          className={`p-5 text-left rounded-sm border cursor-pointer transition-all flex flex-col justify-between ${
                            entryPhase === p.id
                              ? "border-[#E6C675] bg-[#C59B38]/15"
                              : "border-white/10 bg-[#0D0C0A] hover:border-white/25"
                          }`}
                        >
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.18em] text-[#E6C675]">
                              {p.dates}
                            </p>
                            <h4 className="font-[family-name:var(--font-cinzel)] text-sm text-[#FBF9F5] mt-1">
                              {p.label}
                            </h4>
                            <p className="text-xs text-[#FBF9F5]/60 mt-2 leading-relaxed">{p.note}</p>
                          </div>
                          <p className="font-[family-name:var(--font-cinzel)] text-xl text-gold-gradient font-semibold mt-4">
                            {currency === "AED" ? `${p.aed} AED` : `$${p.usd} USD`}
                          </p>
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="p-5 rounded-sm bg-[#0D0C0A] border border-dashed border-[#C59B38]/40 space-y-3">
                        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#E6C675]">
                          <Camera className="w-4 h-4" />
                          <span>Editorial Portrait Photo</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <img
                            src={form.photoPreview}
                            alt="Pet Preview"
                            className="w-20 h-24 object-cover rounded-sm border border-[#C59B38]/30"
                          />
                          <label className="btn-gold-outline px-4 py-2 text-[10px] rounded-sm cursor-pointer inline-flex items-center gap-2">
                            <Upload className="w-3.5 h-3.5" />
                            <span>Upload Portrait</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handlePhotoUpload}
                              className="hidden"
                            />
                          </label>
                        </div>
                      </div>

                      <div className="p-5 rounded-sm bg-[#0D0C0A] border border-dashed border-[#C59B38]/40 space-y-3">
                        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#E6C675]">
                          <Upload className="w-4 h-4" />
                          <span>15–30s Runway Walk Video Reel</span>
                        </div>
                        <p className="text-xs text-[#FBF9F5]/60">
                          MP4 / MOV clip showcasing natural gait, poise, and relaxed temperament.
                        </p>
                        <label className="btn-gold-outline px-4 py-2 text-[10px] rounded-sm cursor-pointer inline-flex items-center gap-2">
                          <Upload className="w-3.5 h-3.5" />
                          <span>{form.videoFileName || "Select Video Clip"}</span>
                          <input
                            type="file"
                            accept="video/*"
                            onChange={(e) =>
                              setForm({
                                ...form,
                                videoFileName: e.target.files?.[0]?.name || "",
                              })
                            }
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>

                    <div className="flex justify-between pt-4">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="btn-gold-outline px-6 py-3 text-xs rounded-sm cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(4)}
                        className="btn-gold px-8 py-3.5 text-xs rounded-sm cursor-pointer"
                      >
                        Review &amp; Payment
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 4: PAYMENT */}
                {step === 4 && (
                  <div className="space-y-6">
                    <h3 className="font-[family-name:var(--font-cinzel)] text-xl text-[#E6C675]">
                      Step 04 · Secure Checkout &amp; Confirmation
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Summary */}
                      <div className="p-6 rounded-sm bg-[#0D0C0A] border border-[#C59B38]/25 space-y-3">
                        <p className="text-[10px] uppercase tracking-[0.22em] text-[#C59B38]">
                          Official Registration Summary
                        </p>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between text-[#FBF9F5]/75">
                            <span>Contestant:</span>
                            <span className="text-[#FBF9F5] font-medium">
                              {form.petName || "Royal Nominee"} ({form.category})
                            </span>
                          </div>
                          <div className="flex justify-between text-[#FBF9F5]/75">
                            <span>Division:</span>
                            <span className="text-[#FBF9F5]">{form.division} Division</span>
                          </div>
                          <div className="flex justify-between text-[#FBF9F5]/75">
                            <span>Selected Phase:</span>
                            <span className="text-[#FBF9F5]">{selectedPhaseObj.label}</span>
                          </div>
                          <div className="pt-3 mt-3 border-t border-white/10 flex justify-between items-baseline">
                            <span className="text-xs uppercase tracking-[0.18em] text-[#E6C675]">
                              Total Entry Fee
                            </span>
                            <span className="font-[family-name:var(--font-cinzel)] text-2xl text-gold-gradient font-semibold">
                              {currency === "AED"
                                ? `${selectedPhaseObj.aed} AED`
                                : `$${selectedPhaseObj.usd} USD`}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Gateway */}
                      <div className="p-6 rounded-sm bg-[#0D0C0A] border border-[#C59B38]/25 space-y-4">
                        <p className="text-[10px] uppercase tracking-[0.22em] text-[#C59B38]">
                          Select Payment Gateway (UAE / Global)
                        </p>
                        <div className="space-y-2.5">
                          {[
                            { id: "stripe", label: "Stripe Global (Visa / Mastercard / Apple Pay)" },
                            { id: "telr", label: "Telr UAE Merchant Checkout (AED)" },
                            { id: "network", label: "Network International (UAE Banking)" },
                          ].map((gw) => (
                            <button
                              key={gw.id}
                              type="button"
                              onClick={() =>
                                setPaymentMethod(gw.id as "stripe" | "telr" | "network")
                              }
                              className={`w-full p-3 text-left text-xs rounded-sm border flex items-center justify-between cursor-pointer ${
                                paymentMethod === gw.id
                                  ? "border-[#E6C675] bg-[#C59B38]/15 text-[#FBF9F5]"
                                  : "border-white/10 text-[#FBF9F5]/65"
                              }`}
                            >
                              <span className="inline-flex items-center gap-2">
                                <CreditCard className="w-4 h-4 text-[#C59B38]" />
                                {gw.label}
                              </span>
                              {paymentMethod === gw.id && <Check className="w-4 h-4 text-[#E6C675]" />}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="btn-gold-outline px-6 py-3 text-xs rounded-sm cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="btn-gold px-9 py-4 text-xs rounded-sm cursor-pointer"
                      >
                        Complete Registration &amp; Issue ID
                      </button>
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ============================================================
          INTERACTIVE PUBLIC VOTING GALLERY (#voting)
      ============================================================ */}
      <section id="voting" className="py-24 bg-[#1A1816] border-y border-[#C59B38]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#C59B38] mb-3">
                PHASE 1 &amp; PHASE 2 INTERACTIVE GALLERY
              </p>
              <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl text-[#FBF9F5]">
                Public Voting Gallery
              </h2>
              <p className="mt-3 text-sm text-[#FBF9F5]/70 max-w-2xl">
                Support your favorite nominees for the People&apos;s Choice Award &amp; Semi-Final
                qualification. Verified anti-fraud voting with instant Instagram/TikTok share cards.
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-[#C59B38] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search pet, breed, country..."
                className="w-full pl-10 pr-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/30 focus:border-[#E6C675] focus:outline-none text-xs rounded-sm"
              />
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap gap-2">
              {["All", "Miss Dog", "Mr Dog", "Miss Cat", "Mr Cat"].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-4 py-2 text-[11px] uppercase tracking-[0.16em] rounded-sm cursor-pointer transition-all ${
                    categoryFilter === cat
                      ? "bg-[#C59B38] text-[#11100E] font-semibold"
                      : "bg-[#0D0C0A] text-[#FBF9F5]/70 border border-white/10 hover:border-[#C59B38]/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              {["All", "UAE", "International"].map((div) => (
                <button
                  key={div}
                  type="button"
                  onClick={() => setDivisionFilter(div)}
                  className={`px-3.5 py-2 text-[10px] uppercase tracking-[0.16em] rounded-sm cursor-pointer ${
                    divisionFilter === div
                      ? "bg-[#9E1B24] text-[#FBF9F5]"
                      : "bg-[#0D0C0A] text-[#FBF9F5]/65 border border-white/10"
                  }`}
                >
                  {div === "All" ? "All Divisions" : `${div} Division`}
                </button>
              ))}
            </div>
          </div>

          {/* Contestants Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredContestants.map((contestant, index) => (
              <div
                key={contestant.id}
                className="luxury-card rounded-sm overflow-hidden flex flex-col"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={contestant.image}
                    alt={contestant.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#11100E] via-transparent to-transparent" />

                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-[#0D0C0A]/85 border border-[#C59B38]/40 text-[10px] uppercase tracking-[0.16em] text-[#E6C675]">
                      #{index + 1} Ranked
                    </span>
                    <span className="px-2.5 py-1 bg-[#9E1B24] text-[10px] uppercase tracking-[0.15em] text-white">
                      {contestant.category}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setShareTarget(contestant);
                      setCopiedLink(false);
                    }}
                    className="absolute top-4 right-4 p-2 rounded-full bg-[#0D0C0A]/80 border border-[#C59B38]/35 text-[#E6C675] hover:bg-[#C59B38] hover:text-[#11100E] transition-colors cursor-pointer"
                    aria-label={`Share ${contestant.name} card`}
                  >
                    <Share2 className="w-4 h-4" />
                  </button>

                  <div className="absolute bottom-4 inset-x-5 flex items-end justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#E6C675]">
                        {contestant.division} · {contestant.country}
                      </p>
                      <h3 className="font-[family-name:var(--font-cinzel)] text-xl text-[#FBF9F5]">
                        {contestant.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <p className="font-[family-name:var(--font-cinzel)] text-lg text-gold-gradient font-semibold tabular-nums">
                        {contestant.votes.toLocaleString()}
                      </p>
                      <p className="text-[9px] uppercase tracking-[0.18em] text-[#FBF9F5]/60">
                        Verified Votes
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1 text-xs text-[#FBF9F5]/70">
                    <p>
                      <strong className="text-[#FBF9F5]">Breed:</strong> {contestant.breed} ({contestant.age})
                    </p>
                    <p>
                      <strong className="text-[#FBF9F5]">Couture:</strong> {contestant.coutureHouse}
                    </p>
                    <p className="text-[11px] text-[#FBF9F5]/50">
                      ID: {contestant.id} · Owner: {contestant.owner}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setVotingTarget(contestant);
                      setVoteConfirmed(false);
                      setVotePack("free");
                    }}
                    className="btn-gold w-full py-3 text-[11px] rounded-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Heart className="w-3.5 h-3.5" />
                    <span>Vote for {contestant.name}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          RUNWAY DESIGNER APPLICATION (#designers)
      ============================================================ */}
      <section id="designers" className="py-20 bg-[#0D0C0A] border-b border-[#C59B38]/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm border border-[#C59B38]/30 bg-gradient-to-r from-[#1A1816] to-[#11100E] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-[10px] uppercase tracking-[0.26em] text-[#C59B38]">
                ATELIERS &amp; PET FASHION HOUSES
              </span>
              <h2 className="font-[family-name:var(--font-cinzel)] text-2xl sm:text-4xl text-[#FBF9F5]">
                Apply to Showcase on The Red Runway
              </h2>
              <p className="text-sm text-[#FBF9F5]/70 leading-relaxed">
                Present a 6-to-12 look haute-couture capsule during Pets Fashion Week Dubai 2027
                (Oct 25–29), complete with professional handlers, editorial photography, and press coverage.
              </p>
            </div>

            <div className="lg:col-span-6">
              {designerSubmitted ? (
                <div className="p-6 rounded-sm border border-emerald-500/35 bg-emerald-950/25 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                  <p className="font-medium text-sm text-emerald-200">
                    Designer Runway Dossier Request Received
                  </p>
                  <p className="text-xs text-emerald-200/75">
                    Our Fashion Director will review {designerForm.atelierName} within 48 hours.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setDesignerSubmitted(true);
                  }}
                  className="space-y-3"
                >
                  <input
                    required
                    value={designerForm.atelierName}
                    onChange={(e) =>
                      setDesignerForm({ ...designerForm, atelierName: e.target.value })
                    }
                    placeholder="Maison / Designer Label Name *"
                    className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-xs rounded-sm"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      required
                      value={designerForm.contactName}
                      onChange={(e) =>
                        setDesignerForm({ ...designerForm, contactName: e.target.value })
                      }
                      placeholder="Creative Director Name *"
                      className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-xs rounded-sm"
                    />
                    <input
                      type="email"
                      required
                      value={designerForm.email}
                      onChange={(e) => setDesignerForm({ ...designerForm, email: e.target.value })}
                      placeholder="Atelier Email *"
                      className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/25 focus:border-[#E6C675] focus:outline-none text-xs rounded-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-gold w-full py-3.5 text-xs rounded-sm cursor-pointer"
                  >
                    Submit Runway Designer Application
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          OFFICIAL RULES & MOCCAE VETERINARY COMPLIANCE (ALABASTER)
      ============================================================ */}
      <section className="py-24 bg-[#FBF9F5] text-[#171513]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#9E7822] font-semibold mb-2">
                ANIMAL WELFARE FIRST · ZERO COMPROMISE
              </p>
              <h2 className="font-[family-name:var(--font-cinzel)] text-3xl sm:text-5xl text-[#11100E]">
                Official Rules &amp; MOCCAE Compliance
              </h2>
            </div>
            <a
              href={RULES_PDF_URL}
              download="The_Pet_Carpet_Dubai_2027_Official_Rules_and_MOCCAE_Guide.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#0D0C0A] text-[#E6C675] text-xs uppercase tracking-[0.18em] font-semibold rounded-none hover:bg-[#1A1816] cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Rules &amp; MOCCAE Guide (PDF)</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-7 border border-[#C59B38]/25 rounded-sm space-y-3">
              <ShieldCheck className="w-6 h-6 text-[#9E1B24]" />
              <h3 className="font-[family-name:var(--font-cinzel)] text-lg font-semibold text-[#11100E]">
                Strict Welfare &amp; Comfort Charter
              </h3>
              <p className="text-xs text-[#171513]/75 leading-relaxed">
                All couture garments must be lightweight, breathable, and veterinarian-approved. No
                hair dyes, heavy props, or stress-inducing staging. On-site vets hold full authority
                to pause or withdraw any entry.
              </p>
            </div>

            <div className="bg-white p-7 border border-[#C59B38]/25 rounded-sm space-y-3">
              <FileCheck2 className="w-6 h-6 text-[#9E7822]" />
              <h3 className="font-[family-name:var(--font-cinzel)] text-lg font-semibold text-[#11100E]">
                MOCCAE Import Deadline: End of Aug 2027
              </h3>
              <p className="text-xs text-[#171513]/75 leading-relaxed">
                International finalists traveling to Dubai must complete Rabies Titer testing (May
                2027) and finalize UAE MOCCAE import permits before{" "}
                <strong>August 31, 2027</strong>. Our Travel Pavilion concierge assists every finalist.
              </p>
            </div>

            <div className="bg-white p-7 border border-[#C59B38]/25 rounded-sm space-y-3">
              <Award className="w-6 h-6 text-[#9E7822]" />
              <h3 className="font-[family-name:var(--font-cinzel)] text-lg font-semibold text-[#11100E]">
                Feline Serenity Protocol
              </h3>
              <p className="text-xs text-[#171513]/75 leading-relaxed">
                Miss &amp; Mr Cat finalists are evaluated inside{" "}
                <strong>The Velvet Cat Pavilion</strong>—a completely sound-insulated, dog-free,
                climate-controlled architectural glass lounge designed for calm feline elegance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          VOTE MODAL (ANTI-FRAUD OTP + BOOST PACKS)
      ============================================================ */}
      {votingTarget && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-md rounded-sm border border-[#C59B38]/40 bg-[#1A1816] p-7 shadow-2xl">
            <button
              type="button"
              onClick={() => setVotingTarget(null)}
              className="absolute top-4 right-4 text-[#FBF9F5]/60 hover:text-[#E6C675] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {voteConfirmed ? (
              <div className="text-center py-6 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="font-[family-name:var(--font-cinzel)] text-2xl text-[#E6C675]">
                  Vote Verified &amp; Counted!
                </h3>
                <p className="text-xs text-[#FBF9F5]/75">
                  Thank you for supporting <strong>{votingTarget.name}</strong>. Your verified vote
                  has been added to the live 2027 leaderboard.
                </p>
                <button
                  type="button"
                  onClick={() => setVotingTarget(null)}
                  className="btn-gold px-7 py-3 text-xs rounded-sm cursor-pointer"
                >
                  Return to Gallery
                </button>
              </div>
            ) : (
              <form onSubmit={handleCastVote} className="space-y-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#C59B38]">
                    Verified Anti-Fraud Voting
                  </p>
                  <h3 className="font-[family-name:var(--font-cinzel)] text-2xl text-[#FBF9F5] mt-1">
                    Vote for {votingTarget.name}
                  </h3>
                  <p className="text-xs text-[#FBF9F5]/60">
                    {votingTarget.category} · {votingTarget.division} Division ({votingTarget.id})
                  </p>
                </div>

                <div className="space-y-2">
                  {[
                    { id: "free", label: "Daily Verified Vote (+1 Vote)", price: "Free · OTP Verified" },
                    { id: "boost10", label: "Gold Spotlight Boost (+10 Votes)", price: "35 AED / $10" },
                    { id: "boost50", label: "Royal Crown Boost (+50 Votes)", price: "145 AED / $39" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setVotePack(opt.id as "free" | "boost10" | "boost50")}
                      className={`w-full p-3.5 rounded-sm border text-left flex items-center justify-between cursor-pointer ${
                        votePack === opt.id
                          ? "border-[#E6C675] bg-[#C59B38]/15"
                          : "border-white/10 bg-[#0D0C0A]"
                      }`}
                    >
                      <span className="text-xs font-medium text-[#FBF9F5]">{opt.label}</span>
                      <span className="text-[11px] text-[#E6C675]">{opt.price}</span>
                    </button>
                  ))}
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-[#FBF9F5]/70 mb-1.5">
                    Email or Mobile for One-Time Verification *
                  </label>
                  <input
                    required
                    value={voteOtpEmail}
                    onChange={(e) => setVoteOtpEmail(e.target.value)}
                    placeholder="you@email.com or +971..."
                    className="w-full px-4 py-3 bg-[#0D0C0A] border border-[#C59B38]/30 focus:border-[#E6C675] focus:outline-none text-xs rounded-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-gold w-full py-3.5 text-xs rounded-sm cursor-pointer"
                >
                  Verify &amp; Submit Vote
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ============================================================
          SHAREABLE INSTAGRAM / TIKTOK CONTESTANT CARD MODAL
      ============================================================ */}
      {shareTarget && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-sm rounded-sm border border-[#C59B38]/50 bg-[#0D0C0A] overflow-hidden shadow-2xl">
            <button
              type="button"
              onClick={() => setShareTarget(null)}
              className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-black/70 text-[#FBF9F5] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative aspect-[4/5]">
              <img
                src={shareTarget.image}
                alt={shareTarget.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#11100E] via-[#11100E]/20 to-[#11100E]/60" />
              <div className="absolute top-5 inset-x-5 text-center">
                <p className="font-[family-name:var(--font-cinzel)] text-[11px] tracking-[0.28em] text-[#E6C675]">
                  THE PET CARPET · DUBAI 2027
                </p>
                <p className="text-[9px] uppercase tracking-[0.24em] text-[#FBF9F5]/80 mt-0.5">
                  Official Nominee · {shareTarget.category}
                </p>
              </div>
              <div className="absolute bottom-6 inset-x-6 text-center space-y-1">
                <h3 className="font-[family-name:var(--font-cinzel)] text-2xl text-gold-gradient">
                  {shareTarget.name}
                </h3>
                <p className="text-xs text-[#FBF9F5]/85">
                  {shareTarget.breed} · {shareTarget.country}
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#E6C675] pt-2">
                  Vote Now · ID {shareTarget.id}
                </p>
              </div>
            </div>

            <div className="p-4 bg-[#1A1816] flex gap-2">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(
                    `Vote for ${shareTarget.name} (${shareTarget.id}) at The Pet Carpet Dubai 2027!`
                  );
                  setCopiedLink(true);
                }}
                className="btn-gold flex-1 py-3 text-[11px] rounded-sm cursor-pointer"
              >
                {copiedLink ? "Vote Link Copied!" : "Copy Share Link for IG / TikTok"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
