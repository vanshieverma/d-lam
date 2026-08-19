'use client';

import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';
import { MouseEvent } from 'react';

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

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden rounded-md border border-line dark:border-[#2D2A24] bg-surface dark:bg-[#1C1A16] p-7 transition-shadow duration-300 hover:shadow-xl ${className}`}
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
