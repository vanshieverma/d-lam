import type { Metadata } from 'next';
import { Fraunces, Source_Sans_3 } from 'next/font/google';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import CustomCursor from '@/components/CustomCursor';
import InteractiveQuoteModal from '@/components/InteractiveQuoteModal';
import BackToTop from '@/components/BackToTop';
import ThemeToggle from '@/components/ThemeToggle';
import AmbientBackground from '@/components/AmbientBackground';

import { company } from '@/data/company';
import { Analytics } from "@vercel/analytics/next";

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-fraunces',
  display: 'swap',
});

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-source-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.dlaminfra.com"),

  title: {
    default: "D Lam Infra (DLamInfra) | Construction & Infrastructure Company",
    template: "%s | D Lam Infra (DLamInfra)",
  },

  description:
    "D Lam Infra Private Limited (DLamInfra) is a leading construction and infrastructure company in Punjab providing custom luxury homes, turnkey builder floors, commercial offices, and retail construction services.",

  keywords: [
    "dlaminfra",
    "DLamInfra",
    "D Lam Infra",
    "dlaminfra.com",
    "www.dlaminfra.com",
    "D Lam Infra Private Limited",
    "construction company Punjab",
    "construction company Ludhiana",
    "infrastructure company Punjab",
    "turnkey construction",
    "turnkey builder floors Punjab",
    "custom home builders Ludhiana",
  ],

  alternates: {
    canonical: "https://www.dlaminfra.com",
  },

  openGraph: {
    title: "D Lam Infra (DLamInfra) | Construction & Infrastructure Company",
    description:
      "D Lam Infra Private Limited (DLamInfra) provides premium custom homes, turnkey builder floors, commercial offices, and retail infrastructure across Punjab.",
    url: "https://www.dlaminfra.com",
    siteName: "D Lam Infra (DLamInfra)",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.dlaminfra.com/images/hero_residential.jpg",
        width: 1200,
        height: 630,
        alt: "D Lam Infra (DLamInfra) Construction & Infrastructure Company",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "D Lam Infra (DLamInfra) | Construction & Infrastructure Company",
    description:
      "D Lam Infra Private Limited (DLamInfra) provides premium custom homes, turnkey builder floors, and commercial infrastructure across Punjab.",
    images: ["https://www.dlaminfra.com/images/hero_residential.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: '/images/logo.svg',
    shortcut: '/images/logo.svg',
    apple: '/images/logo.svg',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'LocalBusiness', 'GeneralContractor'],
  name: 'D Lam Infra Private Limited',
  alternateName: ['D Lam Infra', 'DLamInfra', 'dlaminfra'],
  url: 'https://www.dlaminfra.com',
  logo: 'https://www.dlaminfra.com/images/logo.svg',
  image: 'https://www.dlaminfra.com/images/hero_residential.jpg',
  description:
    'Construction and infrastructure company providing custom homes, turnkey builder floors, commercial offices and retail construction services.',
  telephone: company.phone,
  email: company.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Mahal Hospital Rd, South City, Ayali Khurd',
    addressLocality: 'Ludhiana',
    addressRegion: 'Punjab',
    postalCode: '142027',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 30.91469,
    longitude: 75.768928,
  },
  sameAs: [
    company.social.instagram,
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${fraunces.variable} ${sourceSans.variable} font-body bg-bg text-ink relative min-h-screen w-full max-w-full overflow-x-hidden transition-colors duration-700 dark:bg-[#0A0E0B] dark:text-[#F0F4F1]`}>
        {/* Animated ambient layer stays behind every page */}
        {/* <AmbientBackground className="fixed inset-0" /> */}

        {/* Custom Custom Cursor Trail */}
        <CustomCursor />

        {/* Navigation Bar */}
        <Nav />

        {/* Main Content Pages */}
        <div className="relative z-10">{children}</div>
        
        {/* Global Floating Actions */}
        <WhatsAppButton />
        <BackToTop />
        <ThemeToggle />
        <InteractiveQuoteModal />
        
        {/* Footer */}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
