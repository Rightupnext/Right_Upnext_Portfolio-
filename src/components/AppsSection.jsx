import React, { useRef } from 'react';
import { appSolutions } from '../data/apps';
import { Smartphone, Shield, Zap, CheckCircle2, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function AppsSection() {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo('.app-card',
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.15,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef}
      className="relative py-28 sm:py-36 px-6 sm:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Background Accent Glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 blur-[140px] rounded-full pointer-events-none -z-10" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-widest text-accent">
              MOBILE & APPLIED PLATFORMS
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Apps & Digital <br />
            <span className="bg-gradient-to-r from-accent to-[#60A5FA] bg-clip-text text-transparent">
              Product Solutions.
            </span>
          </h2>
        </div>
        <p className="max-w-md text-sm sm:text-base text-slate-400 leading-relaxed font-normal">
          Bespoke applied software solutions engineered for tactical defense, high-speed micro-banking, direct-to-consumer commerce, and mobile workforce coordination.
        </p>
      </div>

      {/* Apps 2x2 Grid with Floating Physical Device Feel */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {appSolutions.map((app, index) => {
          return (
            <div
              key={app.id}
              className="app-card group relative rounded-3xl bg-[#030B1C] border border-white/[0.08] hover:border-accent/60 p-8 sm:p-10 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_25px_50px_-15px_rgba(37,99,255,0.25)] flex flex-col justify-between overflow-hidden"
            >
              {/* Radial Hover Glow */}
              <div 
                className="absolute -top-32 -right-32 w-72 h-72 rounded-full blur-[80px] opacity-0 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none"
                style={{ backgroundColor: app.accentColor }}
              />

              <div>
                {/* Header row */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400 uppercase tracking-widest">
                    <span 
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: app.accentColor }}
                    />
                    {app.category}
                  </div>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#061126] border border-white/[0.06] text-accent">
                    {app.metric}
                  </span>
                </div>

                {/* App Name & Tagline */}
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2 transition-transform duration-300 group-hover:translate-x-1">
                  {app.name}
                </h3>
                <h4 className="text-xs sm:text-sm font-mono text-slate-400 mb-4">
                  {app.tagline}
                </h4>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal mb-8">
                  {app.description}
                </p>

                {/* Technical Specs List */}
                <div className="space-y-2 mb-8">
                  {app.specs.map((spec, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-2.5 text-xs font-mono text-slate-300">
                      <div 
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: app.accentColor }}
                      />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Target Bar */}
              <div className="pt-6 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">{app.platform}</span>
                <div className="flex items-center gap-1 text-slate-300 group-hover:text-accent transition-colors">
                  <span>Architecture Verified</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

