import React, { useRef } from 'react';
import { products } from '../data/products';
import { Layers, ShieldCheck, ArrowRight, BarChart3, Database, CreditCard } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function Products() {
  const containerRef = useRef(null);

  useGSAP(() => {
    const cards = gsap.utils.toArray('.product-row');

    cards.forEach((card, idx) => {
      gsap.fromTo(card,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });
  }, { scope: containerRef });

  return (
    <section
      id="products"
      ref={containerRef}
      className="relative py-28 sm:py-36 px-6 sm:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-accent/10 blur-[160px] rounded-full pointer-events-none -z-10" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-widest text-accent">
              DIGITAL PRODUCT SUITE
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Powerful Business <br />
            <span className="bg-gradient-to-r from-accent to-[#60A5FA] bg-clip-text text-transparent">
              Digital Products
            </span>
          </h2>
        </div>
        <p className="max-w-md text-sm sm:text-base text-slate-400 leading-relaxed font-normal">
          Modern white-label software solutions designed for businesses, startups, enterprises, and scalable operations.        </p>
      </div>

      {/* Products Showcase Rows */}
      <div className="space-y-16">
        {products.map((product, index) => {
          const isReversed = index % 2 !== 0;
          return (
            <div
              key={product.id}
              className={`product-row grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-8 sm:p-12 rounded-3xl bg-[#030B1C] border border-white/[0.08] hover:border-accent/40 transition-all duration-300 shadow-[0_20px_50px_rgba(0,0,0,0.5)]`}
            >
              {/* Left/Right Text Content */}
              <div className={`lg:col-span-5 flex flex-col justify-center ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                <span className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
                  {product.category}
                </span>
                <h3 className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-2">
                  {product.title}
                </h3>
                <h4 className="text-sm sm:text-base font-medium text-slate-400 mb-6">
                  {product.subtitle}
                </h4>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8">
                  {product.description}
                </p>

                {/* Features Checkpoints */}
                <div className="space-y-2.5 mb-8">
                  {product.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/[0.06]">
                  {product.stats.map((st, sIdx) => (
                    <div key={sIdx}>
                      <div className="text-lg sm:text-xl font-bold text-white tracking-tight">
                        {st.value}
                      </div>
                      <div className="text-[11px] font-mono text-slate-400">
                        {st.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mockup Visual Presentation */}
              <div className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                <div className="relative rounded-2xl bg-[#061126] border border-white/[0.08] p-6 sm:p-8 overflow-hidden shadow-2xl group">
                  {/* Decorative glowing gradient inside mockup */}
                  <div className="absolute top-0 right-0 w-80 h-80 bg-accent/15 blur-[80px] rounded-full pointer-events-none" />

                  {/* Top Window Bar */}
                  <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/[0.06]">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                      <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                      <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                      <span className="ml-3 font-mono text-[11px] text-slate-400">
                        sys_{product.id}.app
                      </span>
                    </div>
                    <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-accent/10 text-accent border border-accent/20">
                      CLUSTER SYNCED
                    </span>
                  </div>

                  {/* Mock Interface Render */}
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="p-3.5 rounded-xl bg-[#08152C] border border-white/[0.05]">
                        <span className="text-[10px] font-mono text-slate-400">GLOBAL REVENUE</span>
                        <div className="text-base font-bold text-white mt-1">$482,910.40</div>
                        <span className="text-[10px] text-emerald-400 font-mono">+14.2% MOM</span>
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#08152C] border border-white/[0.05]">
                        <span className="text-[10px] font-mono text-slate-400">DISPATCHED UNITS</span>
                        <div className="text-base font-bold text-white mt-1">18,429</div>
                        <span className="text-[10px] text-accent font-mono">100% DISPATCHED</span>
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#08152C] border border-white/[0.05]">
                        <span className="text-[10px] font-mono text-slate-400">SYNC LATENCY</span>
                        <div className="text-base font-bold text-white mt-1">18ms</div>
                        <span className="text-[10px] text-slate-400 font-mono">EDGE CACHED</span>
                      </div>
                    </div>

                    {/* Chart / Table Graphic Simulation */}
                    <div className="p-4 rounded-xl bg-[#08152C] border border-white/[0.05] h-48 flex flex-col justify-between">
                      <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                        <span>LIVE TRANSACTION TELEMETRY</span>
                        <span className="text-emerald-400 animate-pulse">● STREAMING</span>
                      </div>
                      <div className="flex items-end justify-between gap-2 h-28 pt-4">
                        {[40, 65, 30, 85, 55, 95, 75, 60, 90, 80, 100, 85].map((val, bIdx) => (
                          <div key={bIdx} className="w-full flex flex-col items-center gap-1">
                            <div
                              className="w-full bg-gradient-to-t from-accent/40 to-accent rounded-t transition-all duration-500 group-hover:brightness-125"
                              style={{ height: `${val}%` }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

