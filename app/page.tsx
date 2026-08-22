'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Home as HomeIcon, Building, Building2, Store, ArrowUpRight, ChevronDown } from 'lucide-react';
import { company, stats } from '@/data/company';
import { services } from '@/data/services';
import { projects } from '@/data/projects';
import Reveal from '@/components/Reveal';
import ImageReveal from '@/components/ImageReveal';
import TextReveal from '@/components/TextReveal';
import SpotlightCard from '@/components/SpotlightCard';
import AnimatedStat from '@/components/AnimatedStat';
import AmbientBackground from '@/components/AmbientBackground';

// Lucide Icon mapper for services
const getServiceIcon = (slug: string) => {
  switch (slug) {
    case 'custom-home-building':
      return <HomeIcon className="w-6 h-6 text-gold group-hover:scale-110 group-hover:rotate-6 transition-all duration-300" />;
    case 'residential-sales':
      return <Building className="w-6 h-6 text-gold group-hover:scale-110 group-hover:rotate-6 transition-all duration-300" />;
    case 'commercial-offices':
      return <Building2 className="w-6 h-6 text-gold group-hover:scale-110 group-hover:rotate-6 transition-all duration-300" />;
    case 'retail-shops':
      return <Store className="w-6 h-6 text-gold group-hover:scale-110 group-hover:rotate-6 transition-all duration-300" />;
    default:
      return <Building className="w-6 h-6 text-gold" />;
  }
};

export default function Home() {
  const featuredProjects = projects.slice(0, 3);

  const tiltBoundsRef = useRef<{ left: number; top: number; width: number; height: number } | null>(null);

  // 3D Parallax Tilt coordinates
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useTransform(tiltY, [-300, 300], [8, -8]);
  const rotateY = useTransform(tiltX, [-300, 300], [-8, 8]);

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
      {/* HERO — animates in on load (mode="load"), staggered line by line */}
      <section className="bg-surface dark:bg-[#1A1F1B] border-y border-line dark:border-[#38423A] overflow-hidden relative min-h-[85vh] flex items-center">
        <AmbientBackground />
        {/* Soft Background Aura */}
        <div className="absolute top-1/4 right-1/4 w-[40vw] h-[40vw] rounded-full bg-gradient-to-br from-gold/5 to-green/5 blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-8 py-16 grid md:grid-cols-[1.15fr_0.85fr] gap-14 items-center relative z-10 w-full">
          <div>
            <Reveal mode="load" delay={0.1} direction="down" distance={16}>
              <div className="text-gold text-sm font-semibold uppercase tracking-wider mb-5 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                Est. {company.foundedYear} · {company.city}
              </div>
            </Reveal>
            
            <h1 className="font-display text-5xl font-semibold leading-tight text-green dark:text-gold mb-6">
              <TextReveal text={company.tagline} mode="load" delay={0.25} />
            </h1>
            
            <Reveal mode="load" delay={0.5} distance={16}>
              <p className="text-muted text-lg mb-9 max-w-md">
                D Lam Infra constructs premium custom-designed houses, turnkey builder floors, corporate offices, and retail market shops across Punjab.
              </p>
            </Reveal>
            
            <Reveal mode="load" delay={0.65} direction="up" distance={20}>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/projects"
                  className="bg-green text-white px-7 py-3.5 rounded font-semibold text-sm hover:bg-green-dark hover:-translate-y-0.5 shadow-md active:translate-y-0 transition-all flex items-center gap-1.5"
                >
                  Our Projects
                  <ArrowUpRight size={16} />
                </Link>
                <Link
                  href="/about"
                  className="border border-green text-green px-7 py-3.5 rounded font-semibold text-sm hover:bg-green hover:text-white hover:-translate-y-0.5 active:translate-y-0 transition-all"
                >
                  About Us
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Hero graphic: scales/fades in on load, then gently tilts on cursor hover */}
          <Reveal mode="load" delay={0.3} scale={true} duration={1.1} className="w-full">
            <motion.div
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative aspect-[1/1.05] rounded-lg cursor-pointer transition-shadow hover:shadow-2xl"
            >
              {/* Overlay Golden Board */}
              <div className="absolute inset-0 border border-gold/15 rounded-lg z-0 pointer-events-none translate-x-3 translate-y-3" />
              
              <ImageReveal
                src="/images/hero_residential.jpg"
                alt="Modern luxury house construction by D Lam Infra"
                aspectClassName="aspect-[1/1.05]"
                direction="left"
              />

              {/* Float Badge */}
              <motion.div
                className="absolute bottom-5 left-5 z-20 bg-surface/90 dark:bg-[#1A1F1B]/90 backdrop-blur-md px-4 py-3 rounded border border-line dark:border-[#38423A] shadow-lg"
                style={{ translateZ: 30 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-[10px] text-muted dark:text-[#9A907E] uppercase font-bold tracking-wider">Active Portfolio</div>
                <div className="text-sm font-semibold text-green dark:text-gold font-display">{company.legalName}</div>
              </motion.div>
            </motion.div>
          </Reveal>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:block">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-1 text-muted text-xs cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
            onClick={() => window.scrollTo({ top: window.innerHeight * 0.9, behavior: 'smooth' })}
          >
            <span>Scroll Down</span>
            <ChevronDown size={14} />
          </motion.div>
        </div>
      </section>

      {/* STATS — numbers count up as the bar scrolls into view */}
      <section className="bg-green text-white relative overflow-hidden">
        {/* Abstract lines on stats section */}
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#EDE6D6_1px,transparent_1px),linear-gradient(to_bottom,#EDE6D6_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        
        <div className="max-w-6xl mx-auto px-8 py-14 grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1} direction="up" distance={20}>
              <div className="flex flex-col items-center text-center md:items-start md:text-left border-l border-white/10 pl-4 first:border-l-0">
                <AnimatedStat value={stat.value} className="font-display text-4xl font-semibold text-gold tracking-tight" />
                <div className="text-xs opacity-80 mt-2 uppercase tracking-widest font-semibold">{stat.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SERVICES — cards stagger in on scroll, with dynamic Spotlight Card mouse highlights */}
      <section className="max-w-6xl mx-auto px-8 py-28">
        <div className="text-center md:text-left mb-16">
          <Reveal direction="down" distance={12}>
            <div className="text-gold text-xs font-semibold uppercase tracking-widest mb-3">Our Core Capabilities</div>
          </Reveal>
          <Reveal delay={0.08} direction="up" distance={16}>
            <h2 className="font-display text-4xl font-semibold text-green max-w-lg">
              Infrastructure built for what comes next
            </h2>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.08} scale={true} className="h-full">
              <SpotlightCard className="h-full group cursor-pointer border border-line/60 hover:border-gold/30">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mb-6 text-gold group-hover:bg-gold group-hover:text-white transition-colors duration-300">
                  {getServiceIcon(service.slug)}
                </div>
                <h3 className="font-display text-xl font-semibold text-green mb-3 transition-colors group-hover:text-gold">{service.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{service.description}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURED PROJECTS — image zooms on hover, card lifts */}
      <section className="bg-surface dark:bg-[#1A1F1B] border-y border-line dark:border-[#38423A] relative overflow-hidden">
        <AmbientBackground />
        <div className="max-w-6xl mx-auto px-8 py-28 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <Reveal direction="down" distance={12}>
                <div className="text-gold text-xs font-semibold uppercase tracking-widest mb-3">Recent Work</div>
              </Reveal>
              <Reveal delay={0.08} direction="up" distance={16}>
                <h2 className="font-display text-4xl font-semibold text-green">
                  Projects on the ground
                </h2>
              </Reveal>
            </div>
            
            <Reveal delay={0.12} direction="left" distance={16}>
              <Link
                href="/projects"
                className="text-green font-semibold hover:text-gold transition-colors inline-flex items-center gap-1.5 group text-sm"
              >
                <span>View All Projects</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredProjects.map((project, i) => (
              <Reveal key={project.slug} delay={i * 0.12} scale={true}>
                <motion.div whileHover={{ y: -8 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="rounded-lg overflow-hidden border border-line dark:border-[#38423A] bg-bg dark:bg-[#101310] block hover:shadow-2xl transition-all group duration-300"
                  >
                    <ImageReveal
                      src={project.photos[0]}
                      alt={project.name}
                      aspectClassName="aspect-[3/2] h-48"
                      direction="up"
                      delay={i * 0.05}
                    />
                    
                    <div className="p-7">
                      <div className="text-gold text-[10px] font-bold uppercase tracking-widest mb-2.5">
                        {project.category}
                      </div>
                      <h3 className="font-display text-xl font-semibold text-green dark:text-gold mb-2 group-hover:text-gold transition-colors">{project.name}</h3>
                      <div className="text-muted dark:text-[#9A907E] text-xs flex items-center justify-between border-t border-line/45 dark:border-[#38423A]/65 pt-4 mt-4">
                        <span>{project.location}</span>
                        <span className="font-semibold text-gold">{project.year}</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <Reveal scale={true} duration={0.9}>
        <section className="bg-green text-white text-center px-8 py-28 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,#B08D3D_0%,transparent_70%)] pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="font-display text-4xl font-semibold mb-5">Have a project in mind?</h2>
            <p className="text-white/80 mb-9 text-lg leading-relaxed">
              Tell us the scope — our team of engineering experts will review and coordinate timelines.
            </p>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="inline-block">
              <button
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    window.dispatchEvent(new CustomEvent('open-quote-modal'));
                  }
                }}
                className="bg-gold hover:bg-gold/90 text-white shadow-lg px-9 py-4 rounded font-semibold text-sm transition-all"
              >
                Request a Quote
              </button>
            </motion.div>
          </div>
        </section>
      </Reveal>
    </>
  );
}

