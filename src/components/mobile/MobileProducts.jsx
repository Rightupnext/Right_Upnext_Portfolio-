import React, { useEffect, useRef, useState } from 'react';
import { products } from '../../data/products';
import { CheckCircle2, ArrowRight, MessageSquare } from 'lucide-react';

const WHATSAPP_NUMBER = '919159260221';

/**
 * SCENE 06 (phones / small touch) — swipeable snap carousel.
 * Native scroll-snap + IntersectionObserver; zero animation libraries.
 * The focused card scales up, neighbours recede.
 */
export default function MobileProducts() {
  const scroller = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = scroller.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.i));
        });
      },
      { root, threshold: 0.6 }
    );
    root.querySelectorAll('[data-i]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const goTo = (i) => {
    const el = scroller.current?.querySelector(`[data-i="${i}"]`);
    el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  const book = (title) => {
    const text = `Hi Right Up Next, I would like to know more about and book a demo for ${title}.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="products" className="relative w-full py-16 bg-[#020817] border-t border-white/[0.06] overflow-hidden">
      <div className="absolute top-1/3 left-1/3 w-72 h-72 bg-accent/15 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="px-5">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-accent mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
          <span>SCENE // 06 — BUSINESS DIGITAL PRODUCTS</span>
        </div>
        <h2 className="text-[1.7rem] sm:text-3xl font-extrabold tracking-[-0.03em] text-white leading-[1.1] mb-2">Business digital products.</h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
          Scalable white-label and enterprise platforms built to accelerate day-to-day operations. Swipe to explore.
        </p>
      </div>

      <div ref={scroller} className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar px-5 pb-2 [scroll-padding:0_20px] [-webkit-overflow-scrolling:touch]">
        {products.map((p, i) => (
          <article
            key={p.id}
            data-i={i}
            className={`snap-center shrink-0 w-[86%] sm:w-[62%] rounded-[24px] p-px bg-gradient-to-br from-white/20 via-white/[0.05] to-accent/30 transition-all duration-500 ease-out ${i === active ? 'scale-100 opacity-100' : 'scale-[0.95] opacity-60'}`}
          >
            <div className="h-full rounded-[23px] bg-[#030B1C] p-4 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[9px] uppercase tracking-wider text-accent font-semibold truncate pr-2">{p.category}</span>
                <span className="font-mono text-[10px] text-slate-500 shrink-0">0{i + 1}/0{products.length}</span>
              </div>

              <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#061126] border border-white/[0.06] mb-4">
                <img src={p.image} alt={p.title} loading="lazy" draggable="false" className="absolute inset-0 w-full h-full object-contain p-2" />
              </div>

              <h3 className="text-xl font-extrabold text-white tracking-tight">{p.title}</h3>
              <p className="text-[11px] font-mono text-slate-400 mb-3">{p.subtitle}</p>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">{p.description}</p>

              <ul className="space-y-2 mb-4">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-px" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-3 gap-2 py-3 mb-4 border-y border-white/[0.06] text-center mt-auto">
                {p.stats.map((s) => (
                  <div key={s.label}>
                    <div className="text-base font-black text-white">{s.value}</div>
                    <div className="text-[9px] font-mono text-slate-400 leading-tight">{s.label}</div>
                  </div>
                ))}
              </div>

              <button onClick={() => book(p.title)} className="w-full py-3 rounded-xl text-xs uppercase tracking-widest font-bold text-white bg-accent shadow-glow-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-transform">
                Book Demo <MessageSquare className="w-3.5 h-3.5" />
              </button>
              <a href="#contact" className="mt-2.5 py-2 text-xs font-semibold text-slate-400 flex items-center justify-center gap-1.5">
                Talk to our engineers <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="flex items-center justify-center gap-2 mt-5">
        {products.map((p, i) => (
          <button key={p.id} aria-label={`Go to ${p.title}`} onClick={() => goTo(i)} className="py-2">
            <span className={`block h-1.5 rounded-full transition-all duration-500 ${i === active ? 'w-8 bg-accent' : 'w-2 bg-white/20'}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
