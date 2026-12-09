export type Locale = "en" | "fr" | "ar";

export interface Dictionary {
  nav: {
    home: string;
    competition: string;
    expo: string;
    sponsors: string;
    program: string;
    press: string;
    enterCta: string;
  };
  hero: {
    kicker: string;
    tagline: string;
    dates: string;
    venue: string;
    ctaPrimary: string;
    ctaSecondary: string;
    countdownLabel: string;
    days: string;
    hours: string;
    mins: string;
    secs: string;
    scrollPrompt: string;
  };
  dualEngine: {
    kicker: string;
    title: string;
    subtitle: string;
    runwayTitle: string;
    runwaySubtitle: string;
    runwayDesc: string;
    expoTitle: string;
    expoSubtitle: string;
    expoDesc: string;
    exploreRunway: string;
    exploreExpo: string;
  };
  roadmap: {
    kicker: string;
    title: string;
    subtitle: string;
  };
  pavilions: {
    kicker: string;
    title: string;
    subtitle: string;
    all: string;
  };
  trophies: {
    kicker: string;
    title: string;
    subtitle: string;
    welfareSeal: string;
  };
  vipAlert: {
    kicker: string;
    title: string;
    subtitle: string;
    emailPlaceholder: string;
    whatsappPlaceholder: string;
    submit: string;
    success: string;
  };
  footer: {
    production: string;
    rights: string;
    quickLinks: string;
    partnerships: string;
    contact: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    nav: {
      home: "Home",
      competition: "Competition",
      expo: "Expo Village",
      sponsors: "Sponsors",
      program: "Program",
      press: "Press",
      enterCta: "Enter Contest",
    },
    hero: {
      kicker: "OCTOBER 24 – 30, 2027 · DUBAI SPORTS CITY · EVENING EDITION",
      tagline: "Dubai's Premier Luxury Pet Fashion Week & Biggest Outdoor Mega Expo Village",
      dates: "October 24 – 30, 2027",
      venue: "Dubai Sports City · 16:00 – 23:00",
      ctaPrimary: "Enter the Contest",
      ctaSecondary: "Book an Expo Niche",
      countdownLabel: "Countdown to Next Milestone",
      days: "Days",
      hours: "Hours",
      mins: "Min",
      secs: "Sec",
      scrollPrompt: "Scroll",
    },
    dualEngine: {
      kicker: "THE DUAL-ENGINE CONCEPT",
      title: "Haute Couture Meets Mega Festival",
      subtitle:
        "Two flagship worlds united under the Dubai twilight sky: an international red-carpet couture competition and the region's most architectural outdoor luxury pet village.",
      runwayTitle: "The Red Runway",
      runwaySubtitle: "Fashion Week & International Pageant",
      runwayDesc:
        "Miss & Mr Dog and Miss & Mr Cat compete across International and UAE Divisions before global luxury editors, couture designers, and veterinary welfare laureates.",
      expoTitle: "Mega Expo Village",
      expoSubtitle: "150+ Luxury Maisons · 8 Architectural Pavilions",
      expoDesc:
        "Zero sterile trade-show walls. Discover custom walnut-and-gold open Luxury Niche Booths, fine gourmet tastings, pet-tech ateliers, and The Velvet Cat Pavilion.",
      exploreRunway: "Explore the Competition",
      exploreExpo: "Explore Luxury Niches",
    },
    roadmap: {
      kicker: "ROAD TO THE CROWN · 2027",
      title: "Three Acts of Global Prestige",
      subtitle:
        "From worldwide digital casting to a five-weekend UAE tour culminating in seven twilight evenings at Dubai Sports City.",
    },
    pavilions: {
      kicker: "ARCHITECTURAL VILLAGE · 8 CURATED WORLDS",
      title: "The 8 Expo Pavilions",
      subtitle:
        "Every exhibiting maison resides in a custom wood-and-gold open niche curated across eight lifestyle districts.",
      all: "All Pavilions",
    },
    trophies: {
      kicker: "THE GRAND LAUREATE 2027",
      title: "The Crown & Crystal Trophies",
      subtitle:
        "Hand-cut optical crystal obelisks crowned in 24k brushed champagne gold—awarded exclusively at the Saturday, October 30 Grand Coronation Gala.",
      welfareSeal: "Strict MOCCAE & International Animal Welfare Certified",
    },
    vipAlert: {
      kicker: "PRIVATE CONCIERGE",
      title: "Receive the Official 2027 Dossier & Priority Access",
      subtitle:
        "Join the invitation list for Phase 1 Casting alerts, VIP Gala Table releases, and Executive Sponsoring Dossiers via Email or WhatsApp.",
      emailPlaceholder: "Executive Email Address",
      whatsappPlaceholder: "WhatsApp (+971 / International)",
      submit: "Request Private Access",
      success: "You are registered on the 2027 VIP Concierge list.",
    },
    footer: {
      production: "A flagship international co-production by COMCOM Group (UAE) & WINKOM (Tunisia).",
      rights: "All Rights Reserved. Strict Animal Welfare & Zero Plastic Fest Charter.",
      quickLinks: "The Experience",
      partnerships: "B2B & Prestige",
      contact: "Production Offices",
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      competition: "Concours",
      expo: "Village Expo",
      sponsors: "Sponsors",
      program: "Programme",
      press: "Presse",
      enterCta: "S'inscrire",
    },
    hero: {
      kicker: "24 – 30 OCTOBRE 2027 · DUBAI SPORTS CITY · ÉDITION NOCTURNE",
      tagline: "La Première Fashion Week de Luxe pour Animaux & Le Plus Grand Méga Village Expo de Dubaï",
      dates: "24 – 30 Octobre 2027",
      venue: "Dubai Sports City · 16h00 – 23h00",
      ctaPrimary: "Participer au Concours",
      ctaSecondary: "Réserver une Niche",
      countdownLabel: "Compte à Rebours Officiel",
      days: "Jours",
      hours: "Heures",
      mins: "Min",
      secs: "Sec",
      scrollPrompt: "Découvrir",
    },
    dualEngine: {
      kicker: "LE CONCEPT DOUBLE MOTEUR",
      title: "La Haute Couture Rencontre le Méga Festival",
      subtitle:
        "Deux univers d'exception réunis sous le ciel crépusculaire de Dubaï : un défilé tapis rouge international et le plus prestigieux village expo en plein air.",
      runwayTitle: "The Red Runway",
      runwaySubtitle: "Fashion Week & Concours International",
      runwayDesc:
        "Miss & Mr Dog et Miss & Mr Cat défilent en Divisions Internationale et Émirats devant des créateurs haute couture, la presse internationale et un jury vétérinaire.",
      expoTitle: "Méga Village Expo",
      expoSubtitle: "150+ Maisons de Luxe · 8 Pavillons Thématiques",
      expoDesc:
        "Adieu les stands classiques. Découvrez nos Niches de Luxe ouvertes en bois noble et or brossé, dégustations gastronomiques et le Velvet Cat Pavilion.",
      exploreRunway: "Découvrir le Concours",
      exploreExpo: "Découvrir les Niches",
    },
    roadmap: {
      kicker: "EN ROUTE VERS LA COURONNE · 2027",
      title: "Trois Actes d'Envergure Internationale",
      subtitle:
        "De la présélection mondiale en ligne à une tournée émiratie de cinq week-ends jusqu'aux sept soirées d'exception à Dubai Sports City.",
    },
    pavilions: {
      kicker: "VILLAGE ARCHITECTURAL · 8 UNIVERS",
      title: "Les 8 Pavillons de l'Expo",
      subtitle:
        "Chaque maison exposante bénéficie d'une niche architecturale bois et or répartie au sein de huit districts lifestyle exclusifs.",
      all: "Tous",
    },
    trophies: {
      kicker: "GRAND LAURÉAT 2027",
      title: "La Couronne & Les Trophées Cristal",
      subtitle:
        "Obélisques en cristal optique façonnés à la main et couronnés d'or champagne 24 carats, remis lors du Grand Gala du Couronnement le 30 octobre.",
      welfareSeal: "Certifié Bien-Être Animal & Conformité MOCCAE",
    },
    vipAlert: {
      kicker: "CONCIERGERIE PRIVÉE",
      title: "Recevez le Dossier Officiel 2027 & Accès Prioritaire",
      subtitle:
        "Inscrivez-vous pour l'ouverture du Casting Phase 1, les Tables VIP du Gala et le Dossier Sponsoring (EN/FR) par Email ou WhatsApp.",
      emailPlaceholder: "Adresse Email Professionnelle",
      whatsappPlaceholder: "WhatsApp (+971 / International)",
      submit: "Demander l'Accès Privé",
      success: "Vous êtes inscrit sur la liste Conciergerie VIP 2027.",
    },
    footer: {
      production: "Une coproduction internationale d'envergure par COMCOM Group (UAE) & WINKOM (Tunisie).",
      rights: "Tous droits réservés. Charte Stricte Bien-Être Animal & Zero Plastic Fest.",
      quickLinks: "L'Expérience",
      partnerships: "B2B & Prestige",
      contact: "Bureaux de Production",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      competition: "المسابقة",
      expo: "الإكسبو",
      sponsors: "الرعاة",
      program: "البرنامج",
      press: "الصحافة",
      enterCta: "سجّل الآن",
    },
    hero: {
      kicker: "24 – 30 أكتوبر 2027 · مدينة دبي الرياضية · النسخة المسائية",
      tagline: "أسبوع دبي الأول لموضة الحيوانات الأليفة الفاخرة وأكبر قرية إكسبو مفتوحة في المنطقة",
      dates: "24 – 30 أكتوبر 2027",
      venue: "مدينة دبي الرياضية · 16:00 – 23:00",
      ctaPrimary: "سجّل في المسابقة",
      ctaSecondary: "احجز جناحاً فاخراً",
      countdownLabel: "العد التنازلي للمحطة القادمة",
      days: "أيام",
      hours: "ساعات",
      mins: "دقيقة",
      secs: "ثانية",
      scrollPrompt: "اكتشف",
    },
    dualEngine: {
      kicker: "مفهوم المحرك المزدوج",
      title: "الأزياء الراقية تلتقي بأضخم مهرجان فاخر",
      subtitle:
        "عالمان استثنائيان تحت سماء دبي المسائية: منصة أزياء دولية على السجادة الحمراء وأكبر قرية إكسبو معمارية فاخرة للحيوانات الأليفة.",
      runwayTitle: "السجادة الحمراء",
      runwaySubtitle: "أسبوع الموضة والمسابقة الدولية",
      runwayDesc:
        "تتنافس ألقاب ملك وملكة الكلاب والقطط ضمن الفئة الدولية وفئة الإمارات أمام كبار مصممي الأزياء العالميين ولجان الرفق بالحيوان.",
      expoTitle: "قرية الإكسبو الكبرى",
      expoSubtitle: "أكثر من 150 علامة فاخرة · 8 أجنحة معمارية",
      expoDesc:
        "لا للأجنحة التقليدية. استمتع بأجنحة النيش الفاخرة المصنوعة من الخشب الفاخر والذهب المصقول، وتجارب التذوق، وجناح القطط المخملي.",
      exploreRunway: "استكشف المسابقة",
      exploreExpo: "استكشف الأجنحة الفاخرة",
    },
    roadmap: {
      kicker: "الطريق إلى التاج · 2027",
      title: "ثلاث مراحل من الفخامة العالمية",
      subtitle:
        "من التصفيات الرقمية العالمية إلى جولة الإمارات لخمس عطلات نهاية أسبوع وصولاً إلى سبع أمسيات استثنائية في مدينة دبي الرياضية.",
    },
    pavilions: {
      kicker: "القرية المعمارية · 8 عوالم منتقاة",
      title: "الأجنحة الثمانية للإكسبو",
      subtitle:
        "تتألق كل علامة تجارية داخل نيش معماري مفتوح من الخشب والذهب موزّع عبر ثمانية قطاعات فاخرة متخصصة.",
      all: "الكل",
    },
    trophies: {
      kicker: "التتويج الكبير 2027",
      title: "التاج وكؤوس الكريستال والذهب",
      subtitle:
        "مسلّات كريستال بصري متوجة بالذهب الشمباني عيار 24 قيراطاً، تُمنح حصرياً في حفل التتويج الكبير يوم السبت 30 أكتوبر.",
      welfareSeal: "معتمد وفق أعلى معايير الرفق بالحيوان ووزارة التغير المناخي والبيئة",
    },
    vipAlert: {
      kicker: "الكونسيرج الخاص",
      title: "احصل على الملف الرسمي 2027 والأولوية الحصرية",
      subtitle:
        "انضم لقائمة الأولوية لتنبيهات المرحلة الأولى للتسجيل، وحجز طاولات حفل التتويج VIP، وملفات الرعاية عبر البريد أو واتساب.",
      emailPlaceholder: "البريد الإلكتروني الرسمي",
      whatsappPlaceholder: "واتساب (+971 / دولي)",
      submit: "طلب الأولوية الحصرية",
      success: "تم تسجيلك بنجاح في قائمة الكونسيرج VIP لعام 2027.",
    },
    footer: {
      production: "إنتاج دولي مشترك من تنظيم مجموعة COMCOM (الإمارات) وWINKOM (تونس).",
      rights: "جميع الحقوق محفوظة. ميثاق صارم للرفق بالحيوان ومهرجان خالٍ من البلاستيك.",
      quickLinks: "التجربة",
      partnerships: "الأعمال والرعاية",
      contact: "مكاتب الإنتاج",
    },
  },
};
