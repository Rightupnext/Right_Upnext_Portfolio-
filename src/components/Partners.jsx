import React from "react";
import { partners } from "../data/partners";

export default function Partners() {
  // Duplicate the list so the marquee loops continuously
  const marqueeItems = [...partners, ...partners];

  return (
    <section className="relative py-20 px-6 sm:px-8 border-y border-white/[0.06] bg-[#020817] overflow-hidden">
      {/* Heading */}
      <div className="max-w-7xl mx-auto mb-12 text-center">
        <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
          PROUDLY TRUSTED BY INNOVATIVE BRANDS & ENTERPRISES
        </span>

        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-2">
          Our Partners & Clients
        </h3>
      </div>

      {/* Marquee wrapper */}
      <div className="relative w-full overflow-hidden">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-[#020817] to-transparent pointer-events-none" />

        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-[#020817] to-transparent pointer-events-none" />

        {/* Moving track */}
        <div
          className="
            flex items-stretch gap-8 sm:gap-10
            w-max
            animate-[marquee_30s_linear_infinite]
            hover:[animation-play-state:paused]
          "
        >
          {marqueeItems.map((partner, idx) => (
            <div
              key={`${partner.name}-${idx}`}
              className="
    w-[190px] sm:w-[220px]
    min-h-[170px]
    flex-shrink-0
    rounded-2xl
    bg-[#061126]/70
    border border-white/[0.07]
    p-5
    flex
    items-center
    justify-center
    transition-all duration-500
    hover:border-accent/40
    hover:bg-[#08152C]
    hover:-translate-y-1
  "
            >
              {/* Large Logo */}
              <div
                className="
    w-full
    h-[130px]
    rounded-xl
    bg-white
    flex
    items-center
    justify-center
    p-6
    overflow-hidden
  "
              >
                <img
                  src={partner.logo}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="
      max-w-[180px]
      max-h-[110px]
      w-auto
      h-auto
      object-contain
      opacity-100
      transition-transform
      duration-500
      hover:scale-105
    "
                />
              </div>


            </div>
          ))}
        </div>
      </div>
    </section>
  );
}