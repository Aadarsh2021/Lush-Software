import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#17111D',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://lush-software-black.vercel.app'),
  title: 'Lush Software Development | Web, E-commerce & App Development',
  description:
    'Lush Software Development provides website development, e-commerce solutions, custom software, and mobile application development in New Delhi, India.',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Lush Software Development | Web, E-commerce & App Development',
    description:
      'Lush Software Development provides website development, e-commerce solutions, custom software, and mobile application development in New Delhi, India.',
    url: '/',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary',
    title: 'Lush Software Development | Web, E-commerce & App Development',
    description:
      'Lush Software Development provides website development, e-commerce solutions, custom software, and mobile application development in New Delhi, India.',
  },
  icons: {
    icon: '/favicon.svg',
  },
};

const LOCAL_BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Lush Software Development',
  description:
    'Lush Software Development provides website development, e-commerce solutions, custom software, and mobile application development in New Delhi, India.',
  telephone: ['+91-97180-39346', '+91-79999-99477'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'R-254, Greater Kailash-1',
    addressLocality: 'New Delhi',
    postalCode: '110048',
    addressCountry: 'IN',
  },
  sameAs: ['https://www.instagram.com/lush_softwaredevelopment/'],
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=Hanken+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Schibsted+Grotesk:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="overflow-x-hidden bg-[#FAFAFC] text-[#171923] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_SCHEMA) }}
        />
        {children}
      </body>
    </html>
  );
}
