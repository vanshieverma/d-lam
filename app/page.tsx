'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Home as HomeIcon, Building, Building2, Store, ArrowUpRight, ChevronDown, CheckCircle2 } from 'lucide-react';
import { company, stats } from '@/data/company';
import { portfolioGallery } from '@/data/projects';
import Reveal from '@/components/Reveal';
import ImageReveal from '@/components/ImageReveal';
import TextReveal from '@/components/TextReveal';
import AnimatedStat from '@/components/AnimatedStat';
import ServicesStackedCards from '@/components/ServicesStackedCards';
import InfiniteMarquee from '@/components/InfiniteMarquee';
import ProcessTimeline from '@/components/ProcessTimeline';

export default function Home() {
  const featuredProjects = portfolioGallery.slice(0, 3);

  const tiltBoundsRef = useRef<{ left: number; top: number; width: number; height: number } | null>(null);

  // 3D Parallax Tilt coordinates for Hero Graphic
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useTransform(tiltY, [-300, 300], [10, -10]);
  const rotateY = useTransform(tiltX, [-300, 300], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tiltBoundsRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      tiltBoundsRef.current = {
        left: rect.left + window.scrollX,
        top: rect.top + window.scrollY,
        width: rect.width,
        height: rect.height,
      };
    }
    const pageX = e.pageX;
    const pageY = e.pageY;
    const x = pageX - tiltBoundsRef.current.left - tiltBoundsRef.current.width / 2;
    const y = pageY - tiltBoundsRef.current.top - tiltBoundsRef.current.height / 2;
    tiltX.set(x);
    tiltY.set(y);
  };

  const handleMouseLeave = () => {
    tiltBoundsRef.current = null;
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <>
      {/* HERO SECTION */}
      <section className="bg-surface/80 dark:bg-[#1A1F1B]/80 border-b border-line dark:border-[#38423A] overflow-hidden relative min-h-[88vh] flex items-center">
        {/* Glowing Background Radial Aura */}
        <div className="absolute top-1/4 right-1/4 w-[45vw] h-[45vw] rounded-full bg-gradient-to-br from-gold/10 via-green/5 to-transparent blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-20 grid md:grid-cols-[1.15fr_0.85fr] gap-10 md:gap-14 items-center relative z-10 w-full">
          <div>
            <Reveal mode="load" delay={0.1} direction="down" distance={16}>
              <div className="text-gold text-xs font-bold uppercase tracking-widest mb-5 flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-gold animate-pulse shadow-[0_0_8px_rgba(176,141,61,0.8)]" />
                Est. {company.foundedYear} · {company.city}
              </div>
            </Reveal>
            
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.15] text-green dark:text-gold mb-6">
              <span className="block text-sm sm:text-base font-body font-bold text-gold uppercase tracking-wider mb-3">
                D Lam Infra — Construction &amp; Infrastructure Company
              </span>
              <TextReveal text={company.tagline} mode="load" delay={0.25} />
            </h1>
            
            <Reveal mode="load" delay={0.5} distance={16}>
              <p className="text-muted dark:text-[#B9C1BA] text-lg mb-9 max-w-lg leading-relaxed">
                D Lam Infra Private Limited (DLamInfra) is a construction and infrastructure company based in Punjab. D Lam Infra provides custom home construction, turnkey builder floors, commercial office construction, and retail development services.
              </p>
            </Reveal>
            
            <Reveal mode="load" delay={0.65} direction="up" distance={20}>
              <div className="flex flex-wrap gap-4 items-center">
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                  <Link
                    href="/projects"
                    className="bg-green dark:bg-gold text-white dark:text-ink px-8 py-4 rounded font-semibold text-sm hover:bg-green-dark dark:hover:bg-gold/90 shadow-xl active:translate-y-0 transition-all flex items-center gap-2 group"
                  >
                    <span>Our Projects</span>
                    <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </motion.div>

                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                  <Link
                    href="/about"
                    className="border border-green/60 dark:border-gold/60 text-green dark:text-gold px-8 py-4 rounded font-semibold text-sm hover:bg-green hover:text-white dark:hover:bg-gold dark:hover:text-ink transition-all"
                  >
                    About Us
                  </Link>
                </motion.div>
              </div>
            </Reveal>
          </div>

          {/* Hero graphic: 3D Tilt Parallax with Floating Badges */}
          <Reveal mode="load" delay={0.3} scale={true} duration={1.1} className="w-full">
            <motion.div
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative aspect-[1/1.08] rounded-xl cursor-pointer transition-shadow hover:shadow-2xl"
            >
              {/* Overlay Golden Board Accent Frame */}
              <div className="absolute inset-0 border-2 border-gold/25 rounded-xl z-0 pointer-events-none translate-x-4 translate-y-4" />
              
              <ImageReveal
                src="/images/hero_residential.jpg"
                alt="Modern luxury house construction by D Lam Infra"
                aspectClassName="aspect-[1/1.08]"
                direction="left"
                dataCursor="EXPLORE"
              />

              {/* Floating Sine-Wave Badges */}
              <motion.div
                className="absolute top-6 right-6 z-20 bg-surface/95 dark:bg-[#1A1F1B]/95 backdrop-blur-md px-4 py-2.5 rounded-lg border border-gold/40 shadow-xl flex items-center gap-2"
                style={{ translateZ: 40 }}
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <CheckCircle2 className="w-4 h-4 text-gold" />
                <span className="text-xs font-semibold text-green dark:text-gold font-display">100% Quality Guaranteed</span>
              </motion.div>

              <motion.div
                className="absolute bottom-6 left-6 z-20 bg-surface/95 dark:bg-[#1A1F1B]/95 backdrop-blur-md px-5 py-3.5 rounded-lg border border-line dark:border-[#38423A] shadow-xl"
                style={{ translateZ: 35 }}
                animate={{ y: [6, -6, 6] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-[10px] text-muted dark:text-[#9A907E] uppercase font-bold tracking-wider mb-0.5">Active Portfolio</div>
                <div className="text-sm font-semibold text-green dark:text-gold font-display">{company.legalName}</div>
              </motion.div>
            </motion.div>
          </Reveal>
        </div>

        {/* Animated Scroll Down Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden md:block z-20">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-1 text-muted dark:text-[#9A907E] text-xs cursor-pointer opacity-75 hover:opacity-100 transition-opacity"
            onClick={() => window.scrollTo({ top: window.innerHeight * 0.85, behavior: 'smooth' })}
          >
            <span className="font-semibold tracking-wider uppercase text-[10px]">Scroll Down</span>
            <ChevronDown size={14} className="text-gold" />
          </motion.div>
        </div>
      </section>

      {/* CONTINUOUS INFINITE SHOWCASE MARQUEE */}
      <InfiniteMarquee />

      {/* STATS COUNTER BAR */}
      <section className="bg-green text-white relative overflow-hidden py-12 sm:py-16">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top,#B08D3D_0%,transparent_70%)] pointer-events-none" />
        
        <div className="max-w-6xl mx-auto px-4 sm:px-8 grid grid-cols-2 md:grid-cols-3 gap-8 relative z-10">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.12} direction="up" distance={20}>
              <div className="flex flex-col items-center text-center md:items-start md:text-left border-l border-white/15 pl-6 first:border-l-0 group">
                <AnimatedStat value={stat.value} className="font-display text-4xl sm:text-5xl font-semibold text-gold tracking-tight group-hover:scale-105 transition-transform duration-300 origin-left" />
                <div className="text-xs opacity-85 mt-2 uppercase tracking-widest font-semibold text-surface">{stat.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SERVICES STACKED CARDS SHOWCASE */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-20 sm:py-32">
        <div className="text-center md:text-left mb-14 sm:mb-18">
          <Reveal direction="down" distance={12}>
            <div className="text-gold text-xs font-bold uppercase tracking-widest mb-3">Our Core Capabilities</div>
          </Reveal>
          <Reveal delay={0.08} direction="up" distance={16}>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-green dark:text-gold max-w-xl">
              Infrastructure built for what comes next
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.12} scale={true} className="w-full">
          <ServicesStackedCards />
        </Reveal>
      </section>

      {/* INTERACTIVE CONSTRUCTION PROCESS TIMELINE */}
      <section className="bg-surface/50 dark:bg-[#101310]/50 border-y border-line dark:border-[#38423A] py-20 sm:py-32 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 mb-14 text-center">
          <Reveal direction="down" distance={12}>
            <div className="text-gold text-xs font-bold uppercase tracking-widest mb-3">Our Handover Process</div>
          </Reveal>
          <Reveal delay={0.08} direction="up" distance={16}>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-green dark:text-gold">
              Precision execution in 4 steps
            </h2>
          </Reveal>
        </div>

        <ProcessTimeline />
      </section>

      {/* FEATURED PROJECTS SHOWCASE */}
      <section className="relative overflow-hidden py-20 sm:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 sm:mb-18 gap-6">
            <div>
              <Reveal direction="down" distance={12}>
                <div className="text-gold text-xs font-bold uppercase tracking-widest mb-3">Recent Work</div>
              </Reveal>
              <Reveal delay={0.08} direction="up" distance={16}>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-green dark:text-gold">
                  Projects on the ground
                </h2>
              </Reveal>
            </div>
            
            <Reveal delay={0.12} direction="left" distance={16}>
              <Link
                href="/projects"
                className="text-green dark:text-gold font-semibold hover:underline inline-flex items-center gap-2 group text-sm"
              >
                <span>View All Projects</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
              </Link>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredProjects.map((item, i) => (
              <Reveal key={item.id} delay={i * 0.12} scale={true}>
                <motion.div whileHover={{ y: -10 }} transition={{ type: 'spring', stiffness: 350, damping: 22 }}>
                  <div
                    className="rounded-xl overflow-hidden border border-line/70 dark:border-[#38423A] bg-surface dark:bg-[#1A1F1B] block hover:shadow-2xl transition-all group duration-300"
                  >
                    <ImageReveal
                      src={item.src}
                      alt={item.title}
                      aspectClassName="aspect-[3/2] h-52"
                      direction="up"
                      delay={i * 0.05}
                      dataCursor="VIEW PROJECT"
                    />
                    
                    <div className="p-7">
                      <div className="text-gold text-[10px] font-bold uppercase tracking-widest mb-2.5">
                        {item.category}
                      </div>
                      <h3 className="font-display text-xl font-semibold text-green dark:text-gold mb-2 group-hover:text-gold transition-colors">{item.title}</h3>
                      <div className="text-muted dark:text-[#9A907E] text-xs flex items-center justify-between border-t border-line/45 dark:border-[#38423A]/65 pt-4 mt-4">
                        <span className="line-clamp-2">{item.description}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <Reveal scale={true} duration={0.9}>
        <section className="bg-green text-white text-center px-4 sm:px-8 py-20 sm:py-28 relative overflow-hidden">
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(ellipse_at_center,#B08D3D_0%,transparent_70%)] pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold mb-5 leading-tight">Have a project in mind?</h2>
            <p className="text-white/85 mb-9 text-lg leading-relaxed">
              Tell us the scope — our team of engineering experts will review structural plans and coordinate timelines.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
              <button
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    window.dispatchEvent(new CustomEvent('open-enquiry-modal'));
                  }
                }}
                className="bg-gold hover:bg-gold/90 text-white shadow-2xl px-9 py-3.5 sm:px-10 sm:py-4 rounded-lg font-semibold text-sm transition-all"
              >
                Send Enquiry
              </button>
            </motion.div>
          </div>
        </section>
      </Reveal>
    </>
  );
}
