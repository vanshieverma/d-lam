'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioGallery, ongoingMedia } from '@/data/projects';
import Reveal from '@/components/Reveal';
import ImageReveal from '@/components/ImageReveal';
import SpotlightCard from '@/components/SpotlightCard';
import { Play } from 'lucide-react';

const categories = ['All', 'Residential', 'Office', 'Retail'];

function VideoPlayer({ src, title }: { src: string; title: string }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-full bg-[#1A1F1B] flex flex-col items-center justify-center p-6 text-center text-muted">
        <Play className="w-8 h-8 text-gold/60 mb-2" />
        <span className="text-xs font-medium text-gold">Ongoing Construction Recording</span>
        <span className="text-[10px] text-muted opacity-75 mt-1">{title}</span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full group/vid">
      <video
        className="w-full h-full object-cover opacity-90 group-hover/vid:opacity-100 transition-opacity group-hover/vid:scale-105 duration-700 pointer-events-none"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onError={() => setHasError(true)}
      >
        <source src={src} type={src.endsWith('.MOV') ? 'video/quicktime' : 'video/mp4'} />
      </video>
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredGallery = activeCategory === 'All'
    ? portfolioGallery
    : portfolioGallery.filter((item) => item.category === activeCategory);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-20 min-h-[75vh]">
      {/* Title */}
      <div className="mb-8 sm:mb-12">
        <Reveal direction="down" distance={12}>
          <div className="text-gold text-xs font-bold uppercase tracking-widest mb-3">Portfolio</div>
        </Reveal>
        <Reveal delay={0.05} direction="up" distance={16}>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-green dark:text-gold">
            Completed Projects Gallery
          </h1>
        </Reveal>
      </div>

      {/* Filter Buttons with Animated Floating Pill layoutId */}
      <Reveal delay={0.12} direction="up" distance={16} className="mb-12">
        <div className="flex flex-wrap gap-3 bg-surface/60 dark:bg-[#1A1F1B]/60 p-2 rounded-full border border-line/60 dark:border-[#38423A] w-fit">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-colors duration-200 z-10 ${
                  isActive
                    ? 'text-white dark:text-ink font-bold'
                    : 'text-muted dark:text-[#9A907E] hover:text-green dark:hover:text-gold'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeCategoryPill"
                    className="absolute inset-0 bg-green dark:bg-gold rounded-full z-[-1] shadow-md"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span>{cat}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Main Gallery Grid with Spring Layout Transitions */}
      <motion.div layout className="grid md:grid-cols-3 gap-8 mb-32">
        <AnimatePresence mode="popLayout">
          {filteredGallery.map((item, i) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8 }}
            >
              <SpotlightCard className="h-full border border-line/70 dark:border-[#38423A] bg-surface dark:bg-[#1A1F1B] !p-0 overflow-hidden shadow-md hover:shadow-2xl">
                <div className="relative overflow-hidden h-60">
                  <ImageReveal
                    src={item.src}
                    alt={item.title}
                    aspectClassName="aspect-auto h-60"
                    direction="left"
                    delay={i * 0.04}
                    dataCursor="VIEW"
                  />
                </div>
                <div className="p-7">
                  <div className="text-gold text-[10px] font-bold uppercase tracking-widest mb-2.5">
                    {item.category}
                  </div>
                  <h2 className="font-display text-xl font-semibold text-green dark:text-gold mb-2">
                    {item.title}
                  </h2>
                  <p className="text-muted dark:text-[#9A907E] text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Ongoing / Live Site Operations */}
      <div className="border-t border-line/80 dark:border-[#38423A] pt-20 pb-10">
        <Reveal direction="down" distance={12} className="mb-14 text-center md:text-left">
          <div className="text-gold text-xs font-bold uppercase tracking-widest mb-2">On the ground</div>
          <h2 className="font-display text-3xl font-semibold text-green dark:text-gold">Live Construction Sites</h2>
          <p className="text-muted dark:text-[#9A907E] text-sm mt-1">Raw footage and active ongoing engineering operations</p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ongoingMedia.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.08} direction="up" distance={20}>
              <SpotlightCard className="!p-0 h-full flex flex-col overflow-hidden border border-line/70 dark:border-[#38423A]">
                <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
                  {item.type === 'video' ? (
                    <VideoPlayer src={item.src} title={item.title} />
                  ) : (
                    <img 
                      src={item.src} 
                      alt={item.title}
                      className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity hover:scale-110 duration-700"
                      loading="lazy"
                    />
                  )}
                  {/* Live Site Badge */}
                  <div className="absolute top-3 right-3 z-20 bg-red-600/90 text-white text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 rounded backdrop-blur shadow-md flex items-center gap-1.5 pointer-events-none">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    Live Site
                  </div>
                </div>
                <div className="p-6 flex-grow">
                  <h3 className="font-display text-lg font-semibold text-green dark:text-gold mb-2">{item.title}</h3>
                  <p className="text-muted dark:text-[#9A907E] text-sm leading-relaxed">{item.description}</p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
