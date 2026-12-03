import React from 'react';
import { partners } from '../../data/partners';

export default function MobilePartners() {
  const marqueeItems = [...partners, ...partners];

  return (
    <section id="clients" className="relative py-14 px-5 bg-[#020817] border-t border-white/[0.06] overflow-hidden">
      {/* Heading */}
      <div className="text-center mb-8">
        <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block mb-1">
          PROUDLY TRUSTED BY INNOVATIVE BRANDS
        </span>
        <h3 className="text-xl font-bold text-white tracking-tight">
          Our Partners & Clients
        </h3>
      </div>

      {/* Touch-Friendly Looping Marquee */}
      <div className="relative w-full overflow-hidden">
        {/* Soft Left & Right Fade Edges */}
        <div className="absolute left-0 top-0 bottom-0 w-12 z-10 bg-gradient-to-r from-[#020817] to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 z-10 bg-gradient-to-l from-[#020817] to-transparent pointer-events-none" />

        <div className="flex items-center gap-4 w-max animate-[marquee_25s_linear_infinite] hover:[animation-play-state:paused]">
          {marqueeItems.map((partner, idx) => (
            <div
              key={`${partner.name}-${idx}`}
              className="w-[140px] h-[95px] shrink-0 rounded-xl bg-[#061126]/80 border border-white/[0.07] p-3 flex items-center justify-center shadow-md"
            >
              <div className="w-full h-full rounded-lg bg-white flex items-center justify-center p-3 overflow-hidden">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  loading="lazy"
                  className="max-w-[110px] max-h-[60px] w-auto h-auto object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
