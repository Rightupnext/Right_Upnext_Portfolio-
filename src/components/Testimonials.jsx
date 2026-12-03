import React, { useRef } from 'react';
import { testimonials } from '../data/testimonials';
import { Star, Quote, Award } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo('.testimonial-card',
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      className="relative py-28 sm:py-36 px-6 sm:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Background Section Glow */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 blur-[150px] rounded-full pointer-events-none -z-10" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-widest text-accent">
              COMMERCIAL IMPACT
            </span>
          </div>
          <h2 className="
  text-3xl sm:text-5xl
  font-extrabold
  tracking-[-0.035em]
  text-white
  leading-[1.05]
">
            Client Success & <br />
            <span className="bg-gradient-to-r from-accent to-[#60A5FA] bg-clip-text text-transparent">
              Industry Validation.
            </span>
          </h2>
        </div>
        <p className="max-w-md text-sm sm:text-base text-slate-400 leading-relaxed font-normal">
          Direct feedback from enterprise engineering leaders, venture founders, and operations directors who rely on our software.
        </p>
      </div>

      {/* Testimonials Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((item, index) => {
          return (
            <div
              key={item.id}
              className="
  testimonial-card
  group
  relative
  rounded-3xl
  bg-[#030B1C]
  border border-white/[0.08]
  hover:border-cyan-400/40
  p-8 sm:p-10
  transition-all duration-500
  hover:-translate-y-1
  hover:shadow-[0_20px_50px_-15px_rgba(34,211,238,0.18)]
  flex flex-col justify-between
"
            >
              <div>
                {/* Rating Stars & Metrics */}
                <div className="flex items-center mb-7">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, rIdx) => (
                      <Star
                        key={rIdx}
                        className="w-4 h-4 fill-cyan-400 text-cyan-400"
                      />
                    ))}
                  </div>
                </div>

                {/* Quote */}
                <p className="
  text-sm sm:text-[15px]
  text-slate-200
  leading-8
  font-medium
  mb-8
  tracking-[0.01em]
">
                  "{item.quote}"
                </p>
              </div>

              {/* Author & Company */}
              <div className="pt-6 border-t border-white/[0.06] flex items-center justify-between">

                <div className="flex items-center gap-4">

                  {/* Company Logo */}
                  <div className="w-14 h-14 rounded-full bg-[#061126] border-2 border-cyan-400 flex items-center justify-center overflow-hidden shadow-[0_0_25px_rgba(34,211,238,0.25)]">
                    <img
                      src={item.logo}
                      alt={item.company}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Author */}
                  <div>
                    <h4 className="text-sm font-bold text-white tracking-tight">
                      {item.author}
                    </h4>

                    <p className="text-xs text-slate-400 mt-1">
                      {item.role} <span className="text-slate-500">at</span>{" "}
                      <span className="text-slate-300">
                        {item.company}
                      </span>
                    </p>
                  </div>

                </div>

                {/* Quote Mark */}
                <div className="text-cyan-400/20">
                  <Quote className="w-8 h-8 fill-current" />
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

