import React, { useRef } from 'react';
import { Layers, ShieldCheck, Zap, Cpu, Orbit } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function FutureReady() {
  const containerRef = useRef(null);
  const cardRef = useRef(null);
  const glowRef = useRef(null);
  const titleRef = useRef(null);

  useGSAP(() => {
    // Parallax scale & glow shift on scroll
    gsap.fromTo(cardRef.current, 
      { scale: 0.94, y: 40 },
      {
        scale: 1,
        y: 0,
        duration: 1.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'bottom 60%',
          scrub: 1,
        }
      }
    );

    gsap.fromTo(glowRef.current,
      { x: -50, opacity: 0.3 },
      {
        x: 50,
        opacity: 0.8,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          end: 'bottom 30%',
          scrub: 1.5,
        }
      }
    );
  }, { scope: containerRef });

  const pillars = [
    {
      icon: Cpu,
      title: "Custom Software Solutions",
      desc: "Purpose-built software, CRM systems, and business applications designed to simplify operations and accelerate business growth."
    },
    {
      icon: Layers,
      title: "Web & App Experiences",
      desc: "Modern, responsive websites and powerful mobile applications built to deliver seamless user experiences and scalable digital solutions."
    },
    {
      icon: ShieldCheck,
      title: "Performance-Driven Marketing",
      desc: "Strategic SEO, Google Ads, Meta Ads, and social media marketing that strengthen brand visibility and generate quality leads."
    },
    {
      icon: Zap,
      title: "AI & Smart Automation",
      desc: "Intelligent AI integrations, workflow automation, and data-driven solutions that improve efficiency and enable smarter decisions."
    }
  ];

  return (
    <section 
      ref={containerRef}
      className="relative py-24 sm:py-32 px-6 sm:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Central Visual Container */}
      <div 
        ref={cardRef}
        className="relative rounded-3xl bg-[#030B1C] border border-white/[0.08] p-8 sm:p-14 lg:p-16 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
      >
        {/* Atmospheric Blue Glow Behind Container */}
        <div 
          ref={glowRef}
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[500px] h-[350px] bg-accent/25 blur-[100px] rounded-full pointer-events-none -z-10"
        />

        {/* Ambient Grid Pattern */}
        <div className="absolute inset-0 bg-grid-pattern bg-[size:32px_32px] opacity-25 pointer-events-none" />

        {/* Floating Matrix Coordinate Points */}
        <div className="absolute top-6 right-8 hidden sm:flex items-center gap-2 font-mono text-[10px] text-accent tracking-widest uppercase">
          <Orbit className="w-3.5 h-3.5 animate-spin text-accent" style={{ animationDuration: '12s' }} />
          <span>SYS_STATUS: OPTIMAL // 0x29A_READY</span>
        </div>

        {/* Section Category Header */}
        <div className="flex items-center gap-2 mb-6">
          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
            PARADIGM SHIFT
          </span>
        </div>

        {/* Headline */}
        <div className="max-w-3xl mb-12">
          <h2 
            ref={titleRef}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08] mb-6"
          >
            Future-Ready <br />
            <span className="bg-gradient-to-r from-accent to-[#60A5FA] bg-clip-text text-transparent">
              Digital Experiences.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            We bridge the gap between ambitious business vision and flawless technological execution. 
            By fusing cutting-edge software architecture with editorial visual sophistication, we build platforms that leave competitors behind.
          </p>
        </div>

        {/* Pillar Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10 pt-6 border-t border-white/[0.06]">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div 
                key={idx}
                className="group relative p-6 rounded-2xl bg-[#061126]/60 border border-white/[0.05] hover:border-accent/40 transition-all duration-300 hover:bg-[#08152C]/90"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-accent group-hover:text-white">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-white tracking-tight mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {pillar.desc}
                </p>
                <div className="absolute bottom-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-accent/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

