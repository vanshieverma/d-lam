'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
  mode?: 'scroll' | 'load';
  className?: string;
  scale?: boolean;
  duration?: number;
};

export default function Reveal({
  children,
  delay = 0,
  direction = 'up',
  distance = 24,
  mode = 'scroll',
  className,
  scale = false,
  duration = 0.7,
}: RevealProps) {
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
    scale: scale ? 0.96 : 1,
  };

  const shown = {
    opacity: 1,
    y: 0,
    x: 0,
    scale: 1,
  };

  const transition = {
    duration,
    delay,
    ease: [0.16, 1, 0.3, 1] as const,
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
      viewport={{ once: true, amount: 0.05 }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
