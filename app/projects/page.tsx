'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '@/data/projects';
import Reveal from '@/components/Reveal';
import ImageReveal from '@/components/ImageReveal';

const categories = ['All', 'Roads & Highway', 'Industrial Builds', 'Civil & Structural'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  // Filter logic
  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((project) => project.category === activeCategory);

  return (
    <main className="max-w-6xl mx-auto px-8 py-20 min-h-[75vh]">
      {/* Title */}
      <div className="mb-10">
        <Reveal direction="down" distance={12}>
          <div className="text-gold text-xs font-semibold uppercase tracking-widest mb-3">Our Work</div>
        </Reveal>
        <Reveal delay={0.05} direction="up" distance={16}>
          <h1 className="font-display text-4xl font-semibold text-green">
            Projects Portfolio
          </h1>
        </Reveal>
      </div>

      {/* Filter Buttons */}
      <Reveal delay={0.12} direction="up" distance={16} className="mb-10">
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-200 border ${
                activeCategory === cat
                  ? 'bg-green dark:bg-gold border-green dark:border-gold text-white shadow-md'
                  : 'bg-surface dark:bg-[#1C1A16] border-line dark:border-[#2D2A24] text-muted dark:text-[#9A907E] hover:text-green dark:hover:text-gold hover:border-green dark:hover:border-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </Reveal>

      {/* Grid wrapper with layout animations */}
      <motion.div layout className="grid md:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, i) => (
            <motion.div
              layout
              key={project.slug}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="rounded-lg overflow-hidden border border-line dark:border-[#2D2A24] bg-surface dark:bg-[#1C1A16] block hover:shadow-2xl hover:-translate-y-1 transition-all group duration-300 h-full"
              >
                <div className="relative overflow-hidden h-48">
                  <ImageReveal
                    src={project.photos[0]}
                    alt={project.name}
                    aspectClassName="aspect-[3/2] h-48"
                    direction="left"
                    delay={i * 0.04}
                  />
                </div>
                <div className="p-7">
                  <div className="text-gold text-[10px] font-bold uppercase tracking-widest mb-2.5">
                    {project.category}
                  </div>
                  <h2 className="font-display text-xl font-semibold text-green mb-2 group-hover:text-gold transition-colors">
                    {project.name}
                  </h2>
                  <p className="text-muted text-sm line-clamp-2 leading-relaxed mb-4">
                    {project.summary}
                  </p>
                  <div className="text-muted dark:text-[#9A907E] text-xs border-t border-line/45 dark:border-[#2D2A24]/60 pt-4 flex justify-between">
                    <span>{project.location}</span>
                    <span className="font-semibold text-gold">{project.status}</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </main>
  );
}
