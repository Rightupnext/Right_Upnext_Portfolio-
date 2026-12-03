import React, { useRef } from 'react';
import { Smartphone, Code2, Globe, Cpu, TrendingUp, ArrowUpRight } from 'lucide-react';
import { services } from '../data/services';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const iconMap = {
  Smartphone,
  Code2,
  Globe,
  Cpu,
  TrendingUp
};

export default function Services() {
  const containerRef = useRef(null);
  const cardsRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo('.service-card',
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.12,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: cardsRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section 
      id="services"
      ref={containerRef}
      className="relative py-28 sm:py-36 px-6 sm:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Background Section Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 blur-[130px] rounded-full pointer-events-none -z-10" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-widest text-accent">
              CAPABILITIES & SERVICES
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Digital Services Designed <br />
            <span className="bg-gradient-to-r from-accent to-[#60A5FA] bg-clip-text text-transparent">
              For Exponential Growth.
            </span>
          </h2>
        </div>
        <p className="max-w-md text-sm sm:text-base text-slate-400 leading-relaxed font-normal">
          We combine product strategy, enterprise software engineering, and high-impact digital experiences under a single unified studio.
        </p>
      </div>

      {/* Asymmetric Cards Grid */}
      <div ref={cardsRef} className="grid grid-cols-12 gap-6">
        {services.map((service, index) => {
          const Icon = iconMap[service.icon] || Code2;
          return (
            <div
              key={service.id}
              className={`service-card ${service.span} group relative rounded-3xl bg-[#030B1C] border border-white/[0.08] hover:border-accent/60 p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_rgba(37,99,255,0.25)] flex flex-col justify-between overflow-hidden`}
            >
              {/* Dynamic hover atmospheric radial glow */}
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent/20 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Top Row: Category tag and Top Arrow */}
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#061126] border border-white/[0.08] group-hover:border-accent/40 flex items-center justify-center text-slate-300 group-hover:text-accent transition-colors duration-300">
                      <Icon className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase">
                      {service.category}
                    </span>
                  </div>

                  <div className="w-9 h-9 rounded-full bg-white/[0.03] border border-white/[0.06] group-hover:bg-accent group-hover:border-accent flex items-center justify-center text-slate-400 group-hover:text-white transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                

                {/* Service Description */}
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal mb-8">
                  {service.description}
                </p>

                {/* Features List */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {service.features.map((feat, fIdx) => (
                    <span 
                      key={fIdx}
                      className="text-xs px-3 py-1 rounded-full bg-[#061126] border border-white/[0.05] text-slate-300 font-mono"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Metric Pill */}
              <div className="pt-4 border-t border-white/[0.05] flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">BENCHMARK</span>
                <span className="text-accent font-semibold">{service.metric}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

