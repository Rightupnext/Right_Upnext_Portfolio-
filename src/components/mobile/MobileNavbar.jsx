import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sparkles, Phone, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { assetUrl } from '../../lib/assetUrl';

export default function MobileNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "Services", href: "#services" },
    { name: "Work", href: "#work" },
    { name: "Products", href: "#products" },
    { name: "Engineering", href: "#engineering" },
    { name: "Clients", href: "#clients" },
    { name: "Contact", href: "#contact" }
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    
    // Give time for drawer to close before scrolling
    setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 150);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#020817]/90 backdrop-blur-xl border-b border-white/[0.08] py-3 shadow-[0_10px_25px_rgba(0,0,0,0.5)]'
            : 'bg-[#020817]/60 backdrop-blur-md border-b border-white/[0.04] py-4'
        }`}
      >
        <div className="px-5 flex items-center justify-between">
          {/* Mobile Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-2 focus:outline-none"
          >
            <img
              src={assetUrl("/logo-light.png")}
              alt="RIGHT UP NEXT"
              className="h-9 w-auto object-contain"
            />
          </a>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white bg-accent hover:bg-accent-hover rounded-full transition-all shadow-glow-sm"
            >
              <span>Connect</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/[0.06] border border-white/[0.08] text-slate-200 hover:text-white active:scale-95 transition-all"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5 text-accent-cyan" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#01050F]/95 backdrop-blur-2xl flex flex-col pt-20 pb-8 px-6 overflow-y-auto"
          >
            {/* Ambient Background Glow */}
            <div className="absolute top-1/4 right-0 w-64 h-64 bg-accent/20 blur-[100px] rounded-full pointer-events-none -z-10" />
            <div className="absolute bottom-10 left-0 w-64 h-64 bg-accent-cyan/15 blur-[100px] rounded-full pointer-events-none -z-10" />

            <div className="flex flex-col justify-between flex-grow">
              {/* Navigation Links */}
              <nav className="flex flex-col space-y-1.5 py-4">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-accent mb-2">
                  EXPLORE PLATFORM
                </span>
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.25 }}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="flex items-center justify-between py-3.5 px-4 rounded-xl text-base font-semibold text-slate-200 hover:text-white hover:bg-white/[0.04] active:bg-accent/20 border-b border-white/[0.04] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-accent">0{idx + 1}</span>
                      <span>{link.name}</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-500" />
                  </motion.a>
                ))}
              </nav>

              {/* Bottom Quick Contact & CTA */}
              <div className="pt-6 border-t border-white/[0.08] space-y-3">
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="flex items-center justify-center gap-2 w-full py-3.5 text-xs uppercase tracking-widest font-bold text-white bg-accent rounded-xl shadow-glow-sm active:scale-[0.98] transition-transform"
                >
                  <span>Initiate Collaboration</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <div className="flex items-center justify-between text-xs text-slate-400 font-mono pt-2">
                  <span>Chennai, India</span>
                  <a
                    href="https://wa.me/919159260221"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 flex items-center gap-1 hover:underline"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp Live</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}