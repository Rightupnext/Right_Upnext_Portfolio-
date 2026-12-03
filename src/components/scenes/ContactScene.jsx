import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  Phone,
  MessageSquare,
} from 'lucide-react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

import { smoothScrollTo } from '../../lib/scrollTo';


const MOBILE_BREAKPOINT = 900;


// ============================================================
// SHARED CONTACT FORM
// ============================================================

function ContactForm({
  formData,
  handleChange,
  handleSubmit,
  isSubmitting,
  compact = false,
}) {
  const formClass = compact
    ? 'space-y-2'
    : 'space-y-4';
  const gridClass = compact
    ? 'grid grid-cols-2 gap-2'
    : 'grid grid-cols-1 sm:grid-cols-2 gap-4';
  const labelClass = `block font-mono uppercase tracking-widest text-slate-400 ${
    compact ? 'text-[10px] mb-1' : 'text-[11px] mb-2'
  }`;
  const controlClass = `w-full rounded-xl bg-[#061126] border border-white/[0.08] focus:border-accent text-white placeholder-slate-600 focus:outline-none transition-colors ${
    compact ? 'px-3 py-2.5 text-xs' : 'px-4 py-3 text-sm'
  }`;

  return (
    <form
      id={compact ? 'mobile-contact-inquiry' : undefined}
      onSubmit={handleSubmit}
      className={formClass}
    >

      {/* NAME + EMAIL */}

      <div className={gridClass}>

        <div>
          <label className={labelClass}>
            Your Name *
          </label>

          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className={controlClass}
          />
        </div>


        <div>
          <label className={labelClass}>
            Work Email *
          </label>

          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            
            className={controlClass}
          />
        </div>

      </div>


      {/* ORGANIZATION + SERVICE */}

      <div className={gridClass}>

        <div>
          <label className={labelClass}>
            Organization
          </label>

          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            
            className={controlClass}
          />
        </div>


        <div>
          <label className={labelClass}>
            Service Focus
          </label>

          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            className={controlClass}
          >
            <option value="Mobile App Solutions">
              Mobile App Solutions
            </option>

            <option value="Software Development">
              Software Development
            </option>

            <option value="Website Development">
              Website Development
            </option>

            <option value="Automation Solutions">
              Automation Solutions
            </option>

            <option value="Digital Marketing">
              Digital Marketing
            </option>
          </select>
        </div>

      </div>


      {/* MESSAGE */}

      <div>

        <label className={labelClass}>
          Project Scope & Timelines *
        </label>

        <textarea
          name="message"
          rows={compact ? 2 : 3}
          required
          value={formData.message}
          onChange={handleChange}
          className={`${controlClass} resize-none`}
        />

      </div>


      {!compact && (
        <ContactSubmitButton isSubmitting={isSubmitting} />
      )}

    </form>
  );
}

function ContactSubmitButton({ isSubmitting, compact = false, buttonRef, form }) {
  return (
    <button
      ref={buttonRef}
      type="submit"
      form={form}
      disabled={isSubmitting}
      className={`
        group
        relative
        w-full
        ${compact ? 'py-2.5 text-[10px] tracking-wide' : 'py-4 text-xs sm:text-sm tracking-widest'}
        uppercase
        font-semibold
        text-white
        bg-accent
        hover:bg-accent-hover
        rounded-xl
        transition-all
        duration-300
        shadow-glow-md
        hover:shadow-glow-lg
        overflow-hidden
        flex
        items-center
        justify-center
        gap-2
      `}
    >
      {isSubmitting ? (
        <span className="font-mono animate-pulse">
          OPENING WHATSAPP...
        </span>
      ) : (
        <>
          <MessageSquare className="w-4 h-4" />
          <span>Continue on WhatsApp</span>
          <ArrowUpRight
            className="
              w-4
              h-4
              transition-transform
              duration-300
              group-hover:translate-x-1
              group-hover:-translate-y-1
            "
          />
        </>
      )}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-r
          from-blue-600
          via-indigo-600
          to-blue-500
          opacity-0
          group-hover:opacity-100
          transition-opacity
          duration-300
          -z-10
        "
      />
    </button>
  );
}


// ============================================================
// CONTACT DETAILS
// ============================================================

function ContactDetails({ compact = false }) {
  return (
    <div
      className={`border-t border-white/[0.06] font-mono text-slate-400 ${
        compact ? 'space-y-1 pt-2 text-[10px]' : 'space-y-3 pt-6 text-xs'
      }`}
    >

      {/* EMAIL */}

      <a
        href="mailto: business@rightupnextinnovations.com"
        className="
          flex
          items-center
          gap-3
          min-w-0
          hover:text-white
          transition-colors
          group
        "
      >
        <div
          className={`shrink-0 rounded-lg bg-[#08152C] border border-white/[0.08] flex items-center justify-center ${
            compact ? 'w-6 h-6' : 'w-8 h-8'
          }`}
        >
          <Mail
            className="
              w-4
              h-4
              text-accent
              group-hover:scale-110
              transition-transform
            "
          />
        </div>

        <span className="min-w-0 break-all">
          business@rightupnextinnovations.com
        </span>
      </a>


      {/* PHONE */}

      <a
        href="tel:+919159260221"
        className="
          flex
          items-center
          gap-3
          hover:text-white
          transition-colors
          group
        "
      >
        <div
          className={`shrink-0 rounded-lg bg-[#08152C] border border-white/[0.08] flex items-center justify-center ${
            compact ? 'w-6 h-6' : 'w-8 h-8'
          }`}
        >
          <Phone
            className="
              w-4
              h-4
              text-accent
              group-hover:scale-110
              transition-transform
            "
          />
        </div>

        <span>
          +91 91592 60221
        </span>
      </a>


      {/* WHATSAPP */}

      <a
        href="https://wa.me/919159260221"
        target="_blank"
        rel="noopener noreferrer"
        className="
          flex
          items-center
          gap-3
          hover:text-white
          transition-colors
          group
        "
      >
        <div
          className={`shrink-0 rounded-lg bg-[#08152C] border border-white/[0.08] flex items-center justify-center ${
            compact ? 'w-6 h-6' : 'w-8 h-8'
          }`}
        >
          <MessageSquare
            className="
              w-4
              h-4
              text-accent
              group-hover:scale-110
              transition-transform
            "
          />
        </div>

        <span>
          Chat with us on WhatsApp
        </span>
      </a>

    </div>
  );
}


// ============================================================
// RESPONSIVE CONTACT SCENE
// ============================================================
//
// The stacked mobile layout avoids clipping on short viewports. Its title
// and form still use the same scroll-driven GSAP timeline as the desktop.
//
// ============================================================

function MobileContactScene({
  trackRef,
  titleRef,
  formRef,
  submitRef,
  formData,
  handleChange,
  handleSubmit,
  isSubmitting,
  submitted,
  resetForm,
}) {
  return (
    <section
      id="contact"
      className="
        relative
        w-full
        h-[220svh]
        bg-[#01050F]
      "
    >
      <div
        ref={trackRef}
        aria-hidden
        className="absolute inset-x-0 top-0 h-[160svh] pointer-events-none"
      />

      <div className="sticky top-0 z-20 flex h-svh flex-col overflow-x-hidden overflow-y-auto no-scrollbar px-5 pt-14 pb-48 [@media(max-height:700px)]:pt-8">

      {/* Mobile atmospheric glow */}

      <div
        className="
          absolute
          top-[20%]
          left-1/2
          -translate-x-1/2
          w-[340px]
          h-[340px]
          rounded-full
          bg-accent/15
          blur-[120px]
          pointer-events-none
        "
      />


      {/* Mobile HUD */}

      <div
        className="
          relative
          z-10
          flex
          items-center
          justify-between
          gap-3
          pb-4
          mb-2
          [@media(max-height:700px)]:pb-2
          [@media(max-height:700px)]:mb-1
          shrink-0
          border-b
          border-white/[0.08]
        "
      >

        <div
          className="
            flex
            items-center
            gap-2.5
            min-w-0
          "
        >
          <span
            className="
              w-1.5
              h-1.5
              rounded-full
              bg-accent
              shrink-0
            "
          />

          
        </div>

        <span
          className="
            font-mono
            text-[9px]
            text-slate-600
            shrink-0
          "
        >
          10 / 10
        </span>

      </div>


      {/* ======================================================
          MOBILE INTRO
      ======================================================= */}

      <div ref={titleRef} className="relative z-10 mb-5 shrink-0 [@media(max-height:700px)]:mb-3">

        <div
          className="
            inline-flex
            items-center
            gap-2
            px-3
            py-1.5
            mb-1
            rounded-full
            border
            border-accent/30
            bg-accent/[0.08]
          "
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />

          <span
            className="
              font-mono
              text-[9px]
              uppercase
              tracking-[0.18em]
              text-accent
            "
          >
            Initiate Collaboration
          </span>
        </div>


        <h2
          className="
            text-[clamp(2rem,9vw,2.3rem)]
            font-black
            tracking-[-0.055em]
            text-white
            leading-[0.92]
            [@media(max-height:700px)]:text-[1.75rem]
          "
        >
          Let's Build
          <br />

          Something{' '}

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
            Amazing.
          </span>
        </h2>


        <p
          className="
            mt-2
            text-[11px]
            text-slate-400
            leading-snug
            max-w-md
            [@media(max-height:700px)]:hidden
          "
        >
          Have an ambitious digital product,
          an enterprise modernization
          requirement, or a breakthrough idea?
          Let's discuss how Right Up Next can
          engineer it.
        </p>

      </div>


      {/* ======================================================
          MOBILE CONTACT INFO
      ======================================================= */}

      <div
        className="
          relative
          z-10
          mb-2
          shrink-0
          rounded-2xl
          border
          border-white/[0.08]
          bg-[#030B1C]/70
          backdrop-blur-xl
          p-2
        "
      >
        <ContactDetails compact />
      </div>

      <div
        ref={formRef}
        className="
          relative
          z-10
          mb-2
          shrink-0
          rounded-[24px]
          bg-[#030B1C]
          border
          border-white/[0.1]
          p-3
          shadow-[0_25px_70px_rgba(0,0,0,0.65)]
        "
      >
        {submitted ? (
          <div className="py-6 text-center flex flex-col items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center text-accent mb-3 shadow-glow-md">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">WhatsApp Ready</h3>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs mb-4">
              Your project details have been prepared in WhatsApp. Complete the message there to start the conversation with Right Up Next.
            </p>
            <button
              onClick={resetForm}
              className="px-5 py-2 text-[10px] font-mono uppercase tracking-widest text-accent hover:text-white border border-accent/40 hover:bg-accent rounded-full transition-all"
            >
              Send Another Transmission
            </button>
          </div>
        ) : (
          <ContactForm
            formData={formData}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            compact
          />
        )}
      </div>

      {!submitted && (
        <div className="absolute inset-x-5 bottom-20 z-30">
          <ContactSubmitButton
            buttonRef={submitRef}
            form="mobile-contact-inquiry"
            isSubmitting={isSubmitting}
            compact
          />
        </div>
      )}

      {/* Bottom label */}

      <div
        className="
          relative
          z-10
          mt-2
          shrink-0
          flex
          items-center
          justify-between
          font-mono
          text-[8px]
          uppercase
          tracking-[0.18em]
          text-slate-600
        "
      >
        <span>
          APEX TRANSMISSION TERMINAL
        </span>

        <span className="text-accent">
          ONLINE
        </span>
      </div>

      </div>
    </section>
  );
}


// ============================================================
// DESKTOP CONTACT SCENE
// ============================================================

function DesktopContactScene({
  trackRef,
  titleRef,
  formRef,
  formData,
  handleChange,
  handleSubmit,
  isSubmitting,
  submitted,
  resetForm,
}) {
  return (
    <div
      id="contact"
      className="
        relative
        w-full
        h-[220vh]
        bg-[#01050F]
      "
    >
      <div
        ref={trackRef}
        aria-hidden
        className="absolute inset-x-0 top-0 h-[160vh] pointer-events-none"
      />


      {/* ======================================================
          PINNED VIEWPORT
      ======================================================= */}

      <div
        className="
          sticky
          top-0
          w-full
          h-screen
          flex
          flex-col
          justify-center
          px-6
          sm:px-12
          lg:px-20
          overflow-hidden
          [@media(max-height:820px)]:overflow-y-auto
          [@media(max-height:820px)]:no-scrollbar
        "
      >

        {/* Atmospheric glow */}

        <div
          className="
            absolute
            top-1/2
            left-1/2
            -translate-x-1/2
            -translate-y-1/2
            w-[800px]
            h-[550px]
            bg-accent/20
            blur-[180px]
            rounded-full
            pointer-events-none
            -z-10
          "
        />


        {/* ====================================================
            SCENE HUD
        ===================================================== */}

        <div
          className="
            max-w-6xl
            mx-auto
            w-full
            flex
            items-center
            justify-between
            pb-6
            mb-8
            border-b
            border-white/[0.08]
          "
        >


          <span
            className="
              font-mono
              text-xs
              text-slate-500
            "
          >
            APEX TRANSMISSION TERMINAL
          </span>

        </div>


        {/* ====================================================
            MAIN GRID
        ===================================================== */}

        <div
          className="
            max-w-6xl
            mx-auto
            w-full
            grid
            grid-cols-1
            lg:grid-cols-12
            gap-12
            items-center
          "
        >

          {/* ==================================================
              LEFT SIDE
          =================================================== */}

          <div
            ref={titleRef}
            className="
              lg:col-span-5
              flex
              flex-col
              justify-between
              will-change-transform
            "
          >

            <div>

              <h2
                className="
                  text-4xl
                  sm:text-6xl
                  lg:text-7xl
                  font-black
                  tracking-tight
                  text-white
                  leading-[1.02]
                  mb-6
                "
              >
                Let's Build
                <br />

                Something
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
                  Amazing.
                </span>
              </h2>


              <p
                className="
                  text-sm
                  sm:text-base
                  text-slate-300
                  leading-relaxed
                  font-normal
                  mb-8
                "
              >
                Have an ambitious digital product,
                an enterprise modernization
                requirement, or a breakthrough idea?
                Let's discuss how Right Up Next can
                engineer it.
              </p>

            </div>


            {/* CONTACT DETAILS */}

            <ContactDetails />

          </div>


          {/* ==================================================
              RIGHT SIDE
          =================================================== */}

          <div
            ref={formRef}
            className="
              lg:col-span-7
              will-change-transform
            "
          >

            <div
              className="
                rounded-3xl
                bg-[#030B1C]
                border
                border-white/[0.1]
                p-8
                sm:p-10
                shadow-[0_30px_70px_rgba(0,0,0,0.8)]
              "
            >

              {submitted ? (

                /* SUCCESS STATE */

                <div
                  className="
                    py-12
                    text-center
                    flex
                    flex-col
                    items-center
                    justify-center
                  "
                >

                  <div
                    className="
                      w-16
                      h-16
                      rounded-full
                      bg-accent/20
                      border
                      border-accent/40
                      flex
                      items-center
                      justify-center
                      text-accent
                      mb-6
                      shadow-glow-md
                    "
                  >
                    <CheckCircle2 className="w-8 h-8" />
                  </div>


                  <h3
                    className="
                      text-2xl
                      font-bold
                      text-white
                      mb-2
                    "
                  >
                    WhatsApp Ready
                  </h3>


                  <p
                    className="
                      text-sm
                      text-slate-300
                      max-w-sm
                      mb-6
                    "
                  >
                    Your project details have
                    been prepared in WhatsApp.
                    Complete the message there
                    to start the conversation
                    with Right Up Next.
                  </p>


                  <button
                    onClick={resetForm}
                    className="
                      px-6
                      py-2.5
                      text-xs
                      font-mono
                      uppercase
                      tracking-widest
                      text-accent
                      hover:text-white
                      border
                      border-accent/40
                      hover:bg-accent
                      rounded-full
                      transition-all
                    "
                  >
                    Send Another Transmission
                  </button>

                </div>

              ) : (

                <ContactForm
                  formData={formData}
                  handleChange={handleChange}
                  handleSubmit={handleSubmit}
                  isSubmitting={isSubmitting}
                />

              )}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}


// ============================================================
// MAIN CONTACT SCENE
// ============================================================

export default function ContactScene({ mobileLayout = false }) {

  const trackRef =
    useRef(null);

  const titleRef =
    useRef(null);

  const formRef =
    useRef(null);

  const submitRef =
    useRef(null);


  // WhatsApp number

  const WHATSAPP_NUMBER =
    '919159260221';


  const [isMobile, setIsMobile] =
    useState(() =>
      mobileLayout ||
      (typeof window !== 'undefined' &&
        window.innerWidth < MOBILE_BREAKPOINT)
    );


  const [formData, setFormData] =
    useState({
      name: '',
      email: '',
      company: '',
      service:
        'Mobile & Web Engineering',
      message: '',
    });


  const [submitted, setSubmitted] =
    useState(false);

  const [isSubmitting, setIsSubmitting] =
    useState(false);


  // ==========================================================
  // VIEWPORT SWITCH
  // ==========================================================

  useEffect(() => {

    const checkViewport = () => {

      const mobile =
        mobileLayout ||
        window.innerWidth < MOBILE_BREAKPOINT;

      setIsMobile(
        (prev) =>
          prev === mobile
            ? prev
            : mobile
      );
    };


    checkViewport();

    window.addEventListener(
      'resize',
      checkViewport
    );


    return () => {
      window.removeEventListener(
        'resize',
        checkViewport
      );
    };

  }, [mobileLayout]);


  useGSAP(
    () => {
      const scrollTl =
        gsap.timeline({
          scrollTrigger: {
            trigger:
              trackRef.current,

            start: 'top top',

            end: 'bottom bottom',

            scrub: 1,
          },
        });


      scrollTl

        .fromTo(
          titleRef.current,
          {
            scale: 1.2,
            opacity: 0.2,
            y: 50,
          },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            ease: 'none',
          },
          0
        )

        .fromTo(
          [formRef.current, submitRef.current].filter(Boolean),
          {
            y: 100,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
          },
          0.2
        );

    },
    {
      scope: trackRef,
      dependencies: [
        isMobile,
      ],
      revertOnUpdate: true,
    }
  );


  // ==========================================================
  // FORM CHANGE
  // ==========================================================

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });

  };


  // ==========================================================
  // FORM SUBMIT
  // ==========================================================

  const handleSubmit = (e) => {

    e.preventDefault();

    setIsSubmitting(true);


    const whatsappMessage = `
Hello Right Up Next,

I would like to discuss a project.

Name: ${formData.name}
Email: ${formData.email}
Organization: ${formData.company || 'Not provided'}
Service: ${formData.service}

Project Scope & Timelines:
${formData.message}
    `.trim();


    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        whatsappMessage
      )}`;


    window.open(
      whatsappUrl,
      '_blank'
    );


    setIsSubmitting(false);
    setSubmitted(true);

  };


  // ==========================================================
  // RESET
  // ==========================================================

  const resetForm = () => {

    setSubmitted(false);

    setFormData({
      name: '',
      email: '',
      company: '',
      service:
        'Mobile & Web Engineering',
      message: '',
    });

  };


  if (isMobile) {

    return (
      <MobileContactScene
        trackRef={trackRef}
        titleRef={titleRef}
        formRef={formRef}
        submitRef={submitRef}
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        submitted={submitted}
        resetForm={resetForm}
      />
    );

  }


  // ==========================================================
  // DESKTOP
  // ==========================================================

  return (
    <DesktopContactScene
      trackRef={trackRef}
      titleRef={titleRef}
      formRef={formRef}
      formData={formData}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      submitted={submitted}
      resetForm={resetForm}
    />
  );
}