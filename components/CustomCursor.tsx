'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const hoveredRef = useRef(false);

  // Position motion values
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth trail for outer circle - optimized config for a much lighter/snappier feel
  const springConfig = { damping: 45, stiffness: 650, mass: 0.2 };
  const ringX = useSpring(cursorX, springConfig);
  const ringY = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Only enable cursor on devices that support hover (non-touch)
    const mediaQuery = window.matchMedia('(hover: hover)');
    if (!mediaQuery.matches) return;

    setEnabled(true);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      // Find if cursor is hovering over an interactive element
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isLink = target.tagName === 'A' || target.closest('a');
      const isButton = target.tagName === 'BUTTON' || target.closest('button');
      const isInteractive = target.classList.contains('cursor-pointer') || target.closest('[role="button"]');

      const shouldHover = !!(isLink || isButton || isInteractive);
      // Only trigger React state updates when the hover state actually changes
      if (shouldHover !== hoveredRef.current) {
        hoveredRef.current = shouldHover;
        setHovered(shouldHover);
      }
    };

    window.addEventListener('mousemove', moveCursor, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    // Hide original cursor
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
      {/* Inner Dot */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-50 h-2 w-2 rounded-full bg-green"
        style={{
          x: cursorX,
          y: cursorY,
          left: -4,
          top: -4,
        }}
      />
      {/* Trailing Ring - animated using scale instead of width/height to avoid layout reflows */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-50 rounded-full border border-gold"
        style={{
          x: ringX,
          y: ringY,
          width: 24,
          height: 24,
          left: -12,
          top: -12,
        }}
        animate={{
          scale: hovered ? 1.917 : 1, // 46px / 24px = 1.9167
          backgroundColor: hovered ? 'rgba(176, 141, 61, 0.08)' : 'rgba(176, 141, 61, 0)',
          borderColor: hovered ? '#1F3D2C' : '#B08D3D',
        }}
        transition={{ type: 'spring', stiffness: 450, damping: 28 }}
      />
    </>
  );
}

