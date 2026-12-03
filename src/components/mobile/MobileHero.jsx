import React from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MobileHero() {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section
      id="hero"
      className="
        mobile-hero
        relative w-full
        min-h-[100svh]
        pt-24 pb-10 px-5
        overflow-hidden
        flex flex-col
        items-center
      "
    >
      {/* Dynamic Atmospheric Glow */}
      <div
        className="
          absolute top-16 left-1/2
          -translate-x-1/2
          w-[320px] h-[320px]
          bg-gradient-to-b
          from-[#2563FF]/25
          via-[#3B82F6]/10
          to-transparent
          blur-[90px]
          rounded-full
          pointer-events-none
          -z-10
        "
      />

      {/* Tech Grid subtle background */}
      <div
        className="
          absolute inset-0
          bg-grid-pattern
          bg-[size:32px_32px]
          opacity-10
          pointer-events-none
          -z-10
        "
      />



      {/* Hero Content Block */}
      <div
        className="
          w-full
          max-w-md
          flex-1
          flex flex-col
          items-center
          justify-center
          text-center
          mx-auto
        "
      >
        {/* Eyebrow Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="
            inline-flex
            items-center
            justify-center
            gap-2
            px-3 py-1
            rounded-full
            bg-[#061126]/90
            border border-white/[0.1]
            backdrop-blur-md
            mb-6
          "
        >
          <span className="relative flex h-2 w-2">
            <span
              className="
                animate-ping
                absolute
                inline-flex
                h-full w-full
                rounded-full
                bg-accent
                opacity-75
              "
            />

            <span
              className="
                relative
                inline-flex
                rounded-full
                h-2 w-2
                bg-accent
              "
            />
          </span>

          <span
            className="
              text-[10px]
              font-mono
              uppercase
              tracking-widest
              text-slate-300
            "
          >
            PRODUCT ENGINEERING STUDIO
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="
            mobile-hero-heading
            text-[34px] sm:text-4xl
            font-extrabold
            tracking-tight
            text-white
            leading-[1.12]
            mb-5
          "
        >
          <span className="block text-white">
            Designing Technology
          </span>

          <span
            className="
              block
              bg-gradient-to-r
              from-white
              via-slate-100
              to-slate-400
              bg-clip-text
              text-transparent
            "
          >
            That Moves
          </span>

          <span
            className="
              block
              bg-gradient-to-r
              from-accent
              via-[#60A5FA]
              to-accent-cyan
              bg-clip-text
              text-transparent
            "
          >
            Businesses Forward.
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="
            mobile-hero-subtext
            text-sm
            text-slate-300
            leading-relaxed
            font-normal
            mb-8
            max-w-sm
            mx-auto
          "
        >
          We architect, engineer, and deploy high-performance digital
          products, scalable enterprise software, and transformative
          digital experiences for visionary companies.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="
            mobile-hero-actions
            flex flex-col
            gap-3
            w-full
          "
        >
          <button
            onClick={() => scrollTo('#contact')}
            className="
              w-full
              py-3.5 px-6
              rounded-xl
              text-xs
              uppercase
              tracking-widest
              font-bold
              text-white
              bg-accent
              hover:bg-accent-hover
              shadow-glow-md
              flex items-center
              justify-center
              gap-2
              active:scale-[0.98]
              transition-transform
            "
          >
            <span>Connect</span>

            <ArrowUpRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => scrollTo('#services')}
            className="
              w-full
              py-3 px-6
              rounded-xl
              text-xs
              uppercase
              tracking-widest
              font-semibold
              text-slate-300
              bg-[#061126]/80
              border border-white/[0.08]
              hover:border-accent/40
              flex items-center
              justify-center
              gap-2
              active:scale-[0.98]
              transition-transform
            "
          >
            <span>Explore Capabilities</span>

            <ChevronDown
              className="
                w-3.5 h-3.5
                text-accent
              "
            />
          </button>
        </motion.div>
      </div>

      {/* Bottom Scroll Cue */}
      <div
        className="
          w-full
          pt-8
          flex items-center
          justify-between
          text-[10px]
          font-mono
          text-slate-500
          uppercase
          tracking-widest
        "
      >

        <div
          className="
            flex items-center
            gap-1.5
            text-accent
          "
        >
        </div>
      </div>
    </section>
  );
}