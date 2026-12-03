import React from 'react';
import { projects } from '../../data/projects';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { smoothScrollTo } from '../../lib/scrollTo';

export default function MobileProjects() {
  const handleProjectClick = (url) => {
    if (url && url !== '#') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="work" className="relative w-full py-16 px-5 bg-[#01050F] border-t border-white/[0.06] overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-accent/15 blur-[130px] rounded-full pointer-events-none -z-10" />

      {/* Scene Tag */}
      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-accent mb-3">
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
        <span>SCENE // 05 — FLAGSHIP WORKS</span>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight mb-2">
          Flagship Works & Platforms.
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
          High-velocity digital products, scalable enterprise web applications, and brand ecosystems we've engineered.
        </p>
        <button
          type="button"
          onClick={() => {
            const next = document.getElementById('work')?.nextElementSibling;
            if (next) smoothScrollTo(next);
          }}
          className="mt-4 inline-flex items-center gap-2 pl-3.5 pr-2.5 py-1.5 rounded-full bg-accent border border-white/15 bg-white/[0.03] text-[10px] uppercase tracking-widest text-slate-300 active:bg-accent/10"
        >
          Skip projects
          <span className="w-5 h-5 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center text-accent">
            <ArrowUpRight className="w-3 h-3 rotate-[135deg]" />
          </span>
        </button>
      </div>

      {/* Clean Vertical Mobile Projects Stack */}
      <div className="flex flex-col gap-6">
        {projects.map((project, idx) => {
          const hasLiveUrl = project.liveUrl && project.liveUrl !== '#';

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: 0.05 }}
              onClick={() => handleProjectClick(project.liveUrl)}
              className={`group relative rounded-2xl bg-[#030B1C] border border-white/[0.1] hover:border-accent/60 overflow-hidden shadow-xl transition-all ${
                hasLiveUrl ? 'cursor-pointer active:scale-[0.99]' : ''
              }`}
            >
              {/* Project Card Image */}
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#020817]">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />

                {/* Subtle gradient overlay for readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#030B1C] via-transparent to-black/40 pointer-events-none" />

                {/* Top Badge: Index & Category */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
                  <span className="font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white/90 border border-white/10">
                    {project.category}
                  </span>

                  <span className="font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-accent border border-white/10">
                    0{idx + 1} / 0{projects.length}
                  </span>
                </div>
              </div>

              {/* Project Card Body */}
              <div className="p-5 flex flex-col justify-between">
                <div>
                  {/* Meta: Client & Year */}
                  <div className="flex items-center gap-2 font-mono text-[10px] text-slate-400 mb-2">
                    <span className="text-white/80 font-medium">{project.client}</span>
                    <span>•</span>
                    <span>{project.year}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug mb-2 group-hover:text-accent-cyan transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-slate-300 leading-relaxed font-normal mb-4">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="font-mono text-[9px] px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Live Action Link */}
                {hasLiveUrl && (
                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-400 group-hover:text-white transition-colors">
                      View Live Website
                    </span>
                    <div className="w-8 h-8 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all shadow-glow-sm">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
