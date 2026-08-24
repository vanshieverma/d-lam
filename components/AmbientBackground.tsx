'use client';

import { motion } from 'framer-motion';

export default function AmbientBackground({ className = "absolute inset-0" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none z-0 overflow-hidden transition-colors duration-700 ${className}`}
    >
      {/* Fine technical architectural blueprint grid */}
      {/* <div className="absolute inset-0 ambient-grid opacity-[0.35] dark:opacity-[0.25]" /> */}

      {/* Dynamic Moving Gradient Mesh Orbs */}
      <motion.div
        className="absolute -left-[10%] top-[8%] h-[42vw] w-[42vw] rounded-full bg-gradient-to-br from-gold/15 to-transparent blur-3xl dark:from-gold/20"
        animate={{
          x: [0, 80, -30, 0],
          y: [0, 40, -30, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      
      <motion.div
        className="absolute -right-[8%] top-[35%] h-[45vw] w-[45vw] rounded-full bg-gradient-to-bl from-green/15 to-transparent blur-3xl dark:from-[#3D7855]/25"
        animate={{
          x: [0, -70, 35, 0],
          y: [0, -50, 40, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      <motion.div
        className="absolute left-[20%] bottom-[10%] h-[35vw] w-[35vw] rounded-full bg-gradient-to-tr from-gold/10 via-green/10 to-transparent blur-3xl dark:from-gold/15"
        animate={{
          x: [0, 50, -40, 0],
          y: [0, -30, 30, 0],
          scale: [0.95, 1.1, 1, 0.95],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
      />

      {/* Floating Construction Particle Dots */}
      {[...Array(8)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-gold/40 dark:bg-gold/50 shadow-[0_0_8px_rgba(176,141,61,0.6)]"
          style={{
            width: `${Math.floor(4 + (i % 3) * 2)}px`,
            height: `${Math.floor(4 + (i % 3) * 2)}px`,
            left: `${10 + i * 11}%`,
            top: `${15 + ((i * 23) % 70)}%`,
          }}
          animate={{
            y: [0, -35, 0],
            x: [0, (i % 2 === 0 ? 15 : -15), 0],
            opacity: [0.2, 0.85, 0.2],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 5 + i * 0.8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.5,
          }}
        />
      ))}

      {/* Moving Laser Technical Sweeps */}
      <motion.div
        className="absolute -left-1/4 top-1/4 h-px w-[150%] bg-gradient-to-r from-transparent via-gold/30 to-transparent dark:via-gold/40"
        animate={{ x: ['-10%', '10%', '-10%'], opacity: [0.15, 0.6, 0.15] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -left-1/4 top-3/4 h-px w-[150%] bg-gradient-to-r from-transparent via-green/25 to-transparent dark:via-green/35"
        animate={{ x: ['10%', '-10%', '10%'], opacity: [0.1, 0.5, 0.1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
      />

      <div className="absolute inset-0 ambient-vignette" />
    </div>
  );
}
