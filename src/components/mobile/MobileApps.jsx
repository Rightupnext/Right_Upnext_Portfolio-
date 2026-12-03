import React, { useRef } from 'react';
import { appSolutions } from '../../data/apps';
import { Smartphone, CheckCircle2, Shield, Radio, Fingerprint } from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

const appIcons = {
  'army-project': Shield,
  'krp-mini-app': Fingerprint,
  'nkm-application': Radio,
  'rightup-store': Smartphone,
};

/**
 * SCENE 07 (phones / small touch) — each app is a "poster": the framed
 * screenshot drifts with scroll (parallax) and a clip-path curtain lifts as it
 * enters the screen. Separate from the accordion (04) and carousel (06).
 */
function AppCard({ app, idx, total }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const Icon = appIcons[app.id] || Smartphone;
  const c = app.accentColor || '#2563FF';

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-7%', '7%']);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], reduce ? [1, 1, 1] : [1.12, 1.04, 1.12]);

  return (
    <article ref={ref} className="relative">
      <span aria-hidden className="absolute -top-5 right-0 text-[5.5rem] leading-none font-black text-transparent select-none pointer-events-none" style={{ WebkitTextStroke: `1px ${c}55` }}>
        0{idx + 1}
      </span>

      <motion.div
        initial={{ clipPath: 'inset(0% 0% 100% 0% round 20px)' }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 20px)' }}
        viewport={{ once: true, margin: '-12% 0px' }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative aspect-[16/10] rounded-[20px] overflow-hidden bg-[#030B1C] border border-white/[0.1] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]"
      >
        <motion.img src={app.image} alt={app.name} loading="lazy" draggable="false" style={{ y, scale }} className="absolute inset-0 w-full h-full object-contain" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030B1C]/60 via-transparent to-transparent pointer-events-none" />
        <span className="absolute left-3 bottom-3 font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-white/80 max-w-[85%] truncate">
          {app.platform}
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-8% 0px' }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="pt-5"
      >
        <div className="inline-flex items-center gap-2 mb-3 font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border" style={{ color: c, borderColor: `${c}55`, backgroundColor: `${c}14` }}>
          <Icon className="w-3.5 h-3.5" /> {app.category}
        </div>
        <h3 className="text-[1.7rem] font-extrabold text-white tracking-[-0.04em] leading-tight">{app.name}</h3>
        <p className="text-xs font-mono text-slate-400 mt-1 mb-3">{app.tagline}</p>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">{app.description}</p>

        <ul className="space-y-2 mb-4">
          {app.specs.map((s) => (
            <li key={s} className="flex items-start gap-2 text-xs text-slate-300">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-px" style={{ color: c }} />
              <span>{s}</span>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between pt-3 border-t border-white/[0.08]">
          <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">App 0{idx + 1} / 0{total}</span>
          <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-md border" style={{ color: c, backgroundColor: `${c}15`, borderColor: `${c}40` }}>{app.metric}</span>
        </div>
      </motion.div>
    </article>
  );
}

export default function MobileApps() {
  return (
    <section id="apps" className="relative w-full py-16 px-5 bg-[#01050F] border-t border-white/[0.06] overflow-hidden">
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-accent/15 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-accent mb-3">
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
        <span>SCENE // 07 — APPS &amp; DIGITAL PRODUCTS</span>
      </div>
      <h2 className="text-[1.7rem] sm:text-3xl font-extrabold tracking-[-0.03em] text-white leading-[1.1] mb-2">Specialized mobile solutions.</h2>
      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-10">
        Field-tested applications engineered with native performance, zero-trust security and real-time sync.
      </p>

      <div className="flex flex-col gap-16 sm:gap-20 max-w-xl mx-auto">
        {appSolutions.map((a, i) => (
          <AppCard key={a.id} app={a} idx={i} total={appSolutions.length} />
        ))}
      </div>
    </section>
  );
}
