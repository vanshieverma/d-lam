'use client';

import { motion } from 'framer-motion';

type ImageRevealProps = {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  delay?: number;
  direction?: 'left' | 'right' | 'up' | 'down';
  dataCursor?: string;
};

export default function ImageReveal({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-video',
  delay = 0,
  direction = 'left',
  dataCursor = 'VIEW',
}: ImageRevealProps) {
  return (
    <div
      data-cursor={dataCursor}
      className={`relative overflow-hidden rounded-lg group ${aspectClassName} ${className}`}
    >
      {/* Visual Curtain Overlay */}
      <motion.div
        className="absolute inset-0 z-10 bg-gold"
        initial={{ scaleX: 1, originX: direction === 'left' ? 0 : 1 }}
        whileInView={{ scaleX: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.7, delay, ease: [0.76, 0, 0.24, 1] }}
      />

      {/* Image element with smooth scale & opacity entrance */}
      <motion.div
        className="w-full h-full overflow-hidden"
        initial={{ opacity: 0, scale: 1.12 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.8, delay: delay + 0.05, ease: [0.25, 1, 0.5, 1] }}
      >
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </motion.div>
    </div>
  );
}
