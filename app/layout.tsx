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
  title: `${company.name} | Infrastructure & Construction`,
  description: company.tagline,
  icons: {
    icon: '/images/logo.svg',
    shortcut: '/images/logo.svg',
    apple: '/images/logo.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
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
