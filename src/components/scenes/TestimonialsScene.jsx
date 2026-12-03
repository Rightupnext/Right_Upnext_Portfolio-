import React, { useRef } from 'react';
import { testimonials } from '../../data/testimonials';
import { Star, Quote } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

/**
 * SCENE 08 — CLIENT SUCCESS
 * A layered 3D testimonial stack.
 */

const VH_PER_STEP = 75;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export default function TestimonialsScene() {
  const trackRef = useRef(null);
  const n = testimonials.length;

  useGSAP(
    () => {
      const root = trackRef.current;
      const cards = gsap.utils.toArray('.t-card', root);
      const dots = gsap.utils.toArray('.t-dot', root);
      const counter = root.querySelector('.t-counter');
      const bar = root.querySelector('.t-bar');
      const state = { pos: 0 };
      let shown = -1;

      const render = () => {
        cards.forEach((card, i) => {
          const o = i - state.pos;
          const a = Math.abs(o);

          const opacity =
            a < 1
              ? 1 - 0.55 * a
              : Math.max(0, 0.45 - 0.4 * (a - 1));

          const blur =
            a < 0.04 ? 0 : Math.min(6, a * 2.8);

          gsap.set(card, {
            xPercent: -50 + o * 60,
            yPercent: -50,
            y: Math.min(a, 2) * 16,
            z: -Math.min(a, 2.5) * 150,
            rotationY: clamp(-o, -2, 2) * 15,
            scale: Math.max(0.6, 1 - Math.min(a, 2) * 0.12),
            opacity,
            filter: blur
              ? `blur(${blur.toFixed(2)}px)`
              : 'none',
            zIndex: Math.round(100 - a * 10),
            visibility:
              opacity < 0.01 ? 'hidden' : 'visible',
            pointerEvents:
              a < 0.5 ? 'auto' : 'none',
          });

          const glow = card.firstElementChild;

          if (glow) {
            glow.style.opacity = String(
              clamp(1 - a * 1.4, 0, 1)
            );
          }
        });

        const idx = clamp(
          Math.round(state.pos),
          0,
          n - 1
        );

        if (idx !== shown) {
          shown = idx;

          if (counter) {
            counter.textContent = `0${idx + 1}`;
          }

          dots.forEach((d, k) =>
            d.classList.toggle(
              't-dot-on',
              k === idx
            )
          );
        }

        if (bar) {
          bar.style.transform = `scaleX(${(
            state.pos /
            Math.max(1, n - 1)
          ).toFixed(4)})`;
        }
      };

      render();

      const MOVE = 1;
      const HOLD = 0.45;

      const tl = gsap.timeline({
        defaults: {
          ease: 'power2.inOut',
        },

        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          invalidateOnRefresh: true,
        },

        onUpdate: render,
      });

      tl.to({}, { duration: HOLD });

      for (let i = 1; i < n; i++) {
        tl.to(state, {
          pos: i,
          duration: MOVE,
        });

        tl.to({}, {
          duration: HOLD,
        });
      }
    },
    {
      scope: trackRef,
      dependencies: [n],
    }
  );

  return (
    <div
      ref={trackRef}
      id="testimonials"
      className="
        relative
        w-full
        bg-[#020817]
      "
      style={{
        height: `${100 + (n - 1) * VH_PER_STEP}vh`,
      }}
    >

      <div
        className="
          testimonials-stage
          sticky top-0
          w-full
          h-screen h-svh
          overflow-hidden
          flex flex-col
          px-5 sm:px-10 lg:px-16 xl:px-20
          pt-[132px] md:pt-[140px]
          pb-5 sm:pb-7
        "
      >

        {/* AMBIENT GLOW */}

        <div
          aria-hidden
          className="
            absolute
            -z-10
            top-1/2 left-1/2
            -translate-x-1/2 -translate-y-1/2
            w-[560px] h-[420px]
            lg:w-[820px] lg:h-[520px]
            bg-accent/15
            blur-[150px]
            rounded-full
            pointer-events-none
          "
        />

        <div
          aria-hidden
          className="
            absolute inset-0
            -z-10
            opacity-40
            tech-grid-bg
            [mask-image:radial-gradient(ellipse_at_50%_50%,black,transparent_70%)]
          "
        />

        {/* HUD */}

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

          <div className="flex items-center gap-3 min-w-0">

            <span
              className="
                w-2 h-2
                rounded-full
                bg-accent
                animate-ping
                shrink-0
              "
            />

            <span
              className="
                font-mono
                text-[10px] sm:text-xs
                uppercase
                tracking-widest
                text-accent
                truncate
              "
            >
              CLIENT SUCCESS &amp; INDUSTRY VALIDATION
            </span>

          </div>

          <div
            className="
              flex items-center
              gap-2
              font-mono
              text-xs
              text-slate-400
              shrink-0
              tabular-nums
            "
          >

            <span
              className="
                t-counter
                text-white
                font-bold
              "
            >
              01
            </span>

            <span>/</span>

            <span>0{n}</span>

          </div>

        </div>


        {/* =================================================
            3D TESTIMONIAL STACK
        ================================================= */}

        <div
          className="
            relative
            flex-1
            min-h-0
            [perspective:1500px]
            [perspective-origin:50%_45%]
          "
        >

          <div
            className="
              absolute inset-0
              [transform-style:preserve-3d]
            "
          >

            {testimonials.map((t, i) => (

              <article
                key={t.id}
                aria-label={`Testimonial from ${t.author}, ${t.company}`}
                className="
                  t-card
                  absolute
                  left-1/2
                  top-1/2
                  w-[min(88vw,clamp(640px,38vw,760px))]
                  h-[min(100%,clamp(440px,46vh,520px))]
                  will-change-transform
                  [transform-style:preserve-3d]
                "
                style={{
                  opacity: i === 0 ? 1 : 0,
                }}
              >

                {/* ACTIVE GLOW */}

                <div
                  aria-hidden
                  className="
                    absolute
                    -inset-px
                    rounded-[28px]
                    opacity-0
                    shadow-[0_0_80px_-10px_rgba(37,99,255,0.55),0_0_0_1px_rgba(56,189,248,0.35)]
                    pointer-events-none
                  "
                />


                {/* =================================================
                    WHITE TESTIMONIAL CARD
                ================================================= */}

                <div
                  className="
                    testimonial-card
                    relative
                    h-full
                    rounded-[28px]

                    border
                    border-slate-200

                    bg-white

                    shadow-[0_25px_70px_-25px_rgba(37,99,255,0.22)]

                    p-6
                    sm:p-8
                    lg:p-10

                    flex
                    flex-col

                    overflow-hidden
                  "
                >

                  {/* SOFT COLOUR GLOW */}

                  <div
                    aria-hidden
                    className="
                      absolute
                      -top-24
                      -right-16
                      w-60
                      h-60
                      rounded-full
                      bg-accent-cyan/10
                      blur-3xl
                      pointer-events-none
                    "
                  />

                  {/* TOP ROW */}

                  <div
                    className="
                      relative
                      flex
                      items-center
                      justify-between
                      pb-4
                      mb-4
                      border-b border-slate-200
                      shrink-0
                    "
                  >

                    <div className="flex items-center gap-1">

                      {[...Array(t.rating)].map((_, k) => (

                        <Star
                          key={k}
                          className="
                            w-4 h-4
                            sm:w-[18px] sm:h-[18px]
                            fill-cyan-400
                            text-cyan-500
                          "
                        />

                      ))}

                    </div>

                    <Quote
                      className="
                        w-7 h-7
                        sm:w-9 sm:h-9
                        text-cyan-500/30
                      "
                    />

                  </div>


                  {/* QUOTE */}

                  <blockquote
                    className="
                      relative
                      flex-1
                      min-h-0
                      flex
                      items-center

                      font-semibold
                      text-slate-900

                      tracking-[-0.02em]
                      leading-[1.45]

                      select-none
                    "
                    style={{
                      fontSize:
                        'clamp(0.9rem, 0.5rem + 0.85vw, 1.3rem)',
                    }}
                  >

                    <span>
                      &ldquo;{t.quote}&rdquo;
                    </span>

                  </blockquote>


                  {/* AUTHOR */}

                  <div
                    className="
                      relative
                      flex
                      items-center
                      gap-3 sm:gap-4
                      pt-4
                      mt-4
                      border-t border-slate-200
                      shrink-0
                    "
                  >

                    <div
                      className="
                        w-11 h-11
                        sm:w-12 sm:h-12
                        shrink-0
                        rounded-full

                        bg-slate-50

                        border-2
                        border-cyan-400

                        flex
                        items-center
                        justify-center

                        overflow-hidden

                        shadow-[0_0_26px_rgba(34,211,238,0.20)]
                      "
                    >

                      <img
                        src={t.logo}
                        alt={t.company}
                        draggable="false"
                        loading="lazy"
                        decoding="async"
                        className="
                          w-full
                          h-full
                          object-contain
                        "
                      />

                    </div>


                    <div className="min-w-0">

                      <div
                        className="
                          text-sm sm:text-base
                          font-bold
                          text-slate-900
                          tracking-tight
                          truncate
                        "
                      >
                        {t.author}
                      </div>

                      <div
                        className="
                          text-[11px] sm:text-xs
                          text-slate-500
                          mt-0.5
                          truncate
                        "
                      >

                        {t.role}

                        <span className="text-slate-300">
                          {' '}•{' '}
                        </span>

                        <span className="text-slate-700">
                          {t.company}
                        </span>

                      </div>

                    </div>

                  </div>

                </div>

              </article>

            ))}

          </div>

        </div>


        {/* PROGRESS */}

        <div
          className="
            shrink-0
            flex items-center
            gap-4
            pt-4
            font-mono
            text-[10px] sm:text-[11px]
            text-slate-500
            uppercase
            tracking-widest
          "
        >

          <span className="hidden sm:inline">
            Scroll to advance testimonials
          </span>

          <div
            className="
              flex-1
              h-px
              bg-white/10
              relative
              overflow-hidden
            "
          >

            <div
              className="
                t-bar
                absolute inset-0
                origin-left
                bg-accent
              "
              style={{
                transform: 'scaleX(0)',
              }}
            />

          </div>

          <div className="flex items-center gap-1.5">

            {testimonials.map((t, k) => (

              <span
                key={t.id}
                className={`
                  t-dot
                  h-1.5
                  rounded-full
                  w-2
                  bg-white/20
                  transition-all
                  duration-300
                  [&.t-dot-on]:w-7
                  [&.t-dot-on]:bg-accent
                  ${k === 0 ? 't-dot-on' : ''}
                `}
              />

            ))}

          </div>

        </div>

      </div>
    </div>
  );
}