'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [cursorText, setCursorText] = useState<string | null>(null);
  const hoveredRef = useRef(false);
  const cursorTextRef = useRef<string | null>(null);

  // Position motion values
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth trailing spring
  const springConfig = { damping: 35, stiffness: 550, mass: 0.2 };
  const ringX = useSpring(cursorX, springConfig);
  const ringY = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Only enable cursor on non-touch devices with hover support
    const mediaQuery = window.matchMedia('(hover: hover)');
    if (!mediaQuery.matches) return;

    setEnabled(true);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest('[data-cursor]') as HTMLElement | null;
      const text = cursorTarget ? cursorTarget.getAttribute('data-cursor') : null;

      const isLink = target.tagName === 'A' || target.closest('a');
      const isButton = target.tagName === 'BUTTON' || target.closest('button');
      const isInteractive = target.classList.contains('cursor-pointer') || target.closest('[role="button"]');

      const shouldHover = !!(isLink || isButton || isInteractive || text);

      if (shouldHover !== hoveredRef.current) {
        hoveredRef.current = shouldHover;
        setHovered(shouldHover);
      }

      if (text !== cursorTextRef.current) {
        cursorTextRef.current = text;
        setCursorText(text);
      }
    };

    window.addEventListener('mousemove', moveCursor, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    document.body.style.cursor = 'none';

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      document.body.style.cursor = 'auto';
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <>
      {/* Inner Center Dot */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full bg-gold shadow-[0_0_8px_rgba(176,141,61,0.9)]"
        style={{
          x: cursorX,
          y: cursorY,
          left: -4,
          top: -4,
        }}
      />

      {/* Outer Cursor Badge / Ring with Flex Centering */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9998] flex items-center justify-center rounded-full border border-gold/80 bg-green/90 dark:bg-[#1A1F1B]/95 text-gold shadow-lg backdrop-blur-sm -translate-x-1/2 -translate-y-1/2"
        style={{
          x: ringX,
          y: ringY,
        }}
        animate={{
          width: cursorText ? 'auto' : hovered ? 36 : 24,
          height: cursorText ? 26 : hovered ? 36 : 24,
          paddingLeft: cursorText ? 10 : 0,
          paddingRight: cursorText ? 10 : 0,
          borderColor: hovered || cursorText ? '#B08D3D' : 'rgba(176, 141, 61, 0.4)',
          backgroundColor: cursorText
            ? '#1F3D2C'
            : hovered
            ? 'rgba(176, 141, 61, 0.15)'
            : 'rgba(176, 141, 61, 0.02)',
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      >
        <AnimatePresence mode="wait">
          {cursorText && (
            <motion.span
              key={cursorText}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.15 }}
              className="text-[9px] font-extrabold tracking-wider text-gold uppercase whitespace-nowrap leading-none select-none flex items-center justify-center"
            >
              {cursorText}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
