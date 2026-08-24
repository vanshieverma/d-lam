'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { company } from '@/data/company';
import { openEnquiryModal } from '@/components/InteractiveQuoteModal';

const links = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Adds a background/shadow once the page scrolls, so the nav reads clearly
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Framer Motion variants for mobile menu links stagger
  const mobileContainerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const mobileItemVariants = {
    hidden: { x: 30, opacity: 0 },
    show: {
      x: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 300, damping: 24 },
    },
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-surface/85 dark:bg-[#101310]/85 backdrop-blur-md shadow-md border-b border-line dark:border-[#38423A] py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-8">
        <Link href="/" className="relative group flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="/images/logo.svg" 
            alt={`${company.name} Logo`} 
            className="h-10 md:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex gap-9 list-none">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href} className="relative">
                <Link
                  href={link.href}
                  className={`text-ink dark:text-[#EDF2ED] text-[15px] font-medium hover:text-green dark:hover:text-gold transition-colors ${
                    isActive ? 'text-green dark:text-gold font-semibold' : ''
                  }`}
                >
                  {link.label}
                </Link>
                {isActive && (
                  <motion.div
                    layoutId="activeNavUnderline"
                    className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-gold"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* CTA Button */}
        <button
          onClick={openEnquiryModal}
          className="hidden md:inline-block bg-green dark:bg-gold text-white px-5 py-2.5 rounded text-sm font-semibold hover:bg-green-dark dark:hover:bg-gold/90 hover:scale-[1.03] active:scale-[0.97] transition-all"
        >
          Send Enquiry
        </button>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-green dark:text-gold hover:scale-110 active:scale-90 transition-transform"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden border-t border-line dark:border-[#38423A] bg-surface dark:bg-[#1A1F1B]"
          >
            <motion.ul
              variants={mobileContainerVariants}
              initial="hidden"
              animate="show"
              className="flex flex-col px-8 py-6 gap-5"
            >
              {links.map((link) => (
                <motion.li key={link.href} variants={mobileItemVariants}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`text-ink dark:text-[#EDF2ED] text-lg font-medium transition-colors hover:text-green dark:hover:text-gold block py-1 ${
                      pathname === link.href ? 'text-green dark:text-gold font-bold pl-2 border-l-2 border-gold' : ''
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li variants={mobileItemVariants} className="pt-2 border-t border-line dark:border-[#38423A]">
                <button
                  onClick={() => {
                    setOpen(false);
                    openEnquiryModal();
                  }}
                  className="text-green dark:text-gold font-semibold text-lg text-left w-full flex items-center justify-between group py-1"
                >
                  <span>Send Enquiry</span>
                  <span className="transition-transform group-hover:translate-x-1.5">→</span>
                </button>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

