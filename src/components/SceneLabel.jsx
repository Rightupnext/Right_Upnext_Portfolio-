import React from "react";
import { motion } from "framer-motion";

export default function SceneLabel({
  children,
  className = "",
  scene = "",
}) {
  const isInlineHud = className.includes("border-b-0") || className.includes("pb-0");

  if (isInlineHud) {
    // When used inside an existing HUD row (e.g. ProjectsScene, ProductsScene, AppsScene, ContactScene)
    return (
      <div
        data-scene-label="true"
        data-scene={scene}
        className={`inline-flex items-center gap-2.5 sm:gap-3 min-w-0 ${className}`}
      >
        {/* Glowing pulsing accent dot */}
        <span className="relative flex h-2 sm:h-2.5 w-2 sm:w-2.5 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex rounded-full h-full w-full bg-accent shadow-[0_0_12px_rgba(37,99,255,0.9)]" />
        </span>

        {/* High-visibility prominent chapter title */}
        <span
          className="
            font-mono
            text-xs
            sm:text-sm
            lg:text-base
            font-bold
            uppercase
            tracking-[0.18em]
            sm:tracking-[0.25em]
            bg-gradient-to-r
            from-white
            via-[#93C5FD]
            to-[#3B82F6]
            bg-clip-text
            text-transparent
            truncate
          "
        >
          {children}
        </span>
      </div>
    );
  }

  // Standalone chapter announcement banner (FutureReadyScene, EngineeringScene, ServicesScene, and all mobile sections)
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      data-scene-label="true"
      data-scene={scene}
      className={`relative w-full min-w-0 ${className}`}
    >
      {/* Top Sophisticated Divider Line */}
      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-accent/40 to-transparent mb-2.5 sm:mb-3 opacity-80" />

      {/* Main Chapter Announcement Panel */}
      <div
        className="
          relative
          w-full
          rounded-xl
          sm:rounded-2xl
          bg-gradient-to-r
          from-accent/[0.05]
          via-[#030B1C]/90
          to-accent/[0.05]
          border
          border-white/[0.08]
          backdrop-blur-md
          px-4
          sm:px-6
          py-3
          sm:py-3.5
          flex
          items-center
          justify-between
          gap-3
          sm:gap-4
          overflow-hidden
          shadow-[0_4px_24px_rgba(0,0,0,0.45)]
        "
      >
        {/* Ambient Subtle Accent Glow */}
        <div className="absolute -top-10 left-1/4 w-32 sm:w-48 h-20 bg-accent/20 blur-2xl rounded-full pointer-events-none" />

        {/* Left: Glowing Accent Indicator + Chapter Title */}
        <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent shadow-[0_0_12px_rgba(37,99,255,0.95)]" />
          </span>

          <h3
            className="
              font-mono
              text-xs
              sm:text-sm
              md:text-base
              lg:text-lg
              font-bold
              uppercase
              tracking-[0.18em]
              sm:tracking-[0.25em]
              bg-gradient-to-r
              from-white
              via-[#93C5FD]
              to-[#3B82F6]
              bg-clip-text
              text-transparent
              truncate
              select-none
            "
          >
            {children}
          </h3>
        </div>

        {/* Right: Technical Scene Chapter Badge */}
        {scene && (
          <div
            className="
              font-mono
              text-[10px]
              sm:text-xs
              font-semibold
              uppercase
              tracking-widest
              text-accent-cyan
              bg-accent/15
              border
              border-accent/30
              px-2.5
              sm:px-3
              py-0.5
              sm:py-1
              rounded-full
              shrink-0
              shadow-[0_0_12px_rgba(37,99,255,0.25)]
              flex
              items-center
              gap-1.5
            "
          >
            <span className="hidden sm:inline text-accent/60 text-[9px]">SCENE</span>
            <span>{scene}</span>
          </div>
        )}
      </div>

      {/* Bottom Sophisticated Divider Line */}
      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-accent/25 to-transparent mt-2.5 sm:mt-3 opacity-70" />
    </motion.div>
  );
}
