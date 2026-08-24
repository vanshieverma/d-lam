'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ClipboardCheck, Layers, Hammer, Key, ArrowRight } from 'lucide-react';
import Reveal from './Reveal';
import SpotlightCard from './SpotlightCard';

const steps = [
  {
    num: '01',
    title: 'Architectural Blueprint & BOQ',
    desc: 'Transparent line-item budgeting (BOQ), structural 3D modeling, regulatory approvals, and spatial planning tailored to client specs.',
    icon: <ClipboardCheck className="w-6 h-6 text-gold" />,
    tag: 'Phase 1: Planning',
  },
  {
    num: '02',
    title: 'Earthwork & Structural Concrete',
    desc: 'Heavy foundation excavation, high-grade TMT steel reinforced columns, RCC slab casting, and rigorous soil compaction.',
    icon: <Layers className="w-6 h-6 text-gold" />,
    tag: 'Phase 2: Core Shell',
  },
  {
    num: '03',
    title: 'Custom Electrical, Plumbing & Finishes',
    desc: 'Concealed wiring, Italian marble / designer vitrified tile installation, weather-proof facade coating, and luxury fixtures.',
    icon: <Hammer className="w-6 h-6 text-gold" />,
    tag: 'Phase 3: Fitouts',
  },
  {
    num: '04',
    title: 'Quality Audits & Turnkey Handover',
    desc: 'Comprehensive 120-point structural inspection, pressure testing, final touch-ups, and key handover with full warranty documentation.',
    icon: <Key className="w-6 h-6 text-gold" />,
    tag: 'Phase 4: Completion',
  },
];

export default function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 30%'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div ref={containerRef} className="relative max-w-5xl mx-auto py-12 px-4 sm:px-6">
      {/* Central Line for Desktop */}
      <div className="hidden md:block absolute left-1/2 top-10 bottom-10 w-0.5 -translate-x-1/2 bg-line dark:bg-[#38423A]">
        <motion.div
          className="w-full bg-gradient-to-b from-gold via-green to-gold shadow-[0_0_12px_rgba(176,141,61,0.8)] origin-top"
          style={{ height: lineHeight }}
        />
      </div>

      <div className="space-y-12 sm:space-y-20 relative z-10">
        {steps.map((step, idx) => {
          const isEven = idx % 2 === 0;

          return (
            <div
              key={step.num}
              className={`flex flex-col md:flex-row items-center gap-8 ${
                isEven ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Content Card */}
              <div className="w-full md:w-[46%]">
                <Reveal direction={isEven ? 'left' : 'right'} delay={idx * 0.1} scale={true}>
                  <SpotlightCard className="p-8 border border-line/70 dark:border-[#38423A] bg-surface/90 dark:bg-[#1A1F1B]/90 backdrop-blur-md shadow-lg hover:shadow-2xl transition-all group">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold uppercase tracking-widest text-gold bg-gold/10 px-3 py-1 rounded-full border border-gold/20">
                        {step.tag}
                      </span>
                      <span className="font-display text-2xl font-bold text-green/40 dark:text-gold/40 group-hover:text-gold transition-colors">
                        {step.num}
                      </span>
                    </div>

                    <div className="flex items-start gap-4 mb-3">
                      <div className="p-3 rounded-xl bg-green/10 dark:bg-gold/10 text-gold border border-gold/20 group-hover:scale-110 transition-transform duration-300">
                        {step.icon}
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-green dark:text-gold leading-tight">
                        {step.title}
                      </h3>
                    </div>

                    <p className="text-muted dark:text-[#9A907E] text-sm leading-relaxed mt-3">
                      {step.desc}
                    </p>
                  </SpotlightCard>
                </Reveal>
              </div>

              {/* Center Node Indicator */}
              <div className="relative flex items-center justify-center shrink-0 w-12 h-12 rounded-full bg-surface dark:bg-[#1A1F1B] border-2 border-gold text-gold font-bold font-display shadow-md z-20 group">
                <motion.div
                  className="absolute inset-0 rounded-full bg-gold/20 animate-ping"
                  style={{ animationDuration: '3s' }}
                />
                <span className="text-sm font-semibold">{idx + 1}</span>
              </div>

              {/* Empty Space filler for layout balance */}
              <div className="hidden md:block w-[46%]" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
