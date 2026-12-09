export interface Milestone {
  id: string;
  label: string;
  sublabel: string;
  targetDate: string; // ISO
}

export const MILESTONES: Milestone[] = [
  {
    id: "phase1",
    label: "Phase 1 · Online Casting Opens",
    sublabel: "March 1, 2027 · Global Digital Pre-Selection",
    targetDate: "2027-03-01T12:00:00+04:00",
  },
  {
    id: "semifinal",
    label: "Phase 3 · Semi-Final & Village Opening",
    sublabel: "October 24, 2027 · Dubai Sports City (16:00 GST)",
    targetDate: "2027-10-24T16:00:00+04:00",
  },
  {
    id: "gala",
    label: "Grand Coronation Gala",
    sublabel: "October 30, 2027 · Black-Tie Red Runway Finale",
    targetDate: "2027-10-30T19:00:00+04:00",
  },
];

export interface PhaseItem {
  number: string;
  dates: string;
  title: string;
  location: string;
  summary: string;
  highlights: string[];
  badge: string;
}

export const ROADMAP_PHASES: PhaseItem[] = [
  {
    number: "01",
    dates: "March – May 2027",
    title: "Online Pre-Selection & Public Voting",
    location: "Worldwide Digital Portal",
    badge: "Global Open Casting",
    summary:
      "International and UAE pet owners submit editorial portraits and runway walk reels. Verified public voting meets our curated fashion & veterinary pre-jury.",
    highlights: [
      "International & UAE Divisions open simultaneously",
      "Verified OTP public voting gallery & shareable Vogue-style cards",
      "Top nominees advance to official Dubai & UAE casting stages",
    ],
  },
  {
    number: "02",
    dates: "Sept 10 – Oct 10, 2027",
    title: "5-Weekend UAE Indoor Casting Tour",
    location: "Premier UAE Luxury Venues (Fri – Sun)",
    badge: "Live Regional Castings",
    summary:
      "Five glamorous Friday-to-Sunday casting weekends across flagship UAE lifestyle destinations, evaluating poise, grooming artistry, and temperament.",
    highlights: [
      "On-site veterinary wellness & welfare certification",
      "Live studio portrait & runway walk assessment",
      "MOCCAE import clearance window finalized for international finalists",
    ],
  },
  {
    number: "03",
    dates: "Oct 24 – Oct 30, 2027",
    title: "7-Day Outdoor Mega Village & Fashion Week",
    location: "Dubai Sports City · 16:00 – 23:00",
    badge: "The Flagship Edition",
    summary:
      "Seven twilight evenings uniting 150+ luxury brands in custom wood-and-gold Luxury Niche Booths with nightly couture runway shows and the Oct 30 Grand Coronation Gala.",
    highlights: [
      "Sun Oct 24: Official Opening & Red Runway Semi-Final",
      "Mon–Fri: Designer Couture Showcases, Workshops & Gala Previews",
      "Sat Oct 30: Black-Tie Grand Coronation Gala & Trophy Presentation",
    ],
  },
];

export interface Pavilion {
  id: string;
  code: string;
  name: string;
  category: "couture" | "wellness" | "lifestyle" | "sanctuary";
  categoryLabel: string;
  tagline: string;
  description: string;
  boothCount: string;
  highlight: string;
}

export const PAVILIONS: Pavilion[] = [
  {
    id: "couture",
    code: "PAV-01",
    name: "Couture & Luxury",
    category: "couture",
    categoryLabel: "Couture & Beauty",
    tagline: "Bespoke ateliers, leather maisons & fine jewelry collars",
    description:
      "International pet fashion houses, Swarovski-trimmed harnesses, bespoke Italian leather carriers, and runway designer pop-up salons.",
    boothCount: "26 Luxury Niches",
    highlight: "Direct access to The Red Runway backstage lounge",
  },
  {
    id: "nutrition",
    code: "PAV-02",
    name: "Nutrition & Gourmet",
    category: "lifestyle",
    categoryLabel: "Lifestyle & Travel",
    tagline: "Organic gastronomy, raw culinary labs & canine patisseries",
    description:
      "Human-grade organic pet kitchens, fresh-cooked nutrition subscriptions, artisan pet bakeries, and tasting bars curated for Dubai's discerning owners.",
    boothCount: "28 Luxury Niches",
    highlight: "Live Chef-Led Pet Gastronomy Theatre",
  },
  {
    id: "vetcare",
    code: "PAV-03",
    name: "VetCare & Wellness",
    category: "wellness",
    categoryLabel: "Health & Tech",
    tagline: "Holistic longevity, diagnostics & preventative medicine",
    description:
      "Leading UAE veterinary clinics, orthopedic rehab specialists, dental studios, supplements, and official event animal welfare command.",
    boothCount: "18 Luxury Niches",
    highlight: "24/7 On-Site Veterinary Welfare & Hydration Hub",
  },
  {
    id: "grooming",
    code: "PAV-04",
    name: "Grooming & Spa",
    category: "couture",
    categoryLabel: "Couture & Beauty",
    tagline: "Botanical coat rituals, aromatherapy & master stylists",
    description:
      "Luxury grooming ateliers, Japanese scissors & coat cosmetics, hydro-therapy spa demos, and pre-runway touch-up lounges.",
    boothCount: "20 Luxury Niches",
    highlight: "Live International Master Grooming Showcase",
  },
  {
    id: "pettech",
    code: "PAV-05",
    name: "Pet Tech",
    category: "wellness",
    categoryLabel: "Health & Tech",
    tagline: "AI health wearables, smart habitats & precision care",
    description:
      "Biometric smart collars, automated luxury litter architectures, GPS wellness monitors, and next-gen pet lifestyle innovations.",
    boothCount: "16 Luxury Niches",
    highlight: "Interactive Cashless NFC/RFID Smart Demo Zone",
  },
  {
    id: "travel",
    code: "PAV-06",
    name: "Travel & Relocation",
    category: "lifestyle",
    categoryLabel: "Lifestyle & Travel",
    tagline: "Private jet charters, MOCCAE concierges & pet-friendly resorts",
    description:
      "Global VIP pet relocation agencies, private aviation partners, luxury five-star pet hotels, and bespoke travel carriers.",
    boothCount: "14 Luxury Niches",
    highlight: "International Finalist Concierge & Import Desk",
  },
  {
    id: "velvet-cat",
    code: "PAV-07",
    name: "The Velvet Cat Pavilion",
    category: "sanctuary",
    categoryLabel: "Sanctuary & Feline",
    tagline: "Sound-insulated feline sanctuary & luxury cat ateliers",
    description:
      "A tranquil, acoustically shielded glass-and-velvet enclave dedicated exclusively to cats—stress-free, climate-controlled, and ultra-refined.",
    boothCount: "18 Luxury Niches",
    highlight: "Dedicated Zero-Bark Acoustic Glass Sanctuary",
  },
  {
    id: "adoption",
    code: "PAV-08",
    name: "Adoption & Rescue Garden",
    category: "sanctuary",
    categoryLabel: "Sanctuary & Feline",
    tagline: "Compassion at the heart of luxury",
    description:
      "Curated botanical twilight garden hosting accredited UAE shelters, ethical adoption consultations, and our Gala charity philanthropy auction.",
    boothCount: "12 Curated Gardens",
    highlight: "100% Charity Allocation from Gala Welfare Pledge",
  },
];

export interface TrophyTitle {
  id: string;
  title: string;
  subtitle: string;
  division: string;
  prizeNote: string;
  specs: string[];
}

export const TROPHY_TITLES: TrophyTitle[] = [
  {
    id: "miss-dog",
    title: "Miss Dog 2027",
    subtitle: "Grand Laureate · Canine Elegance",
    division: "International & UAE Crowns",
    prizeNote: "Crystal & 24k Gold Crown Trophy + Editorial Vogue-Style Cover Shoot + Luxury Brand Ambassadorship",
    specs: ["38 cm Hand-Cut Optical Crystal", "24k Brushed Champagne Gold Crown", "Engraved Obsidian Marble Plinth"],
  },
  {
    id: "mr-dog",
    title: "Mr Dog 2027",
    subtitle: "Grand Laureate · Canine Prestige",
    division: "International & UAE Crowns",
    prizeNote: "Crystal & 24k Gold Sovereign Trophy + International Press Campaign + VIP Gala Spotlight",
    specs: ["38 cm Hand-Cut Optical Crystal", "Brushed Gold Royal Paw Medallion", "Custom Travel Trunk Included"],
  },
  {
    id: "miss-cat",
    title: "Miss Cat 2027",
    subtitle: "Grand Laureate · Feline Grace",
    division: "Presented in The Velvet Cat Pavilion & Gala",
    prizeNote: "Crystal & 24k Gold Tiara Obelisk + Bespoke Luxury Portrait Commission + Year-Long Prestige Partner Pack",
    specs: ["34 cm Sculpted Crystal Obelisk", "Filigree Champagne Gold Crest", "Stress-Free Feline Presentation Protocol"],
  },
  {
    id: "mr-cat",
    title: "Mr Cat 2027",
    subtitle: "Grand Laureate · Feline Aristocracy",
    division: "Presented in The Velvet Cat Pavilion & Gala",
    prizeNote: "Crystal & 24k Gold Crest Trophy + International Media Feature + Luxury Lifestyle Suite",
    specs: ["34 cm Sculpted Crystal Obelisk", "24k Gold Sovereign Seal", "Numbered 2027 Dubai Edition"],
  },
];

export interface Contestant {
  id: string;
  name: string;
  owner: string;
  category: "Miss Dog" | "Mr Dog" | "Miss Cat" | "Mr Cat";
  division: "International" | "UAE";
  country: string;
  breed: string;
  age: string;
  votes: number;
  image: string;
  coutureHouse: string;
  verified: boolean;
}

export const INITIAL_CONTESTANTS: Contestant[] = [
  {
    id: "TPC-27-001",
    name: "Duchess Aurelia",
    owner: "Nadia Al-Mansoori",
    category: "Miss Dog",
    division: "UAE",
    country: "United Arab Emirates",
    breed: "Black Standard Poodle",
    age: "3 Years",
    votes: 4820,
    image: "/images/couture-dog.jpg",
    coutureHouse: "Maison Velours Dubai",
    verified: true,
  },
  {
    id: "TPC-27-002",
    name: "Céleste de Lumière",
    owner: "Camille Laurent",
    category: "Miss Cat",
    division: "International",
    country: "France",
    breed: "Chinchilla Persian",
    age: "2 Years",
    votes: 4510,
    image: "/images/couture-cat.jpg",
    coutureHouse: "Atelier Saint-Honoré",
    verified: true,
  },
  {
    id: "TPC-27-003",
    name: "Sultan Valentino",
    owner: "Rashid Bin Zayed",
    category: "Mr Dog",
    division: "UAE",
    country: "United Arab Emirates",
    breed: "Afghan Hound",
    age: "4 Years",
    votes: 3985,
    image: "/images/hero-runway.jpg",
    coutureHouse: "Al-Qasr Bespoke",
    verified: true,
  },
  {
    id: "TPC-27-004",
    name: "Baron Kaspian",
    owner: "Elena Conti",
    category: "Mr Cat",
    division: "International",
    country: "Italy",
    breed: "Silver Shaded British Shorthair",
    age: "3 Years",
    votes: 3740,
    image: "/images/couture-cat.jpg",
    coutureHouse: "Casa Milano Pets",
    verified: true,
  },
  {
    id: "TPC-27-005",
    name: "Saffron Royale",
    owner: "Sophia Sterling",
    category: "Miss Dog",
    division: "International",
    country: "United Kingdom",
    breed: "Cavalier King Charles",
    age: "2 Years",
    votes: 3412,
    image: "/images/couture-dog.jpg",
    coutureHouse: "Mayfair Hound Atelier",
    verified: true,
  },
  {
    id: "TPC-27-006",
    name: "Emir Orion",
    owner: "Youssef Ben Ali",
    category: "Mr Dog",
    division: "International",
    country: "Tunisia",
    breed: "Saluki",
    age: "3 Years",
    votes: 3190,
    image: "/images/hero-runway.jpg",
    coutureHouse: "Carthage Gold Couture",
    verified: true,
  },
];

export interface BoothTier {
  id: string;
  name: string;
  area: string;
  priceAed: number;
  priceDisplay: string;
  availability: string;
  bestFor: string;
  features: string[];
  featured?: boolean;
}

export const BOOTH_TIERS: BoothTier[] = [
  {
    id: "standard",
    name: "Standard Niche",
    area: "9 m² (3m × 3m)",
    priceAed: 16000,
    priceDisplay: "16,000 AED",
    availability: "Limited Niches Remaining",
    bestFor: "Boutique labels, grooming artisans & pet-tech startups",
    features: [
      "Custom walnut wood & brushed gold open-niche frame",
      "Integrated gallery spotlights & illuminated brand header",
      "100% Cashless RFID/NFC POS terminal ready",
      "4 Exhibitor Passes + Digital Village Directory listing",
    ],
  },
  {
    id: "corner",
    name: "Corner Boutique Niche",
    area: "18 m² (6m × 3m)",
    priceAed: 30000,
    priceDisplay: "30,000 AED",
    availability: "High Demand · Dual-Aisle",
    bestFor: "Established luxury pet brands & gourmet kitchens",
    featured: true,
    features: [
      "Prime dual-facing open-corner architectural niche",
      "Custom glass vitrine display & velvet stanchion perimeter",
      "Dedicated VIP client seating alcove & storage locker",
      "8 Exhibitor Passes + 2 Semi-Final Front-Row Runway Seats",
    ],
  },
  {
    id: "flagship",
    name: "Flagship Brand Niche",
    area: "36 m² (6m × 6m)",
    priceAed: 55000,
    priceDisplay: "55,000 AED",
    availability: "Only 12 Prime Island Niches",
    bestFor: "Global maisons, flagship retailers & clinical wellness groups",
    features: [
      "Four-sided open architectural pavilion with gold canopy",
      "Private VIP consultation lounge & bespoke lighting rig",
      "Priority placement adjacent to The Red Runway promenade",
      "14 Exhibitor Passes + 4 Grand Coronation Gala Seats",
    ],
  },
  {
    id: "delegation",
    name: "Country / International Delegations",
    area: "54 m²+ Bespoke Pavilion",
    priceAed: 0,
    priceDisplay: "Custom Proposal",
    availability: "By Executive Allocation",
    bestFor: "National trade pavilions, fashion collectives & multi-brand houses",
    features: [
      "Bespoke architectural pavilion crafted by our Dubai scenography studio",
      "Curated runway capsule show slot during Fashion Week",
      "Dedicated diplomatic & media reception hosting",
      "Full concierge logistics, customs guidance & VIP Gala Table",
    ],
  },
];

export interface SponsorTier {
  id: string;
  name: string;
  price: string;
  slots: string;
  exclusivity: string;
  accent: string;
  benefits: string[];
}

export const SPONSOR_TIERS: SponsorTier[] = [
  {
    id: "title",
    name: "Title Sponsor",
    price: "750,000 AED",
    slots: "1 Exclusive Global Partner",
    exclusivity: "Full Naming Rights · Strict Sector Exclusivity",
    accent: "from-[#E6C675] via-[#C59B38] to-[#9E7822]",
    benefits: [
      "Official Co-Naming: 'The Pet Carpet Dubai 2027 Presented by [Brand]'",
      "Centerpiece 54 m² Flagship Lounge overlooking The Red Runway",
      "Keynote presentation of the Grand Laureate 2027 Crystal Trophies on Oct 30",
      "Full 360° integration across Phase 1 Online Voting, 5-Weekend UAE Tour & Gala",
      "2 VIP Front-Row Gala Tables (16 Guests) + Global Press Kit Co-Branding",
    ],
  },
  {
    id: "platinum",
    name: "Platinum Partner",
    price: "400,000 AED",
    slots: "3 Exclusive Partners",
    exclusivity: "Strict Sector Exclusivity",
    accent: "from-[#FBF9F5] via-[#D8D3C8] to-[#A6A095]",
    benefits: [
      "Official Partner of The Red Runway OR The Grand Coronation Gala",
      "36 m² Flagship Brand Niche in prime central promenade",
      "Brand integration on all Contestant Shareable Cards & RFID Wristbands",
      "1 VIP Gala Table (8 Guests) + Dedicated Media Interview Lounge",
      "Exclusive brand activation during the 5-Weekend UAE Casting Tour",
    ],
  },
  {
    id: "gold",
    name: "Gold Partner",
    price: "220,000 AED",
    slots: "6 Exclusive Partners",
    exclusivity: "Category Priority Exclusivity",
    accent: "from-[#DFBD69] to-[#A97E24]",
    benefits: [
      "Naming rights to a Special Runway Award (Best Couture / Best Grooming / People's Choice)",
      "18 m² Corner Boutique Niche in chosen Expo Pavilion",
      "High-visibility stage LED, step-and-repeat red carpet & digital branding",
      "4 VIP Coronation Gala Seats + Press Release Inclusion",
    ],
  },
  {
    id: "pavilion",
    name: "Category / Pavilion Partner",
    price: "110,000 AED",
    slots: "8 Pavilion Titles (1 per Pavilion)",
    exclusivity: "Exclusive Naming of 1 Expo Pavilion",
    accent: "from-[#9E1B24] to-[#6E1017]",
    benefits: [
      "Exclusive architectural naming of 1 of the 8 Expo Pavilions (e.g., The Velvet Cat Pavilion)",
      "18 m² Corner Boutique Niche anchored at Pavilion entrance",
      "Dedicated branding on Pavilion wayfinding, digital floorplan & cashless screens",
      "2 VIP Coronation Gala Seats + B2B Exhibitor Networking Reception",
    ],
  },
];

export interface ScheduleDay {
  day: string;
  date: string;
  title: string;
  theme: string;
  highlight?: boolean;
  events: { time: string; title: string; location: string }[];
}

export const SEVEN_DAY_SCHEDULE: ScheduleDay[] = [
  {
    day: "Day 01",
    date: "Sun · Oct 24, 2027",
    title: "Grand Village Opening & Red Runway Semi-Final",
    theme: "Opening Ceremony & Semi-Finalists Walk",
    highlight: true,
    events: [
      { time: "16:00", title: "Mega Expo Village Doors Open · Welcome Ribbon Cutting", location: "Main Promenade" },
      { time: "18:00", title: "International & UAE Semi-Finalists Red Carpet Arrival", location: "The Red Runway" },
      { time: "19:30", title: "Official Semi-Final Runway Showcase (Miss & Mr Dog)", location: "The Red Runway" },
      { time: "21:15", title: "Feline Showcase Broadcast & Evening Symphony Lounge", location: "Velvet Cat Pavilion & Main Stage" },
    ],
  },
  {
    day: "Day 02",
    date: "Mon · Oct 25, 2027",
    title: "Haute Couture Ateliers & Designer Showcase",
    theme: "Paris · Milan · Dubai Pet Couture",
    events: [
      { time: "16:00", title: "Luxury Niche Village Open & Private Buyer Appointments", location: "All 8 Pavilions" },
      { time: "18:30", title: "Emerging Pet Fashion Designers Capsule Show", location: "The Red Runway" },
      { time: "20:00", title: "Evening Couture Parade · Autumn/Winter 2027 Collections", location: "The Red Runway" },
      { time: "21:45", title: "Twilight Gourmet Tasting & Live Acoustic Quartet", location: "Nutrition Pavilion" },
    ],
  },
  {
    day: "Day 03",
    date: "Tue · Oct 26, 2027",
    title: "The Velvet Cat Evening & Feline Elegance",
    theme: "Dedicated Feline Prestige Night",
    events: [
      { time: "16:30", title: "Feline Nutrition & Tranquil Habitat Masterclass", location: "The Velvet Cat Pavilion" },
      { time: "18:30", title: "Miss & Mr Cat Finalist Private Jury Evaluation", location: "Velvet Acoustic Gallery" },
      { time: "20:15", title: "Luxury Feline Accessory & Jewelry Showcase", location: "The Velvet Cat Pavilion" },
      { time: "21:30", title: "VIP Exhibitor & International Buyer Networking Soirée", location: "VIP Palm Lounge" },
    ],
  },
  {
    day: "Day 04",
    date: "Wed · Oct 27, 2027",
    title: "VetCare Longevity, Pet Tech & Wellness Summit",
    theme: "Innovation & Animal Welfare Excellence",
    events: [
      { time: "16:30", title: "MOCCAE & Global Animal Welfare Leadership Forum", location: "Wellness Theatre" },
      { time: "18:00", title: "AI Pet Wearables & Smart Habitat Live Demos", location: "Pet Tech Pavilion" },
      { time: "19:45", title: "Holistic Coat & Botanical Spa Ritual Live Stage", location: "Grooming & Spa Pavilion" },
      { time: "21:00", title: "Best Grooming Award Pre-Judging Parade", location: "The Red Runway" },
    ],
  },
  {
    day: "Day 05",
    date: "Thu · Oct 28, 2027",
    title: "International Delegations & Cultural Couture Night",
    theme: "Global Heritage Meets Dubai Glamour",
    events: [
      { time: "16:00", title: "Country Pavilions Diplomatic & Press Tour", location: "Delegation Plazas" },
      { time: "18:30", title: "Cultural Couture Showcase: Heritage Capes & Collars", location: "The Red Runway" },
      { time: "20:15", title: "People's Choice Live Voting Surge Finale", location: "Main Stage & Mobile Portal" },
      { time: "22:00", title: "Desert Twilight Jazz & Artisanal Lounge", location: "Central Courtyard" },
    ],
  },
  {
    day: "Day 06",
    date: "Fri · Oct 29, 2027",
    title: "Adoption & Rescue Garden Charity Night",
    theme: "Compassion, Philanthropy & Dress Rehearsal",
    events: [
      { time: "16:00", title: "Accredited UAE Rescue Meet-and-Greet & Family Afternoon", location: "Adoption & Rescue Garden" },
      { time: "18:30", title: "Rescue Stars Spotlight Walk on The Red Runway", location: "The Red Runway" },
      { time: "20:00", title: "Silent Art & Bespoke Collar Charity Auction", location: "Gala Pavilion" },
      { time: "21:30", title: "Finalists Official Gala Rehearsal & Press Photocall", location: "The Red Runway" },
    ],
  },
  {
    day: "Day 07",
    date: "Sat · Oct 30, 2027",
    title: "The Grand Coronation Gala",
    theme: "Black-Tie Finale & Crown Presentation",
    highlight: true,
    events: [
      { time: "16:00", title: "Final Day Mega Village Shopping & VIP Red Carpet Arrivals", location: "All 8 Pavilions" },
      { time: "19:00", title: "Black-Tie Gala Dinner & Champagne Reception", location: "Grand Coronation Terrace" },
      { time: "20:30", title: "The Grand Finale Couture Walk — All Finalists", location: "The Red Runway" },
      { time: "21:45", title: "Official Crowning of Miss & Mr Dog and Miss & Mr Cat 2027", location: "Grand Coronation Stage" },
    ],
  },
];

export interface TicketTier {
  id: string;
  name: string;
  priceAed: number;
  priceUsd: number;
  subtitle: string;
  badge?: string;
  features: string[];
  vip?: boolean;
}

export const TICKET_TIERS: TicketTier[] = [
  {
    id: "day-pass",
    name: "Evening Day Pass",
    priceAed: 95,
    priceUsd: 26,
    subtitle: "Single evening admission (Oct 24–29 · 16:00–23:00)",
    features: [
      "Full access to all 8 Outdoor Luxury Expo Pavilions",
      "General standing & terrace views of The Red Runway",
      "Cashless RFID festival wristband included",
      "Complimentary entry for 1 vaccinated pet (with check-in)",
    ],
  },
  {
    id: "family-pass",
    name: "Family Prestige Pass",
    priceAed: 290,
    priceUsd: 79,
    subtitle: "4 Guests (2 Adults + 2 Youths) · Any Evening Oct 24–29",
    badge: "Most Popular",
    features: [
      "Priority lane entry to the Mega Expo Village",
      "Access to Adoption Garden, Gourmet Tastings & Workshops",
      "4 Cashless RFID wristbands pre-linked for family spend",
      "Complimentary pet hydration & cooling lounge access",
    ],
  },
  {
    id: "festival-pass",
    name: "7-Day Collector Pass",
    priceAed: 490,
    priceUsd: 134,
    subtitle: "Unlimited access across all 7 evenings (Oct 24–30)",
    features: [
      "All-week entry including Oct 24 Semi-Final & Oct 30 Village",
      "Reserved seating access for daily Designer Couture Shows",
      "Exclusive 2027 Collectible Gold-Edged Festival Program",
      "Complimentary Valet Priority lane discount",
    ],
  },
  {
    id: "gala-vip",
    name: "Grand Coronation Gala VIP",
    priceAed: 1850,
    priceUsd: 505,
    subtitle: "Sat Oct 30 · Black-Tie Seat (Full Table of 8: 13,500 AED)",
    badge: "Black-Tie Exclusive",
    vip: true,
    features: [
      "Front-row Red Runway table seating for the Grand Coronation",
      "Four-course fine dining dinner & mocktail/beverages pairing",
      "Private Red Carpet photographer portrait & VIP Valet",
      "Luxury Maison Gift Coffret & direct sponsor lounge access",
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: "What are the animal welfare and veterinary standards at The Pet Carpet?",
    a: "Animal welfare is non-negotiable. Every participating and visiting pet undergoes mandatory veterinary check-in verifying active microchips and up-to-date vaccinations. The Dubai Sports City outdoor edition runs exclusively in the cool evening hours (16:00–23:00) with chilled misting stations, shaded hydration lounges, 24/7 on-site veterinarians, and a dedicated sound-insulated Velvet Cat Pavilion.",
  },
  {
    q: "How do international contestants bring their pets to Dubai for October 2027?",
    a: "International finalists receive dedicated guidance from our Travel & Relocation Pavilion partners to complete UAE Ministry of Climate Change & Environment (MOCCAE) import permits, rabies titer tests, and health certificates well ahead of the late-August 2027 clearance deadline.",
  },
  {
    q: "What makes a 'Luxury Niche Booth' different from a standard trade-show booth?",
    a: "Zero white shell-scheme walls or harsh fluorescent tubes. Every exhibitor receives a custom-built architectural dark walnut and brushed champagne gold open-niche showcase with gallery spotlights, integrated signage, and seamless RFID cashless checkout.",
  },
  {
    q: "Can independent pet fashion designers apply to present a collection on The Red Runway?",
    a: "Yes. Established and emerging couture ateliers can apply directly through our Competition & Runway Portal under the 'Runway Designer Showcase' track to present a curated capsule during the Oct 25–29 evening fashion shows.",
  },
  {
    q: "How does the 100% Cashless & Zero Plastic Fest ecosystem work?",
    a: "Every visitor receives an RFID/NFC festival wristband linked to instant Apple Pay, card, or kiosk top-ups for frictionless purchases across all 150+ Luxury Niches. Single-use plastics are strictly prohibited across the entire Dubai Sports City village.",
  },
];
