import React, { useRef, useState } from "react";
import { projects } from "../../data/projects";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { smoothScrollTo } from "../../lib/scrollTo";

gsap.registerPlugin(ScrollTrigger);

// Scroll distance (in viewport heights) spent on each project. Higher = slower.
const PER_STEP_VH = 130;

const padIndex = (num) => String(num).padStart(2, "0");

export default function ProjectsScene({ mobile = false }) {
  const trackRef = useRef(null);
  const containerRef = useRef(null);
  const horizontalTrackRef = useRef(null);
  const viewCursorRef = useRef(null);

  const [currentIdx, setCurrentIdx] = useState(0);

  const skipProjects = () => {
    const next = trackRef.current?.nextElementSibling;

    if (next) {
      smoothScrollTo(next);
    }
  };

  useGSAP(
    () => {
      const total = projects.length;

      const slides = gsap.utils.toArray(".project-slide");
      const cards = gsap.utils.toArray(".project-card");

      const cursor = viewCursorRef.current;

      const MOVE = 1;
      const HOLD = 0.4;
      const STEP = MOVE + HOLD;
      const steps = total - 1;

      const tl = gsap.timeline({
        defaults: {
          ease: "power2.inOut",
        },

        scrollTrigger: {
          trigger: trackRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.6,
          invalidateOnRefresh: true,

          onUpdate: (self) => {
            const t = self.progress * (steps * STEP + HOLD);

            const idx = Math.min(
              total - 1,
              Math.max(
                0,
                Math.floor((t + MOVE * 0.5) / STEP)
              )
            );

            setCurrentIdx((p) =>
              p === idx ? p : idx
            );
          },
        },
      });

      // ============================================================
      // INITIAL RESTING STATE FOR NON-ACTIVE SLIDES
      // ============================================================

      slides.forEach((slide, i) => {
        const img = slide.querySelector(
          ".project-slide-image"
        );

        const text = slide.querySelector(
          ".project-slide-text"
        );

        if (i > 0) {
          if (img) {
            gsap.set(img, {
              scale: 0.94,
              filter: "brightness(0.72)",
            });
          }

          if (text) {
            gsap.set(text, {
              y: 32,
              opacity: 0.25,
            });
          }
        }
      });

      tl.to(
        {},
        {
          duration: HOLD,
        },
        0
      );

      // ============================================================
      // PROJECT TRANSITIONS
      // ============================================================

      for (let i = 1; i < total; i++) {
        const at =
          (i - 1) * STEP + HOLD;

        const prevImg =
          slides[i - 1].querySelector(
            ".project-slide-image"
          );

        const prevText =
          slides[i - 1].querySelector(
            ".project-slide-text"
          );

        const img =
          slides[i].querySelector(
            ".project-slide-image"
          );

        const text =
          slides[i].querySelector(
            ".project-slide-text"
          );

        // ----------------------------------------------------------
        // HORIZONTAL MOVEMENT
        // ----------------------------------------------------------

        tl.to(
          horizontalTrackRef.current,
          {
            xPercent:
              (-100 * i) / total,
            duration: MOVE,
          },
          at
        );

        // ----------------------------------------------------------
        // PREVIOUS IMAGE
        // ----------------------------------------------------------

        if (prevImg) {
          tl.to(
            prevImg,
            {
              scale: 0.94,
              filter: "brightness(0.72)",
              duration: MOVE,
            },
            at
          );
        }

        // ----------------------------------------------------------
        // PREVIOUS TEXT
        // ----------------------------------------------------------

        if (prevText) {
          tl.to(
            prevText,
            {
              y: -20,
              opacity: 0.25,
              duration: MOVE,
            },
            at
          );
        }

        // ----------------------------------------------------------
        // CURRENT IMAGE
        // ----------------------------------------------------------

        if (img) {
          tl.to(
            img,
            {
              scale: 1,
              filter: "brightness(1)",
              duration: MOVE,
              ease: "power2.out",
            },
            at
          );
        }

        // ----------------------------------------------------------
        // CURRENT TEXT
        // ----------------------------------------------------------

        if (text) {
          tl.to(
            text,
            {
              y: 0,
              opacity: 1,
              duration: MOVE,
              ease: "power2.out",
            },
            at + 0.12
          );
        }

        // ----------------------------------------------------------
        // HOLD
        // ----------------------------------------------------------

        tl.to(
          {},
          {
            duration: HOLD,
          },
          at + MOVE
        );
      }

      // ============================================================
      // CUSTOM POINTER CURSOR
      // FINE POINTER DEVICES ONLY
      // ============================================================

      const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
      ).matches;

      if (!cursor || !finePointer) {
        return;
      }

      let hovering = false;
      let raf = 0;

      const last = {
        x: -999,
        y: -999,
      };

      const moveX = gsap.quickTo(
        cursor,
        "x",
        {
          duration: 0.18,
          ease: "power3.out",
        }
      );

      const moveY = gsap.quickTo(
        cursor,
        "y",
        {
          duration: 0.18,
          ease: "power3.out",
        }
      );

      const show = () => {
        hovering = true;

        gsap.killTweensOf(
          cursor,
          "opacity,scale"
        );

        gsap.set(cursor, {
          x: last.x,
          y: last.y,
        });

        gsap.to(cursor, {
          opacity: 1,
          scale: 1,
          duration: 0.25,
          ease: "power3.out",
        });
      };

      const hide = () => {
        if (!hovering) {
          return;
        }

        hovering = false;

        gsap.killTweensOf(
          cursor,
          "opacity,scale"
        );

        gsap.to(cursor, {
          opacity: 0,
          scale: 0.5,
          duration: 0.2,
          ease: "power2.out",
        });
      };

      const onMove = (e) => {
        last.x = e.clientX;
        last.y = e.clientY;

        if (hovering) {
          moveX(last.x);
          moveY(last.y);
        }
      };

      const verify = () => {
        raf = 0;

        if (!hovering) {
          return;
        }

        const el = document.elementFromPoint(
          last.x,
          last.y
        );

        if (
          !el ||
          !el.closest(".project-card")
        ) {
          hide();
        }
      };

      const onScroll = () => {
        if (
          hovering &&
          !raf
        ) {
          raf =
            requestAnimationFrame(
              verify
            );
        }
      };

      const onEnter = (e) => {
        last.x = e.clientX;
        last.y = e.clientY;

        show();
      };

      window.addEventListener(
        "pointermove",
        onMove,
        {
          passive: true,
        }
      );

      window.addEventListener(
        "scroll",
        onScroll,
        {
          passive: true,
        }
      );

      window.addEventListener(
        "blur",
        hide
      );

      document.addEventListener(
        "mouseleave",
        hide
      );

      cards.forEach((card) => {
        card.addEventListener(
          "pointerenter",
          onEnter
        );

        card.addEventListener(
          "pointerleave",
          hide
        );
      });

      const exitTrigger =
        ScrollTrigger.create({
          trigger:
            trackRef.current,
          start: "top top",
          end: "bottom bottom",

          onLeave: hide,
          onLeaveBack: hide,
        });

      return () => {
        cancelAnimationFrame(
          raf
        );

        exitTrigger.kill();

        window.removeEventListener(
          "pointermove",
          onMove
        );

        window.removeEventListener(
          "scroll",
          onScroll
        );

        window.removeEventListener(
          "blur",
          hide
        );

        document.removeEventListener(
          "mouseleave",
          hide
        );

        cards.forEach((card) => {
          card.removeEventListener(
            "pointerenter",
            onEnter
          );

          card.removeEventListener(
            "pointerleave",
            hide
          );
        });

        gsap.killTweensOf(
          cursor
        );

        gsap.set(cursor, {
          opacity: 0,
          scale: 0.5,
        });
      };
    },
    {
      scope: trackRef,
    }
  );

  return (
    <div
      ref={trackRef}
      id="work"
      className="
        relative
        w-full
        bg-[#01050F]
        font-['Manrope']
      "
      style={{
        height: `${100 +
          (projects.length - 1) *
          PER_STEP_VH
          }vh`,
      }}
    >

      {/* ==========================================================
          CUSTOM VIEW CURSOR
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
        "
      >

        <div
          className="
            w-[76px]
            h-[76px]
            rounded-full
            flex
            items-center
            justify-center

            bg-accent

            border
            border-white/40

            shadow-[0_0_40px_rgba(37,99,255,0.55)]
          "
        >

          <span
            className="
    text-[10px]
    font-mono
    font-bold
    tracking-[0.25em]
    text-white
    !text-white
  "
            style={{ color: "#ffffff" }}
          >
            VIEW
          </span>

        </div>

      </div>


      {/* ==========================================================
          STICKY VIEWPORT
      ========================================================== */}

      <div
        ref={containerRef}
        className="
          sticky
          top-0
          w-full
          h-screen
          h-svh

          flex
          flex-col
          justify-between

          pt-[116px]
          md:pt-[128px]

          pb-5
          sm:pb-6

          px-6
          sm:px-10
          lg:px-16

          overflow-hidden
        "
      >

        {/* ========================================================
            TOP HEADER
        ======================================================== */}

        <div
          className="
            relative
            z-30

            flex
            items-center
            justify-between

            pb-3.5

            border-b
            border-white/[0.08]
          "
        >

          {/* LEFT */}

          <div
            className="
              flex
              items-center
              gap-3
              min-w-0
            "
          >

            <span
              className="
                w-2
                h-2
                rounded-full
                bg-accent
                animate-ping
                shrink-0
              "
            />

            <span
              className="
                font-mono
                text-[10px]
                sm:text-xs
                uppercase
                tracking-widest
                text-accent
                truncate
              "
            >
              OUR PROJECTS
            </span>

          </div>


          {/* RIGHT */}

          <div
            className="
              flex
              items-center
              gap-4

              font-mono
              text-xs

              shrink-0
            "
          >

            <span
              className="
                text-white
                font-bold
                text-sm
              "
            >
              {padIndex(
                currentIdx + 1
              )}

              <span
                className="
                  text-slate-500
                  font-normal
                "
              >
                {" "}
                /{" "}
                {padIndex(
                  projects.length
                )}
              </span>

            </span>


            {/* PROGRESS BAR */}

            <div
              className="
                hidden
                sm:block
                w-24
                h-1
                bg-white/10
                rounded-full
                overflow-hidden
              "
            >

              <div
                className="
                  h-full
                  bg-accent
                  transition-all
                  duration-300
                "
                style={{
                  width: `${((currentIdx + 1) /
                      projects.length) *
                    100
                    }%`,
                }}
              />

            </div>


            {/* SKIP BUTTON */}

            <button
              type="button"
              onClick={skipProjects}
              aria-label="Skip projects and continue to the next section"
              className="
                group
                relative
                ml-1
                sm:ml-2

                inline-flex
                items-center
                gap-2

                pl-4
                pr-1.5
                py-1.5

                rounded-full

                bg-white
                border
                border-slate-300

                text-[10px]
                sm:text-[11px]

                font-medium
                uppercase
                tracking-[0.16em]

                text-slate-800

                shadow-sm

                transition-all
                duration-300

                hover:border-accent
                hover:text-accent
                hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]
              "
            >

              <span
                className="
                  whitespace-nowrap
                "
              >
                Skip
                <span className="hidden sm:inline">
                  {" "}
                  Projects
                </span>
              </span>


              <span
                className="
                  flex
                  items-center
                  justify-center

                  w-6
                  h-6

                  rounded-full

                  bg-slate-900
                  text-white

                  transition-all
                  duration-300

                  group-hover:bg-accent
                  group-hover:translate-x-0.5
                "
              >

                <ArrowRight
                  className="
                    w-3.5
                    h-3.5
                  "
                />

              </span>

            </button>

          </div>

        </div>


        {/* ========================================================
            HORIZONTAL PROJECT TRACK
        ======================================================== */}

        <div
          ref={horizontalTrackRef}
          className="
            flex
            h-[min(72vh,calc(100svh_-_240px))]
            items-center
            my-auto
            will-change-transform
          "
          style={{
            width: `${projects.length *
              100
              }vw`,
          }}
        >

          {projects.map(
            (project, idx) => {
              const hasLink =
                project.liveUrl &&
                project.liveUrl !== "#";

              /*
              -------------------------------------------------------
              DYNAMIC PROJECT ACCENT
              Uses project.accentColor when available.
              Falls back to current accent.
              -------------------------------------------------------
              */

              const projectAccent =
                project.accentColor ||
                "#2979FF";

              /*
              Colored shadow with
              controlled transparency.
              */

              const coloredShadow = `
                0 25px 80px ${projectAccent}35,
                0 10px 35px ${projectAccent}18
              `;

              return (
                <div
                  key={project.id}
                  className="
                    project-slide

                    w-screen
                    h-full

                    flex
                    items-center
                    justify-center

                    px-4
                    sm:px-8
                    md:px-14
                    lg:px-24

                    shrink-0
                    select-none
                  "
                >

                  {/* =================================================
                      PROJECT CARD
                  ================================================= */}

                  <div
                    onClick={() => {
                      if (hasLink) {
                        window.open(
                          project.liveUrl,
                          "_blank",
                          "noopener,noreferrer"
                        );
                      }
                    }}
                    className={`
                      project-card
                      relative
                      w-full
                      max-w-[920px]

                      h-[min(68vh,calc(100svh_-_255px))]

                      rounded-[28px]
                      overflow-hidden

                      /* LIGHTER CARD BASE */
                      bg-[#081225]/70

                      border
                      border-white/[0.12]

                      backdrop-blur-[2px]

                      group

                      ${hasLink
                        ? "cursor-pointer md:cursor-none"
                        : "cursor-default"
                      }
                    `}
                    style={{
                      /*
                      -----------------------------------------------
                      COLOURED SHADOW
                      -----------------------------------------------
                      */
                      boxShadow:
                        coloredShadow,

                      /*
                      -----------------------------------------------
                      VERY SUBTLE ACCENT EDGE
                      -----------------------------------------------
                      */
                      borderColor:
                        `${projectAccent}35`,
                    }}
                  >

                    {/* =================================================
                        BACKGROUND IMAGE
                    ================================================= */}

                    <div
                      className="
                        absolute
                        inset-0
                        overflow-hidden

                        bg-[#081225]/60
                      "
                    >

                      <img
                        src={mobile ? project.mobileImage || project.image : project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        draggable="false"
                        className="
                          project-slide-image

                          absolute
                          inset-0

                          w-full
                          h-full

                          object-cover
                          object-center

                          will-change-transform
                          select-none
                        "
                        style={{
                          transformOrigin:
                            "center center",
                        }}
                      />

                    </div>


                    {/* =================================================
                        LIGHTER MULTI-STOP SCRIM
                    ================================================= */}

                    <div
                      className="
                        project-card-scrim

                        absolute
                        inset-0

                        z-10

                        pointer-events-none
                      "
                      style={{
                        background: `
                          linear-gradient(
                            180deg,
                            rgba(1,5,15,0.18) 0%,
                            rgba(1,5,15,0.06) 36%,
                            rgba(1,5,15,0.42) 67%,
                            rgba(1,5,15,0.78) 100%
                          )
                        `,
                      }}
                    />


                    {/* =================================================
                        SUBTLE ACCENT GLOW
                    ================================================= */}

                    <div
                      className="
                        absolute
                        -bottom-32
                        left-1/2

                        w-[70%]
                        h-48

                        -translate-x-1/2

                        rounded-full

                        blur-[90px]

                        opacity-[0.10]

                        pointer-events-none

                        z-[11]
                      "
                      style={{
                        background:
                          projectAccent,
                      }}
                    />


                    {/* =================================================
                        CONTENT LAYER
                    ================================================= */}

                    <div
                      className="
                        project-slide-text

                        relative
                        z-20

                        h-full

                        flex
                        flex-col
                        justify-between

                        p-6
                        sm:p-9
                        lg:p-11

                        will-change-transform
                      "
                    >

                      {/* =================================================
                          TOP BAR
                      ================================================= */}

                      <div
                        className="
                          flex
                          items-center
                          justify-between
                          gap-4
                        "
                      >

                        <span
                          className="
                            inline-flex
                            items-center

                            px-3
                            py-1

                            rounded-full

                            bg-black/30

                            backdrop-blur-xl

                            border
                            border-white/20

                            font-mono

                            text-[10px]
                            sm:text-xs

                            tracking-[0.2em]

                            text-white/90
                          "
                        >
                          PROJECT{" "}
                          {padIndex(
                            idx + 1
                          )}{" "}
                          /{" "}
                          {padIndex(
                            projects.length
                          )}
                        </span>

                      </div>


                      {/* =================================================
                          BOTTOM EDITORIAL BLOCK
                      ================================================= */}

                      <div
                        className="
                          project-bottom-content

                          flex
                          flex-col
                          gap-4

                          max-w-3xl
                        "
                      >

                        {/* META ROW */}

                        <div
                          className="
                            flex
                            flex-wrap
                            items-center
                            gap-2

                            font-mono

                            text-[10px]
                            sm:text-xs

                            uppercase

                            tracking-[0.18em]
                          "
                        >

                          <span
                            className="
                              text-accent
                              font-semibold
                            "
                          >
                            {project.category}
                          </span>


                          {project.client && (
                            <>
                              <span
                                className="
                                  text-white/40
                                "
                              >
                                •
                              </span>

                              <span
                                className="
                                  text-white/80
                                "
                              >
                                {project.client}
                              </span>
                            </>
                          )}


                          {project.year && (
                            <>
                              <span
                                className="
                                  text-white/40
                                "
                              >
                                •
                              </span>

                              <span
                                className="
                                  text-white/80
                                "
                              >
                                {project.year}
                              </span>
                            </>
                          )}

                        </div>


                        {/* MAIN TITLE */}

                        <h2
                          className="
                            project-title

                            text-3xl
                            sm:text-4xl
                            lg:text-[46px]

                            font-bold

                            text-white

                            tracking-[-0.03em]

                            leading-[1.06]

                            drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]
                          "
                        >
                          {project.title}
                        </h2>


                        {/* =================================================
                            TECH / ROLE TAGS
                        ================================================= */}

                        {project.tags?.length >
                          0 && (
                            <div
                              className="
                              project-tags
                              flex
                              flex-wrap
                              gap-2
                              pt-1
                            "
                            >

                              {project.tags.map(
                                (
                                  tag,
                                  tagIndex
                                ) => (
                                  <span
                                    key={
                                      tagIndex
                                    }
                                    className="
                                    px-3
                                    py-1

                                    rounded-full

                                    bg-white/[0.10]

                                    backdrop-blur-xl

                                    border
                                    border-white/20

                                    text-white/90

                                    text-[10px]
                                    sm:text-[11px]

                                    font-mono

                                    tracking-wide
                                  "
                                  >
                                    {
                                      tag
                                    }
                                  </span>
                                )
                              )}

                            </div>
                          )}

                      </div>

                    </div>


                    {/* =================================================
                        SUBTLE HOVER BORDER
                    ================================================= */}

                    <div
                      className="
                        absolute
                        inset-0
                        z-30

                        rounded-[28px]

                        border
                        border-transparent

                        group-hover:border-accent/60

                        transition-colors
                        duration-500

                        pointer-events-none
                      "
                    />

                  </div>

                </div>
              );
            }
          )}

        </div>


        {/* ========================================================
            BOTTOM HELPER
        ======================================================== */}

        <div
          className="
            relative
            z-30

            flex
            items-center
            justify-between

            text-[10px]
            sm:text-[11px]

            font-mono

            text-slate-500

            pt-2

            border-t
            border-white/[0.06]
          "
        >

          <span>
            SCROLL TO EXPLORE FLAGSHIP PROJECTS
          </span>

          <span
            className="
              text-accent
              uppercase
            "
          >
            HORIZONTAL SCRUB ACTIVE
          </span>

        </div>

      </div>

    </div>
  );
}