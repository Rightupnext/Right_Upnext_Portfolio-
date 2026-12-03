
import React, { useRef, useState, useCallback } from 'react';
import { products } from '../../data/products';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { ArrowRight, MessageSquare } from 'lucide-react';

/**
 * SCENE 06 — BUSINESS DIGITAL PRODUCTS
 *
 * Motion language:
 * - Scroll-driven 3D product showroom
 * - Only the active product visual is visible
 * - Inactive product visuals are completely hidden
 * - Prevents previous/next images from flowing over the text
 * - Desktop layout remains text-left / visual-right
 */

const WHATSAPP_NUMBER = '919159260221';
const VH_PER_PRODUCT = 130;

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;

/**
 * Holds each product still for a moment,
 * then glides to the next.
 */
const dwell = (x) => {
  const i = Math.floor(x);
  const t = clamp((x - i - 0.22) / 0.56, 0, 1);

  return i + t * t * (3 - 2 * t);
};

export default function ProductsScene() {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const barRef = useRef(null);
  const posRef = useRef(0);

  const [active, setActive] = useState(0);

  const n = products.length;

  useScrollProgress(
    trackRef,
    useCallback(
      (p) => {
        const target = dwell(p * (n - 1));

        // Soft inertia
        posRef.current = lerp(posRef.current, target, 0.12);

        stageRef.current?.style.setProperty(
          '--pos',
          posRef.current.toFixed(4)
        );

        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${p})`;
        }

        const idx = clamp(
          Math.round(posRef.current),
          0,
          n - 1
        );

        setActive((prev) => (prev === idx ? prev : idx));
      },
      [n]
    )
  );

  const jumpTo = (i) => {
    const el = trackRef.current;

    if (!el) return;

    const top =
      el.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top:
        top +
        (i / (n - 1)) *
          (el.offsetHeight - window.innerHeight),
      behavior: 'smooth',
    });
  };

  const onTilt = (e) => {
    if (e.pointerType !== 'mouse') return;

    const r = e.currentTarget.getBoundingClientRect();

    const x =
      (e.clientX - r.left) / r.width - 0.5;

    const y =
      (e.clientY - r.top) / r.height - 0.5;

    e.currentTarget.style.setProperty(
      '--rx',
      `${(-y * 8).toFixed(2)}deg`
    );

    e.currentTarget.style.setProperty(
      '--ry',
      `${(x * 10).toFixed(2)}deg`
    );
  };

  const onTiltEnd = (e) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };

  const book = (title) => {
    const text = `Hi Right Up Next, I would like to know more about and book a demo for ${title}.`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const product = products[active];

  return (
    <div
      ref={trackRef}
      id="products"
      className="relative w-full bg-[#020817]"
      style={{
        height: `${100 + (n - 1) * VH_PER_PRODUCT}vh`,
      }}
    >
      <div
        ref={stageRef}
        style={{ '--pos': 0 }}
        className="
          product-stage
          sticky top-0
          w-full h-screen h-svh
          overflow-hidden
          flex flex-col
          px-5 sm:px-10 lg:px-16 xl:px-20
          pt-[132px] md:pt-[140px]
          pb-5 sm:pb-7
          [@media(max-height:760px)]:pt-[104px]
          [@media(max-height:760px)]:pb-3
        "
      >

        {/* BACKDROP */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 pointer-events-none"
        >
          <div
            className="
              absolute top-0 right-[8%]
              w-[60%] h-full
              bg-[radial-gradient(ellipse_at_70%_35%,rgba(37,99,255,0.22),transparent_62%)]
            "
          />

          <div
            className="
              absolute inset-x-0 bottom-0 h-[45%]
              tech-grid-bg
              opacity-70
              [mask-image:linear-gradient(to_top,black,transparent)]
            "
            style={{
              backgroundPosition:
                'calc(var(--pos) * -160px) 0',
            }}
          />
        </div>

        {/* HUD */}
        <div
          className="
            flex items-center justify-between
            gap-4
            pb-4
            border-b border-white/[0.08]
            shrink-0
          "
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-2 h-2 rounded-full bg-accent animate-ping shrink-0" />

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
              BUSINESS DIGITAL PRODUCTS
            </span>
          </div>

          <div
            className="
              flex items-center
              gap-1.5 sm:gap-2
              font-mono text-xs
              shrink-0
            "
          >
            {products.map((p, i) => (
              <button
                key={p.id}
                type="button"
                aria-label={`Show ${p.title}`}
                onClick={() => jumpTo(i)}
                className={`
                  px-3 py-1
                  rounded-full
                  transition-colors
                  duration-500
                  ${
                    i === active
                      ? 'bg-accent text-white font-bold'
                      : 'bg-[#061126] text-slate-400 hover:text-white'
                  }
                `}
              >
                0{i + 1}
              </button>
            ))}
          </div>
        </div>

        {/* BODY */}
        <div
          className="
            product-body
            flex-1 min-h-0
            grid grid-cols-1 lg:grid-cols-12
            gap-4 lg:gap-12
            items-center
            py-4 sm:py-6
            [@media(max-height:760px)]:items-start
            [@media(max-height:760px)]:py-3
          "
        >

          {/* =====================================================
              PRODUCT VISUAL STAGE
              ===================================================== */}
          <div
            className="
              product-visual
              lg:col-span-7
              lg:order-2
              relative
              h-[30vh]
              sm:h-[36vh]
              lg:h-[min(54vh,520px)]
              min-h-[200px]
              [perspective:1600px]
              overflow-hidden
            "
          >

            {products.map((p, i) => {
              const isActive = i === active;

              return (
                <div
                  key={p.id}
                  className="
                    absolute inset-0
                    flex items-center justify-center
                    will-change-transform
                  "
                  style={{
                    '--o': `calc(${i} - var(--pos))`,

                    /*
                     * Keep the 3D positioning,
                     * but completely hide inactive products.
                     *
                     * This is the important fix.
                     */
                    opacity: isActive ? 1 : 0,

                    transform: isActive
                      ? `
                        translate3d(
                          calc(var(--o) * 46%),
                          0,
                          calc(var(--o) * var(--o) * -160px)
                        )
                        rotateY(calc(var(--o) * -24deg))
                        scale(
                          calc(
                            1 -
                            var(--o) * var(--o) * 0.05
                          )
                        )
                      `
                      : `
                        translate3d(
                          calc(var(--o) * 46%),
                          0,
                          calc(var(--o) * var(--o) * -160px)
                        )
                        rotateY(calc(var(--o) * -24deg))
                        scale(0.96)
                      `,

                    zIndex: isActive
                      ? n + 10
                      : 0,

                    pointerEvents: isActive
                      ? 'auto'
                      : 'none',

                    transformStyle: 'preserve-3d',

                    /*
                     * Prevent inactive product from
                     * affecting visual layout.
                     */
                    visibility: isActive
                      ? 'visible'
                      : 'hidden',

                    transition:
                      'opacity 0.35s ease, transform 0.45s ease',
                  }}
                >
                  <div
                    onPointerMove={
                      isActive ? onTilt : undefined
                    }
                    onPointerLeave={
                      isActive ? onTiltEnd : undefined
                    }
                    style={{
                      '--rx': '0deg',
                      '--ry': '0deg',
                      transform:
                        'rotateX(var(--rx)) rotateY(var(--ry))',
                      transition:
                        'transform 0.35s ease-out',
                    }}
                    className="
                      sheen
                      relative
                      w-[92%]
                      sm:w-[86%]
                      max-w-[760px]
                      max-h-full
                      rounded-[22px]
                      sm:rounded-[28px]
                      p-px
                      bg-gradient-to-br
                      from-white/25
                      via-white/[0.06]
                      to-accent/30
                      shadow-[0_40px_90px_-20px_rgba(0,0,0,0.85),0_0_70px_-10px_rgba(37,99,255,0.35)]
                      overflow-hidden
                    "
                  >
                    <div
                      className="
                        rounded-[21px]
                        sm:rounded-[27px]
                        bg-[#030B1C]
                        overflow-hidden
                      "
                    >

                      {/* WINDOW BAR */}
                      <div
                        className="
                          flex items-center
                          justify-between
                          px-4 sm:px-5
                          py-2.5 sm:py-3
                          border-b border-white/[0.07]
                        "
                      >
                        <div className="flex items-center gap-1.5">
                          <i className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
                          <i className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                          <i className="w-2.5 h-2.5 rounded-full bg-emerald-500/90" />

                          <span
                            className="
                              ml-3
                              font-mono
                              text-[10px] sm:text-[11px]
                              text-slate-500
                            "
                          >
                            {p.id}.app
                          </span>
                        </div>

                        <span
                          className="
                            flex items-center
                            gap-1.5
                            font-mono
                            text-[9px] sm:text-[10px]
                            uppercase
                            tracking-widest
                            text-emerald-400
                          "
                        >
                          <span
                            className="
                              w-1.5 h-1.5
                              rounded-full
                              bg-emerald-400
                              animate-pulse
                            "
                          />
                          Live
                        </span>
                      </div>

                      {/* PRODUCT IMAGE */}
                      <div
                        className="
                          relative
                          aspect-[16/10]
                          bg-[#061126]
                        "
                      >
                        <img
                          src={p.image}
                          alt={p.title}
                          draggable="false"
                          loading="lazy"
                          decoding="async"
                          className="
                            absolute inset-0
                            w-full h-full
                            object-contain
                            p-2 sm:p-3
                          "
                        />

                        <div
                          className="
                            absolute inset-0
                            bg-gradient-to-t
                            from-[#030B1C]/40
                            via-transparent
                            to-transparent
                            pointer-events-none
                          "
                        />
                      </div>

                    </div>
                  </div>
                </div>
              );
            })}

            {/* FLOOR GLOW */}
            <div
              aria-hidden
              className="
                absolute
                left-1/2
                -bottom-1
                -translate-x-1/2
                w-[70%]
                h-10
                rounded-[50%]
                bg-accent/25
                blur-2xl
                pointer-events-none
              "
            />
          </div>

          {/* =====================================================
              INFO
              ===================================================== */}
          <div
            className="
              product-info
              lg:col-span-5
              lg:order-1
              min-h-0
            "
          >
            <div
              key={product.id}
              className="prod-in"
            >

              <div
                className="
                  text-[10px] sm:text-xs
                  font-mono
                  uppercase
                  tracking-widest
                  text-accent
                  mb-2 sm:mb-3
                "
              >
                {product.category}
              </div>

              <h2
                className="
                  text-3xl sm:text-5xl xl:text-6xl
                  font-extrabold
                  text-white
                  tracking-[-0.04em]
                  leading-[1.02]
                  mb-1.5
                "
              >
                {product.title}
              </h2>

              <h3
                className="
                  text-xs sm:text-sm
                  font-mono
                  text-slate-400
                  mb-3 sm:mb-5
                "
              >
                {product.subtitle}
              </h3>

              <p
                className="
                  text-sm sm:text-[15px]
                  text-slate-300
                  leading-relaxed
                  mb-4 sm:mb-6
                  max-w-xl
                "
              >
                {product.description}
              </p>

              {/* FEATURES */}
              <ul
                className="
                  hidden sm:grid
                  grid-cols-2
                  gap-x-4
                  gap-y-2
                  mb-6
                "
              >
                {product.features.map((f) => (
                  <li
                    key={f}
                    className="
                      flex items-start
                      gap-2.5
                      text-xs
                      text-slate-300
                    "
                  >
                    <span
                      className="
                        mt-1.5
                        w-1.5 h-1.5
                        rounded-full
                        bg-accent
                        shrink-0
                      "
                    />

                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              

              {/* ACTIONS */}
              <div
                className="
                  product-actions
                  flex flex-wrap
                  items-center
                  gap-3 sm:gap-5
                "
              >
                <button
                  type="button"
                  onClick={() => book(product.title)}
                  className="
                    group
                    inline-flex
                    items-center
                    gap-2
                    px-5 sm:px-6
                    py-3
                    rounded-full
                    bg-accent
                    text-white
                    text-xs sm:text-sm
                    font-semibold
                    shadow-glow-sm
                    hover:shadow-glow-md
                    hover:bg-accent-hover
                    transition-all
                    duration-300
                  "
                >
                  Book Demo

                  <MessageSquare className="w-4 h-4" />
                </button>

                <a
                  href="#contact"
                  className="
                    inline-flex
                    items-center
                    gap-1.5
                    text-xs sm:text-sm
                    text-slate-400
                    hover:text-white
                    transition-colors
                  "
                >
                  Talk to our team

                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

            </div>
          </div>

        </div>

        {/* PROGRESS */}
        <div
          className="
            shrink-0
            flex items-center
            gap-4
            font-mono
            text-[10px]
            text-slate-500
            uppercase
            tracking-widest
          "
        >
          <span className="tabular-nums">
            0{active + 1} / 0{n}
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
              ref={barRef}
              className="
                absolute inset-0
                origin-left
                bg-accent
              "
              style={{
                transform: 'scaleX(0)',
              }}
            />
          </div>

          <span className="hidden sm:inline">
            Scroll to explore
          </span>
        </div>

      </div>
    </div>
  );
}
