import { projects } from '@/data/projects';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Calendar, MapPin, Activity, Shield } from 'lucide-react';
import Reveal from '@/components/Reveal';
import ImageReveal from '@/components/ImageReveal';

// Required for static export: tells Next.js which /projects/<slug> pages to
// pre-render at build time. Runs automatically off the projects.ts data file.
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default function ProjectDetail({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return notFound();

  return (
    <main className="max-w-4xl mx-auto px-8 py-20 min-h-[80vh]">
      {/* Back Button */}
      <Reveal direction="down" distance={12} className="mb-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-green transition-colors group"
        >
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
          <span>Back to Projects</span>
        </Link>
      </Reveal>

      {/* Header */}
      <Reveal className="mb-10">
        <div className="text-gold text-xs font-semibold uppercase tracking-widest mb-3">{project.category}</div>
        <h1 className="font-display text-4xl font-bold text-green mb-4 leading-tight">{project.name}</h1>
      </Reveal>

      {/* Technical Specifications Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Location', value: project.location, icon: <MapPin size={14} /> },
          { label: 'Execution Year', value: project.year, icon: <Calendar size={14} /> },
          { label: 'Current Status', value: project.status, icon: <Activity size={14} /> },
          { label: 'Work Category', value: project.category, icon: <Shield size={14} /> },
        ].map((spec, i) => (
          <Reveal key={spec.label} delay={i * 0.06} scale={true}>
            <div className="border border-line/60 dark:border-[#2D2A24] bg-surface dark:bg-[#1C1A16] rounded-lg p-5 flex items-start gap-3 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-gold mt-0.5">{spec.icon}</div>
              <div>
                <div className="text-[9px] uppercase tracking-wider text-muted dark:text-[#9A907E] mb-1">{spec.label}</div>
                <div className="text-xs font-semibold text-green dark:text-gold">{spec.value}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Main Image Banner */}
      <Reveal delay={0.15} scale={true} className="mb-12">
        <ImageReveal
          src={project.photos[0]}
          alt={project.name}
          aspectClassName="aspect-video rounded-xl shadow-lg border border-line dark:border-[#2D2A24]"
          direction="up"
        />
      </Reveal>

      {/* Description text */}
      <Reveal delay={0.2} direction="up" distance={16}>
        <div className="prose max-w-none">
          <h3 className="font-display text-xl font-semibold text-green dark:text-gold mb-4">Project Overview &amp; Engineering Scope</h3>
          <p className="text-ink dark:text-[#E8E2D5] text-base leading-relaxed whitespace-pre-line bg-surface/35 dark:bg-[#1C1A16]/35 border border-line/45 dark:border-[#2D2A24]/65 rounded-lg p-6 md:p-8">
            {project.description}
          </p>
        </div>
      </Reveal>

      {/* Media Gallery (Other Photos and Videos) */}
      {(project.photos.length > 1 || (project.videos && project.videos.length > 0)) && (
        <Reveal delay={0.25} direction="up" distance={16} className="mt-16">
          <h3 className="font-display text-2xl font-semibold text-green dark:text-gold mb-8">Media Gallery</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Remaining Photos */}
            {project.photos.slice(1).map((photo, i) => (
              <div key={photo} className="relative aspect-square rounded-xl overflow-hidden shadow-sm border border-line dark:border-[#2D2A24]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo} alt={`${project.name} Media ${i + 1}`} className="object-cover w-full h-full hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
            
            {/* Videos */}
            {project.videos?.map((video, i) => (
              <div key={video} className="relative aspect-square rounded-xl overflow-hidden shadow-sm border border-line dark:border-[#2D2A24] bg-black flex items-center justify-center">
                <video 
                  src={video} 
                  controls 
                  playsInline
                  preload="metadata"
                  className="max-w-full max-h-full"
                />
              </div>
            ))}
          </div>
        </Reveal>
      )}
    </main>
  );
}
