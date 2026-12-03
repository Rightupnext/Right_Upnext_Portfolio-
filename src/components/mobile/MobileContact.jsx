import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Phone,
  MessageSquare
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function MobileContact() {
  const WHATSAPP_NUMBER = '919159260221';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Mobile & Web Engineering',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const serviceOptions = [
    'Mobile & Web Engineering',
    'Enterprise Software & Microservices',
    'Full-Stack Web Development',
    'AI Automation & Agent Systems',
    'Digital Marketing & Growth',
    'Search Engine Optimization'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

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

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setIsSubmitting(false);
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);

    setFormData({
      name: '',
      email: '',
      company: '',
      service: 'Mobile & Web Engineering',
      message: ''
    });
  };

  return (
    <section
      id="contact"
      className="
        relative w-full overflow-hidden
        bg-[#01050F]
        px-5 py-16
        sm:px-6 sm:py-20
      "
    >
      {/* =========================================================
          BACKGROUND ATMOSPHERE
      ========================================================= */}

      <div
        className="
          absolute
          top-[18%]
          left-1/2
          -translate-x-1/2
          w-72 h-72
          rounded-full
          bg-accent/20
          blur-[130px]
          pointer-events-none
        "
      />

      <div
        className="
          absolute
          bottom-[10%]
          right-[-120px]
          w-64 h-64
          rounded-full
          bg-[#60A5FA]/10
          blur-[120px]
          pointer-events-none
        "
      />

      {/* Subtle vertical center glow */}
      <div
        className="
          absolute
          top-0
          left-1/2
          -translate-x-1/2
          w-px
          h-full
          bg-gradient-to-b
          from-transparent
          via-accent/10
          to-transparent
          pointer-events-none
        "
      />

      {/* =========================================================
          MAIN CONTENT
      ========================================================= */}

      <div className="relative z-10 max-w-2xl mx-auto">

        {/* =======================================================
            SCENE HUD
        ======================================================= */}

        <div className="
          flex items-center justify-between
          pb-3
          mb-6
          border-b border-white/[0.06]
        ">
          <div className="
            flex items-center gap-2
            font-mono
            text-[10px]
            uppercase
            tracking-widest
            text-accent
          ">
            <span className="
              relative
              w-1.5 h-1.5
              rounded-full
              bg-accent
              animate-ping"
            />

            <span>
              FINAL SCENE // 10 — COLLABORATE
            </span>
          </div>

          <span className="
            font-mono
            text-[9px]
            text-slate-500
            uppercase
          ">
            TRANSMISSION
          </span>
        </div>

        {/* =======================================================
            INTRODUCTION
        ======================================================= */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative"
        >
          {/* Small heading */}
          <div className="
            flex items-center gap-3
            mb-4
          ">
            <span className="
              block
              w-8 h-px
              bg-accent
              shadow-[0_0_12px_rgba(133,13,53,0.8)]
            " />

            <span className="
              font-mono
              text-[10px]
              uppercase
              tracking-[0.28em]
              text-accent
            ">
              Project Collaboration
            </span>
          </div>

          <h2 className="
            text-3xl
            sm:text-4xl
            font-black
            tracking-tight
            text-white
            leading-[1.05]
            mb-3
          ">
            Let's Build Something
            <br />

            <span className="
              bg-gradient-to-r
              from-accent
              via-[#60A5FA]
              to-white
              bg-clip-text
              text-transparent
            ">
              Extraordinary Together.
            </span>
          </h2>

          <p className="
            text-xs
            sm:text-sm
            text-slate-300
            leading-relaxed
            font-normal
            max-w-xl
          ">
            Direct engineering consultation. Submit your requirements below
            to immediately connect with our principal leads.
          </p>
        </motion.div>

        {/* =======================================================
            CONTINUOUS CONNECTOR
        ======================================================= */}

        <div className="
          relative
          h-10
          ml-4
        ">
          <div className="
            absolute
            left-0
            top-0
            w-px
            h-full
            bg-gradient-to-b
            from-accent
            via-accent/40
            to-transparent
          " />

          <div className="
            absolute
            left-0
            bottom-0
            w-8
            h-px
            bg-gradient-to-r
            from-accent
            to-transparent
          " />
        </div>

        {/* =======================================================
            ENQUIRY FORM HEADING
        ======================================================= */}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="
            flex items-center justify-between
            mb-3
          "
        >
          <div>
            <div className="
              text-[10px]
              font-mono
              uppercase
              tracking-[0.25em]
              text-slate-400
              mb-1
            ">
              Enquiry Form
            </div>

            <div className="
              text-sm
              font-semibold
              text-white
            ">
              Tell us what you're building.
            </div>
          </div>

          <div className="
            hidden sm:flex
            items-center gap-2
            text-[9px]
            font-mono
            uppercase
            tracking-wider
            text-slate-500
          ">
            <span className="
              w-1.5 h-1.5
              rounded-full
              bg-emerald-400
              shadow-[0_0_8px_rgba(52,211,153,0.7)]
            " />

            Secure Transmission
          </div>
        </motion.div>

        {/* =======================================================
            FORM CARD
        ======================================================= */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          className="
            relative
            rounded-2xl
            bg-[#030B1C]/90
            border border-white/[0.09]
            p-5
            sm:p-6
            shadow-[0_20px_70px_rgba(0,0,0,0.25)]
            mb-6
          "
        >
          {/* Card top glow */}
          <div className="
            absolute
            top-0
            left-1/2
            -translate-x-1/2
            w-1/2
            h-px
            bg-gradient-to-r
            from-transparent
            via-accent
            to-transparent
            opacity-70
          " />

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="text-center py-8"
            >
              <div className="
                w-14 h-14
                rounded-full
                bg-emerald-500/10
                border border-emerald-500/30
                flex items-center justify-center
                text-emerald-400
                mx-auto
                mb-4
              ">
                <CheckCircle2 className="w-7 h-7" />
              </div>

              <h3 className="
                text-xl
                font-bold
                text-white
                mb-2
              ">
                Transmission Dispatched
              </h3>

              <p className="
                text-xs
                text-slate-300
                leading-relaxed
                max-w-xs
                mx-auto
                mb-6
              ">
                Your inquiry has been formulated and sent to our engineering
                lead via WhatsApp.
              </p>

              <button
                type="button"
                onClick={resetForm}
                className="
                  py-2.5
                  px-6
                  rounded-xl
                  text-xs
                  uppercase
                  tracking-wider
                  font-semibold
                  text-white
                  bg-accent
                  hover:bg-accent-hover
                  shadow-glow-sm
                  transition-all
                  duration-200
                "
              >
                Send Another Inquiry
              </button>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4"
            >

              {/* =================================================
                  FULL NAME
              ================================================= */}

              <div>
                <label
                  htmlFor="name"
                  className="
                    block
                    text-[11px]
                    font-mono
                    uppercase
                    tracking-wider
                    text-slate-300
                    mb-1.5
                  "
                >
                  Full Name *
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Alex Mercer"
                  className="
                    w-full
                    px-4
                    py-3
                    rounded-xl
                    bg-[#061126]
                    border border-white/[0.08]
                    text-white
                    text-sm
                    placeholder-slate-500
                    focus:outline-none
                    focus:border-accent
                    focus:ring-1
                    focus:ring-accent/20
                    transition-all
                  "
                />
              </div>

              {/* =================================================
                  EMAIL
              ================================================= */}

              <div>
                <label
                  htmlFor="email"
                  className="
                    block
                    text-[11px]
                    font-mono
                    uppercase
                    tracking-wider
                    text-slate-300
                    mb-1.5
                  "
                >
                  Email Address *
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="alex@enterprise.com"
                  className="
                    w-full
                    px-4
                    py-3
                    rounded-xl
                    bg-[#061126]
                    border border-white/[0.08]
                    text-white
                    text-sm
                    placeholder-slate-500
                    focus:outline-none
                    focus:border-accent
                    focus:ring-1
                    focus:ring-accent/20
                    transition-all
                  "
                />
              </div>

              {/* =================================================
                  COMPANY
              ================================================= */}

              <div>
                <label
                  htmlFor="company"
                  className="
                    block
                    text-[11px]
                    font-mono
                    uppercase
                    tracking-wider
                    text-slate-300
                    mb-1.5
                  "
                >
                  Company / Organization
                </label>

                <input
                  id="company"
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Enterprise Inc."
                  className="
                    w-full
                    px-4
                    py-3
                    rounded-xl
                    bg-[#061126]
                    border border-white/[0.08]
                    text-white
                    text-sm
                    placeholder-slate-500
                    focus:outline-none
                    focus:border-accent
                    focus:ring-1
                    focus:ring-accent/20
                    transition-all
                  "
                />
              </div>

              {/* =================================================
                  SERVICE
              ================================================= */}

              <div>
                <label
                  htmlFor="service"
                  className="
                    block
                    text-[11px]
                    font-mono
                    uppercase
                    tracking-wider
                    text-slate-300
                    mb-1.5
                  "
                >
                  Required Capability
                </label>

                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="
                    w-full
                    px-4
                    py-3
                    rounded-xl
                    bg-[#061126]
                    border border-white/[0.08]
                    text-white
                    text-sm
                    focus:outline-none
                    focus:border-accent
                    focus:ring-1
                    focus:ring-accent/20
                    transition-all
                  "
                >
                  {serviceOptions.map((opt) => (
                    <option
                      key={opt}
                      value={opt}
                      className="bg-[#030B1C] text-white"
                    >
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* =================================================
                  MESSAGE
              ================================================= */}

              <div>
                <label
                  htmlFor="message"
                  className="
                    block
                    text-[11px]
                    font-mono
                    uppercase
                    tracking-wider
                    text-slate-300
                    mb-1.5
                  "
                >
                  Project Scope & Requirements *
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project, timeline, and goals..."
                  className="
                    w-full
                    px-4
                    py-3
                    rounded-xl
                    bg-[#061126]
                    border border-white/[0.08]
                    text-white
                    text-sm
                    placeholder-slate-500
                    focus:outline-none
                    focus:border-accent
                    focus:ring-1
                    focus:ring-accent/20
                    transition-all
                    resize-none
                  "
                />
              </div>

              {/* =================================================
                  SUBMIT
              ================================================= */}

              <button
                type="submit"
                disabled={isSubmitting}
                className="
                  mt-2
                  w-full
                  py-4
                  px-6
                  rounded-xl
                  text-xs
                  uppercase
                  tracking-widest
                  font-bold
                  text-white
                  bg-accent
                  hover:bg-accent-hover
                  shadow-glow-md
                  flex
                  items-center
                  justify-center
                  gap-2
                  active:scale-[0.98]
                  transition-all
                  duration-200
                  disabled:opacity-60
                  disabled:cursor-not-allowed
                "
              >
                <span>
                  {isSubmitting
                    ? 'Dispatching...'
                    : 'Initiate WhatsApp Transmission'}
                </span>

                <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </motion.div>

        {/* =======================================================
            QUICK CONTACT
        ======================================================= */}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >

          {/* WhatsApp */}
          <a
            href="https://wa.me/919159260221"
            target="_blank"
            rel="noopener noreferrer"
            className="
              p-3.5
              rounded-xl
              bg-[#030B1C]/80
              border border-white/[0.06]
              flex
              items-center
              gap-3
              text-slate-300
              hover:text-white
              hover:border-emerald-500/40
              hover:bg-[#061126]/80
              transition-all
              duration-200
            "
          >
            <div className="
              w-9 h-9
              rounded-lg
              bg-emerald-500/15
              border border-emerald-500/30
              flex
              items-center
              justify-center
              text-emerald-400
              shrink-0
            ">
              <MessageSquare className="w-4 h-4" />
            </div>

            <div>
              <div className="
                text-[10px]
                font-mono
                uppercase
                text-slate-500
              ">
                WhatsApp
              </div>

              <div className="
                text-xs
                font-semibold
                text-white
              ">
                +91 91592 60221
              </div>
            </div>
          </a>

          {/* Direct Line */}
          <a
            href="tel:+919159260221"
            className="
              p-3.5
              rounded-xl
              bg-[#030B1C]/80
              border border-white/[0.06]
              flex
              items-center
              gap-3
              text-slate-300
              hover:text-white
              hover:border-accent/40
              hover:bg-[#061126]/80
              transition-all
              duration-200
            "
          >
            <div className="
              w-9 h-9
              rounded-lg
              bg-accent/15
              border border-accent/30
              flex
              items-center
              justify-center
              text-accent
              shrink-0
            ">
              <Phone className="w-4 h-4" />
            </div>

            <div>
              <div className="
                text-[10px]
                font-mono
                uppercase
                text-slate-500
              ">
                Direct Line
              </div>

              <div className="
                text-xs
                font-semibold
                text-white
              ">
                +91 91592 60221
              </div>
            </div>
          </a>

        </motion.div>

      </div>
    </section>
  );
}
