import React, { useRef } from 'react';
import { ArrowUpRight, ChevronDown, Sparkles, Terminal } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Hero() {
  const containerRef = useRef(null);
  const headlineRef = useRef(null);
  const subtextRef = useRef(null);
  const ctaRef = useRef(null);
  const badgeRef = useRef(null);
  const glowRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Initial state
    gsap.set(glowRef.current, { scale: 0.8, opacity: 0 });
    gsap.set(badgeRef.current, { y: 20, opacity: 0 });
    gsap.set('.hero-line', { y: 60, opacity: 0, rotateX: 20 });
    gsap.set(subtextRef.current, { y: 30, opacity: 0 });
    gsap.set(ctaRef.current, { y: 20, opacity: 0 });

    // Cinematic stagger entrance
    tl.to(glowRef.current, { scale: 1, opacity: 1, duration: 1.8, ease: 'power2.out' })
      .to(badgeRef.current, { y: 0, opacity: 1, duration: 0.8 }, '-=1.2')
      .to('.hero-line', {
        y: 0,
        opacity: 1,
        rotateX: 0,
        stagger: 0.15,
        duration: 1.0,
      }, '-=0.6')
      .to(subtextRef.current, { y: 0, opacity: 1, duration: 0.8 }, '-=0.4')
      .to(ctaRef.current, { y: 0, opacity: 1, duration: 0.8 }, '-=0.4');

    // Subtle breathing animation on background glow
    gsap.to(glowRef.current, {
      scale: 1.15,
      opacity: 0.85,
      duration: 6,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  }, { scope: containerRef });

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="hero" 
      ref={containerRef}
      className="relative min-h-[95vh] flex flex-col justify-center items-center pt-32 pb-20 px-6 sm:px-8 overflow-hidden tech-grid-bg"
    >
      {/* Dynamic Atmospheric Glow */}
      <div 
        ref={glowRef}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] sm:w-[900px] h-[450px] sm:h-[600px] bg-gradient-to-b from-[#2563FF]/25 via-[#3B82F6]/10 to-transparent blur-[120px] rounded-full pointer-events-none -z-10"
      />

      {/* Subtle light streak / grid accents */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#020817]/40 to-[#020817] pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Eyebrow Badge */}
        <div 
          ref={badgeRef}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#061126]/80 border border-white/[0.08] backdrop-blur-md mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
          <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-slate-300">
            Digital Engineering Studio & Innovation Lab
          </span>
        </div>

        {/* Cinematic Stagger Headline */}
        <h1 
          ref={headlineRef}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter text-white leading-[1.05] sm:leading-[1.03] perspective-1000 mb-8"
        >
          <div className="overflow-hidden py-1">
            <span className="hero-line block">Designing Technology</span>
          </div>
          <div className="overflow-hidden py-1">
            <span className="hero-line block bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              That Moves
            </span>
          </div>
          <div className="overflow-hidden py-1">
            <span className="hero-line block bg-gradient-to-r from-accent to-[#60A5FA] bg-clip-text text-transparent">
              Businesses Forward.
            </span>
          </div>
        </h1>

        {/* Supporting Narrative */}
        <p 
          ref={subtextRef}
          className="max-w-2xl text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed font-normal mb-10"
        >
          We engineer scalable digital architectures, enterprise software, mission-critical applications, 
          and high-converting digital experiences for companies built for tomorrow.
        </p>

        {/* CTA Actions */}
        <div 
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 w-full sm:w-auto"
        >
          <button
            onClick={() => scrollTo('#contact')}
            className="group relative w-full sm:w-auto px-8 py-3.5 text-xs sm:text-sm uppercase tracking-widest font-semibold text-white bg-accent hover:bg-accent-hover rounded-full transition-all duration-300 shadow-glow-md hover:shadow-glow-lg overflow-hidden flex items-center justify-center gap-2"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
          </button>

          <button
            onClick={() => scrollTo('#work')}
            className="group w-full sm:w-auto px-8 py-3.5 text-xs sm:text-sm uppercase tracking-widest font-semibold text-slate-300 hover:text-white bg-[#061126]/80 hover:bg-[#08152C] border border-white/[0.08] hover:border-accent/40 rounded-full transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-2"
          >
            <span>Explore Our Work</span>
            <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5 text-slate-400 group-hover:text-accent" />
          </button>
        </div>

        {/* Terminal Telemetry Bar */}
        <div className="mt-16 sm:mt-20 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-[11px] sm:text-xs text-slate-400 border-t border-white/[0.06] pt-6 max-w-3xl w-full">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-slate-300">System Ready: Global Cluster</span>
          </div>
          <div className="hidden sm:block text-slate-600">•</div>
          <div className="flex items-center gap-2 font-mono">
            <span className="text-accent font-semibold">35+</span>
            <span>Enterprise Deployments</span>
          </div>
          <div className="hidden sm:block text-slate-600">•</div>
          <div className="flex items-center gap-2 font-mono">
            <span className="text-accent font-semibold">99.99%</span>
            <span>Uptime Architectural Standard</span>
          </div>
        </div>
      </div>
    </section>
  );
}

