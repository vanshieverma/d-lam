'use client';

import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';
import { MouseEvent, useRef } from 'react';

type SpotlightCardProps = {
  children: React.ReactNode;
  className?: string;
  glowColor?: string; // e.g. "rgba(176, 141, 61, 0.15)"
};

export default function SpotlightCard({
  children,
  className = '',
  glowColor = 'rgba(176, 141, 61, 0.12)',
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
    <div
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden rounded-md border border-line/80 dark:border-[#38423A] bg-surface dark:bg-[#1A1F1B] p-7 transition-shadow duration-300 hover:shadow-xl ${className}`}
    >
      {/* Dynamic Cursor Light Spotlight */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-md opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              350px circle at ${mouseX}px ${mouseY}px,
              ${glowColor},
              transparent 80%
            )
          `,
        }}
      />
      
      {/* Content wrapper relative to stack above background glow */}
      <div className="relative z-10 h-full w-full">
        {children}
      </div>
    </div>
  );
}
