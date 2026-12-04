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
  detail: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const COMPANY = {
  name: 'Lush Software Development',
  category: 'Software Development and Digital Solutions',
  phones: [
    { display: '+91 97180 39346', href: 'tel:+919718039346' },
    { display: '+91 79999 99477', href: 'tel:+917999999477' },
  ],
  whatsappBaseUrl: 'https://wa.me/919718039346',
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
    ],
    serviceOption: 'Website Development',
    budgetOption: '₹9,999 — Budget-Friendly Website',
  },
  {
    id: 'ecommerce-website',
    name: 'E-commerce Website',
    price: '₹21,999',
    delivery: 'Delivery in 4–6 days',
    description:
      'A complete online storefront built for smooth shopping and higher conversions.',
    features: [
      'Up to 15 pages and product catalogue setup.',
      'Payment gateway (UPI, Cards, NetBanking) and shipping setup.',
      'Mobile-optimized cart and fast checkout.',
      '3 rounds of revisions.',
      'Delivery in 4–6 days.',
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
    ],
    serviceOption: 'Custom Software Solutions',
    budgetOption: "Let's Talk — Custom Solution",
  },
  {
    id: 'app-development',
    name: 'App Development',
    price: '₹69,999',
    delivery: 'Delivery in 2–4 weeks',
    description:
      'A custom Android, iOS, or web application engineered around your users and goals.',
    features: [
      'End-to-end UI/UX design and app architecture.',
      'Android / iOS / Cross-platform build.',
      'Admin panel and backend API integration.',
      'Milestone-based testing and revisions.',
      'Delivery in 2–4 weeks.',
    ],
    serviceOption: 'Mobile App Development',
    budgetOption: '₹69,999 — App Development',
  },
];

export const PRICING_DISCLAIMER =
  'Prices are starting estimates. Final pricing depends on project scope and requirements.';

export const PROBLEMS_SOLVED = [
  {
    problem: 'Slow, template-heavy websites that fail to convert mobile visitors',
    solution:
      'Mobile-first layouts, clean page speed optimization, and direct WhatsApp & enquiry hooks from the first screen.',
  },
  {
    problem: 'Disconnected online stores with clunky checkout flows',
    solution:
      'Unified product catalogues, UPI/Card/NetBanking payment gateways, and shipping setup built for smooth mobile checkout.',
  },
  {
    problem: 'Manual spreadsheets and scattered operational tools',
    solution:
      'Custom web applications, booking systems, and admin dashboards tailored to your exact workflows and APIs.',
  },
  {
    problem: 'Unclear timelines and opaque agency pricing',
    solution:
      'Transparent starting packages, defined delivery windows, and milestone-based reviews before launch.',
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
    detail:
      'We review your business goals, target users, required features, and timeline to confirm the right package or custom scope.',
  },
  {
    step: '02',
    title: 'Architecture & UI/UX Design',
    detail:
      'We structure page hierarchy, user flows, and responsive layouts so every screen stays clear and conversion-focused.',
  },
  {
    step: '03',
    title: 'Development & Integrations',
    detail:
      'Frontend, backend, payment gateways, shipping, or third-party APIs are built and verified through milestone reviews.',
  },
  {
    step: '04',
    title: 'Testing, Revisions & Launch',
    detail:
      'After responsive checks, speed optimization, and your included revision rounds, your website or app goes live.',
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
      'Fill out the enquiry form on this page with your service and project details—it opens a pre-filled WhatsApp message directly to our team at +91 97180 39346. You can also call us on +91 97180 39346 or +91 79999 99477.',
  },
];

export const SERVICE_OPTIONS = [
  'Website Development',
  'E-commerce Development',
  'Custom Software Solutions',
  'Mobile App Development',
] as const;

export const BUDGET_OPTIONS = [
  '₹9,999 — Budget-Friendly Website',
  '₹21,999 — E-commerce Website',
  "Let's Talk — Custom Solution",
  '₹69,999 — App Development',
  'Other / Not Sure Yet',
] as const;
