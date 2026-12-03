import React, { useRef } from 'react';
import { Cpu, Layers, ShieldCheck, Zap, Orbit, Compass } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function FutureReadyScene() {
  const trackRef = useRef(null);
  const containerRef = useRef(null);
  const orbRef = useRef(null);
  const textFutureRef = useRef(null);
  const textDigitalRef = useRef(null);
  const pillarsRef = useRef(null);
  const glowRef = useRef(null);

  useGSAP(() => {
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: trackRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      }
    });

    // Object expands, moves toward viewer, typography shifts outwards
    scrollTl
      .to(orbRef.current, { scale: 1.8, rotate: 90, opacity: 0.9, ease: 'none' }, 0)
      .to(textFutureRef.current, { x: -200, opacity: 0.15, ease: 'none' }, 0)
      .to(textDigitalRef.current, { x: 200, opacity: 0.15, ease: 'none' }, 0)
      .to(glowRef.current, { scale: 2.5, opacity: 0.6, ease: 'none' }, 0)
      .fromTo(pillarsRef.current.children,
        { y: 80, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, stagger: 0.08, ease: 'none' },
        0.2
      )
      .to(pillarsRef.current, { y: -60, opacity: 0, ease: 'none' }, 0.8)
      .to(orbRef.current, { scale: 3.2, opacity: 0, ease: 'none' }, 0.8);

  }, { scope: trackRef });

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
    <div ref={trackRef} id="future" className="relative w-full h-[220vh] bg-[#020817]">
      {/* Pinned Viewport Container */}
      <div
        ref={containerRef}
        className="sticky top-0 w-full h-screen h-svh flex flex-col justify-between items-center pt-[128px] md:pt-[136px] pb-6 sm:pb-8 px-6 sm:px-12 overflow-hidden perspective-1000"
      >
        {/* Deep Atmospheric Glow */}
        <div
          ref={glowRef}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/20 blur-[130px] rounded-full pointer-events-none -z-10"
        />

        {/* Ambient Grid Lines */}
        <div className="absolute inset-0 bg-grid-pattern bg-[size:40px_40px] opacity-15 pointer-events-none" />

        {/* Top Header Tag */}
        <div className="relative z-10 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-accent">
          <Orbit className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '8s' }} />
          <span>THE PARADIGM SHIFT</span>
        </div>

        {/* Central Spatial Typography & Expanding Digital Core */}
        <div className="relative w-full max-w-6xl flex flex-col items-center justify-center my-auto">
          {/* Top Word: FUTURE */}
          <div
            ref={textFutureRef}
            className="font-black tracking-tighter leading-[0.95] text-white uppercase text-center will-change-transform select-none"
            style={{ fontSize: 'clamp(3rem, min(14vw, 15vh), 8rem)' }}
          >
            FUTURE
          </div>

          {/* Central 3D Visual Core */}
          <div
            ref={orbRef}
            className="future-core relative -my-10 sm:-my-14 w-[clamp(8rem,22vh,14rem)] h-[clamp(8rem,22vh,14rem)] sm:w-[clamp(13rem,37vh,20rem)] sm:h-[clamp(13rem,37vh,20rem)] rounded-full flex items-center justify-center will-change-transform z-20 pointer-events-none"
          >
            {/* Concentric rings */}
            <div className="absolute inset-0 rounded-full border border-accent/40 shadow-[0_0_50px_rgba(37,99,255,0.35)] animate-[spin_20s_linear_infinite]" />
            <div className="absolute inset-4 rounded-full border border-dashed border-accent-cyan/60 animate-[spin_15s_linear_infinite_reverse]" />
            <div className="absolute inset-10 rounded-full border border-white/20" />

            {/* Inner Glowing Core */}
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-accent via-accent-cyan to-white shadow-[0_0_60px_#2563FF] flex items-center justify-center">
              <Compass className="w-10 h-10 text-slate-900 animate-pulse" />
            </div>

            {/* Orbiting Coordinate Markers */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-accent-cyan shadow-[0_0_10px_#38BDF8]" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 rounded-full bg-accent shadow-[0_0_10px_#2563FF]" />
          </div>

          {/* Bottom Word: DIGITAL EXPERIENCES */}
          <div
            ref={textDigitalRef}
            className="font-black tracking-tighter leading-[1.05] bg-gradient-to-r from-accent via-[#60A5FA] to-white bg-clip-text text-transparent uppercase text-center will-change-transform select-none"
            style={{ fontSize: 'clamp(1.9rem, min(8.4vw, 11vh), 6rem)' }}
          >
            DIGITAL EXPERIENCES
          </div>
        </div>

        {/* Pillars Floating Horizon Grid */}
        <div
          ref={pillarsRef}
          className="future-pillars relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-6xl will-change-transform"
        >
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-[#030B1C]/80 border border-white/[0.08] backdrop-blur-md"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-7 h-7 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <h4 className="text-sm font-bold text-white tracking-tight">{p.title}</h4>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

