'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  delay?: number;      // stagger cards/lines by passing index * 0.08 etc.
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'; // direction to slide in from
  distance?: number;    // how far it slides in px
  mode?: 'scroll' | 'load'; // 'scroll' = animates when scrolled into view (default).
                             // 'load' = animates immediately on mount.
  className?: string;
  scale?: boolean;      // if true, subtle scale-in from 0.95
  duration?: number;    // custom animation duration
};

// Single source of truth for the site's "reveal" animation so every
// section/card/text block moves the same way instead of one-off animations.
export default function Reveal({
  children,
  delay = 0,
  direction = 'up',
  distance = 32,
  mode = 'scroll',
  className,
  scale = false,
  duration = 0.8,
}: RevealProps) {
  
  // Calculate initial coordinates based on direction
  const getInitialOffsets = () => {
    switch (direction) {
      case 'up':
        return { y: distance, x: 0 };
      case 'down':
        return { y: -distance, x: 0 };
      case 'left':
        return { y: 0, x: distance };
      case 'right':
        return { y: 0, x: -distance };
      case 'none':
      default:
        return { y: 0, x: 0 };
    }
  };

  const offsets = getInitialOffsets();

  const hidden = {
    opacity: 0,
    ...offsets,
    scale: scale ? 0.95 : 1,
  };

  const shown = {
    opacity: 1,
    y: 0,
    x: 0,
    scale: 1,
  };

  // Premium cubic-bezier transition for smooth springy inertia
  const transition = {
    duration,
    delay,
    ease: [0.16, 1, 0.3, 1] as const, // Custom cubic-bezier for a more professional finish
  };

  if (mode === 'load') {
    return (
      <motion.div className={className} initial={hidden} animate={shown} transition={transition}>
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={hidden}
      whileInView={shown}
      viewport={{ once: true, margin: '-60px' }} // triggers slightly before fully in view, once only
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
