import React from 'react';
import { Cpu, Layers, ShieldCheck, Zap, Orbit, Compass } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MobileFutureReady() {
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
    <section id="future" className="relative w-full py-16 px-5 bg-[#020817] border-t border-white/[0.06] overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-64 h-64 bg-accent/15 blur-[100px] rounded-full pointer-events-none -z-10" />

      {/* Scene Tag */}
      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-accent mb-4">
        <Orbit className="w-3.5 h-3.5 text-accent animate-spin" style={{ animationDuration: '10s' }} />
        <span>SCENE // 02 — THE PARADIGM SHIFT</span>
      </div>

      {/* Typography Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-black tracking-tight text-white uppercase leading-none mb-1">
          FUTURE
        </h2>
        <div className="text-2xl font-black tracking-tight bg-gradient-to-r from-accent via-[#60A5FA] to-white bg-clip-text text-transparent uppercase leading-tight">
          DIGITAL EXPERIENCES
        </div>
      </div>

      {/* Sleek Mobile Digital Core Artwork */}
      <div className="relative w-full py-6 flex items-center justify-center my-4">
        <div className="relative w-44 h-44 rounded-full flex items-center justify-center">
          {/* Animated concentric rings */}
          <div className="absolute inset-0 rounded-full border border-accent/40 shadow-[0_0_35px_rgba(37,99,255,0.3)] animate-[spin_20s_linear_infinite]" />
          <div className="absolute inset-3 rounded-full border border-dashed border-accent-cyan/50 animate-[spin_15s_linear_infinite_reverse]" />
          <div className="absolute inset-7 rounded-full border border-white/20" />

          {/* Inner Glowing Core */}
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-accent via-accent-cyan to-white shadow-[0_0_40px_#2563FF] flex items-center justify-center">
            <Compass className="w-8 h-8 text-slate-900 animate-pulse" />
          </div>

          {/* Orbiting dots */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-accent-cyan shadow-[0_0_8px_#38BDF8]" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_8px_#2563FF]" />
        </div>
      </div>

      {/* 4 Pillars in Clean Vertical Mobile Cards */}
      <div className="space-y-3.5 mt-6">
        {pillars.map((p, idx) => {
          const Icon = p.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="p-4 rounded-2xl bg-[#030B1C]/90 border border-white/[0.08] backdrop-blur-md shadow-sm"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-white tracking-tight">
                  {p.title}
                </h3>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed pl-12 font-normal">
                {p.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
