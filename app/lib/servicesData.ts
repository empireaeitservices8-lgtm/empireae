export interface ServiceDetail {
  slug: string;
  num: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  heroSummary: string;
  highlights: string[];
  deliverables: string[];
  stack: string[];
  outcomes: { metric: string; label: string }[];
}

export const SERVICES_DATA: ServiceDetail[] = [
  {
    slug: "mobile-app-development",
    num: "01",
    title: "Mobile Application Development",
    shortTitle: "Mobile Apps",
    tagline: "iOS • Android • Cross-Platform",
    description:
      "Fluid, high-retention mobile apps engineered for speed, offline resilience, and native-grade gestures across iOS and Android.",
    heroSummary:
      "From consumer startups to enterprise field platforms, we architect mobile applications that feel effortless at 60–120fps and scale to millions of sessions.",
    highlights: ["Swift & Kotlin", "React Native / Flutter", "App Store Launch"],
    deliverables: [
      "Native iOS (Swift/SwiftUI) & Android (Kotlin) engineering",
      "Cross-platform React Native & Flutter unified codebases",
      "Offline-first sync, push notifications & biometric auth",
      "App Store & Google Play compliance, ASO & release pipelines",
    ],
    stack: ["Swift", "Kotlin", "React Native", "Flutter", "GraphQL", "Firebase"],
    outcomes: [
      { metric: "4.9★", label: "Average Store Rating" },
      { metric: "99.9%", label: "Crash-Free Sessions" },
      { metric: "2.4×", label: "User Retention Lift" },
    ],
  },
  {
    slug: "website-development",
    num: "02",
    title: "Website Development",
    shortTitle: "Websites",
    tagline: "Next.js • WebGL • Full-Stack",
    description:
      "Bespoke web platforms, interactive 3D brand experiences, and high-converting SaaS products built on modern edge architecture.",
    heroSummary:
      "We combine Next.js edge performance, Three.js interactive storytelling, and clean full-stack architecture to build websites that convert visitors into customers.",
    highlights: ["Next.js & TypeScript", "Three.js & Motion", "E-Commerce & SaaS"],
    deliverables: [
      "Custom Next.js App Router & TypeScript web applications",
      "Interactive Three.js / WebGL & GSAP motion experiences",
      "Headless CMS, Stripe billing & scalable API integrations",
      "WCAG-compliant accessibility & sub-second global CDN delivery",
    ],
    stack: ["Next.js", "TypeScript", "Three.js", "GSAP", "Tailwind CSS", "PostgreSQL"],
    outcomes: [
      { metric: "<0.8s", label: "First Contentful Paint" },
      { metric: "100", label: "Lighthouse Performance" },
      { metric: "3.1×", label: "Conversion Uplift" },
    ],
  },
  {
    slug: "seo-optimisation",
    num: "03",
    title: "SEO Optimisation",
    shortTitle: "SEO",
    tagline: "Technical SEO • Core Web Vitals",
    description:
      "Search architecture engineered from the code up—structured schema, semantic speed, and authority strategies that compound organic traffic.",
    heroSummary:
      "Ranking at the top requires more than keywords. We fix crawl architecture, Core Web Vitals, structured JSON-LD schema, and high-intent content systems.",
    highlights: ["Core Web Vitals", "Technical Audits", "Schema & Authority"],
    deliverables: [
      "Full technical crawl, indexation & Core Web Vitals optimization",
      "Structured JSON-LD schema & semantic HTML architecture",
      "High-intent keyword mapping & programmatic landing pages",
      "Local & international SEO with transparent rank reporting",
    ],
    stack: ["Search Console", "JSON-LD", "Core Web Vitals", "Ahrefs", "GA4", "Edge SSR"],
    outcomes: [
      { metric: "+240%", label: "Organic Traffic Growth" },
      { metric: "Top 3", label: "Target Keyword Rankings" },
      { metric: "98+", label: "Technical Health Score" },
    ],
  },
  {
    slug: "digital-marketing",
    num: "04",
    title: "Digital Marketing",
    shortTitle: "Marketing",
    tagline: "Performance • Funnels • ROI",
    description:
      "Precision multi-channel campaigns uniting paid acquisition, social storytelling, and conversion optimization to turn attention into revenue.",
    heroSummary:
      "Every campaign is engineered around measurable unit economics—combining creative testing, precision targeting, and landing-page CRO.",
    highlights: ["Paid Media & Ads", "Conversion Funnels", "Growth Analytics"],
    deliverables: [
      "Meta, Google, LinkedIn & TikTok performance ad management",
      "Full-funnel landing page & checkout conversion optimization",
      "Email automation, lifecycle retention & retargeting flows",
      "Live attribution dashboards & weekly ROAS optimization",
    ],
    stack: ["Google Ads", "Meta Ads", "GA4", "Mixpanel", "HubSpot", "CRO"],
    outcomes: [
      { metric: "4.2×", label: "Average Campaign ROAS" },
      { metric: "-38%", label: "Customer Acquisition Cost" },
      { metric: "360°", label: "Full-Funnel Attribution" },
    ],
  },
  {
    slug: "graphics-design",
    num: "05",
    title: "Graphics Design",
    shortTitle: "Graphics Design",
    tagline: "Brand Identity • 3D • UI/UX",
    description:
      "Distinctive visual systems, 3D glassmorphic assets, and cohesive brand identities designed to stand out in crowded digital markets.",
    heroSummary:
      "From foundational logos and typography systems to 3D product renders and social campaign kits, we craft visual identities that command authority.",
    highlights: ["Brand Systems", "3D Visuals & Motion", "UI/UX Design"],
    deliverables: [
      "Complete brand identity, logo systems & visual guidelines",
      "3D glass, lighting & motion assets for web and social",
      "Figma UI/UX design systems & interactive prototypes",
      "Pitch decks, packaging & high-impact ad creative suites",
    ],
    stack: ["Figma", "Blender 3D", "After Effects", "Illustrator", "Photoshop", "Spline"],
    outcomes: [
      { metric: "100%", label: "Bespoke Art Direction" },
      { metric: "2.8×", label: "Ad Creative CTR Lift" },
      { metric: "10 Yrs", label: "Brand Craft Heritage" },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover & Strategize",
    detail:
      "Deep-dive product, audience, and search landscape analysis to map a clear technical and growth blueprint.",
  },
  {
    step: "02",
    title: "Design & Prototype",
    detail:
      "Crafting brand visuals, interactive 3D prototypes, and intuitive mobile/web interfaces before writing production code.",
  },
  {
    step: "03",
    title: "Engineer & Optimize",
    detail:
      "Full-stack web and mobile engineering paired with technical SEO, accessibility, and sub-second performance tuning.",
  },
  {
    step: "04",
    title: "Launch & Scale",
    detail:
      "Seamless store/edge deployment followed by data-backed digital marketing campaigns that multiply reach and ROI.",
  },
];

export const CASE_STUDIES = [
  {
    title: "FinPulse Mobile Banking",
    category: "Mobile Application Development",
    result: "420K+ Active Users • 4.9★ Rating",
    summary:
      "Biometric-first iOS and Android fintech app with instant transfers, real-time analytics, and offline receipt caching.",
    image: "/images/glass.jpg",
  },
  {
    title: "Aether Cloud Platform",
    category: "Website Development & SEO",
    result: "+310% Organic Pipeline in 6 Months",
    summary:
      "Interactive Next.js + Three.js marketing platform engineered for 100/100 Core Web Vitals and top-3 SaaS rankings.",
    image: "/images/innovation.jpg",
  },
  {
    title: "Empire 10-Year Brand Suite",
    category: "Graphics Design & Digital Marketing",
    result: "4.6× ROAS Across Launch Campaigns",
    summary:
      "Cohesive 3D glassmorphic visual language, motion system, and full-funnel social acquisition campaign.",
    image: "/images/brand.jpg",
  },
];
