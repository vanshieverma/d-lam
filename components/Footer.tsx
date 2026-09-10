'use client';

import { company } from '@/data/company';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="border-t border-line/80 dark:border-[#38423A] bg-surface/40 dark:bg-[#101310]/80 relative z-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-10 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-3 text-muted dark:text-[#9A907E] text-sm text-center sm:text-left">
        <div className="flex items-center gap-2">
          <span>© {new Date().getFullYear()}</span>
          <span className="font-semibold text-green dark:text-gold">{company.legalName} (DLamInfra)</span>
        </div>

        <div className="flex items-center gap-5">
          <span className="text-xs font-medium">{company.city} · {company.phone}</span>
          
          <motion.a 
            href={company.social.instagram} 
            target="_blank" 
            rel="noopener noreferrer" 
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-5 py-2 rounded-full text-white font-semibold text-xs shadow-md transition-shadow hover:shadow-xl"
            style={{ background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)' }}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            Follow Us
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
