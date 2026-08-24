'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Building2, HardHat, Award, Sparkles, CheckCircle2 } from 'lucide-react';

const marqueeItems = [
  { text: 'Turnkey Builder Floors', icon: <Building2 className="w-4 h-4 text-gold inline" /> },
  { text: '15+ Years Trust & Expertise', icon: <Award className="w-4 h-4 text-gold inline" /> },
  { text: 'Custom Luxury Homes', icon: <Sparkles className="w-4 h-4 text-gold inline" /> },
  { text: 'Corporate Offices & Retail Outlets', icon: <HardHat className="w-4 h-4 text-gold inline" /> },
  { text: 'On-Time Handover Guarantee', icon: <CheckCircle2 className="w-4 h-4 text-gold inline" /> },
  { text: 'Zero Cost Escalation', icon: <ShieldCheck className="w-4 h-4 text-gold inline" /> },
];

export default function InfiniteMarquee() {
  const duplicatedItems = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <div className="relative w-full overflow-hidden bg-green text-white py-4 border-y border-gold/30 shadow-inner">
      {/* Subtle Background Glow Line */}
      <div className="absolute inset-0 bg-gradient-to-r from-green via-green-dark to-green opacity-90" />
      
      {/* Side Fade Gradients */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-green to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-green to-transparent z-10 pointer-events-none" />

      {/* Marquee Track */}
      <div className="flex select-none">
        <motion.div
          className="flex flex-nowrap shrink-0 gap-10 items-center"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            duration: 35,
            ease: 'linear',
            repeat: Infinity,
          }}
        >
          {duplicatedItems.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3.5 whitespace-nowrap text-sm font-semibold tracking-wider uppercase text-surface dark:text-[#E8F0EA] hover:text-gold transition-colors cursor-pointer group"
            >
              <span className="p-1.5 rounded-full bg-gold/15 border border-gold/30 group-hover:scale-125 transition-transform duration-300">
                {item.icon}
              </span>
              <span>{item.text}</span>
              <span className="text-gold/50 ml-6 font-display font-light">/</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
