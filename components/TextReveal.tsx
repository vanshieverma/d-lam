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

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.07,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: {
      y: '110%',
      opacity: 0,
      rotateX: -30,
      transition: { ease: [0.455, 0.03, 0.515, 0.955], duration: 0.5 },
    },
    visible: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: { ease: [0.16, 1, 0.3, 1], duration: 0.75 },
    },
  };

  return (
    <motion.span
      className={`inline-block ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate={mode === 'load' ? 'visible' : undefined}
      whileInView={mode === 'scroll' ? 'visible' : undefined}
      viewport={mode === 'scroll' ? { once: true, amount: 0.05 } : undefined}
    >
      {words.map((word, index) => (
        <span key={index} className="inline-block overflow-hidden mr-[0.25em] pb-[0.08em] perspective-1000">
          <motion.span className="inline-block origin-bottom" variants={wordVariants}>
            {word === '' ? '\u00A0' : word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
