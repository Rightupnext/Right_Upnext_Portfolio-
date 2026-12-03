import React, { useEffect, useState } from "react";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import { assetUrl } from '../lib/assetUrl';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#020817]/90 backdrop-blur-xl border-b border-white/[0.08] py-2.5 sm:py-4 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]"
          : "bg-transparent py-3 sm:py-6 border-b border-transparent"
      }`}
    >
      <div
        className="
          max-w-7xl mx-auto
          px-3
          sm:px-6
          lg:px-8
        "
      >
        <div
          className="
            flex items-center justify-between
            gap-2
            sm:gap-4
            min-w-0
          "
        >
          {/* =========================
              LOGO
          ========================= */}
          <a
            href="#hero"
            className="
              group
              flex items-center
              shrink-0
              min-w-0
              focus:outline-none
            "
            aria-label="Right Up Next - Home"
          >
            <img
              src={assetUrl("/logo-light.png")}
              alt="RIGHT UP NEXT"
              className="
                h-8
                max-w-[125px]

                sm:h-12
                sm:max-w-[220px]

                md:h-14
                md:max-w-[260px]

                lg:h-16
                lg:max-w-[260px]

                w-auto
                object-contain
                transition-transform
                duration-300
                group-hover:scale-[1.03]
              "
            />
          </a>

          {/* =========================
              ACTION BUTTONS
          ========================= */}
          <div
            className="
              flex items-center
              gap-1.5
              sm:gap-3
              md:gap-4
              shrink-0
            "
          >

            {/* VISIT US */}
            <a
              href="https://www.rightupnextinnovations.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                group
                inline-flex
                items-center
                justify-center
                gap-1

                px-2.5
                py-1.5

                sm:gap-2
                sm:px-4
                sm:py-2.5

                md:px-5

                text-[8px]
                sm:text-xs
                md:text-sm

                uppercase
                tracking-[0.10em]
                sm:tracking-[0.16em]

                font-semibold
                text-white

                bg-white/[0.06]
                hover:bg-white/[0.12]

                border
                border-white/[0.12]
                hover:border-white/[0.22]

                rounded-full
                backdrop-blur-md

                transition-all
                duration-300

                whitespace-nowrap
              "
            >
              <span>Visit Us</span>

              <ArrowUpRight
                className="
                  w-3
                  h-3

                  sm:w-4
                  sm:h-4

                  transition-transform
                  duration-300

                  group-hover:translate-x-0.5
                  group-hover:-translate-y-0.5
                "
              />
            </a>

            {/* CONNECT / WHATSAPP */}
            <a
              href={`https://wa.me/${919159260221}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
              className="
                group
                inline-flex
                items-center
                gap-1.5

                px-2
                py-1.5

                sm:gap-2.5
                sm:px-4
                sm:py-2.5

                md:gap-3
                md:px-5

                text-[8px]
                sm:text-xs
                md:text-sm

                uppercase
                tracking-[0.10em]
                sm:tracking-[0.16em]

                font-semibold
                text-white

                bg-accent
                hover:bg-accent-hover

                rounded-full

                transition-all
                duration-300

                shadow-glow-sm
                hover:shadow-glow-md

                whitespace-nowrap
              "
            >
              {/* WhatsApp Icon */}
              <span
                className="
                  w-5
                  h-5

                  sm:w-6
                  sm:h-6

                  md:w-7
                  md:h-7

                  rounded-full
                  bg-[#08152C]
                  border
                  border-white/[0.10]

                  flex
                  items-center
                  justify-center
                  shrink-0
                "
              >
                <MessageSquare
                  className="
                    w-3
                    h-3

                    sm:w-3.5
                    sm:h-3.5

                    md:w-4
                    md:h-4

                    text-accent

                    transition-transform
                    duration-300

                    group-hover:scale-110
                  "
                />
              </span>

              {/* Desktop / Tablet */}
              <span className="hidden sm:inline">
                Connect
              </span>

              {/* Mobile */}
              <span className="sm:hidden">
                Chat
              </span>
            </a>

          </div>
        </div>
      </div>
    </header>
  );
}