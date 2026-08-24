'use client';

import { motion } from 'framer-motion';
import { services } from '@/data/services';
import Reveal from '@/components/Reveal';
import SpotlightCard from '@/components/SpotlightCard';
import ServicesStackedCards from '@/components/ServicesStackedCards';
import { Home, Building, Building2, Store, CheckCircle } from 'lucide-react';

const getServiceIcon = (slug: string) => {
  switch (slug) {
    case 'custom-home-building':
      return <Home className="w-7 h-7 text-gold group-hover:scale-110 group-hover:rotate-6 transition-all duration-300" />;
    case 'residential-sales':
      return <Building className="w-7 h-7 text-gold group-hover:scale-110 group-hover:rotate-6 transition-all duration-300" />;
    case 'commercial-offices':
      return <Building2 className="w-7 h-7 text-gold group-hover:scale-110 group-hover:rotate-6 transition-all duration-300" />;
    case 'retail-shops':
      return <Store className="w-7 h-7 text-gold group-hover:scale-110 group-hover:rotate-6 transition-all duration-300" />;
    default:
      return <Building className="w-7 h-7 text-gold" />;
  }
};

const serviceDetails: Record<string, string[]> = {
  'custom-home-building': [
    'Bespoke Villa Construction',
    'Turnkey Contract Building',
    'Architectural Design & Planning',
    'Premium Plumbing & Electrical Layouts',
  ],
  'residential-sales': [
    'Luxury Builder Floors',
    'Ready-to-Move-In Houses',
    'High-End Interior Finishings',
    'Independent Parking & Utilities',
  ],
  'commercial-offices': [
    'Corporate Office Plazas',
    'Business Centers & Hubs',
    'Structural Concrete Framing',
    'Energy-Efficient Glass Curtain Walls',
  ],
  'retail-shops': [
    'Boutique Showrooms & Outlets',
    'Local Market Shop Construction',
    'Shopping Plaza Civil Works',
    'Modular Store Frontages',
  ],
};

export default function Services() {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-20 min-h-[75vh]">
      {/* Title */}
      <div className="mb-12 sm:mb-16">
        <Reveal direction="down" distance={12}>
          <div className="text-gold text-xs font-bold uppercase tracking-widest mb-3">What We Do</div>
        </Reveal>
        <Reveal delay={0.05} direction="up" distance={16}>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-green dark:text-gold">
            Engineering Capabilities
          </h1>
        </Reveal>
      </div>

      {/* Interactive 3D Stacked Cards Spotlight */}
      <Reveal delay={0.1} scale={true} className="mb-24">
        <div className="bg-surface/60 dark:bg-[#1A1F1B]/60 p-8 sm:p-12 rounded-2xl border border-line/70 dark:border-[#38423A]">
          <ServicesStackedCards />
        </div>
      </Reveal>

      {/* Services Grid */}
      <div className="grid sm:grid-cols-2 gap-8">
        {services.map((service, i) => (
          <Reveal key={service.slug} delay={i * 0.08} scale={true}>
            <SpotlightCard className="h-full group border border-line/70 dark:border-[#38423A] bg-surface dark:bg-[#1A1F1B] p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all duration-300 border border-gold/20">
                  {getServiceIcon(service.slug)}
                </div>
                <div className="text-[10px] font-bold text-gold uppercase tracking-widest bg-gold/10 px-3.5 py-1 rounded-full border border-gold/20">
                  Sector Focus
                </div>
              </div>

              <h2 className="font-display text-2xl font-semibold text-green dark:text-gold mb-3 group-hover:text-gold transition-colors">
                {service.title}
              </h2>
              <p className="text-muted dark:text-[#B9C1BA] leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Sub capabilities list */}
              <div className="border-t border-line/50 dark:border-[#38423A] pt-6 mt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-green dark:text-gold mb-3">Core Scope Includes:</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(serviceDetails[service.slug] || []).map((detail, index) => (
                    <li key={index} className="text-muted dark:text-[#B9C1BA] text-xs flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </main>
  );
}
