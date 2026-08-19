'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

type AnimatedStatProps = {
  value: string; // e.g. "27+", "₹450Cr+", "6" — any string with one number in it
  className?: string;
};

// Extracts the numeric part of a stat string, counts it up on scroll-into-view,
// and re-assembles it with whatever prefix/suffix surrounded the number
// (so "₹450Cr+" animates the 450 while keeping ₹ and Cr+ static).
export default function AnimatedStat({ value, className }: AnimatedStatProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const match = value.match(/\d+(\.\d+)?/);
  const number = match ? parseFloat(match[0]) : null;
  const prefix = number !== null ? value.slice(0, match!.index) : '';
  const suffix = number !== null ? value.slice((match!.index ?? 0) + match![0].length) : '';

  const [display, setDisplay] = useState(number !== null ? 0 : value);

  useEffect(() => {
    if (number === null || !isInView) return;
    let start: number | null = null;
    const duration = 1100;
    const tick = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setDisplay(Math.floor(eased * number));
      if (progress < 1) requestAnimationFrame(tick);
      else setDisplay(number);
    };
    requestAnimationFrame(tick);
  }, [isInView, number]);

  return (
    <span ref={ref} className={className}>
      {prefix}{display}{suffix}
    </span>
  );
}
