'use client';

import { motion } from 'framer-motion';

type TextRevealProps = {
  text: string;
  className?: string;
  delay?: number;
  mode?: 'scroll' | 'load';
};

export default function TextReveal({ text, className = '', delay = 0, mode = 'scroll' }: TextRevealProps) {
  const words = text.split(' ');

  // Framer Motion variants
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: {
      y: '100%',
      transition: { ease: [0.455, 0.03, 0.515, 0.955], duration: 0.55 },
    },
    visible: {
      y: 0,
      transition: { ease: [0.16, 1, 0.3, 1], duration: 0.75 },
    },
  };

  const content = (
    <motion.span
      className={`inline-block ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate={mode === 'load' ? 'visible' : undefined}
      whileInView={mode === 'scroll' ? 'visible' : undefined}
      viewport={mode === 'scroll' ? { once: true, margin: '-40px' } : undefined}
    >
      {words.map((word, index) => (
        <span key={index} className="inline-block overflow-hidden mr-[0.25em] pb-[0.05em]">
          <motion.span className="inline-block" variants={wordVariants}>
            {word === '' ? '\u00A0' : word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );

  return content;
}
