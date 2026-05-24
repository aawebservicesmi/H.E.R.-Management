// ============================================================
// BUSINESS CONFIG — H.E.R. MANAGEMENT
// ============================================================

const CONFIG = {
  // ----------------------------------------------------------
  // THEME
  // ----------------------------------------------------------
  theme: "professional",

  // ----------------------------------------------------------
  // BUSINESS BASICS
  // ----------------------------------------------------------
  business: {
    name: "H.E.R. Management",
    shortName: "HER",
    tagline: "Integrated Property Management Solutions",
    description:
      "H.E.R. Management offers comprehensive property management, construction, and real estate development services in Troy, Michigan, providing end‑to‑end solutions for property owners.",
    type: "property_management",
    founded: "",
  },

  // ----------------------------------------------------------
  // COLORS & FONTS
  // ----------------------------------------------------------
  branding: {
    primaryColor: "#0d1b2a", // deep navy
    secondaryColor: "#1b263b", // lighter navy
    accentColor: "#e0a96d", // gold accent
    textDark: "#1f2937",
    textLight: "#f9fafb",
    bgLight: "#e8e8e8",
    fontHeading: "Montserrat",
    fontBody: "Open Sans",
  },

  // ----------------------------------------------------------
  // CONTACT INFO
  // ----------------------------------------------------------
  contact: {
    phone: "",
    phoneRaw: "",
    email: "",
    address: {
      street: "1147 E Long Lake Rd",
      city: "Troy",
      state: "MI",
      zip: "",
    },
    website: "",
    mapsEmbed: "",
  },

  // ----------------------------------------------------------
  // HOURS
  // ----------------------------------------------------------
  hours: [
    { days: "Monday – Friday", time: "9:00 AM – 6:00 PM" },
    { days: "Saturday", time: "Closed" },
    { days: "Sunday", time: "Closed" },
  ],

  // ----------------------------------------------------------
  // ASSETS
  // ----------------------------------------------------------
  assets: { heroVideo: "" },

  // ----------------------------------------------------------
  // PRELOADER
  // ----------------------------------------------------------
  preloader: {
    text: "Preparing your property management experience...",
    logoText: "HER",
  },

  // ----------------------------------------------------------
  // NAVIGATION
  // ----------------------------------------------------------
  navigation: [
    { label: "Home", href: "#home", isAnchor: true },
    { label: "Services", href: "#services", isAnchor: true },
    { label: "About", href: "#story", isAnchor: true },
    { label: "Contact", href: "#contact", isAnchor: true },
  ],

  // ----------------------------------------------------------
  // HERO SECTION
  // ----------------------------------------------------------
  hero: {
    taglineWords: ["Integrated", "Property", "Management"],
    title: "H.E.R. Management",
    titleEmoji: "🏢",
    description:
      "Professional property management, construction, and development services for residential and commercial owners in Troy, Michigan.",
    stats: [
      { number: 0, label: "Properties Managed" },
      { number: 0, label: "Happy Clients" },
    ],
    primaryBtn: { label: "Our Services", href: "#services" },
    secondaryBtn: { label: "Contact Us", href: "#contact" },
    scrollText: "Scroll to learn more",
  },

  // ----------------------------------------------------------
  // FEATURED SERVICES
  // ----------------------------------------------------------
  featured: {
    enabled: true,
    subtitle: "Our Services",
    heading: "Comprehensive Property Solutions",
    description:
      "From day‑to‑day property management to construction projects and development, we handle the full lifecycle of real estate assets.",
    ctaLabel: "Get Started →",
    ctaHref: "#contact",
    items: [
      {
        name: "Property Management",
        description: "Full‑service tenant relations and maintenance.",
        badge: "",
      },
      {
        name: "Construction Services",
        description: "Renovation and build‑out projects.",
        badge: "",
      },
      {
        name: "Development Consulting",
        description: "Strategic planning for new developments.",
        badge: "",
      },
    ],
  },

  // ----------------------------------------------------------
  // EXPERIENCE / PROCESS SECTION
  // ----------------------------------------------------------
  experience: {
    enabled: true,
    subtitle: "Our Process",
    heading: "Management • Construction • Development",
    badgeNumber: "01",
    badgeText: "Your Partner",
    imageAlt: "Team reviewing property plans",
    features: [
      {
        icon: "🔧",
        title: "Management",
        description: "Efficient day‑to‑day operations for owners.",
      },
      {
        icon: "🏗️",
        title: "Construction",
        description: "Quality renovation and build‑out services.",
      },
      {
        icon: "📈",
        title: "Development",
        description: "Strategic guidance for new projects.",
      },
    ],
  },

  // ----------------------------------------------------------
  // STORY / ABOUT SECTION
  // ----------------------------------------------------------
  story: {
    enabled: true,
    subtitle: "Our Story",
    heading: "Integrated Expertise, Trusted Results",
    paragraphs: [
      "H.E.R. Management combines property management, construction, and development under one roof, delivering seamless solutions for owners.",
      "Our team’s diverse expertise ensures every aspect of your real estate investment is handled with professionalism and care.",
    ],
    quote:
      "'We streamline property ownership from day‑to‑day management to major development projects.'",
    quoteTranslation:
      "Our comprehensive services simplify real estate ownership.",
    pullQuote: "Your property, our priority.",
    pullQuoteAuthor: "H.E.R. Management",
    ctaLabel: "Contact Us",
    ctaHref: "#contact",
  },

  // ----------------------------------------------------------
  // OFFERINGS / CTA CARDS
  // ----------------------------------------------------------
  offerings: {
    enabled: true,
    subtitle: "What We Offer",
    heading: "Management, Construction, Development",
    cards: [
      {
        emoji: "🏢",
        title: "Property Management",
        body: "Tenant relations, maintenance, and financial reporting.",
        ctaLabel: "Learn More →",
        ctaHref: "#contact",
      },
      {
        emoji: "🔨",
        title: "Construction Services",
        body: "Renovations, remodels, and build‑outs.",
        ctaLabel: "Explore Services →",
        ctaHref: "#contact",
      },
      {
        emoji: "📊",
        title: "Development Consulting",
        body: "Strategic planning for new projects.",
        ctaLabel: "Get Advice →",
        ctaHref: "#contact",
      },
    ],
  },

  // ----------------------------------------------------------
  // PRESS QUOTE
  // ----------------------------------------------------------
  pressQuote: {
    enabled: true,
    quote:
      "'H.E.R. Management handled our property portfolio with professionalism and efficiency.'",
    author: "Satisfied Client",
    source: "",
  },

  // ----------------------------------------------------------
  // SPECIALS
  // ----------------------------------------------------------
  specials: {
    enabled: false,
    items: [],
  },

  // ----------------------------------------------------------
  // FOOTER
  // ----------------------------------------------------------
  footer: {
    enabled: true,
    copyright: "© 2024 H.E.R. Management",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
};
