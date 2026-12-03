import React, { useRef } from 'react';
import { Activity, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { assetUrl } from '../../lib/assetUrl';

gsap.registerPlugin(ScrollTrigger);

export default function EngineeringScene() {
  const trackRef = useRef(null);
  const containerRef = useRef(null);
  const bgTitleRef = useRef(null);
  const imageRef = useRef(null);
  const textBlockRef = useRef(null);
  const metric1Ref = useRef(null);
  const metric2Ref = useRef(null);

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add(
      {
        isCompact: '(max-width: 1023px)',
        isDesktop: '(min-width: 1024px)',
      },
      (context) => {
        const { isCompact, isDesktop } = context.conditions;

        /*
        ============================================================
        DESKTOP
        IMAGE  → enters from LEFT
        TEXT   → enters from RIGHT
        Both meet naturally in the center while scrolling.
        ============================================================
        */

        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.2,
          },
        });

        // ---------------------------------------------------------
        // INITIAL STATES
        // ---------------------------------------------------------

        gsap.set(imageRef.current, {
          x: isDesktop ? -350 : -120,
          y: isDesktop ? 100 : 60,
          scale: isDesktop ? 0.78 : 0.85,
          rotateY: isDesktop ? -18 : 0,
          rotateX: isDesktop ? 8 : 0,
          opacity: 0,
        });

        gsap.set(textBlockRef.current, {
          x: isDesktop ? 350 : 120,
          y: isDesktop ? 60 : 40,
          opacity: 0,
        });

        gsap.set(metric1Ref.current, {
          y: 100,
          opacity: 0,
          scale: 0.85,
        });

        gsap.set(metric2Ref.current, {
          y: 120,
          opacity: 0,
          scale: 0.85,
        });

        // ---------------------------------------------------------
        // BACKGROUND WORD
        // ---------------------------------------------------------

        scrollTl.to(
          bgTitleRef.current,
          {
            y: -180,
            letterSpacing: '0.18em',
            opacity: 0.1,
            ease: 'none',
          },
          0
        );

        // ---------------------------------------------------------
        // IMAGE
        // LEFT → CENTER
        // ---------------------------------------------------------

        scrollTl.to(
          imageRef.current,
          {
            x: 0,
            y: -45,
            scale: isDesktop ? 1.08 : 1,
            rotateY: isDesktop ? 6 : 0,
            rotateX: isDesktop ? -3 : 0,
            opacity: 1,
            ease: 'none',
          },
          0
        );

        // ---------------------------------------------------------
        // TEXT
        // RIGHT → CENTER
        // ---------------------------------------------------------

        scrollTl.to(
          textBlockRef.current,
          {
            x: 0,
            y: 0,
            opacity: 1,
            ease: 'none',
          },
          0
        );

        // ---------------------------------------------------------
        // METRIC 1
        // ---------------------------------------------------------

        scrollTl.to(
          metric1Ref.current,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            ease: 'none',
          },
          0.12
        );

        // ---------------------------------------------------------
        // METRIC 2
        // ---------------------------------------------------------

        scrollTl.to(
          metric2Ref.current,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            ease: 'none',
          },
          0.18
        );

        // ---------------------------------------------------------
        // SUBTLE FINAL SETTLE
        // ---------------------------------------------------------

        if (isDesktop) {
          scrollTl.to(
            imageRef.current,
            {
              x: 0,
              y: -60,
              scale: 1.1,
              rotateY: 3,
              ease: 'none',
            },
            0.65
          );
        }
      }
    );

    return () => media.revert();
  }, { scope: trackRef });

  return (
    <div
      ref={trackRef}
      id="engineering"
      className="
        relative
        w-full
        h-[220vh]
        bg-[#020817]
      "
    >

      {/* =====================================================
          PINNED VIEWPORT
      ===================================================== */}

      <div
        ref={containerRef}
        className="
          engineering-stage
          sticky top-0
          w-full h-screen h-svh
          flex flex-col justify-center items-center
          px-6 sm:px-12
          overflow-hidden
          perspective-1200
        "
      >

        {/* =====================================================
            GIANT BACKGROUND WORD
        ===================================================== */}

        <div
          ref={bgTitleRef}
          className="
            absolute
            top-1/2 left-1/2
            -translate-x-1/2 -translate-y-1/2
            text-[15vw]
            font-black
            tracking-tighter
            text-white/[0.03]
            select-none
            pointer-events-none
            uppercase
            whitespace-nowrap
            will-change-transform
            z-0
          "
        >
          GROWTH
        </div>

        {/* =====================================================
            AMBIENT GLOW
        ===================================================== */}

        <div
          className="
            absolute
            top-1/2 left-1/2
            -translate-x-1/2 -translate-y-1/2
            w-[700px] h-[500px]
            bg-accent/15
            blur-[150px]
            rounded-full
            pointer-events-none
            -z-10
          "
        />

        {/* =====================================================
            MAIN GRID
        ===================================================== */}

        <div
          className="
            relative z-10
            w-full max-w-7xl mx-auto
            grid grid-cols-1 lg:grid-cols-12
            gap-10 lg:gap-16
            items-center
          "
        >

          {/* =================================================
              LEFT — IMAGE
          ================================================= */}

          <div className="lg:col-span-6 flex justify-center">

            <div
              ref={imageRef}
              className="
                relative
                w-72 sm:w-96 lg:w-[480px]
                aspect-square
                rounded-3xl
                bg-[#030B1C]
                border border-white/[0.1]
                p-6
                shadow-2xl
                group
                will-change-transform
                overflow-hidden
              "
              style={{
                transformStyle: 'preserve-3d',
              }}
            >

              <img
                src={assetUrl("/engineering-core.jpg")}
                alt="Digital Growth and Technology"
                loading="lazy"
                decoding="async"
                className="
                  w-full h-full
                  object-contain
                  rounded-2xl
                  transition-transform
                  duration-700
                  group-hover:scale-105
                "
              />

              {/* IMAGE STATUS */}

              <div
                className="
                  absolute
                  bottom-5 left-5 right-5
                  p-3.5
                  rounded-xl
                  bg-[#061126]/90
                  border border-white/[0.08]
                  backdrop-blur-md
                  flex items-center justify-between
                "
              >

                <div className="flex items-center gap-2.5">

                  <div
                    className="
                      w-7 h-7
                      rounded-lg
                      bg-accent/15
                      flex items-center justify-center
                    "
                  >
                    <Activity
                      className="
                        w-4 h-4
                        text-accent
                        animate-pulse
                      "
                    />
                  </div>

                  <div>

                    <div
                      className="
                        font-mono
                        text-[10px]
                        text-slate-400
                        uppercase
                        tracking-wider
                      "
                    >
                      Digital Engine
                    </div>

                    <div
                      className="
                        text-[11px]
                        font-semibold
                        text-white
                      "
                    >
                      Ideas → Digital Impact
                    </div>

                  </div>

                </div>

                <span
                  className="
                    font-mono
                    text-[10px]
                    text-emerald-400
                    bg-emerald-500/10
                    px-2 py-0.5
                    rounded
                    border border-emerald-500/20
                  "
                >
                  ACTIVE
                </span>

              </div>

            </div>

          </div>


          {/* =================================================
              RIGHT — TEXT
          ================================================= */}

          <div className="lg:col-span-6 flex flex-col justify-center">

            <div
              ref={textBlockRef}
              className="
                relative
                will-change-transform
              "
            >

              {/* TOP META */}

              <div className="flex items-center justify-between mb-7">

                <div className="flex items-center gap-3">

                  <span
                    className="
                      text-[11px]
                      font-mono
                      text-accent
                      tracking-[0.3em]
                    "
                  >
                    03
                  </span>

                  <div className="w-10 h-px bg-white/20" />

                  <span
                    className="
                      text-[10px]
                      font-mono
                      uppercase
                      tracking-[0.25em]
                      text-slate-500
                    "
                  >
                    Digital Growth
                  </span>

                </div>

                <ArrowUpRight
                  className="
                    w-4 h-4
                    text-accent
                    opacity-70
                  "
                />

              </div>


              {/* MAIN HEADING */}

              <div className="mb-7">

                <h2
                  className="
                    text-4xl
                    sm:text-5xl
                    lg:text-[4.3rem]
                    font-black
                    tracking-[-0.045em]
                    leading-[0.95]
                    text-white
                  "
                >
                  Turning Ideas
                  <br />

                  <span
                    className="
                      bg-gradient-to-r
                      from-accent
                      via-[#60A5FA]
                      to-white
                      bg-clip-text
                      text-transparent
                    "
                  >
                    Into Growth.
                  </span>
                </h2>

              </div>


              {/* DESCRIPTION */}

              <div
                className="
                  relative
                  max-w-xl
                  mb-8
                  pl-5
                  border-l
                  border-accent/50
                "
              >

                <p
                  className="
                    text-sm
                    sm:text-base
                    text-slate-300
                    leading-[1.8]
                    font-light
                  "
                >
                  This is more brand-oriented and positions Right UpNext
                  Innovations as a technology and digital growth partner,
                  not just a software development agency.
                </p>

              </div>


              {/* STATS */}

              <div
                className="
                  border-t
                  border-white/[0.1]
                  pt-5
                  grid grid-cols-2
                "
              >

                {/* PROJECTS */}

                <div
                  ref={metric1Ref}
                  className="
                    relative
                    pr-6
                    border-r
                    border-white/[0.1]
                    will-change-transform
                  "
                >

                  <div className="flex items-end gap-2">

                    <span
                      className="
                        text-4xl
                        sm:text-5xl
                        font-black
                        tracking-[-0.05em]
                        text-white
                      "
                    >
                      45+
                    </span>

                    <span
                      className="
                        text-[9px]
                        font-mono
                        text-accent
                        uppercase
                        tracking-widest
                        mb-2
                      "
                    >
                      Projects
                    </span>

                  </div>

                  <p
                    className="
                      text-[10px]
                      text-slate-500
                      mt-1
                    "
                  >
                    Digital solutions & experiences
                  </p>

                </div>


                {/* EXPERIENCE */}

                <div
                  ref={metric2Ref}
                  className="
                    pl-6
                    will-change-transform
                  "
                >

                  <div className="flex items-end gap-2">

                    <span
                      className="
                        text-4xl
                        sm:text-5xl
                        font-black
                        tracking-[-0.05em]
                        text-white
                      "
                    >
                      2+
                    </span>

                    <span
                      className="
                        text-[9px]
                        font-mono
                        text-accent
                        uppercase
                        tracking-widest
                        mb-2
                      "
                    >
                      Years
                    </span>

                  </div>

                  <p
                    className="
                      text-[10px]
                      text-slate-500
                      mt-1
                    "
                  >
                    Building digital possibilities
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}