'use client';

import { company } from '@/data/company';
import Reveal from '@/components/Reveal';
import ImageReveal from '@/components/ImageReveal';
import SpotlightCard from '@/components/SpotlightCard';
import { Target, Eye, ShieldCheck, Milestone } from 'lucide-react';

const coreValues = [
  {
    title: 'Mission',
    description: 'To deliver high-precision infrastructure assets that foster long-term commercial growth and state connectivity across India, prioritizing structural integrity and timely execution.',
    icon: <Target className="w-5 h-5 text-gold" />,
  },
  {
    title: 'Vision',
    description: 'To be Punjab\'s premier technology-driven infrastructure partner, setting engineering benchmarks in heavy civil roadways, warehousing logistics, and structural safety.',
    icon: <Eye className="w-5 h-5 text-gold" />,
  },
  {
    title: 'Values',
    description: 'Operating with strict compliance, engineering excellence, cost transparency, and eco-friendly sustainable footprint planning in all earthwork and concrete structures.',
    icon: <ShieldCheck className="w-5 h-5 text-gold" />,
  },
];

const advantages = [
  { title: 'Uncompromising Quality', desc: 'We source premium-grade construction materials and enforce rigorous multi-stage quality checks across every structural phase.', icon: <ShieldCheck className="w-5 h-5 text-gold" /> },
  { title: 'Absolute Transparency', desc: 'No hidden fees or surprise escalations. We provide detailed Bill of Quantities (BOQs) and maintain open financial communication.', icon: <Target className="w-5 h-5 text-gold" /> },
  { title: 'Timely Execution', desc: 'Driven by experienced project managers and modern planning tools, our sites operate on strict schedules to ensure on-time project handover.', icon: <Milestone className="w-5 h-5 text-gold" /> },
];

export default function About() {
  return (
    <main className="max-w-6xl mx-auto px-8 py-20 relative">
      {/* Title */}
      <div className="mb-14">
        <Reveal direction="down" distance={12}>
          <div className="text-gold text-xs font-semibold uppercase tracking-widest mb-3">About Us</div>
        </Reveal>
        <Reveal delay={0.08} direction="up" distance={16}>
          <h1 className="font-display text-4xl font-semibold text-green max-w-2xl">
            Precision engineering from foundation to finish
          </h1>
        </Reveal>
      </div>

      {/* Story Grid */}
      <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-16 items-center mb-28">
        <Reveal scale={true} duration={1.0}>
          <ImageReveal
            src="/images/about_construction_site.jpg"
            alt="D Lam Infra construction site"
            aspectClassName="aspect-[3/4]"
            direction="right"
          />
        </Reveal>
        
        <Reveal delay={0.15} direction="left" distance={20}>
          <div>
            <h2 className="font-display text-2xl font-semibold text-green mb-5">Our Story</h2>
            <p className="text-muted text-base leading-relaxed mb-5">
              Incorporated on 14th August 2026, {company.legalName} (CIN: U68200PB2026PTC069396) represents a premium approach to regional residential and commercial construction. Although a newly registered entity, our founding directors, Amit Sharma and Daleep Kumar Sharma, bring over 15+ years of combined experience in delivering high-end custom homes, builder floors, corporate offices, and local retail shops.
            </p>
            <p className="text-muted text-base leading-relaxed">
              Our team combines deep expertise in structural safety and quality finishings with modern planning tools. Whether building a custom dream home on commission, creating ready-to-move builder floors for purchase, or constructing commercial shop complexes, we are committed to craftsmanship, transparency, and timely execution.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Core Values Cards */}
      <div className="grid sm:grid-cols-3 gap-8 mb-28">
        {coreValues.map((value, i) => (
          <Reveal key={value.title} delay={i * 0.1} scale={true}>
            <SpotlightCard className="h-full border border-line/60 bg-surface">
              <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center mb-5 text-gold">
                {value.icon}
              </div>
              <h3 className="font-display text-xl font-semibold text-green mb-3">{value.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{value.description}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      {/* What Sets Us Apart */}
      <div className="border-t border-line/80 pt-20 pb-10">
        <Reveal direction="down" distance={12} className="mb-14 text-center md:text-left">
          <h2 className="font-display text-3xl font-semibold text-green">What Sets Us Apart</h2>
          <p className="text-muted text-sm mt-1">Our commitment to excellence</p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8">
          {advantages.map((adv, i) => (
            <Reveal key={adv.title} delay={i * 0.12} direction="up" distance={20}>
              <div className="bg-bg/50 dark:bg-[#101310]/50 border border-line/60 dark:border-[#38423A]/60 rounded-xl p-8 h-full hover:bg-surface dark:hover:bg-[#1A1F1B] transition-colors">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mb-6">
                  {adv.icon}
                </div>
                <h4 className="text-xl font-semibold text-green dark:text-gold mb-3">{adv.title}</h4>
                <p className="text-muted text-sm leading-relaxed">{adv.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}

