'use client';

import { motion } from 'framer-motion';
import { services } from '@/data/services';
import Reveal from '@/components/Reveal';
import SpotlightCard from '@/components/SpotlightCard';
import { Milestone, Factory, Building2, Layers, CheckCircle } from 'lucide-react';

// Icon mapper
const getServiceIcon = (slug: string) => {
  switch (slug) {
    case 'road-highway':
      return <Milestone className="w-7 h-7 text-gold group-hover:scale-110 group-hover:rotate-6 transition-all duration-300" />;
    case 'industrial-builds':
      return <Factory className="w-7 h-7 text-gold group-hover:scale-110 group-hover:rotate-6 transition-all duration-300" />;
    case 'civil-structural':
      return <Building2 className="w-7 h-7 text-gold group-hover:scale-110 group-hover:rotate-6 transition-all duration-300" />;
    case 'site-development':
      return <Layers className="w-7 h-7 text-gold group-hover:scale-110 group-hover:rotate-6 transition-all duration-300" />;
    default:
      return <Layers className="w-7 h-7 text-gold" />;
  }
};

// Granular execution lists for professional copy detail
const serviceDetails: Record<string, string[]> = {
  'road-highway': [
    'National & State Highway Paving',
    'Asphalt & Concrete Road Construction',
    'Interchanges & Bridges Civil Works',
    'High-Visibility Road Safety Markings',
  ],
  'industrial-builds': [
    'Pre-Engineered Steel Structures (PEB)',
    'High-Strength Heavy Load Concrete Floors',
    'Industrial Warehouse & Factory Shells',
    'Active Vent & Rainwater Piping Systems',
  ],
  'civil-structural': [
    'Commercial Office Plazas',
    'Institutional Blocks & Complexes',
    'Glass Curtain Walls & Concrete Columns',
    'Sub-Level Parking & Retaining Walls',
  ],
  'site-development': [
    'Heavy Machinery Grading & Excavation',
    'Utility Mains Trenching & Layout',
    'Drainage Channels & Culverts',
    'Erosion Controls & Retaining Fences',
  ],
};

export default function Services() {
  return (
    <main className="max-w-6xl mx-auto px-8 py-20 min-h-[75vh]">
      {/* Title */}
      <div className="mb-14">
        <Reveal direction="down" distance={12}>
          <div className="text-gold text-xs font-semibold uppercase tracking-widest mb-3">What We Do</div>
        </Reveal>
        <Reveal delay={0.05} direction="up" distance={16}>
          <h1 className="font-display text-4xl font-semibold text-green">
            Engineering Capabilities
          </h1>
        </Reveal>
      </div>

      {/* Services Grid */}
      <div className="grid sm:grid-cols-2 gap-8">
        {services.map((service, i) => (
          <Reveal key={service.slug} delay={i * 0.08} scale={true}>
            <SpotlightCard className="h-full group border border-line/60 dark:border-[#38423A] bg-surface dark:bg-[#1A1F1B] p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all duration-300">
                  {getServiceIcon(service.slug)}
                </div>
                <div className="text-[10px] font-bold text-gold uppercase tracking-widest bg-gold/5 px-3 py-1 rounded-full border border-gold/15">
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
