import React, { useRef } from 'react';
import { assetUrl } from '../lib/assetUrl';
import { CheckCircle2, Activity } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function EngineeringSection() {
  const sectionRef = useRef(null);
  const visualRef = useRef(null);
  const contentRef = useRef(null);

  useGSAP(() => {
    // Image: slide in from LEFT
    gsap.fromTo(
      visualRef.current,
      {
        x: -120,
        opacity: 0,
      },
      {
        x: 0,
        opacity: 1,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // Content: slide in from RIGHT
    gsap.fromTo(
      contentRef.current.children,
      {
        x: 100,
        opacity: 0,
      },
      {
        x: 0,
        opacity: 1,
        stagger: 0.15,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, { scope: sectionRef });

  const metrics = [
    {
      value: '45+',
      label: 'Projects Delivered',
      sub: 'Digital experiences built for growing brands',
    },
    {
      value: '2+',
      label: 'Years of Experience',
      sub: 'Building impactful digital solutions',
    },
  ];

  return (
    <section
      id="engineering"
      ref={sectionRef}
      className="relative py-28 sm:py-36 px-6 sm:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

        {/* LEFT — IMAGE */}
        <div
          ref={visualRef}
          className="lg:col-span-6 relative flex items-center justify-center order-2 lg:order-1"
        >
          {/* Ambient Glow */}
          <div className="absolute w-[350px] sm:w-[480px] h-[350px] sm:h-[480px] bg-accent/20 blur-[90px] rounded-full pointer-events-none -z-10" />

          {/* Image Frame */}
          <div className="relative w-full max-w-[500px] aspect-square rounded-3xl bg-[#030B1C] border border-white/[0.08] p-4 sm:p-6 overflow-hidden shadow-2xl group">

            <img
              src={assetUrl("/engineering-core.jpg")}
              alt="Digital Growth and Technology"
              className="w-full h-full object-contain rounded-2xl transition-transform duration-700 group-hover:scale-105"
            />

            {/* Bottom Status Card */}
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#061126]/90 border border-white/[0.08] backdrop-blur-md flex items-center justify-between">

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
                  <Activity className="w-4 h-4 animate-pulse" />
                </div>

                <div>
                  <div className="text-[11px] font-mono uppercase text-slate-400">
                    Digital Growth
                  </div>

                  <div className="text-xs font-semibold text-white">
                    Ideas Into Impact
                  </div>
                </div>
              </div>

              <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                ACTIVE
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT — CONTENT */}
        <div
          ref={contentRef}
          className="lg:col-span-6 flex flex-col justify-center order-1 lg:order-2"
        >

          {/* Eyebrow */}
          <div className="flex items-center gap-2 mb-4">
            <span className="h-[1px] w-6 bg-accent" />

            <span className="text-xs font-mono uppercase tracking-widest text-accent">
              DIGITAL GROWTH PARTNER
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
            Turning Ideas Into
            <br />

            <span className="bg-gradient-to-r from-accent to-[#60A5FA] bg-clip-text text-transparent">
              Digital Growth.
            </span>
          </h2>

          {/* Description */}
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal mb-8">

            This is more brand-oriented and positions Right UpNext Innovations as a technology and digital growth partner, not just a software development agency.
          </p>

          {/* Key Points */}
          <div className="space-y-3 mb-10">
            {[
              'Technology solutions designed around your business goals.',
              'Creative digital experiences built to connect with your audience.',
              'Scalable solutions focused on long-term growth and impact.',
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />

                <span className="text-sm text-slate-300 leading-relaxed">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/[0.08]">
            {metrics.map((m, idx) => (
              <div
                key={idx}
                className="flex flex-col"
              >
                <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {m.value}
                </span>

                <span className="text-xs sm:text-sm font-semibold text-slate-300 mt-1">
                  {m.label}
                </span>

                <span className="text-[10px] sm:text-xs text-slate-400 mt-1 leading-tight">
                  {m.sub}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}