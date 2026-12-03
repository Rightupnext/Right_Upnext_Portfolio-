import React, { useState } from 'react';
import { testimonials } from '../../data/testimonials';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MobileTestimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  const activeReview = testimonials[activeIdx] || testimonials[0];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="relative w-full py-16 px-5 bg-[#01050F] border-t border-white/[0.06] overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-accent/15 blur-[120px] rounded-full pointer-events-none -z-10" />

      {/* Scene Category Tag */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/[0.06]">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-accent">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
          <span>SCENE // 08 — CLIENT VALIDATION</span>
        </div>

        <span className="font-mono text-[10px] text-slate-400">
          0{activeIdx + 1} / 0{testimonials.length}
        </span>
      </div>

      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight mb-2">
          Executive Testimonials.
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
          Direct feedback from founders and engineering leaders whose digital products we've brought to life.
        </p>
      </div>

      {/* Testimonial Active Card */}
      <div className="relative rounded-2xl bg-[#030B1C] border border-white/[0.1] p-5 shadow-xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeReview.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            {/* 5 Cyan Stars */}
            <div className="flex items-center gap-1 mb-4 pb-3 border-b border-white/[0.06]">
              {[...Array(activeReview.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-cyan-400 text-cyan-400" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="text-sm sm:text-base font-medium text-white tracking-normal leading-relaxed mb-6 italic">
              "{activeReview.quote}"
            </blockquote>

            {/* Author Credential */}
            <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
              <div className="flex items-center gap-3">
                {/* Company Logo in glowing cyan ring */}
                <div className="w-11 h-11 rounded-full bg-[#061126] border-2 border-cyan-400 flex items-center justify-center overflow-hidden shrink-0 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                  <img
                    src={activeReview.logo}
                    alt={activeReview.company}
                    loading="lazy"
                    className="w-full h-full object-contain p-1"
                  />
                </div>

                <div>
                  <div className="text-sm font-bold text-white tracking-tight">
                    {activeReview.author}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {activeReview.role} • <span className="text-slate-300">{activeReview.company}</span>
                  </div>
                </div>
              </div>

              <Quote className="w-6 h-6 text-cyan-400/30 shrink-0" />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Pagination Controls */}
        <div className="flex items-center justify-between pt-5 mt-4 border-t border-white/[0.06]">
          {/* Dots indicator */}
          <div className="flex items-center gap-1.5">
            {testimonials.map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => setActiveIdx(dotIdx)}
                aria-label={`Go to testimonial ${dotIdx + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  dotIdx === activeIdx ? 'w-6 bg-accent' : 'w-2 bg-white/20'
                }`}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-slate-300 hover:text-white active:scale-95 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-slate-300 hover:text-white active:scale-95 transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
