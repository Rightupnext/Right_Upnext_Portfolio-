import React from 'react';
import { Activity } from 'lucide-react';
import { motion } from 'framer-motion';
import { assetUrl } from '../../lib/assetUrl';

export default function MobileEngineering() {
  const metrics = [
    {
      value: "35+",
      label: "Delivered Projects",
      sub: "Enterprise deployments"
    },
    {
      value: "8+",
      label: "Years of Mastery",
      sub: "Continuous innovation"
    },
    
  ];

  return (
    <section id="engineering" className="relative w-full py-16 px-5 bg-[#01050F] border-t border-white/[0.06] overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute top-1/4 right-0 w-64 h-64 bg-accent/15 blur-[100px] rounded-full pointer-events-none -z-10" />

      {/* Scene Category Header */}
      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-accent mb-3">
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
        <span>SCENE // 03 — ARCHITECTURAL INTEGRITY</span>
      </div>

      {/* Main Title */}
      <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight mb-4">
        Engineering Scalable <br />
        <span className="bg-gradient-to-r from-accent via-[#60A5FA] to-white bg-clip-text text-transparent">
          Future of Digital Experiences.
        </span>
      </h2>

      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal mb-8">
        We engineer scalable, mission-critical technology built to withstand extreme concurrency, complex enterprise data pipelines, and rapid operational scaling.
      </p>

      {/* Engineering Artwork with Telemetry Pill */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5 }}
        className="relative w-full rounded-2xl bg-[#030B1C] border border-white/[0.1] p-4 shadow-xl mb-8 overflow-hidden"
      >
        <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#020817] flex items-center justify-center">
          <img
            src={assetUrl("/engineering-core.jpg")}
            alt="Engineering Architecture Core"
            className="w-full h-full object-contain"
            loading="lazy"
          />
        </div>

        {/* Live Telemetry Pill */}
        <div className="mt-3 p-3 rounded-xl bg-[#061126]/90 border border-white/[0.08] backdrop-blur-md flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-accent animate-pulse" />
            <span className="font-mono text-[10px] text-white">CLUSTER 0x39_OPTIMAL</span>
          </div>
          <span className="font-mono text-[9px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            ONLINE
          </span>
        </div>
      </motion.div>

      {/* 4 Depth Metrics (2x2 Grid) */}
      <div className="grid grid-cols-2 gap-3">
        {metrics.map((m, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="p-4 rounded-xl bg-[#030B1C]/80 border border-white/[0.08] backdrop-blur-md"
          >
            <div className="text-2xl font-black text-white tracking-tight">{m.value}</div>
            <div className="text-[11px] font-semibold text-accent mt-0.5">{m.label}</div>
            <div className="text-[9px] font-mono text-slate-400 mt-1">{m.sub}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
