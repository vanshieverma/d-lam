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

const milestones = [
  { year: '2026', title: 'Incorporation & Launch', desc: 'D Lam Infra founded in Punjab, delivering bespoke custom villas and premium builder floor structures.' },
  { year: '2027', title: 'Residential Scaling', desc: 'Expanding custom turnkey villa building services and commercial retail complexes across Mohali and Ludhiana.' },
  { year: '2028', title: 'Market Leadership', desc: 'Establishing ourselves as the premier builder-floors developer and commercial space construction partner in Punjab.' },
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
            src="/images/founder_team.jpg"
            alt="D Lam Infra team reviewing blueprint plans"
            aspectClassName="aspect-[3/4]"
            direction="right"
          />
        </Reveal>
        
        <Reveal delay={0.15} direction="left" distance={20}>
          <div>
            <h2 className="font-display text-2xl font-semibold text-green mb-5">Our Story</h2>
            <p className="text-muted text-base leading-relaxed mb-5">
              Founded in Punjab in August {company.foundedYear}, {company.name} represents a premium approach to regional residential and commercial construction. Although newly incorporated, our founders bring over 15+ years of combined experience in delivering high-end custom homes, builder floors, corporate offices, and local retail shops.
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

      {/* Timeline Section */}
      <div className="border-t border-line/80 pt-20 pb-10">
        <Reveal direction="down" distance={12} className="mb-14 text-center md:text-left">
          <h2 className="font-display text-3xl font-semibold text-green">Strategic Milestones</h2>
          <p className="text-muted text-sm mt-1">Our path to engineering leadership</p>
        </Reveal>

        <div className="relative border-l border-line/80 dark:border-[#38423A] ml-4 md:ml-32 space-y-12">
          {milestones.map((milestone, i) => (
            <Reveal key={milestone.year} delay={i * 0.12} direction="left" distance={24} className="relative pl-8 md:pl-12">
              {/* Dot */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-gold border-4 border-bg dark:border-[#101310]" />
              
              <div className="grid md:grid-cols-[100px_1fr] gap-2 md:gap-8 items-start">
                <div className="font-display text-2xl font-bold text-gold md:text-right leading-none md:-ml-32 md:pr-8">
                  {milestone.year}
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-green mb-1.5">{milestone.title}</h4>
                  <p className="text-muted text-sm max-w-2xl leading-relaxed">{milestone.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}

