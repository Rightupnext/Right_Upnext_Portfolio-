import React, { useRef, useState } from 'react';
import { appSolutions } from '../../data/apps';
import { Smartphone, Shield, CheckCircle2, Fingerprint, Radio } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

import { smoothScrollTo } from '../../lib/scrollTo';

/**
 * SCENE 07 — APPS
 * Motion language: GSAP scrubbed timeline built on directional clip-path wipes
 * and masked text lines (a "projector reveal"). It deliberately shares nothing
 * with the horizontal slide of scene 05, the springs of scene 04 or the 3D
 * deck of scene 06.
 */

const icons = {
  'army-project': Shield,
  'krp-mini-app': Fingerprint,
  'nkm-application': Radio,
  'rightup-store': Smartphone,
};

const TRACK_ID = 'scene-07-apps-trigger';
const VH_PER_UNIT = 58; // scroll distance per timeline unit (higher = slower)
const FULL = 'inset(0% 0% 0% 0%)';
// alternate the wipe direction so each reveal feels different
const HIDDEN = (i) => (i % 2 ? 'inset(0% 0% 0% 100%)' : 'inset(100% 0% 0% 0%)');

export default function AppsScene() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const n = appSolutions.length;
  const UNITS = 2 * n - 1; // hold, (wipe, hold) x (n-1)

  useGSAP(
    () => {
      const root = trackRef.current;
      const $ = (sel) => gsap.utils.toArray(sel, root);
      const layers = $('.app-layer');
      const imgs = $('.app-img');
      const copies = $('.app-copy');
      const lines = (c) => gsap.utils.toArray('.copy-line', c);
      const fades = (c) => gsap.utils.toArray('.copy-fade', c);

      gsap.set(copies, { autoAlpha: 0 });
      gsap.set(copies[0], { autoAlpha: 1 });

      const tl = gsap.timeline({
        defaults: { ease: 'power3.inOut' },
        scrollTrigger: {
          id: TRACK_ID,
          trigger: root,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.2,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const u = self.progress * UNITS;
            const idx = Math.min(n - 1, Math.max(0, Math.floor((u + 0.5) / 2)));
            setActive((p) => (p === idx ? p : idx));
          },
        },
      });

      // linear progress bar also fixes the timeline length
      tl.to('.app-bar', { scaleX: 1, ease: 'none', duration: UNITS }, 0);

      for (let i = 1; i < n; i++) {
        const s = 2 * i - 1; // start of transition i
        const prev = copies[i - 1];
        const next = copies[i];

        // outgoing copy
        tl.to(lines(prev), { yPercent: -115, duration: 0.45, stagger: 0.04, ease: 'power2.in' }, s);
        tl.to(fades(prev), { autoAlpha: 0, y: -14, duration: 0.35, stagger: 0.03, ease: 'power2.in' }, s);
        tl.set(prev, { autoAlpha: 0 }, s + 0.5);

        // image wipe
        tl.fromTo(layers[i], { clipPath: HIDDEN(i) }, { clipPath: FULL, duration: 0.85 }, s + 0.1);
        tl.fromTo(imgs[i], { scale: 1.22 }, { scale: 1, duration: 0.95, ease: 'power2.out' }, s + 0.1);
        tl.to(imgs[i - 1], { scale: 1.07, duration: 0.95, ease: 'power1.in' }, s + 0.1);

        // incoming copy
        tl.set(next, { autoAlpha: 1 }, s + 0.5);
        tl.fromTo(lines(next), { yPercent: 115 }, { yPercent: 0, duration: 0.55, stagger: 0.06, ease: 'power3.out' }, s + 0.5);
        tl.fromTo(fades(next), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power2.out' }, s + 0.6);

        // numeral odometer + accent colour
        tl.to('.num-track', { yPercent: -(100 * i) / n, duration: 0.8 }, s + 0.1);
      }
    },
    { scope: trackRef }
  );

  const jumpTo = (i) => {
    const st = ScrollTrigger.getById(TRACK_ID);
    if (!st) return;
    const u = i === 0 ? 0.5 : 2 * i + 0.5;
    smoothScrollTo(st.start + (u / UNITS) * (st.end - st.start));
  };

  return (
    <div
      ref={trackRef}
      id="apps"
      className="relative w-full bg-[#020817]"
      style={{ height: `${100 + UNITS * VH_PER_UNIT}vh` }}
    >
      <div
        className="app-stage apps-stage sticky top-0 w-full h-screen h-svh overflow-hidden flex flex-col px-5 sm:px-10 lg:px-16 xl:px-20 pt-[132px] md:pt-[140px] pb-5 sm:pb-7 [@media(max-height:820px)]:pt-[104px] [@media(max-height:820px)]:pb-3 [@media(max-height:680px)]:pt-[88px]"
        style={{ '--ac': appSolutions[active].accentColor, transition: '--ac 0.8s ease' }}
      >
        <div aria-hidden className="absolute -z-10 top-1/2 right-[10%] -translate-y-1/2 w-[480px] h-[480px] lg:w-[720px] lg:h-[720px] rounded-full blur-[170px] opacity-[0.22] bg-[color:var(--ac)]" />

        {/* HUD */}
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/[0.08] shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-2 h-2 rounded-full bg-accent animate-ping shrink-0" />
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-accent truncate">
            APPS &amp; DIGITAL PRODUCT SOLUTIONS
            </span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 font-mono shrink-0">
            {appSolutions.map((a, i) => (
              <button
                key={a.id}
                type="button"
                onClick={() => jumpTo(i)}
                aria-label={`Show ${a.name}`}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs transition-colors duration-500 ${i === active ? 'bg-accent text-white font-bold' : 'bg-[#061126] text-slate-400 hover:text-white border border-white/[0.05]'}`}
              >
                <span className="hidden xl:inline">{a.name}</span>
                <span className="xl:hidden">0{i + 1}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="apps-body flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-center py-4 sm:py-6 [@media(max-height:820px)]:gap-4 [@media(max-height:820px)]:py-3 [@media(max-height:680px)]:gap-3 [@media(max-height:680px)]:py-2">
          {/* VIEWFINDER — layers wiped in by GSAP */}
          <div className="apps-viewfinder lg:col-span-7 lg:order-2 relative h-[28vh] sm:h-[34vh] lg:h-[min(52vh,500px)] min-h-[190px] [@media(max-height:820px)]:h-[min(42vh,360px)] [@media(max-height:680px)]:h-[min(36vh,260px)] [@media(max-height:680px)]:min-h-[150px]">
            {/* corner brackets tinted by the live accent */}
            {['top-0 left-0 border-t-2 border-l-2 rounded-tl-xl', 'top-0 right-0 border-t-2 border-r-2 rounded-tr-xl', 'bottom-0 left-0 border-b-2 border-l-2 rounded-bl-xl', 'bottom-0 right-0 border-b-2 border-r-2 rounded-br-xl'].map((c) => (
              <i key={c} aria-hidden className={`absolute z-20 w-6 h-6 sm:w-8 sm:h-8 border-[color:var(--ac)] pointer-events-none ${c}`} />
            ))}
            <div className="absolute inset-2 sm:inset-3 rounded-2xl overflow-hidden bg-[#030B1C] border border-white/[0.08] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]">
              {appSolutions.map((a, i) => (
                <div key={a.id} className="app-layer absolute inset-0 bg-[#030B1C]" style={{ clipPath: i === 0 ? FULL : HIDDEN(i) }}>
                  <img
                    src={a.image}
                    alt={a.name}
                    draggable="false"
                    loading="lazy"
                    decoding="async"
                    className="app-img absolute inset-0 w-full h-full object-contain will-change-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030B1C]/55 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute left-3 bottom-3 sm:left-4 sm:bottom-4 font-mono text-[9px] sm:text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-white/80">
                    {a.platform}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* COPY — stacked in one grid cell so the height is always the tallest block */}
          <div className="apps-copy lg:col-span-5 lg:order-1 min-w-0 [@media(max-height:820px)]:min-h-0">
            {/* odometer numeral */}
            <div className="flex items-end gap-4 mb-3 sm:mb-5 [@media(max-height:820px)]:mb-3 [@media(max-height:680px)]:mb-2">
              <div className="h-[3.2rem] sm:h-[4.6rem] overflow-hidden [@media(max-height:820px)]:h-12 [@media(max-height:680px)]:h-10" aria-hidden>
                <div className="num-track will-change-transform">
                  {appSolutions.map((a, i) => (
                    <div key={a.id} className="h-[3.2rem] sm:h-[4.6rem] text-[3.2rem] sm:text-[4.6rem] leading-[3.2rem] sm:leading-[4.6rem] font-black tracking-tighter text-transparent [@media(max-height:820px)]:h-12 [@media(max-height:820px)]:text-5xl [@media(max-height:820px)]:leading-[3rem] [@media(max-height:680px)]:h-10 [@media(max-height:680px)]:text-4xl [@media(max-height:680px)]:leading-10" style={{ WebkitTextStroke: '1.5px var(--ac)' }}>
                      0{i + 1}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-1 pb-2 sm:pb-3">
                <div className="h-px bg-white/10 relative overflow-hidden">
                  <div className="app-bar absolute inset-0 origin-left bg-[color:var(--ac)]" style={{ transform: 'scaleX(0)' }} />
                </div>
              </div>
              <span className="pb-1.5 sm:pb-2.5 font-mono text-[10px] text-slate-500 tabular-nums">/ 0{n}</span>
            </div>

            <div className="grid">
              {appSolutions.map((a) => {
                const Icon = icons[a.id] || Smartphone;
                return (
                  <div key={a.id} className="app-copy col-start-1 row-start-1">
                    <div className="copy-fade inline-flex items-center gap-2 mb-3 font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border [@media(max-height:820px)]:mb-2" style={{ color: a.accentColor, borderColor: `${a.accentColor}55`, backgroundColor: `${a.accentColor}14` }}>
                      <Icon className="w-3.5 h-3.5" /> {a.category}
                    </div>

                    <div className="overflow-hidden pb-[0.12em] -mb-[0.12em]">
                      <h2 className="copy-line text-4xl sm:text-5xl xl:text-[4.2rem] font-extrabold text-white tracking-[-0.045em] leading-[1.02] [@media(max-height:820px)]:text-[clamp(2rem,4vw,3.2rem)]">{a.name}</h2>
                    </div>
                    <div className="overflow-hidden mt-1.5 sm:mt-2 mb-3 sm:mb-4 [@media(max-height:820px)]:mb-2">
                      <h3 className="copy-line text-xs sm:text-sm font-mono text-slate-400">{a.tagline}</h3>
                    </div>

                    <p className="copy-fade text-sm sm:text-[15px] text-slate-300 leading-relaxed mb-4 sm:mb-5 max-w-lg [@media(max-height:820px)]:mb-3 [@media(max-height:680px)]:text-xs [@media(max-height:680px)]:leading-snug">{a.description}</p>

                    <ul className="space-y-2 mb-4 sm:mb-5 [@media(max-height:820px)]:space-y-1 [@media(max-height:820px)]:mb-3">
                      {a.specs.map((sp) => (
                        <li key={sp} className="copy-fade flex items-center gap-2.5 text-xs sm:text-sm text-slate-300 [@media(max-height:680px)]:text-xs">
                          <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: a.accentColor }} />
                          <span>{sp}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="copy-fade pt-3 sm:pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3 text-xs font-mono [@media(max-height:820px)]:pt-2">
                      <span className="text-slate-500 uppercase tracking-widest text-[10px]">Impact</span>
                      <span className="font-bold px-3 py-1 rounded-md border" style={{ color: a.accentColor, backgroundColor: `${a.accentColor}15`, borderColor: `${a.accentColor}40` }}>{a.metric}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="shrink-0 hidden [@media(min-height:820px)]:flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-slate-500">
          <span>Scroll to reveal the next build</span>
          <span className="text-accent">0{active + 1} / 0{n}</span>
        </div>
      </div>
    </div>
  );
}
