import type { Metadata, Viewport } from 'next';
import { FAQS } from '../data/lushData';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#151311',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://lushsoftwaredevelopment.com'),
  title: 'Lush Software Development | Web, E-commerce & Mobile App Agency in New Delhi',
  description:
    'Lush Software Development in Greater Kailash-1, New Delhi builds high-converting business websites (from ₹9,999), UPI-ready e-commerce stores, custom web platforms, and Android/iOS mobile apps.',
  keywords: [
    'Lush Software Development',
    'software development company New Delhi',
    'website development company Greater Kailash',
    'web development agency Delhi NCR',
    'business website development India',
    'affordable website design ₹9999',
    'e-commerce website development UPI Razorpay',
    'Shopify WordPress Webflow developer Delhi',
    'Next.js React Angular development company',
    'Node.js Python Laravel backend agency',
    'mobile app development company New Delhi',
    'React Native Flutter cross-platform app development',
    'custom software solutions India',
  ],
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Lush Software Development | Web, E-commerce & Mobile App Agency',
    description:
      'High-converting business websites, UPI-ready e-commerce stores, custom software, and cross-platform mobile apps built in New Delhi.',
    url: '/',
    siteName: 'Lush Software Development',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: '/images/lush-hero-editorial.png',
        width: 1408,
        height: 768,
        alt: 'Lush Software Development — High-Converting Websites & Mobile Apps',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lush Software Development | Web, E-commerce & Mobile App Agency',
    description:
      'High-converting business websites, UPI-ready e-commerce stores, custom software, and cross-platform mobile apps built in New Delhi.',
    images: ['/images/lush-hero-editorial.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png', sizes: '192x192' },
      { url: '/images/lush-favicon.png?v=2', type: 'image/png' },
    ],
    shortcut: [{ url: '/favicon.png', type: 'image/png' }],
    apple: [{ url: '/favicon.png', type: 'image/png', sizes: '192x192' }],
  },
};

const LOCAL_BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'ProfessionalService'],
  name: 'Lush Software Development',
  url: 'https://lushsoftwaredevelopment.com',
  image: 'https://lushsoftwaredevelopment.com/images/lush-hero-editorial.png',
  description:
    'Lush Software Development provides website development, e-commerce solutions, custom software, and mobile application development in New Delhi, India.',
  telephone: ['+91-79999-99477'],
  priceRange: '₹9,999 - ₹69,999+',
  areaServed: ['New Delhi', 'Delhi NCR', 'India'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'R-254, Greater Kailash-1',
    addressLocality: 'New Delhi',
    addressRegion: 'Delhi',
    postalCode: '110048',
    addressCountry: 'IN',
  },
  sameAs: ['https://www.instagram.com/lush_softwaredevelopment/'],
};

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Schibsted+Grotesk:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="overflow-x-hidden bg-[#151311] text-[#F7F2EA] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_SCHEMA) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
        />
        {children}
      </body>
    </html>
  );
}
