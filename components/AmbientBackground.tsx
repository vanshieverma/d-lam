'use client';

import { motion } from 'framer-motion';

export default function AmbientBackground({ className = "absolute inset-0" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none z-0 overflow-hidden transition-colors duration-700 ${className}`}
    >
      {/* Fine blueprint grid */}
      <div className="absolute inset-0 ambient-grid opacity-[0.38] dark:opacity-[0.22]" />

      {/* Slowly drifting construction-light orbs */}
      <motion.div
        className="absolute -left-[12%] top-[12%] h-[34vw] w-[34vw] rounded-full bg-gold/10 blur-3xl dark:bg-gold/8"
        animate={{ x: [0, 70, -25, 0], y: [0, 35, -20, 0], scale: [1, 1.08, 0.96, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-[10%] top-[42%] h-[38vw] w-[38vw] rounded-full bg-green/10 blur-3xl dark:bg-[#6FAF86]/10"
        animate={{ x: [0, -55, 25, 0], y: [0, -40, 30, 0], scale: [1, 0.94, 1.06, 1] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      {/* Moving technical sweep */}
      <motion.div
        className="absolute -left-1/4 top-1/3 h-px w-[150%] bg-gradient-to-r from-transparent via-gold/20 to-transparent dark:via-gold/25"
        animate={{ x: ['-8%', '8%', '-8%'], opacity: [0.2, 0.65, 0.2] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Small floating markers */}
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.span
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full bg-gold/30 dark:bg-[#9FC7AA]/35"
          style={{
            left: `${14 + i * 19}%`,
            top: `${22 + ((i * 17) % 55)}%`,
          }}
          animate={{ y: [0, -18, 0], opacity: [0.2, 0.75, 0.2] }}
          transition={{ duration: 4 + i * 0.7, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 }}
        />
      ))}

      <div className="absolute inset-0 ambient-vignette" />
    </div>
  );
}
