
import React from 'react';
import { assetUrl } from '../lib/assetUrl';
import {
  ArrowUp,
  Linkedin,
  Instagram,
  MessageCircle,
} from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/company/right-upnext-innovations/",
      label: "LinkedIn",
    },
    {
      icon: Instagram,
      href: "https://www.instagram.com/rightupnxt?igsh=Nnp5ZXY3c3Q3anZt",
      label: "Instagram",
    },
    {
      icon: MessageCircle,
      href: "https://wa.me/919159260221",
      label: "WhatsApp",
    },
  ];

  const capabilities = [
    "Mobile App Solutions",
    "Software Development",
    "Website Development",
    "Automation Solutions",
    "Digital Marketing",
    "Enterprise ERP",
    "Omnichannel POS",
    "Real-time Telemetry",
    "Search Engine Optimization"
  ];

  return (
    <footer className="relative overflow-hidden bg-[#01050F] border-t border-white/[0.08]">

      {/* =====================================================
          PREMIUM BACKGROUND ATMOSPHERE
      ====================================================== */}

      {/* Top accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-px bg-gradient-to-r from-transparent via-accent/80 to-transparent" />

      {/* Top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[420px] h-[100px] bg-accent/10 blur-[80px] pointer-events-none" />

      {/* Ambient side glow */}
      <div className="absolute -left-40 top-40 w-80 h-80 bg-accent/[0.035] rounded-full blur-[100px] pointer-events-none" />

      <div className="absolute -right-40 bottom-20 w-80 h-80 bg-blue-500/[0.025] rounded-full blur-[100px] pointer-events-none" />

      {/* Very subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      {/* =====================================================
          MAIN FOOTER
      ====================================================== */}

      <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 pt-16 sm:pt-20 lg:pt-24 pb-8">

        {/* =====================================================
            MAIN GRID
        ====================================================== */}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-24 pb-14 lg:pb-16">

          {/* =================================================
              BRAND
          ================================================== */}

          <div className="lg:col-span-5 flex flex-col justify-between">

            <div>

              {/* Logo */}
              <div className="inline-flex items-center mb-7">
                <img
                  src={assetUrl("/logo-light.png")}
                  alt="RIGHTUPNEXT INNOVATION"
                  className="
                    h-16 sm:h-20
                    w-auto
                    object-contain
                    opacity-95
                    transition-opacity duration-300
                    hover:opacity-100
                  "
                />
              </div>

              {/* Description */}
              <p className="
                text-[13px] sm:text-sm
                text-slate-400
                max-w-[460px]
                leading-[1.9]
                tracking-[0.01em]
              ">
                Designing technology that moves businesses forward. An elite digital engineering studio crafting mission-critical software, enterprise web platforms, and intelligent digital products.
              </p>

            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-8 lg:mt-12">

              {socialLinks.map((s, idx) => {
                const Icon = s.icon;

                return (
                  <a
                    key={idx}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="
                      group
                      relative
                      w-10 h-10
                      rounded-full
                      flex items-center justify-center
                      bg-white/[0.025]
                      border border-white/[0.09]
                      text-slate-500
                      transition-all duration-300
                      hover:-translate-y-1
                      hover:border-accent/60
                      hover:bg-accent/[0.08]
                      hover:text-white
                    "
                  >

                    {/* Hover glow */}
                    <span
                      className="
                        absolute inset-0
                        rounded-full
                        bg-accent/20
                        blur-xl
                        opacity-0
                        group-hover:opacity-100
                        transition-opacity duration-300
                      "
                    />

                    <Icon className="relative z-10 w-[15px] h-[15px] transition-transform duration-300 group-hover:scale-110" />

                  </a>
                );
              })}

            </div>

          </div>


          {/* =================================================
              CAPABILITIES
          ================================================== */}

          <div className="lg:col-span-7">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 lg:gap-14">

              {/* Capabilities */}
              <div>

                <div className="flex items-center gap-3 mb-5">

                  <span className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(167,25,77,0.8)]" />

                  <h4 className="
                    text-[10px]
                    sm:text-[11px]
                    font-mono
                    uppercase
                    tracking-[0.25em]
                    text-slate-300
                  ">
                    CAPABILITIES MESH
                  </h4>

                </div>

                <div className="flex flex-wrap gap-2">

                  {capabilities.map((tag, idx) => (

                    <span
                      key={idx}
                      className="
                        group
                        relative
                        text-[10px] sm:text-[11px]
                        font-mono
                        tracking-wide
                        px-3.5 py-2
                        rounded-lg
                        bg-white/[0.025]
                        border border-white/[0.07]
                        text-slate-500
                        transition-all duration-300
                        hover:border-accent/40
                        hover:bg-accent/[0.06]
                        hover:text-slate-200
                      "
                    >
                      {tag}
                    </span>

                  ))}

                </div>

              </div>


              {/* Headquarters */}
              <div>

                <div className="flex items-center gap-3 mb-5">

                  <span className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(167,25,77,0.8)]" />

                  <h4 className="
                    text-[10px]
                    sm:text-[11px]
                    font-mono
                    uppercase
                    tracking-[0.25em]
                    text-slate-300
                  ">
                    HEADQUARTERS & REMOTE HUB
                  </h4>

                </div>


                <div className="
                  relative
                  rounded-2xl
                  bg-white/[0.025]
                  border border-white/[0.07]
                  px-5 py-5
                  overflow-hidden
                  transition-all duration-300
                  hover:border-white/[0.12]
                  hover:bg-white/[0.035]
                ">

                  {/* Card accent */}
                  <div className="
                    absolute
                    top-0
                    left-0
                    w-20
                    h-px
                    bg-gradient-to-r from-accent to-transparent
                  " />

                  <div className="
                    text-sm
                    font-semibold
                    tracking-wide
                    text-white
                  ">
                    41/2, 1st floor, Metha Layout,
                    Masakalipalayam,
                    Peelamedu, Coimbatore - 641004
                  </div>

                  <div className="
                    text-xs
                    text-slate-500
                    leading-relaxed
                    mt-2
                    max-w-xs
                  ">
                    Available for enterprise collaborations globally.
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>


        {/* =====================================================
            DIVIDER
        ====================================================== */}

        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />


        {/* =====================================================
            BOTTOM BAR
        ====================================================== */}

        <div className="
          pt-7
          flex flex-col
          sm:flex-row
          items-start sm:items-center
          justify-between
          gap-5
        ">

          {/* Copyright */}
          <div className="
            text-[9px] sm:text-[10px]
            font-mono
            tracking-[0.08em]
            uppercase
            text-slate-600
            leading-relaxed
          ">
            © {currentYear} RIGHT UPNEXT INNOVATIONS. All rights reserved. Built for future scale.
          </div>


          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="
              group
              inline-flex
              items-center
              gap-3
              px-4 py-2.5
              rounded-full
              bg-white/[0.025]
              border border-white/[0.08]
              text-[9px] sm:text-[10px]
              font-mono
              tracking-[0.16em]
              text-slate-500
              transition-all duration-300
              hover:-translate-y-0.5
              hover:border-accent/50
              hover:bg-accent/[0.06]
              hover:text-white
            "
          >

            <span>
              BACK TO APEX
            </span>

            <span className="
              w-5 h-5
              rounded-full
              border border-white/[0.08]
              flex items-center justify-center
              group-hover:border-accent/50
              transition-all duration-300
            ">
              <ArrowUp
                className="
                  w-3 h-3
                  text-accent
                  transition-transform duration-300
                  group-hover:-translate-y-0.5
                "
              />
            </span>

          </button>

        </div>

      </div>

    </footer>
  );
}
