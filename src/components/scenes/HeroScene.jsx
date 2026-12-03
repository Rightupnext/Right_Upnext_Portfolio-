import React, { useRef } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const MOBILE_QUERY = '(max-width: 640px)';

export default function HeroScene() {
  const trackRef = useRef(null);
  const containerRef = useRef(null);
  const glowRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const line3Ref = useRef(null);
  const subtextRef = useRef(null);
  const ctaRef = useRef(null);
  const hudRef = useRef(null);

  useGSAP(() => {
    const badge = trackRef.current?.querySelector('.hero-enter-badge');

    const line1 = line1Ref.current;
    const line2 = line2Ref.current;
    const line3 = line3Ref.current;
    const subtext = subtextRef.current;
    const cta = ctaRef.current;
    const glow = glowRef.current;
    const hud = hudRef.current;

    // -----------------------------------------
    // Initial entrance animation
    // -----------------------------------------

    const enterTl = gsap.timeline({
      defaults: {
        ease: 'power3.out',
      },
    });

    if (badge) {
      enterTl.from(
        badge,
        {
          y: -20,
          opacity: 0,
          duration: 0.8,
          delay: 0.2,
        }
      );
    }

    const headlineLines = [
      line1,
      line2,
      line3,
    ].filter(Boolean);

    if (headlineLines.length) {
      enterTl.from(
        headlineLines,
        {
          y: 80,
          opacity: 0,
          rotateX: 25,
          stagger: 0.15,
          duration: 1.2,
        },
        '-=0.5'
      );
    }

    if (subtext) {
      enterTl.from(
        subtext,
        {
          y: 30,
          opacity: 0,
          duration: 0.8,
        },
        '-=0.6'
      );
    }

    if (cta) {
      enterTl.from(
        cta,
        {
          y: 20,
          opacity: 0,
          duration: 0.8,
        },
        '-=0.6'
      );
    }

    // -----------------------------------------
    // Scroll-driven animation
    // -----------------------------------------

    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: trackRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      },
    });

    if (line1) {
      scrollTl.to(
        line1,
        {
          x: -80,
          y: -60,
          scale: 0.9,
          opacity: 0.3,
          ease: 'none',
        },
        0
      );
    }

    if (line2) {
      scrollTl.to(
        line2,
        {
          scale: 1.15,
          letterSpacing: '0.04em',
          opacity: 0.8,
          ease: 'none',
        },
        0
      );
    }

    if (line3) {
      scrollTl.to(
        line3,
        {
          x: 80,
          y: 60,
          scale: 0.9,
          opacity: 0.3,
          ease: 'none',
        },
        0
      );
    }

    if (subtext) {
      scrollTl.to(
        subtext,
        {
          y: 100,
          opacity: 0,
          ease: 'none',
        },
        0
      );
    }

    if (cta) {
      scrollTl.to(
        cta,
        {
          y: 60,
          opacity: 0,
          scale: 0.9,
          ease: 'none',
        },
        0
      );
    }

    if (glow) {
      scrollTl.to(
        glow,
        {
          scale: 2.2,
          opacity: 0.4,
          y: 200,
          ease: 'none',
        },
        0
      );
    }

    if (hud) {
      scrollTl.to(
        hud,
        {
          opacity: 1,
          scale: 1.1,
          ease: 'none',
        },
        0.3
      );
    }
  }, {
    scope: trackRef,
  });

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={trackRef} id="hero" className="relative w-full h-[200vh]">
      {/* Pinned Sticky Viewport */}
      <div
        ref={containerRef}
        className="sticky top-0 w-full h-[100svh] flex flex-col justify-center items-center px-4 sm:px-8 pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden tech-grid-bg"
      >
        {/* Dynamic Atmospheric Glow */}
        <div
          ref={glowRef}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[850px] h-[300px] sm:h-[600px] bg-gradient-to-b from-[#2563FF]/30 via-[#3B82F6]/15 to-transparent blur-[100px] sm:blur-[140px] rounded-full pointer-events-none -z-10"
        />

        

        {/* Hero Narrative Block */}
        <div className="w-full max-w-5xl mx-auto text-center flex flex-col items-center relative z-10 perspective-1000">
          

          {/* Deconstructable Headline */}
          <h1 className="text-[2rem] leading-[1.1] min-[400px]:text-4xl sm:text-6xl md:text-7xl lg:text-6xl font-extrabold tracking-tighter text-white sm:leading-[1.02] mb-5 sm:mb-8 select-none">
            <span ref={line1Ref} className="block will-change-transform">
              Designing Technology
            </span>
            <span ref={line2Ref} className="block bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent will-change-transform py-1">
              That Moves
            </span>
            <span ref={line3Ref} className="block bg-gradient-to-r from-accent via-[#60A5FA] to-accent-cyan bg-clip-text text-transparent will-change-transform pb-1">
              Businesses Forward.
            </span>
          </h1>

          {/* Subtext */}
          <p
            ref={subtextRef}
            className="max-w-2xl text-sm sm:text-lg md:text-xl text-slate-300 leading-relaxed font-normal mb-6 sm:mb-10 will-change-transform"
          >
            We architect, engineer, and deploy high-performance digital products, scalable enterprise software,
            and transformative digital experiences for visionary companies.
          </p>

          {/* Actions */}
          <div
            ref={ctaRef}
            className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 w-full sm:w-auto will-change-transform"
          >
            <button
              onClick={() => scrollTo('#contact')}
              className="group relative w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 text-xs sm:text-sm uppercase tracking-widest font-semibold text-white bg-accent hover:bg-accent-hover rounded-full transition-all duration-300 shadow-glow-md hover:shadow-glow-lg overflow-hidden flex items-center justify-center gap-2"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>

            <button
              onClick={() => scrollTo('#future')}
              className="group w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 text-xs sm:text-sm uppercase tracking-widest font-semibold text-slate-300 hover:text-white bg-[#061126]/80 hover:bg-[#08152C] border border-white/[0.08] hover:border-accent/40 rounded-full transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-2"
            >
              <span>Scroll to Begin Story</span>
              <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5 text-slate-400 group-hover:text-accent" />
            </button>
          </div>
        </div>

        
      </div>
    </div>
  );
}