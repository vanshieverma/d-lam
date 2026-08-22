'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Home as HomeIcon, Building, Building2, Store, ArrowRight } from 'lucide-react';
import { services } from '@/data/services';
import SpotlightCard from './SpotlightCard';

const getServiceIcon = (slug: string) => {
  const iconClass = "w-8 h-8 text-gold transition-transform duration-300";
  switch (slug) {
    case 'custom-home-building':
      return <HomeIcon className={iconClass} />;
    case 'residential-sales':
      return <Building className={iconClass} />;
    case 'commercial-offices':
      return <Building2 className={iconClass} />;
    case 'retail-shops':
      return <Store className={iconClass} />;
    default:
      return <Building className={iconClass} />;
  }
};

export default function ServicesStackedCards() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = services.length;

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  // Determine offsets for 3D stack appearance
  const getCardStyles = (index: number) => {
    const position = (index - activeIndex + total) % total;
    
    // We only visually stack the top 3 cards, others are hidden/collapsed
    if (position > 2) {
      return {
        y: 40,
        scale: 0.85,
        opacity: 0,
        zIndex: 0,
        pointerEvents: 'none' as const,
      };
    }

    return {
      y: position * 18,        // offset down
      scale: 1 - position * 0.05, // scale down
      opacity: 1 - position * 0.35, // fade out
      zIndex: total - position,
      pointerEvents: position === 0 ? ('auto' as const) : ('none' as const),
    };
  };

  const currentService = services[activeIndex];

  return (
    <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-12 items-center min-h-[460px]">
      {/* Left Column: Details & Nav Controls */}
      <div className="flex flex-col justify-between h-full space-y-8">
        <div className="space-y-5">
          {/* Index indicator */}
          <div className="text-gold font-display font-bold text-sm tracking-widest uppercase flex items-center gap-3">
            <span>Capability {activeIndex + 1} / {total}</span>
            <span className="h-[1px] w-12 bg-gold/50" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentService.slug}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="space-y-4"
            >
              <h3 className="font-display text-3xl md:text-4xl font-semibold text-green dark:text-gold leading-tight">
                {currentService.title}
              </h3>
              <p className="text-muted dark:text-[#B9C1BA] text-lg leading-relaxed max-w-lg">
                {currentService.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center gap-6 pt-4">
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              className="w-11 h-11 rounded-full border border-line dark:border-[#38423A] bg-surface dark:bg-[#1C1A16]/50 text-green dark:text-gold flex items-center justify-center hover:bg-green hover:text-white dark:hover:bg-gold dark:hover:text-ink active:scale-95 transition-all shadow-sm"
              aria-label="Previous service"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNext}
              className="w-11 h-11 rounded-full border border-line dark:border-[#38423A] bg-surface dark:bg-[#1C1A16]/50 text-green dark:text-gold flex items-center justify-center hover:bg-green hover:text-white dark:hover:bg-gold dark:hover:text-ink active:scale-95 transition-all shadow-sm"
              aria-label="Next service"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Dots Pagination */}
          <div className="flex gap-2">
            {services.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === activeIndex ? 'w-6 bg-gold' : 'w-2 bg-line dark:bg-[#38423A]'
                }`}
                aria-label={`Go to service ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Stacked Interactive Cards */}
      <div className="relative h-[380px] w-full flex items-center justify-center select-none">
        {/* Soft Background Radial Aura for 3D Depth */}
        <div className="absolute w-[280px] h-[280px] rounded-full bg-gradient-to-br from-gold/10 to-green/5 blur-3xl pointer-events-none" />

        <div className="relative w-full max-w-[340px] h-[300px]">
          {services.map((service, index) => {
            const isTop = (index - activeIndex + total) % total === 0;
            const style = getCardStyles(index);

            return (
              <motion.div
                key={service.slug}
                className="absolute w-full h-full cursor-grab active:cursor-grabbing origin-bottom"
                style={{
                  zIndex: style.zIndex,
                  pointerEvents: style.pointerEvents,
                }}
                animate={{
                  y: style.y,
                  scale: style.scale,
                  opacity: style.opacity,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 24,
                }}
                drag={isTop ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.7}
                onDragEnd={(_, info) => {
                  if (info.offset.x > 120) {
                    handlePrev();
                  } else if (info.offset.x < -120) {
                    handleNext();
                  }
                }}
              >
                <SpotlightCard className={`w-full h-full border border-line/65 dark:border-[#38423A]/80 shadow-xl flex flex-col justify-between p-8 bg-surface/90 dark:bg-[#1A1F1B]/95 backdrop-blur-md transition-shadow hover:shadow-2xl ${
                  isTop ? 'ring-1 ring-gold/20' : ''
                }`}>
                  <div>
                    {/* Icon Container */}
                    <div className="w-14 h-14 rounded-full bg-gold/10 dark:bg-gold/5 flex items-center justify-center mb-6 text-gold">
                      {getServiceIcon(service.slug)}
                    </div>

                    <h4 className="font-display text-2xl font-semibold text-green dark:text-gold mb-3">
                      {service.title}
                    </h4>
                  </div>

                  {/* Swipe Help Indicator on top card */}
                  {isTop && (
                    <div className="flex items-center gap-2 text-xs text-muted dark:text-[#9A907E] font-medium tracking-wide animate-pulse">
                      <span>Swipe to explore</span>
                      <ArrowRight size={12} className="mt-0.5" />
                    </div>
                  )}
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
