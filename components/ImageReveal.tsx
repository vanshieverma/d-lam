'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';

type ImageRevealProps = {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string; // e.g. "aspect-video" or "aspect-[4/3]"
  delay?: number;
  direction?: 'left' | 'right' | 'up' | 'down';
};

export default function ImageReveal({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-video',
  delay = 0,
  direction = 'left',
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Setup clipPath slide curtains
  const getClipPaths = () => {
    switch (direction) {
      case 'left':
        return {
          hidden: 'inset(0% 100% 0% 0%)',
          visible: 'inset(0% 0% 0% 0%)',
        };
      case 'right':
        return {
          hidden: 'inset(0% 0% 0% 100%)',
          visible: 'inset(0% 0% 0% 0%)',
        };
      case 'up':
        return {
          hidden: 'inset(100% 0% 0% 0%)',
          visible: 'inset(0% 0% 0% 0%)',
        };
      case 'down':
        return {
          hidden: 'inset(0% 0% 100% 0%)',
          visible: 'inset(0% 0% 0% 0%)',
        };
    }
  };

  const clip = getClipPaths();

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden rounded-md ${aspectClassName} ${className}`}
    >
      {/* Visual Curtain Overlay */}
      <motion.div
        className="absolute inset-0 z-10 bg-gold"
        initial={{ scaleX: 1, originX: direction === 'left' ? 0 : 1 }}
        whileInView={{ scaleX: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.8, delay, ease: [0.76, 0, 0.24, 1] }}
      />

      {/* Image element with clipPath reveal and scale animation */}
      <motion.div
        className="w-full h-full"
        initial={{ clipPath: clip.hidden }}
        whileInView={{ clipPath: clip.visible }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.9, delay: delay + 0.1, ease: [0.25, 1, 0.5, 1] }}
      >
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          className="w-full h-full object-cover animate-float-slow"
          initial={{ scale: 1.15 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.2, delay: delay + 0.1, ease: [0.25, 1, 0.5, 1] }}
        />
      </motion.div>
    </div>
  );
}
