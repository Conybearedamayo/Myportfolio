import type { GuestbookEntry, Project } from "./schema";

export const LEGACY_DEMO_SLUGS = [
  "nexa-commerce-cloud",
  "campus-sync-lms",
  "pulse-track-quasar",
  "devfolio-ai-telemetry",
];

export const SEED_PROJECTS: Omit<Project, "id" | "createdAt">[] = [
  {
    slug: "jucoch-wellness-portal",
    title: "JUCOCH Wellness Portal",
    tagline: "Official Capstone Portal & Android APK Distribution Hub",
    summary:
      "Official capstone release portal for JUCOCH—an anonymous AI-based mental health tracking and recommendation mobile app for college students built with React Native Expo, Gemini AI, PostgreSQL, and Express TypeScript.",
    problemStatement:
      "Capstone evaluators and student testers needed a fast, guided, and trustworthy way to download, verify, and install the standalone JUCOCH Android APK without navigating complex build pipelines.",
    architectureSolution:
      "Built a clean responsive distribution web portal hosted on Vercel with direct EAS Cloud Build APK downloads, one-click link copying, compatibility badges (Android 8.0+), and a 3-step quick-start guide for capstone panelists.",
    keyFeatures: [
      "Direct standalone Android APK download powered by EAS Cloud Build",
      "One-click shareable APK download link copy for evaluators",
      "Structured 3-step mobile installation and testing walkthrough",
      "Clear overview of JUCOCH's anonymous student wellness architecture",
    ],
    techStack: [
      "React Native Expo",
      "Google Gemini AI",
      "Express.js",
      "PostgreSQL",
      "TypeScript",
      "Vercel",
    ],
    liveUrl: "https://jucoch-portal.vercel.app/",
    githubUrl: "",
    accentColor: "cyan",
    category: "AI & Capstone",
    likes: 28,
    featured: true,
  },
  {
    slug: "cets463-materials-inventory-erp",
    title: "CETS463 Materials Inventory ERP",
    tagline: "Civil Engineering Construction Inventory & QR Site Control",
    summary:
      "Full-stack Civil Engineering construction ERP built with Next.js featuring real-time stock valuation (₱), inbound deliveries, outbound site issuances, returns tracking, supplier management, and a field QR scanner.",
    problemStatement:
      "Construction projects frequently suffer from untracked site issuances, surprise stockouts on critical materials, and disconnected spreadsheets between warehouse custodians and field engineers.",
    architectureSolution:
      "Engineered a modular Next.js ERP dashboard with real-time stock balance calculations, automatic out-of-stock and reorder-point threshold alerts, supplier directories, site cost allocation, and mobile QR scanning for warehouse operations.",
    keyFeatures: [
      "Executive control center with live stock valuation (₱) and critical reorder alerts",
      "End-to-end Material Master, Inbound Deliveries, Outbound Issuances & Returns",
      "Built-in Field QR Scanner for rapid warehouse check-ins and site dispatching",
      "Suppliers directory and per-site cost allocation reporting",
    ],
    techStack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Vercel",
    ],
    liveUrl: "https://materials-inventory-eta.vercel.app/",
    githubUrl: "",
    accentColor: "emerald",
    category: "Enterprise ERP",
    likes: 34,
    featured: true,
  },
  {
    slug: "gupit-ai-barbershop-kiosk",
    title: "GupitAI Barbershop Kiosk & POS",
    tagline: "Facial Landmark AI Consultation Mirror & Real-Time POS",
    summary:
      "Next.js PWA platform combining a browser webcam facial landmark scanner (MediaPipe Face Mesh WASM AI) for personalized haircut recommendations with a live barbershop Cashier & POS console.",
    problemStatement:
      "Barbershops rarely have data-backed style consultations for walk-in clients, while shop owners still manually compute daily barber commissions across Cash and GCash transactions.",
    architectureSolution:
      "Combined client-side MediaPipe Face Mesh (WASM AI) for privacy-safe real-time facial ratio classification (Oval, Round, Square, Heart, Diamond, Oblong) with a responsive Next.js POS console tracking haircuts, Cash/GCash splits, and live barber payouts.",
    keyFeatures: [
      "Autonomous browser webcam kiosk analyzing facial geometry via MediaPipe WASM AI",
      "Tailored haircut recommendations matched to 6 facial shape classifications",
      "Real-time Cashier & POS Console supporting Cash and GCash settlements",
      "Automated barber commission splits and daily PHP revenue KPI tracking",
    ],
    techStack: [
      "Next.js",
      "React.js",
      "MediaPipe AI",
      "Tailwind CSS",
      "PWA",
      "Vercel",
    ],
    liveUrl: "https://gupit-ai.vercel.app/",
    githubUrl: "",
    accentColor: "purple",
    category: "AI & POS",
    likes: 41,
    featured: true,
  },
  {
    slug: "cordova-cebu-tourism-portal",
    title: "Cordova Tourism & Services Portal",
    tagline: "Official Guide to Cordova, Cebu Spots, CCLEX & Local Rentals",
    summary:
      "Official tourism and local services web guide for the Municipality of Cordova, Cebu—highlighting 21 verified destinations, interactive spot mapping, CCLEX commute guides, authentic Bakasi dining, and accredited rentals.",
    problemStatement:
      "Visitors traveling to Cordova via CCLEX lacked a single verified digital guide covering authentic local destinations, marine sanctuaries, dining spots, and accredited bangka and scooter rentals.",
    architectureSolution:
      "Built a fast, mobile-first Next.js tourism portal featuring curated destination directories (10,000 Roses, Entoy's Bakasi, Gilutongan & Nalusuan Marine Sanctuaries, 100-hectare Mangrove Forest), interactive map navigation, and CCLEX travel assistance.",
    keyFeatures: [
      "21 verified Cordova destinations with authentic local photography and spot details",
      "Interactive map lookup and 15-minute CCLEX route & commute guidance",
      "Dedicated guides for Linarang nga Bakasi dining and marine eco-parks",
      "Directory for accredited local bangka and scooter rentals",
    ],
    techStack: [
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "Interactive Map",
      "Vercel",
    ],
    liveUrl: "https://cordova-cebu.vercel.app/",
    githubUrl: "",
    accentColor: "cyan",
    category: "Civic & Tourism",
    likes: 31,
    featured: true,
  },
  {
    slug: "abaynico-artisan-cake-studio",
    title: "ABAYNICO Artisan Cake Studio",
    tagline: "Custom Cake Ordering, Live Bake Tracking & GCash Booking",
    summary:
      "Artisanal bakery storefront and order management platform for ABAYNICO in Cordova, Cebu—featuring Korean bento cakes, custom icing dedications, anti-bogus 50% GCash downpayment flow, and real-time order tracking.",
    problemStatement:
      "Local home-based and boutique bakeries lose revenue to bogus orders and scattered Messenger inquiries when handling custom cake dedications, pickup slots, and downpayment verification.",
    architectureSolution:
      "Designed a mobile-friendly Next.js bakery e-commerce flow with an anti-bogus 50% GCash downpayment checkout, customizable cake dedication inputs, scheduled pickup/delivery slots, customer order tracker, and a staff management view.",
    keyFeatures: [
      "Curated handcrafted menu (Korean Bento cakes, wedding tiers, signature gateaux)",
      "Anti-bogus 50% GCash downpayment workflow with custom icing dedication notes",
      "Live customer bake schedule & order status tracker",
      "Dedicated staff view and shopping cart experience",
    ],
    techStack: [
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "E-Commerce",
      "Vercel",
    ],
    liveUrl: "https://abaynico-cake-shop.vercel.app/",
    githubUrl: "",
    accentColor: "purple",
    category: "E-Commerce",
    likes: 26,
    featured: true,
  },
  {
    slug: "jucoch-ai-mental-health-web",
    title: "JUCOCH AI Mental Health System",
    tagline: "Multi-Role AI Mood Tracking & Predictive Risk Warning Platform",
    summary:
      "Full-stack web platform for the JUCOCH Mental Health System offering AI behavioral analysis across mood, sleep, and stress logs, predictive early warning detection, and role-based portals for individuals, students, professionals, and institutions.",
    problemStatement:
      "Mental health warning signs among students often go unnoticed until crises escalate, while stigma prevents many individuals from seeking structured early guidance.",
    architectureSolution:
      "Built a privacy-first Next.js web application with multi-role authentication (Individual, Student, Professional, Institution), AI-driven behavioral trend analysis, early risk signal alerts, and personalized confidential wellness recommendations.",
    keyFeatures: [
      "AI behavioral analysis tracking mood, sleep, and stress patterns over time",
      "Predictive early-warning alerts to surface risk signals proactively",
      "Role-based access portals for Individual, Student, Professional & Institution users",
      "Confidential, privacy-first design focused on student mental wellness",
    ],
    techStack: [
      "Next.js",
      "React.js",
      "Google Gemini AI",
      "PostgreSQL",
      "JWT Auth",
      "Vercel",
    ],
    liveUrl: "https://ai-mentalhealth-system.vercel.app/",
    githubUrl: "",
    accentColor: "emerald",
    category: "AI & Capstone",
    likes: 37,
    featured: true,
  },
  {
    slug: "underground-apparel-storefront",
    title: "Underground Apparel Store",
    tagline: "Streetwear Product Catalog & Interactive Cart Web App",
    summary:
      "Responsive React + Vite e-commerce storefront showcasing the Underground Apparel (UA) streetwear collection—including Prime Shirts, French Terry Plains, Premium Hoodies V3.0, Snapbacks, and Corduroy Caps.",
    problemStatement:
      "Independent streetwear brands need a fast, clutter-free digital catalog where shoppers can browse drops, inspect product details, and manage their cart seamlessly on mobile.",
    architectureSolution:
      "Built a snappy single-page React + Vite storefront with clean product card architecture, responsive grid layouts, clear pricing presentation, and interactive client-side cart state.",
    keyFeatures: [
      "Curated Underground Apparel collection featuring shirts, hoodies, and headwear",
      "Fast React + Vite client-side rendering with responsive product cards",
      "Clean product imagery containers, descriptions, and pricing layout",
      "Mobile-first browsing experience deployed on Vercel",
    ],
    techStack: ["React.js", "Vite", "JavaScript", "CSS3", "Vercel"],
    liveUrl: "https://appsdev-project.vercel.app/",
    githubUrl: "",
    accentColor: "cyan",
    category: "E-Commerce",
    likes: 19,
    featured: true,
  },
  {
    slug: "dad-jokes-pwa-api",
    title: "Dad Jokes PWA",
    tagline: "Installable Progressive Web App Powered by Live REST API",
    summary:
      "Lightweight installable Progressive Web App (PWA) with full Web App Manifest and iOS splash screen support that fetches and displays fresh random jokes instantaneously from a live REST API.",
    problemStatement:
      "Demonstrating clean asynchronous REST API consumption alongside native-like mobile installability (PWA manifest, app icons, and splash screens) without heavy framework overhead.",
    architectureSolution:
      "Crafted a zero-bloat HTML5, CSS3, and Fetch API Progressive Web App configured with manifest.json, Apple touch icons, and multi-resolution iOS startup splash screens deployed globally on Vercel.",
    keyFeatures: [
      "Instant one-tap random joke fetching via asynchronous REST API integration",
      "Installable Progressive Web App with manifest.json and mobile app icons",
      "Custom iOS startup splash screens for native-like launch experience",
      "Ultra-lightweight footprint for near-instant load times on any device",
    ],
    techStack: ["HTML5", "CSS3", "JavaScript", "REST API", "PWA", "Vercel"],
    liveUrl: "https://dad-jokes-api-zeta.vercel.app/",
    githubUrl: "",
    accentColor: "emerald",
    category: "PWA & API",
    likes: 16,
    featured: true,
  },
];

export const FALLBACK_PROJECTS: Project[] = SEED_PROJECTS.map((item, idx) => ({
  ...item,
  id: idx + 1,
  createdAt: new Date(Date.now() - (SEED_PROJECTS.length - idx) * 86400000 * 5),
}));

export const SEED_GUESTBOOK: Omit<GuestbookEntry, "id" | "createdAt">[] = [
  {
    name: "Engr. Marco Villanueva",
    role: "Tech Lead",
    message:
      "Impressive range of real deployed apps—from CETS463 Civil ERP to GupitAI facial kiosk and Cordova Tourism!",
  },
  {
    name: "Clarisse Mendoza",
    role: "UI/UX Designer",
    message:
      "Love the clean editorial light mode and crisp layout hierarchy. Very polished work.",
  },
  {
    name: "Jomar Bautista",
    role: "Full-Stack Peer",
    message:
      "Solid kaayo ang JUCOCH ug ABAYNICO bay! Nindot pud nga naay light ug dark mode ang portfolio.",
  },
];

export const FALLBACK_GUESTBOOK: GuestbookEntry[] = SEED_GUESTBOOK.map(
  (entry, idx) => ({
    ...entry,
    id: idx + 1,
    createdAt: new Date(Date.now() - (idx + 1) * 3600000 * 5),
  })
);
