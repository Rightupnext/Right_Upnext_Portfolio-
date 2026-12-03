import React, { useState } from 'react';
import { services } from '../../data/services';
import { Smartphone, Code2, Globe, Cpu, TrendingUp, CheckCircle2, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const iconMap = { Smartphone, Code2, Globe, Cpu, TrendingUp };
const EASE = [0.22, 1, 0.36, 1];

/**
 * SCENE 04 (phones / small touch) — tap-to-expand index.
 * Framer Motion: one open row at a time, height + stagger animation,
 * a shared-layout accent rail that glides between rows.
 */
export default function MobileServices() {
  const [open, setOpen] = useState(0);

  return (
    <section id="services" className="relative w-full py-16 px-5 bg-[#020817] border-t border-white/[0.06] overflow-hidden">
      <div className="absolute top-1/3 -left-10 w-72 h-72 bg-accent/15 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-accent mb-3">
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
        <span>SCENE // 04 — CAPABILITIES &amp; DIGITAL SERVICES</span>
      </div>
      <h2 className="text-[1.7rem] sm:text-3xl font-extrabold tracking-[-0.03em] text-white leading-[1.1] mb-2">
        Digital services designed for extreme scale.
      </h2>
      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-8">
        Full-stack engineering capabilities built to deploy robust, high-performance software and digital platforms.
      </p>

      <ul className="border-t border-white/[0.08]">
        {services.map((s, i) => {
          const isOpen = open === i;
          const Icon = iconMap[s.icon] || Code2;
          return (
            <li key={s.id} className="relative border-b border-white/[0.08]">
              {isOpen && (
                <motion.span
                  layoutId="m-svc-rail"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  className="absolute left-0 top-0 bottom-0 w-[3px] rounded-full bg-gradient-to-b from-accent to-accent-cyan"
                />
              )}
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="w-full flex items-center gap-3 pl-4 pr-1 py-4 text-left active:bg-white/[0.02]"
              >
                <span className={`font-mono text-[11px] tabular-nums transition-colors ${isOpen ? 'text-accent' : 'text-slate-600'}`}>0{i + 1}</span>
                <span className={`flex-1 text-lg sm:text-2xl font-bold tracking-tight transition-colors duration-300 ${isOpen ? 'text-white' : 'text-slate-400'}`}>{s.title}</span>
                <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.35, ease: EASE }} className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 ${isOpen ? 'border-accent/60 text-accent' : 'border-white/15 text-slate-500'}`}>
                  <Plus className="w-4 h-4" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="panel"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className="pl-4 pb-6">
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-9 h-9 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent shrink-0"><Icon className="w-4 h-4" /></span>
                          <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400 truncate">{s.category}</span>
                        </div>
                        <span className="font-mono text-[11px] font-bold text-emerald-400 shrink-0">{s.metric}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">{s.description}</p>
                      <ul className="grid sm:grid-cols-2 gap-2">
                        {s.features.map((f, k) => (
                          <motion.li
                            key={f}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.12 + k * 0.06, duration: 0.4, ease: EASE }}
                            className="flex items-center gap-2 text-xs text-slate-200"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" />
                            {f}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
