'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioGallery, ongoingMedia } from '@/data/projects';
import Reveal from '@/components/Reveal';
import ImageReveal from '@/components/ImageReveal';

const categories = ['All', 'Residential', 'Office', 'Retail'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  // Filter logic for main gallery
  const filteredGallery = activeCategory === 'All'
    ? portfolioGallery
    : portfolioGallery.filter((item) => item.category === activeCategory);

  return (
    <main className="max-w-6xl mx-auto px-8 py-20 min-h-[75vh]">
      {/* Title */}
      <div className="mb-10">
        <Reveal direction="down" distance={12}>
          <div className="text-gold text-xs font-semibold uppercase tracking-widest mb-3">Portfolio</div>
        </Reveal>
        <Reveal delay={0.05} direction="up" distance={16}>
          <h1 className="font-display text-4xl font-semibold text-green">
            Completed Projects Gallery
          </h1>
        </Reveal>
      </div>

      {/* Filter Buttons */}
      <Reveal delay={0.12} direction="up" distance={16} className="mb-10">
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-200 border ${
                activeCategory === cat
                  ? 'bg-green dark:bg-gold border-green dark:border-gold text-white shadow-md'
                  : 'bg-surface dark:bg-[#1C1A16] border-line dark:border-[#2D2A24] text-muted dark:text-[#9A907E] hover:text-green dark:hover:text-gold hover:border-green dark:hover:border-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </Reveal>

      {/* Main Gallery Grid */}
      <motion.div layout className="grid md:grid-cols-3 gap-8 mb-32">
        <AnimatePresence mode="popLayout">
          {filteredGallery.map((item, i) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl overflow-hidden border border-line dark:border-[#2D2A24] bg-surface dark:bg-[#1C1A16] shadow-sm hover:shadow-xl transition-shadow"
            >
              <div className="relative overflow-hidden h-60">
                <ImageReveal
                  src={item.src}
                  alt={item.title}
                  aspectClassName="aspect-auto h-60"
                  direction="left"
                  delay={i * 0.04}
                />
              </div>
              <div className="p-6">
                <div className="text-gold text-[10px] font-bold uppercase tracking-widest mb-2">
                  {item.category}
                </div>
                <h2 className="font-display text-xl font-semibold text-green mb-2">
                  {item.title}
                </h2>
                <p className="text-muted text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Ongoing / On Site Section */}
      <div className="border-t border-line/80 pt-20 pb-10">
        <Reveal direction="down" distance={12} className="mb-14 text-center md:text-left">
          <h2 className="font-display text-3xl font-semibold text-green">View on Site</h2>
          <p className="text-muted text-sm mt-1">Raw footage and active ongoing construction operations</p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ongoingMedia.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.1} direction="up" distance={20}>
              <div className="rounded-xl overflow-hidden border border-line dark:border-[#2D2A24] bg-bg dark:bg-[#101310] shadow-sm h-full flex flex-col">
                <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
                  {item.type === 'video' ? (
                    <video 
                      src={item.src} 
                      className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity"
                      autoPlay 
                      loop 
                      muted 
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <img 
                      src={item.src} 
                      alt={item.title}
                      className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity hover:scale-105 duration-500"
                      loading="lazy"
                    />
                  )}
                  {/* Floating Badge */}
                  <div className="absolute top-3 right-3 bg-red-600/90 text-white text-[9px] font-bold tracking-widest uppercase px-2 py-1 rounded backdrop-blur">
                    Live Site
                  </div>
                </div>
                <div className="p-5 flex-grow">
                  <h3 className="font-display text-lg font-semibold text-green dark:text-gold mb-1.5">{item.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
