import React, { useRef } from "react";
import { projects } from "../data/projects";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const containerRef = useRef(null);
  const viewCursorRef = useRef(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".project-card");
      const cursor = viewCursorRef.current;

      // ============================================================
      // CARD REVEAL
      // ============================================================
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 50,
            scale: 0.96,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // ============================================================
      // VIEW CURSOR
      // ============================================================
      const moveCursor = (e) => {
        if (!cursor) return;

        gsap.to(cursor, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.18,
          ease: "power3.out",
          overwrite: true,
        });
      };

      const showCursor = (e) => {
        if (!cursor) return;

        gsap.set(cursor, {
          x: e.clientX,
          y: e.clientY,
        });

        gsap.to(cursor, {
          opacity: 1,
          scale: 1,
          duration: 0.25,
          ease: "power3.out",
        });
      };

      const hideCursor = () => {
        if (!cursor) return;

        gsap.to(cursor, {
          opacity: 0,
          scale: 0.5,
          duration: 0.2,
          ease: "power2.out",
        });
      };

      cards.forEach((card) => {
        card.addEventListener("mousemove", moveCursor);
        card.addEventListener("mouseenter", showCursor);
        card.addEventListener("mouseleave", hideCursor);
      });

      return () => {
        cards.forEach((card) => {
          card.removeEventListener("mousemove", moveCursor);
          card.removeEventListener("mouseenter", showCursor);
          card.removeEventListener("mouseleave", hideCursor);
        });
      };
    },
    {
      scope: containerRef,
    }
  );

  return (
    <section
      id="work"
      ref={containerRef}
      className="
        relative
        w-full
        py-24
        sm:py-32
        lg:py-36
        px-5
        sm:px-7
        lg:px-8
        overflow-hidden
      "
    >
      {/* ==========================================================
          BACKGROUND GLOW
      ========================================================== */}

      <div
        className="
          absolute
          top-[20%]
          right-[-200px]
          w-[650px]
          h-[650px]
          rounded-full
          bg-accent/[0.08]
          blur-[160px]
          pointer-events-none
          -z-10
        "
      />

      <div
        className="
          absolute
          bottom-[10%]
          left-[-250px]
          w-[500px]
          h-[500px]
          rounded-full
          bg-blue-500/[0.05]
          blur-[140px]
          pointer-events-none
          -z-10
        "
      />

      {/* ==========================================================
          VIEW CURSOR
      ========================================================== */}

      <div
        ref={viewCursorRef}
        className="
          fixed
          left-0
          top-0
          z-[99999]
          pointer-events-none
          opacity-0
          scale-50
          -translate-x-1/2
          -translate-y-1/2
          hidden
          lg:block
        "
      >
        <div
          className="
            w-[82px]
            h-[82px]
            rounded-full
            flex
            items-center
            justify-center

            bg-accent

            border
            border-white/30

            shadow-[0_0_50px_rgba(37,99,255,0.5)]
          "
        >
          <span
            className="
              text-[10px]
              font-mono
              font-bold
              tracking-[0.28em]
              text-white
            "
          >
            VIEW
          </span>
        </div>
      </div>

      {/* ==========================================================
          SECTION HEADER
      ========================================================== */}

      <div
        className="
          max-w-[1500px]
          mx-auto
          mb-14
          sm:mb-16
          lg:mb-20

          flex
          flex-col
          lg:flex-row
          lg:items-end
          lg:justify-between

          gap-8
        "
      >
        {/* LEFT */}

        <div className="max-w-3xl">
          <div
            className="
              flex
              items-center
              gap-3
              mb-4
            "
          >
            <span
              className="
                w-2
                h-2
                rounded-full
                bg-accent
                shadow-[0_0_15px_rgba(37,99,255,0.8)]
                animate-pulse
              "
            />

            <span
              className="
                text-[10px]
                sm:text-xs
                font-mono
                uppercase
                tracking-[0.28em]
                text-accent
              "
            >
              FLAGSHIP CASE STUDIES
            </span>
          </div>

          <h2
            className="
              text-[2.4rem]
              sm:text-5xl
              lg:text-6xl
              xl:text-7xl

              font-extrabold
              tracking-[-0.04em]
              leading-[0.95]

              text-white
            "
          >
            Crafted Digital
            <br />

            <span
              className="
                bg-gradient-to-r
                from-accent
                via-[#60A5FA]
                to-[#93C5FD]

                bg-clip-text
                text-transparent
              "
            >
              Experiences.
            </span>
          </h2>
        </div>

        {/* RIGHT */}

        <div className="max-w-lg lg:pb-2">
          <p
            className="
              text-sm
              sm:text-base

              text-slate-400

              leading-[1.8]

              max-w-lg
            "
          >
            An editorial selection of mission-critical platforms,
            high-velocity digital products, and brand ecosystems we've
            engineered.
          </p>
        </div>
      </div>

      {/* ==========================================================
          PROJECT GRID
      ========================================================== */}

      <div
        className="
          max-w-[1500px]
          mx-auto

          grid
          grid-cols-12

          gap-5
          sm:gap-7
          lg:gap-8
        "
      >
        {projects.map((project) => {
          return (
            <a
              key={project.id}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`
                project-card
                ${project.aspect}

                group
                relative
                block

                h-[470px]
                sm:h-[530px]
                lg:h-[590px]

                overflow-hidden

                rounded-[26px]
                sm:rounded-[30px]

                bg-[#020817]

                border
                border-white/[0.10]

                cursor-none

                transition-all
                duration-500

                hover:border-accent/60

                hover:shadow-[0_30px_100px_-30px_rgba(37,99,255,0.45)]

                isolate
              `}
            >
              {/* ==================================================
                  IMAGE
              ================================================== */}

              <div
                className="
                  absolute
                  inset-0
                  z-0

                  overflow-hidden

                  rounded-[26px]
                  sm:rounded-[30px]

                  bg-[#020817]
                "
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  draggable="false"
                  className="
                    project-image

                    w-full
                    h-full

                    object-cover
                    object-center

                    scale-[1.01]

                    transition-transform
                    duration-[1200ms]
                    ease-[cubic-bezier(0.22,1,0.36,1)]

                    group-hover:scale-[1.055]
                  "
                />
              </div>

              {/* ==================================================
                  IMAGE DARKENING
              ================================================== */}

              <div
                className="
                  absolute
                  inset-0
                  z-10

                  bg-black/[0.08]

                  group-hover:bg-black/[0.02]

                  transition-colors
                  duration-700

                  pointer-events-none
                "
              />

              {/* ==================================================
                  TOP IMAGE VIGNETTE
              ================================================== */}

              <div
                className="
                  absolute
                  inset-x-0
                  top-0
                  z-10

                  h-[35%]

                  bg-gradient-to-b
                  from-black/45
                  via-black/10
                  to-transparent

                  pointer-events-none
                "
              />

              {/* ==================================================
                  BOTTOM IMAGE TRANSITION
              ================================================== */}

              <div
                className="
                  absolute
                  inset-x-0
                  bottom-0
                  z-10

                  h-[55%]

                  bg-gradient-to-t
                  from-[#020817]/95
                  via-[#020817]/35
                  to-transparent

                  pointer-events-none
                "
              />

              {/* ==================================================
                  TOP META
              ================================================== */}

              <div
                className="
                  absolute
                  top-5
                  left-5
                  sm:top-7
                  sm:left-7

                  z-30

                  flex
                  items-center
                  gap-2
                "
              >
                <span
                  className="
                    flex
                    items-center
                    gap-2

                    rounded-full

                    px-3
                    py-1.5

                    bg-black/35
                    backdrop-blur-md

                    border
                    border-white/15

                    text-[9px]
                    sm:text-[10px]

                    font-mono
                    uppercase
                    tracking-[0.18em]

                    text-white
                  "
                >
                  <span
                    className="
                      w-1.5
                      h-1.5
                      rounded-full
                      bg-accent
                      shadow-[0_0_10px_rgba(37,99,255,0.9)]
                    "
                  />

                  {project.category || project.subtitle || "CASE STUDY"}
                </span>
              </div>

              {/* ==================================================
                  PREMIUM CONTENT PANEL
              ================================================== */}

              <div
                className="
                  absolute

                  left-4
                  right-4
                  bottom-4

                  sm:left-6
                  sm:right-6
                  sm:bottom-6

                  z-30

                  rounded-[20px]
                  sm:rounded-[24px]

                  bg-[#020817]/88

                  backdrop-blur-2xl

                  border
                  border-white/[0.13]

                  shadow-[0_20px_70px_rgba(0,0,0,0.38)]

                  p-5
                  sm:p-6
                  lg:p-7

                  transition-all
                  duration-500

                  group-hover:border-white/[0.23]
                  group-hover:bg-[#020817]/92

                  group-hover:-translate-y-1
                "
              >
                {/* ==================================================
                    TITLE
                ================================================== */}

                <h3
                  className="
                    text-[1.75rem]
                    sm:text-3xl
                    lg:text-4xl
                    xl:text-[2.7rem]

                    font-bold

                    text-white

                    tracking-[-0.025em]

                    leading-[1.02]

                    mb-3
                    sm:mb-4

                    transition-transform
                    duration-500

                    group-hover:translate-x-1
                  "
                >
                  {project.title}
                </h3>

                {/* ==================================================
                    DESCRIPTION
                ================================================== */}

                <p
                  className="
                    max-w-2xl

                    text-[12px]
                    sm:text-sm
                    lg:text-[15px]

                    text-slate-300

                    leading-[1.65]

                    mb-5
                    sm:mb-6
                  "
                >
                  {project.description}
                </p>

                {/* ==================================================
                    BOTTOM ROW
                ================================================== */}

                <div
                  className="
                    flex
                    flex-col
                    sm:flex-row
                    sm:items-center
                    sm:justify-between

                    gap-4
                  "
                >
                  {/* TAGS */}

                  <div
                    className="
                      flex
                      flex-wrap
                      gap-2
                    "
                  >
                    {project.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="
                          text-[9px]
                          sm:text-[10px]

                          font-mono
                          uppercase

                          tracking-[0.08em]

                          px-2.5
                          py-1.5

                          rounded-md

                          bg-white/[0.06]

                          border
                          border-white/[0.12]

                          text-slate-200

                          transition-all
                          duration-300

                          group-hover:border-accent/40
                          group-hover:bg-accent/[0.08]
                        "
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* VIEW PROJECT */}

                  <div
                    className="
                      flex
                      items-center
                      gap-2

                      shrink-0

                      text-[10px]
                      sm:text-[11px]

                      font-mono
                      uppercase

                      tracking-[0.18em]

                      text-white/80

                      transition-all
                      duration-300

                      group-hover:text-white
                    "
                  >
                    <span>VIEW PROJECT</span>

                    <span
                      className="
                        text-accent
                        text-sm

                        transition-transform
                        duration-300

                        group-hover:translate-x-1
                      "
                    >
                      →
                    </span>
                  </div>
                </div>
              </div>

              {/* ==================================================
                  OUTER FRAME
              ================================================== */}

              <div
                className="
                  absolute
                  inset-0
                  z-40

                  rounded-[26px]
                  sm:rounded-[30px]

                  border
                  border-white/[0.10]

                  pointer-events-none

                  group-hover:border-accent/60

                  transition-colors
                  duration-500
                "
              />

              {/* ==================================================
                  INNER FRAME
              ================================================== */}

              <div
                className="
                  absolute
                  inset-[1px]
                  z-40

                  rounded-[25px]
                  sm:rounded-[29px]

                  border
                  border-white/[0.06]

                  pointer-events-none

                  group-hover:border-white/[0.18]

                  transition-colors
                  duration-500
                "
              />
            </a>
          );
        })}
      </div>
    </section>
  );
}