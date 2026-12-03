import React, { useRef, useState } from 'react';

import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';

import { services } from '../../data/services';

import {
  ArrowUpRight,
  Image as ImageIcon,
} from 'lucide-react';

import { smoothScrollTo } from '../../lib/scrollTo';

/**
 * SCENE 04 — CAPABILITIES
 * Motion language: Framer Motion
 *
 * Data source:
 * ../../data/services.js
 *
 * Expected service structure:
 * {
 *   id,
 *   title,
 *   description,
 *   image
 * }
 */

const HUES = [
  '#2563EB', // Mobile Apps
  '#8B5CF6', // Software Development
  '#10B981', // Website Development
  '#D4A72C', // Automation
  '#8B5CF6', // Digital Marketing
];

const EASE = [0.22, 1, 0.36, 1];

const VH_PER_SERVICE = 95;

/* ============================================================
   TEXT ANIMATION
============================================================ */

const card = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },

  exit: {
    transition: {
      staggerChildren: 0.02,
      staggerDirection: -1,
    },
  },
};

const rise = {
  hidden: {
    opacity: 0,
    y: 18,
    filter: 'blur(8px)',
  },

  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.7,
      ease: EASE,
    },
  },

  exit: {
    opacity: 0,
    y: -10,
    filter: 'blur(6px)',
    transition: {
      duration: 0.3,
    },
  },
};

export default function ServicesScene() {
  const trackRef = useRef(null);

  const [active, setActive] = useState(0);

  const reduce = useReducedMotion();

  const n = services.length;

  /* ============================================================
     SCROLL PROGRESS
  ============================================================ */

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const rail = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 22,
    mass: 0.6,
  });

  /* ============================================================
     ACTIVE SERVICE
  ============================================================ */

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = Math.min(
      n - 1,
      Math.max(0, Math.floor(v * n))
    );

    setActive((prev) =>
      prev === idx ? prev : idx
    );
  });

  /* ============================================================
     JUMP TO SERVICE
  ============================================================ */

  const jumpTo = (idx) => {
    const el = trackRef.current;

    if (!el) return;

    const top =
      el.getBoundingClientRect().top +
      window.scrollY;

    const travel =
      el.offsetHeight -
      window.innerHeight;

    smoothScrollTo(
      top + ((idx + 0.5) / n) * travel
    );
  };

  const current = services[active];

  const hue =
    HUES[active % HUES.length];

  /* ============================================================
     ACTIVE COLORS
  ============================================================ */

  const glowColor = `${hue}66`;
  const borderColor = `${hue}AA`;

  return (
    <div
      ref={trackRef}
      id="services"
      className="relative w-full bg-[#020817]"
      style={{
        height: `${100 + (n - 1) * VH_PER_SERVICE + 40}vh`,
      }}
    >

      {/* ======================================================
          STICKY STAGE
      ====================================================== */}

      <div
        className="
          services-stage
          sticky top-0
          w-full h-screen h-svh
          overflow-hidden
          flex flex-col
          px-5 sm:px-10 lg:px-16 xl:px-20
          pt-[132px] md:pt-[140px]
          pb-6 sm:pb-8
          [@media(max-height:820px)]:pt-[104px]
          [@media(max-height:820px)]:pb-3
        "
      >

        {/* ====================================================
            PRIMARY COLOR GLOW
        ==================================================== */}

        <motion.div
          aria-hidden
          className="
            absolute
            -z-20
            top-1/2
            left-1/3
            -translate-y-1/2
            w-[600px]
            h-[600px]
            lg:w-[850px]
            lg:h-[850px]
            rounded-full
            blur-[140px]
            pointer-events-none
          "
          animate={{
            backgroundColor: glowColor,
            opacity: 0.48,
            scale: [1, 1.06, 1],
          }}
          transition={{
            backgroundColor: {
              duration: 0.7,
              ease: 'easeOut',
            },

            opacity: {
              duration: 0.7,
            },

            scale: {
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
        />

        {/* ====================================================
            SECONDARY GLOW
        ==================================================== */}

        <motion.div
          aria-hidden
          className="
            absolute
            -z-20
            right-[5%]
            top-[30%]
            w-[420px]
            h-[420px]
            rounded-full
            blur-[130px]
            pointer-events-none
          "
          animate={{
            backgroundColor: hue,
            opacity: 0.28,
          }}
          transition={{
            duration: 0.8,
            ease: 'easeOut',
          }}
        />

        {/* ====================================================
            FULL SCREEN COLOR WASH
        ==================================================== */}

        <motion.div
          aria-hidden
          className="
            absolute
            inset-0
            -z-30
            pointer-events-none
          "
          animate={{
            background: `radial-gradient(
              circle at 35% 50%,
              ${hue}1F 0%,
              transparent 55%
            )`,
          }}
          transition={{
            duration: 0.8,
            ease: 'easeOut',
          }}
        />

        {/* ====================================================
            TECH GRID
        ==================================================== */}

        <div
          aria-hidden
          className="
            absolute
            inset-0
            -z-10
            opacity-50
            tech-grid-bg
            [mask-image:radial-gradient(
              ellipse_at_30%_50%,
              black,
              transparent_70%
            )]
          "
        />

        {/* ====================================================
            HUD
        ==================================================== */}

        <div
          className="
            flex items-center
            justify-between
            gap-4
            pb-4
            border-b border-white/[0.08]
            shrink-0
          "
        >

          {/* LEFT HUD */}

          <div className="flex items-center gap-3 min-w-0">

            <motion.span
              className="
                w-2.5 h-2.5
                rounded-full
                shrink-0
              "
              animate={{
                backgroundColor: hue,
                boxShadow: `
                  0 0 8px ${hue},
                  0 0 20px ${hue},
                  0 0 35px ${hue}
                `,
              }}
              transition={{
                duration: 0.6,
              }}
            />

            <span
              className="
                font-mono
                text-[10px]
                sm:text-xs
                uppercase
                tracking-widest
                truncate
              "
              style={{
                color: hue,
                textShadow: `0 0 14px ${hue}88`,
              }}
            >
              CAPABILITIES &amp; DIGITAL SERVICES
            </span>

          </div>

          {/* SERVICE COUNTER */}

          <span
            className="
              font-mono
              text-xs
              text-slate-400
              shrink-0
              tabular-nums
            "
          >

            <motion.span
              key={active}
              initial={{
                opacity: 0,
                y: 8,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="font-bold"
              style={{
                color: hue,
                textShadow: `0 0 14px ${hue}99`,
              }}
            >
              0{active + 1}
            </motion.span>

            {' '}/ 0{n}

          </span>

        </div>

        {/* ====================================================
            BODY
        ==================================================== */}

        <div
          className="
            flex-1
            min-h-0
            grid
            grid-cols-1
            lg:grid-cols-12
            gap-4
            sm:gap-6
            lg:gap-14
            items-center
            py-4
            sm:py-6
            [@media(max-height:820px)]:gap-4
            [@media(max-height:820px)]:py-3
          "
        >

          {/* ==================================================
              LEFT — SERVICE INDEX
          ================================================== */}

          <div
            className="
              lg:col-span-7
              relative
              flex
            "
          >

            {/* VERTICAL RAIL */}

            <div
              className="
                relative
                w-px
                shrink-0
                mr-4
                sm:mr-8
                self-stretch
              "
              style={{
                background: `linear-gradient(
                  to bottom,
                  ${hue}55,
                  rgba(255,255,255,0.08),
                  transparent
                )`,
              }}
            >

              <motion.div
                className="
                  absolute
                  top-0
                  -left-[2px]
                  w-[4px]
                  h-full
                  origin-top
                  rounded-full
                "
                style={{
                  scaleY: rail,
                  background: `linear-gradient(
                    to bottom,
                    ${hue},
                    ${hue}99,
                    transparent
                  )`,
                  boxShadow: `
                    0 0 8px ${hue},
                    0 0 20px ${hue}AA
                  `,
                }}
              />

            </div>

            {/* SERVICE LIST */}

            <ul className="flex-1 flex flex-col">

              {services.map((service, i) => {

                const on = i === active;

                const itemHue =
                  HUES[i % HUES.length];

                return (
                  <li key={service.id}>

                    <button
                      type="button"
                      onClick={() => jumpTo(i)}
                      aria-current={on}
                      className="
                        group
                        relative
                        w-full
                        text-left
                        px-3
                        py-2
                        sm:py-3
                        lg:py-3.5
                        flex
                        items-center
                        gap-3
                        sm:gap-5
                        rounded-xl
                        transition-colors
                        duration-300
                        outline-none
                        hover:bg-blue-50/70
                      "
                      style={
                        on
                          ? {
                              background: `linear-gradient(90deg, ${itemHue}20, ${itemHue}08 68%, transparent)`,
                              boxShadow: `inset 2px 0 0 ${itemHue}`,
                            }
                          : undefined
                      }
                    >

                      {/* MARKER */}

                      <span className="relative w-3 h-3 shrink-0">

                        {on ? (
                          <motion.span
                            layoutId="svc-marker"
                            transition={{
                              type: 'spring',
                              stiffness: 260,
                              damping: 26,
                            }}
                            className="
                              absolute
                              inset-0
                              rounded-full
                            "
                            style={{
                              backgroundColor:
                                itemHue,

                              boxShadow: `
                                0 0 8px ${itemHue},
                                0 0 18px ${itemHue},
                                0 0 34px ${itemHue}
                              `,
                            }}
                          />
                        ) : (
                          <span
                            className="
                              absolute
                              inset-[3px]
                              rounded-full
                              bg-white/20
                            "
                          />
                        )}

                      </span>

                      {/* NUMBER */}

                      <span
                        className={`
                          font-mono
                          text-[11px]
                          sm:text-xs
                          tabular-nums
                          transition-all
                          duration-500
                          ${
                            on
                              ? 'font-bold'
                              : 'text-slate-600'
                          }
                        `}
                        style={
                          on
                            ? {
                                color: itemHue,
                                textShadow: `
                                  0 0 12px ${itemHue}AA
                                `,
                              }
                            : undefined
                        }
                      >
                        0{i + 1}
                      </span>

                      {/* TITLE */}

                      <motion.span
                        animate={{
                          x: on ? 10 : 0,
                          opacity: on ? 1 : 0.62,
                        }}
                        transition={{
                          duration: 0.6,
                          ease: EASE,
                        }}
                        className="
                          relative
                          block
                          min-w-0
                        "
                      >

                        <span
                          style={{
                            ...(on
                              ? {
                                  color: '#0F172A',
                                  textShadow: `
                                    0 2px 10px ${itemHue}30
                                  `,
                                }
                              : {}),
                          }}
                          className={`
                            block
                            services-list-title
                            font-extrabold
                            tracking-[-0.035em]
                            leading-[1.05]
                            transition-all
                            duration-500
                            ${
                              on
                                ? 'text-white'
                                : 'text-slate-400 group-hover:text-slate-200'
                            }
                          `}
                        >
                          {service.title}
                        </span>

                        {/* ACTIVE UNDERLINE */}

                        <motion.span
                          className="
                            absolute
                            left-0
                            -bottom-1.5
                            h-[2px]
                            w-full
                            origin-left
                            rounded-full
                          "
                          initial={false}
                          animate={{
                            scaleX: on ? 1 : 0,
                            opacity: on ? 1 : 0,
                          }}
                          transition={{
                            duration: 0.9,
                            ease: EASE,
                          }}
                          style={{
                            background: `linear-gradient(
                              90deg,
                              ${itemHue},
                              ${itemHue}88,
                              transparent
                            )`,

                            boxShadow: on
                              ? `0 0 12px ${itemHue}`
                              : 'none',
                          }}
                        />

                      </motion.span>

                      {/* ARROW */}

                      <ArrowUpRight
                        className={`
                          w-5
                          h-5
                          shrink-0
                          ml-auto
                          transition-all
                          duration-500
                          ${
                            on
                              ? 'opacity-100 translate-x-0'
                              : 'opacity-0 -translate-x-2'
                          }
                        `}
                        style={
                          on
                            ? {
                                color: itemHue,
                                filter: `
                                  drop-shadow(0 0 8px ${itemHue})
                                `,
                              }
                            : undefined
                        }
                      />

                    </button>

                  </li>
                );
              })}

            </ul>

          </div>

          {/* ==================================================
              RIGHT — SERVICE SPOTLIGHT
          ================================================== */}

          <div
            className="
              lg:col-span-5
              relative
            "
          >

            {/* LARGE BACKGROUND NUMBER */}

            <AnimatePresence mode="wait">

              <motion.span
                key={`ghost-${active}`}
                aria-hidden
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -40,
                }}
                transition={{
                  duration: reduce ? 0 : 0.7,
                  ease: EASE,
                }}
                className="
                  hidden
                  xl:block
                  absolute
                  -top-24
                  -right-2
                  text-[11rem]
                  leading-none
                  font-black
                  text-transparent
                  select-none
                  pointer-events-none
                "
                style={{
                  WebkitTextStroke:
                    `1px ${hue}45`,

                  filter:
                    `drop-shadow(0 0 25px ${hue}22)`,
                }}
              >
                0{active + 1}
              </motion.span>

            </AnimatePresence>

            {/* ==================================================
                GLOWING CARD
            ================================================== */}

            <motion.div
              className="
                relative
                rounded-[26px]
                p-[2px]
                overflow-hidden
              "
              animate={{
                boxShadow: `
                  0 0 0 1px ${hue}22,
                  0 0 35px ${hue}33,
                  0 0 90px ${hue}22
                `,
              }}
              transition={{
                duration: 0.7,
              }}
            >

              {/* ROTATING BORDER */}

              <motion.div
                aria-hidden
                className="
                  absolute
                  -inset-[60%]
                "
                style={{
                  background: `
                    conic-gradient(
                      from 0deg,
                      transparent 0 58%,
                      ${hue}33 68%,
                      ${hue} 78%,
                      ${hue}CC 84%,
                      transparent 92%
                    )
                  `,
                }}
                animate={
                  reduce
                    ? undefined
                    : {
                        rotate: 360,
                      }
                }
                transition={{
                  duration: 10,
                  ease: 'linear',
                  repeat: Infinity,
                }}
              />

              {/* STATIC BORDER */}

              <motion.div
                className="
                  absolute
                  inset-0
                  rounded-[26px]
                  pointer-events-none
                "
                animate={{
                  boxShadow: `
                    inset 0 0 0 1px ${borderColor},
                    inset 0 0 25px ${hue}18
                  `,
                }}
                transition={{
                  duration: 0.7,
                }}
              />

              {/* ==================================================
                  CARD
              ================================================== */}

              <div
                className="
                  services-spotlight-card
                  relative
                  rounded-[25px]
                  bg-[#030B1C]
                  p-5
                  sm:p-7
                  lg:p-8
                  [@media(max-height:820px)]:p-4
                  [@media(max-height:680px)]:p-3
                  overflow-hidden
                "
              >

                {/* CARD COLOR WASH */}

                <motion.div
                  aria-hidden
                  className="
                    absolute
                    inset-0
                    pointer-events-none
                  "
                  animate={{
                    background: `
                      radial-gradient(
                        circle at 0% 0%,
                        ${hue}22 0%,
                        transparent 45%
                      )
                    `,
                  }}
                  transition={{
                    duration: 0.7,
                    ease: 'easeOut',
                  }}
                />

                <AnimatePresence mode="wait">

                  <motion.div
                    key={current.id}
                    variants={card}
                    initial="hidden"
                    animate="show"
                    exit="exit"
                    className="
                      relative
                      z-10
                    "
                  >

                    {/* ==================================================
                        SERVICE IMAGE
                    ================================================== */}

                    <motion.div
                      variants={rise}
                      className="
                        services-spotlight-image
                        relative
                        w-full
                        h-[180px]
                        sm:h-[220px]
                        lg:h-[190px]
                        [@media(max-height:820px)]:h-[clamp(120px,24svh,180px)]
                        [@media(max-height:680px)]:h-[clamp(110px,21svh,145px)]
                        rounded-2xl
                        overflow-hidden
                        mb-6
                        [@media(max-height:820px)]:mb-4
                        [@media(max-height:680px)]:mb-3
                        border border-white/[0.08]
                        bg-[#020817]
                      "
                    >

                      <motion.img
                        src={current.image}
                        alt={current.title}
                        className="
                          w-full
                          h-full
                          object-cover
                        "
                        initial={{
                          scale: 1.08,
                        }}
                        animate={{
                          scale: 1,
                        }}
                        transition={{
                          duration: 1.2,
                          ease: EASE,
                        }}
                      />

                      {/* IMAGE OVERLAY */}

                      <div
                        className="
                          absolute
                          inset-0
                          bg-gradient-to-t
                          from-[#030B1C]
                          via-transparent
                          to-transparent
                        "
                      />

                      {/* IMAGE NUMBER */}

                      <div
                        className="
                          absolute
                          top-4
                          left-4
                          flex
                          items-center
                          gap-2
                        "
                      >

                        <span
                          className="
                            font-mono
                            text-[10px]
                            px-2.5
                            py-1
                            rounded-full
                            bg-black/50
                            backdrop-blur-md
                            border border-white/10
                            text-white
                          "
                        >
                          0{active + 1}
                        </span>

                        <span
                          className="
                            text-[9px]
                            font-mono
                            uppercase
                            tracking-widest
                            text-white/60
                          "
                        >
                          Service
                        </span>

                      </div>

                      {/* IMAGE STATUS */}

                      <div
                        className="
                          absolute
                          bottom-4
                          left-4
                          right-4
                          flex
                          items-end
                          justify-between
                        "
                      >

                        <span
                          className="
                            text-[10px]
                            font-mono
                            uppercase
                            tracking-widest
                            text-white/60
                          "
                        >
                          Right UpNext Innovations
                        </span>

                        <span
                          className="
                            w-2
                            h-2
                            rounded-full
                          "
                          style={{
                            backgroundColor: hue,
                            boxShadow: `
                              0 0 8px ${hue},
                              0 0 18px ${hue}
                            `,
                          }}
                        />

                      </div>

                    </motion.div>

                    {/* ==================================================
                        SERVICE TITLE
                    ================================================== */}

                    <motion.div
                      variants={rise}
                      className="
                        services-spotlight-title
                        flex
                        items-start
                        justify-between
                        gap-4
                        mb-4
                        [@media(max-height:820px)]:mb-3
                      "
                    >

                      <div>

                        <div
                          className="
                            text-[9px]
                            font-mono
                            uppercase
                            tracking-[0.25em]
                            mb-2
                          "
                          style={{
                            color: hue,
                            textShadow:
                              `0 0 12px ${hue}66`,
                          }}
                        >
                          Digital Capability
                        </div>

                        <h3
                          className="
                            services-spotlight-heading
                            text-2xl
                            sm:text-3xl
                            [@media(max-height:820px)]:text-2xl
                            font-black
                            tracking-[-0.035em]
                            leading-tight
                            text-white
                          "
                        >
                          {current.title}
                        </h3>

                      </div>

                      <ArrowUpRight
                        className="w-5 h-5 shrink-0 mt-1"
                        style={{
                          color: hue,
                          filter:
                            `drop-shadow(0 0 8px ${hue})`,
                        }}
                      />

                    </motion.div>

                    {/* ==================================================
                        DESCRIPTION
                    ================================================== */}

                    <motion.p
                      variants={rise}
                      className="
                        services-spotlight-description
                        text-sm
                        sm:text-[15px]
                        text-slate-300
                        leading-[1.75]
                        mb-7
                        [@media(max-height:820px)]:text-sm
                        [@media(max-height:820px)]:leading-[1.5]
                        [@media(max-height:820px)]:mb-4
                        [@media(max-height:680px)]:mb-3
                      "
                    >
                      {current.description}
                    </motion.p>

                    

                  </motion.div>

                </AnimatePresence>

                {/* ==================================================
                    BOTTOM PROGRESS
                ================================================== */}

                <div
                  className="
                    services-spotlight-progress
                    relative
                    z-10
                    mt-6
                    pt-4
                    [@media(max-height:820px)]:mt-3
                    [@media(max-height:820px)]:pt-3
                    [@media(max-height:680px)]:mt-2
                    [@media(max-height:680px)]:pt-2
                    border-t
                    border-white/[0.06]
                    flex
                    items-center
                    justify-between
                    gap-3
                  "
                >

                  <div className="flex items-center gap-1.5">

                    {services.map((_, d) => (

                      <motion.span
                        key={d}
                        className="
                          h-1.5
                          rounded-full
                        "
                        initial={false}
                        animate={{
                          width:
                            d === active
                              ? 38
                              : 8,

                          backgroundColor:
                            d === active
                              ? hue
                              : 'rgba(255,255,255,0.2)',

                          boxShadow:
                            d === active
                              ? `0 0 10px ${hue}`
                              : 'none',
                        }}
                        transition={{
                          duration: 0.5,
                          ease: EASE,
                        }}
                      />

                    ))}

                  </div>

                  <span
                    className="
                      font-mono
                      text-[10px]
                      text-slate-500
                      uppercase
                      tracking-widest
                    "
                  >
                    Scroll to explore
                  </span>

                </div>

              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}