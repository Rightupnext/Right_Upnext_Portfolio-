import React, { useState, useRef } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MessageSquare, Building } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function ContactCTA() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Mobile & Web Engineering',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const containerRef = useRef(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const Whatsapp_num = 919159260221
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const whatsappMessage = `
Hello Right Up Next,

I would like to discuss a project.

Name: ${formData.name}
Email: ${formData.email}
Company: ${formData.company || "Not provided"}
Service: ${formData.service}

Project Goals / Scope:
${formData.message}
  `.trim();

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, "_blank");

    setIsSubmitting(false);
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative py-28 sm:py-36 px-6 sm:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Central Visual Focus Box */}
      <div className="relative rounded-3xl bg-gradient-to-b from-[#030B1C] to-[#061126] border border-white/[0.08] p-8 sm:p-14 lg:p-16 overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.7)]">
        {/* Dynamic Atmospheric Glow Inside Panel */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[350px] bg-accent/20 blur-[100px] rounded-full pointer-events-none -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Provocative CTA Editorial Copy */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
                <span className="text-xs font-mono uppercase tracking-widest text-accent">
                  COLLABORATE WITH US
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.05] mb-6">
                Let's Build <br />
                Something <br />
                <span className="bg-gradient-to-r from-accent via-[#60A5FA] to-accent-cyan bg-clip-text text-transparent">
                  Amazing.
                </span>
              </h2>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal mb-8">
                Have a new digital venture, an enterprise modernization requirement, or a breakthrough product idea?
                Let's discuss how Right Up Next can engineer it.
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-white/[0.06]">

              {/* Email */}
              <a
                href="mailto:direct@rightupnext.com"
                className="flex items-center gap-3 text-sm text-slate-300 hover:text-white transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-[#08152C] border border-white/[0.08] flex items-center justify-center text-accent group-hover:border-accent/40 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>

                <span>business@rightupnextinnovations.com</span>
              </a>

              {/* Phone */}
              <a
                href="tel:+919159260221"
                className="flex items-center gap-3 text-sm text-slate-300 hover:text-white transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-[#08152C] border border-white/[0.08] flex items-center justify-center text-accent group-hover:border-accent/40 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>

                <span>+91 91592 60221</span>
              </a>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-slate-300 hover:text-white transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-[#08152C] border border-white/[0.08] flex items-center justify-center text-accent group-hover:border-accent/40 transition-colors">
                  <MessageSquare className="w-4 h-4" />
                </div>

                <span>Chat with us on WhatsApp</span>
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="
    mt-6
    inline-flex
    items-center
    gap-3
    px-5
    py-3
    rounded-full
    border border-accent/30
    bg-accent/10
    text-sm
    font-medium
    text-white
    hover:bg-accent
    hover:border-accent
    transition-all duration-300
    group
  "
              >
                <MessageSquare className="w-4 h-4 text-accent group-hover:text-white transition-colors" />

                <span>Chat on WhatsApp</span>

                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
              {/* Location */}
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <div className="w-9 h-9 rounded-lg bg-[#08152C] border border-white/[0.08] flex items-center justify-center text-accent">
                  <Building className="w-4 h-4" />
                </div>

                <span>Chennai • Bengaluru • Global Remote</span>
              </div>

            </div>
          </div>

          {/* Right Column: High-End Contact Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="p-10 rounded-2xl bg-[#061126] border border-accent/40 text-center flex flex-col items-center justify-center min-h-[420px]">
                <div className="w-16 h-16 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center text-accent mb-6">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Received</h3>
                <p className="text-slate-300 max-w-sm mb-6">
                  Thank you for reaching out. An engineering partner from Right Up Next will review your requirements and respond within 24 hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', company: '', service: 'Mobile & Web Engineering', message: '' }); }}
                  className="px-6 py-2.5 text-xs font-mono uppercase tracking-widest text-accent hover:text-white border border-accent/40 hover:bg-accent rounded-full transition-all"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name Field */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-slate-400 mb-2">
                      Your Name *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}

                        className="w-full px-4 py-3 rounded-xl bg-[#08152C]/90 border border-white/[0.08] focus:border-accent text-white placeholder-slate-500 text-sm focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Email Field */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-slate-400 mb-2">
                      Work Email *
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="alex@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#08152C]/90 border border-white/[0.08] focus:border-accent text-white placeholder-slate-500 text-sm focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Company Field */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-slate-400 mb-2">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Apex Dynamics"
                      className="w-full px-4 py-3 rounded-xl bg-[#08152C]/90 border border-white/[0.08] focus:border-accent text-white placeholder-slate-500 text-sm focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Service Focus */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-widest text-slate-400 mb-2">
                      Service Interest
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#08152C]/90 border border-white/[0.08] focus:border-accent text-white text-sm focus:outline-none transition-colors"
                    >
                      <option value="Mobile App Solutions">Mobile App Solutions</option>
                      <option value="Software Development">Software Development</option>
                      <option value="Website Development">Website Development</option>
                      <option value="Automation Solutions">Automation Solutions</option>
                      <option value="Digital Marketing">Digital Marketing</option>
                      <option value="Digital Marketing">Search Engine Optimization</option>
                    </select>
                  </div>
                </div>

                {/* Message Field */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-slate-400 mb-2">
                    Project Goals / Scope *
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your upcoming initiative, timelines, and technical challenges..."
                    className="w-full px-4 py-3 rounded-xl bg-[#08152C]/90 border border-white/[0.08] focus:border-accent text-white placeholder-slate-500 text-sm focus:outline-none transition-colors resize-none"
                  />
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative w-full py-4 text-xs sm:text-sm uppercase tracking-widest font-semibold text-white bg-accent hover:bg-accent-hover rounded-xl transition-all duration-300 shadow-glow-md hover:shadow-glow-lg overflow-hidden flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span className="font-mono animate-pulse">TRANSMITTING...</span>
                  ) : (
                    <>
                      <span>Let's Build Something</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

