export interface ServiceItem {
  id: string;
  title: string;
  shortLabel: string;
  summary: string;
  deliverables: string[];
  recommendedPackage: string;
  budgetOption: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  amountInr?: number;
  delivery: string;
  description: string;
  features: string[];
  serviceOption: string;
  budgetOption: string;
  featured?: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  timeframe: string;
  detail: string;
  deliverables: string[];
}

export interface TechStackGroup {
  id: string;
  category: string;
  tagline: string;
  technologies: { name: string; role: string }[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const COMPANY = {
  name: 'Lush Software Development',
  category: 'Software Development and Digital Solutions',
  phones: [{ display: '+91 79999 99477', href: 'tel:+917999999477' }],
  whatsappBaseUrl: 'https://wa.me/917999999477',
  instagramUrl: 'https://www.instagram.com/lush_softwaredevelopment/',
  instagramHandle: '@lush_softwaredevelopment',
  addressLine1: 'R-254, Greater Kailash-1,',
  addressLine2: 'New Delhi - 110048, India.',
  fullAddress: 'R-254, Greater Kailash-1, New Delhi - 110048, India.',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=R-254,+Greater+Kailash-1,+New+Delhi+-+110048,+India',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    title: 'Website Development',
    shortLabel: 'Websites',
    summary:
      'Fast, mobile-first business websites and landing pages structured to present your offering clearly and turn visitors into direct enquiries.',
    deliverables: [
      'Business websites tailored to your brand and audience',
      'Responsive website development across mobile, tablet, and desktop',
      'Focused landing pages for campaigns and lead capture',
      'Website optimization for load speed and Core Web Vitals',
      'On-page SEO implementation and clean semantic markup',
    ],
    recommendedPackage: 'Budget-Friendly Website (₹9,999)',
    budgetOption: '₹9,999 — Budget-Friendly Website',
  },
  {
    id: 'ecommerce-development',
    title: 'E-commerce Development',
    shortLabel: 'E-commerce',
    summary:
      'Complete online stores engineered for frictionless browsing, clear product discovery, and reliable checkout across Indian payment methods.',
    deliverables: [
      'Complete online stores with structured category navigation',
      'Product catalogue management for variants, pricing, and stock',
      'Payment gateway integration (UPI, Cards, NetBanking)',
      'Mobile-optimized shopping cart and fast checkout flow',
      'Shipping integration for order dispatch and tracking',
    ],
    recommendedPackage: 'E-commerce Website (₹21,999)',
    budgetOption: '₹21,999 — E-commerce Website',
  },
  {
    id: 'custom-software',
    title: 'Custom Software Solutions',
    shortLabel: 'Custom Software',
    summary:
      'Purpose-built web applications, internal dashboards, and operational tools designed around the exact way your business runs.',
    deliverables: [
      'Custom web applications for specialized business models',
      'Business management systems and internal portals',
      'Booking systems with scheduling and customer notifications',
      'Admin dashboards with role-based access and reporting',
      'Third-party API integrations and automated business workflows',
    ],
    recommendedPackage: "Custom Solution (Let's Talk)",
    budgetOption: "Let's Talk — Custom Solution",
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    shortLabel: 'Mobile Apps',
    summary:
      'End-to-end Android, iOS, and cross-platform applications paired with reliable backend APIs and admin controls.',
    deliverables: [
      'Native Android applications built for everyday reliability',
      'iOS applications with clean, intuitive mobile navigation',
      'Cross-platform applications sharing a unified codebase',
      'Backend and API integration with admin panel control',
      'Milestone-based testing and structured release preparation',
    ],
    recommendedPackage: 'App Development (₹69,999)',
    budgetOption: '₹69,999 — App Development',
  },
];

export const PACKAGES: PricingPackage[] = [
  {
    id: 'budget-website',
    name: 'Budget-Friendly Website',
    price: '₹9,999',
    amountInr: 9999,
    delivery: 'Delivery in 48 hours',
    description:
      'A clean, mobile-friendly website to establish your online presence and capture leads.',
    features: [
      'Up to 5 custom pages.',
      'Mobile-first responsive design.',
      'Direct WhatsApp and enquiry form integration.',
      'Basic on-page SEO and speed optimization.',
      '2 rounds of design revisions.',
      'Delivery in 48 hours.',
      'Domain not included.',
    ],
    serviceOption: 'Website Development',
    budgetOption: '₹9,999 — Budget-Friendly Website',
  },
  {
    id: 'ecommerce-website',
    name: 'E-commerce Website',
    price: '₹21,999',
    amountInr: 21999,
    delivery: 'Delivery in 4–6 days',
    description:
      'A complete online storefront built for smooth shopping and higher conversions.',
    features: [
      'Up to 15 pages and product catalogue setup.',
      'Payment gateway (UPI, Cards, NetBanking) and shipping setup.',
      'Mobile-optimized cart and fast checkout.',
      '3 rounds of revisions.',
      'Delivery in 4–6 days.',
      'Domain not included.',
    ],
    serviceOption: 'E-commerce Development',
    budgetOption: '₹21,999 — E-commerce Website',
    featured: true,
  },
  {
    id: 'custom-solution',
    name: 'Custom Solution',
    price: "Let's Talk",
    delivery: 'Delivery in 7–14 days',
    description:
      'Tailored web platforms, booking systems, or workflows built around your operations.',
    features: [
      'Custom scope and page architecture.',
      'Custom features, dashboards and API integrations.',
      'Performance and security optimization.',
      'Dedicated milestone reviews.',
      'Delivery in 7–14 days.',
      'Domain not included.',
    ],
    serviceOption: 'Custom Software Solutions',
    budgetOption: "Let's Talk — Custom Solution",
  },
  {
    id: 'app-development',
    name: 'App Development',
    price: '₹69,999',
    amountInr: 69999,
    delivery: 'Delivery in 2–4 weeks',
    description:
      'A custom Android, iOS, or web application engineered around your users and goals.',
    features: [
      'End-to-end UI/UX design and app architecture.',
      'Android / iOS / Cross-platform build.',
      'Admin panel and backend API integration.',
      'Milestone-based testing and revisions.',
      'Delivery in 2–4 weeks.',
      'Domain not included.',
    ],
    serviceOption: 'Mobile App Development',
    budgetOption: '₹69,999 — App Development',
  },
  {
    id: 'starter-static-website',
    name: 'Starter Static Website',
    price: '₹5,999',
    amountInr: 5999,
    delivery: 'Delivery in 24–48 hours',
    description:
      'A fast, clean 2-page static website to launch your brand online with direct enquiries.',
    features: [
      '2 custom static pages (Home & Contact/About).',
      'Mobile-responsive & fast-loading layout.',
      'Direct WhatsApp & enquiry button integration.',
      'Basic on-page SEO meta tags.',
      '1 round of design revision.',
      'Domain not included.',
    ],
    serviceOption: 'Website Development',
    budgetOption: '₹5,999 — Starter Static Website',
  },
  {
    id: 'dynamic-website-app',
    name: 'Dynamic Website + App',
    price: '₹1,49,999',
    amountInr: 149999,
    delivery: 'Delivery in 4–6 weeks',
    description:
      'A complete dynamic web platform paired with Android/iOS mobile apps and unified backend.',
    features: [
      'Full dynamic website with admin dashboard & CMS.',
      'Android & iOS cross-platform mobile application.',
      'Shared backend APIs, auth & database sync.',
      'Payment gateway (UPI, Cards, NetBanking) integration.',
      'Milestone-based testing, revisions & launch support.',
      'Domain not included.',
    ],
    serviceOption: 'Dynamic Website + Mobile App',
    budgetOption: '₹1,49,999 — Dynamic Website + App',
  },
];

export const PRICING_DISCLAIMER =
  'Prices are starting estimates. Final pricing depends on project scope and requirements.';

export const PROBLEMS_SOLVED = [
  {
    problem: 'Need a credible website that turns visitors into leads',
    solution:
      'We build fast, mobile-first business websites structured for clarity, SEO readiness, and direct WhatsApp & form enquiries.',
  },
  {
    problem: 'Launching an online store built for Indian checkout habits',
    solution:
      'We build complete e-commerce storefronts with product catalogues, UPI/Card/NetBanking gateways, and shipping workflows.',
  },
  {
    problem: 'Outgrowing spreadsheets and rigid off-the-shelf templates',
    solution:
      'We build custom web platforms, booking systems, and admin dashboards tailored around your exact workflows and APIs.',
  },
  {
    problem: 'Shipping Android & iOS apps with predictable scope',
    solution:
      'We build cross-platform mobile apps and web systems with transparent starting packages, clear milestones, and on-time launches.',
  },
];

export const REASONS_TO_WORK = [
  {
    title: 'Clear Scope & Starting Pricing',
    detail:
      'Every package states its starting estimate, included deliverables, revision rounds, and target delivery window upfront.',
  },
  {
    title: 'Full-Stack Capability Under One Roof',
    detail:
      'From 5-page business websites to payment-enabled stores, custom workflows, and mobile apps with backend APIs.',
  },
  {
    title: 'Built for Mobile & Search Readiness',
    detail:
      'Responsive interfaces, semantic HTML structure, fast load times, and foundational on-page SEO come standard.',
  },
  {
    title: 'Direct Access in New Delhi',
    detail:
      'Reach our team directly by phone, WhatsApp, or at our Greater Kailash-1 office without layers of account handoffs.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Scope Alignment',
    timeframe: 'Day 1',
    detail:
      'We audit your business goals, target audience, core user journeys, and technical constraints to lock a clear scope and fixed starting estimate.',
    deliverables: [
      'Requirements & competitor brief',
      'Feature & integration checklist',
      'Confirmed delivery timeline & milestones',
    ],
  },
  {
    step: '02',
    title: 'Architecture & UI/UX Design',
    timeframe: 'Day 2–3',
    detail:
      'We craft high-contrast wireframes, visual hierarchy, and mobile-first layouts engineered to guide visitors smoothly toward enquiries or checkout.',
    deliverables: [
      'Sitemap & conversion-focused wireframes',
      'Design system (typography, dark/gold tokens)',
      'Interactive desktop & mobile layout review',
    ],
  },
  {
    step: '03',
    title: 'Engineering & Integrations',
    timeframe: 'Core Sprint',
    detail:
      'Frontend, backend APIs, payment gateways (UPI/Cards/NetBanking), CMS schemas, and analytics are built cleanly with milestone check-ins.',
    deliverables: [
      'Production Next.js / mobile codebase',
      'Razorpay / UPI, shipping & webhook setup',
      'Staging preview link for live testing',
    ],
  },
  {
    step: '04',
    title: 'QA, Revisions & Launch',
    timeframe: 'Launch Day',
    detail:
      'We run cross-device responsiveness, Core Web Vitals, SEO metadata, and your included revision rounds before deploying cleanly to production.',
    deliverables: [
      'Mobile, tablet & desktop QA pass',
      'On-page SEO, sitemap & speed tuning',
      'Domain cutover, SSL & handover support',
    ],
  },
];

export const TECH_STACK: TechStackGroup[] = [
  {
    id: 'frontend',
    category: 'Frontend',
    tagline: 'Fast, responsive interfaces with crisp typography and smooth motion.',
    technologies: [
      { name: 'Next.js', role: 'App Router & SSR / Static Export' },
      { name: 'React', role: 'Component Architecture' },
      { name: 'Angular', role: 'Enterprise Web Applications' },
    ],
  },
  {
    id: 'backend',
    category: 'Backend',
    tagline: 'Reliable APIs, authentication, and scalable server logic.',
    technologies: [
      { name: 'Node.js', role: 'Scalable Server Runtime' },
      { name: 'Express', role: 'REST & Webhook APIs' },
      { name: 'Python', role: 'Backend & Automation Services' },
      { name: 'PHP', role: 'Server-Side Web Engineering' },
      { name: 'Laravel', role: 'Structured MVC Platforms' },
    ],
  },
  {
    id: 'app',
    category: 'App',
    tagline: 'Native-feel mobile applications for Android and iOS.',
    technologies: [
      { name: 'Cross-Platform App', role: 'Unified iOS & Android Codebase' },
      { name: 'React Native', role: 'Native Performance & UI' },
      { name: 'Flutter', role: 'High-FPS Custom UI Apps' },
      { name: 'Expo', role: 'Rapid Builds & OTA Updates' },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    tagline: 'Structured, fast, and dependable data storage.',
    technologies: [
      { name: 'MySQL', role: 'Relational Database Engine' },
      { name: 'PostgreSQL', role: 'Relational Transactional Data' },
      { name: 'MongoDB', role: 'Flexible Document Schemas' },
      { name: 'Supabase', role: 'Postgres + Auth + Storage' },
    ],
  },
  {
    id: 'cms',
    category: 'CMS',
    tagline: 'Easy content and catalogue management for your team.',
    technologies: [
      { name: 'WordPress', role: 'Headless or Custom Themes' },
      { name: 'Shopify', role: 'Storefront & Inventory Sync' },
      { name: 'Webflow', role: 'Visual CMS & Marketing Sites' },
      { name: 'Custom CMS', role: 'Tailored Order & Content Panel' },
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Are the listed package prices fixed or starting estimates?',
    answer:
      'Prices are starting estimates. Final pricing depends on project scope and requirements—for example, additional pages, specialized integrations, or custom workflows beyond the base package.',
  },
  {
    question: 'How quickly can a business website be delivered?',
    answer:
      'Our Budget-Friendly Website package (up to 5 custom pages) targets delivery in 48 hours once your content and requirements are confirmed. E-commerce sites take 4–6 days, Custom Solutions take 7–14 days, and App Development takes 2–4 weeks.',
  },
  {
    question: 'What payment methods are supported in the E-commerce Website package?',
    answer:
      'We integrate payment gateways supporting UPI, debit and credit cards, and NetBanking, alongside shipping setup and a mobile-optimized cart and checkout.',
  },
  {
    question: 'Can I request revisions during the build?',
    answer:
      'Yes. The Budget-Friendly Website includes 2 rounds of design revisions, the E-commerce Website includes 3 rounds of revisions, and Custom Solutions & App Development include milestone-based reviews and revisions.',
  },
  {
    question: 'How do I start a project or get a custom quote?',
    answer:
      'Fill out the enquiry form on this page with your service and project details—it opens a pre-filled WhatsApp message directly to our team at +91 79999 99477. You can also call us directly on +91 79999 99477.',
  },
];

export const SERVICE_OPTIONS = [
  'Website Development',
  'E-commerce Development',
  'Custom Software Solutions',
  'Mobile App Development',
  'Dynamic Website + Mobile App',
] as const;

export const BUDGET_OPTIONS = [
  '₹5,999 — Starter Static Website',
  '₹9,999 — Budget-Friendly Website',
  '₹21,999 — E-commerce Website',
  "Let's Talk — Custom Solution",
  '₹69,999 — App Development',
  '₹1,49,999 — Dynamic Website + App',
  'Other / Not Sure Yet',
] as const;

export function getBudgetOptionsForService(serviceOption: string): string[] {
  const matching = PACKAGES.filter((item) => item.serviceOption === serviceOption).map(
    (item) => item.budgetOption
  );
  if (matching.length > 0) {
    return [...matching, 'Other / Not Sure Yet'];
  }
  return [...BUDGET_OPTIONS];
}

export function getDefaultBudgetForService(serviceOption: string): string {
  const matching = PACKAGES.filter((item) => item.serviceOption === serviceOption);
  if (matching.length > 0) {
    return matching[matching.length - 1].budgetOption;
  }
  return BUDGET_OPTIONS[BUDGET_OPTIONS.length - 1];
}
