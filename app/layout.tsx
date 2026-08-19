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
import { company } from '@/data/company';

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
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${fraunces.variable} ${sourceSans.variable} font-body bg-bg text-ink relative min-h-screen dark:bg-[#12110E] dark:text-[#E8E2D5]`}>
        {/* Custom Custom Cursor Trail */}
        <CustomCursor />
        
        {/* Navigation Bar */}
        <Nav />
        
        {/* Main Content Pages */}
        {children}
        
        {/* Global Floating Actions */}
        <WhatsAppButton />
        <BackToTop />
        <ThemeToggle />
        <InteractiveQuoteModal />
        
        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
