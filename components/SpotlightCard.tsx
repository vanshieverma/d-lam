'use client';

import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';
import { MouseEvent, useRef } from 'react';

type SpotlightCardProps = {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  dataCursor?: string;
};

export default function SpotlightCard({
  children,
  className = '',
  glowColor = 'rgba(229, 193, 88, 0.24)',
  dataCursor,
}: SpotlightCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const boundsRef = useRef<{ left: number; top: number } | null>(null);

  function handleMouseEnter(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    boundsRef.current = {
      left: rect.left + window.scrollX,
      top: rect.top + window.scrollY,
    };
  }

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!boundsRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      boundsRef.current = {
        left: rect.left + window.scrollX,
        top: rect.top + window.scrollY,
      };
    }
    mouseX.set(e.pageX - boundsRef.current.left);
    mouseY.set(e.pageY - boundsRef.current.top);
  }

  function handleMouseLeave() {
    boundsRef.current = null;
  }

  return (
    <motion.div
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor={dataCursor}
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={`group relative overflow-hidden rounded-lg border border-line/80 dark:border-[#38423A] dark:hover:border-gold/60 bg-surface dark:bg-[#1A1F1B] p-7 transition-all duration-300 hover:shadow-2xl hover:shadow-gold/10 ${className}`}
    >
      {/* Dynamic Cursor Spotlight Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-lg opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              ${glowColor},
              transparent 80%
            )
          `,
        }}
      />

      {/* Shimmering Border Highlight */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-lg opacity-0 transition duration-500 group-hover:opacity-100 z-0 border border-gold/40 shadow-[0_0_15px_rgba(176,141,61,0.2)]"
      />
      
      {/* Content wrapper */}
      <div className="relative z-10 h-full w-full">
        {children}
      </div>
    </motion.div>
  );
}
