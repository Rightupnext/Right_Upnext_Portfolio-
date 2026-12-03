import React from 'react';
import { assetUrl } from '../../lib/assetUrl';
import {
  ArrowUp,
  Linkedin,
  Instagram,
  ArrowUpRight,
  MessageCircle
} from 'lucide-react';

export default function MobileFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative bg-[#01050F] border-t border-white/[0.08] pt-12 pb-24 px-5 overflow-hidden">
      {/* Top subtle blue laser glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent" />

      {/* Brand Column */}
      <div className="mb-8">
        <img
          src={assetUrl("/logo-light.png")}
          alt="RIGHT UP NEXT"
          className="h-10 w-auto mb-4 object-contain"
        />
        <p className="text-xs text-slate-400 leading-relaxed mb-5 max-w-sm">
          Designing technology that moves businesses forward. An elite digital engineering studio crafting mission-critical software, enterprise web platforms, and intelligent digital products.
        </p>

        {/* Social Icons */}
        <div className="flex items-center gap-2.5">
          {[
            {
              icon: Linkedin,
              href: "https://www.linkedin.com/company/right-upnext-innovations/",
              label: "LinkedIn"
            },
            {
              icon: Instagram,
              href: "https://www.instagram.com/rightupnxt?igsh=Nnp5ZXY3c3Q3anZt",
              label: "Instagram"
            },
            {
              icon: MessageCircle,
              href: "https://wa.me/919159260221",
              label: "WhatsApp"
            }
          ].map((s, idx) => {
            const Icon = s.icon;
            return (
              <a
                key={idx}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-9 h-9 rounded-full bg-[#061126] border border-white/[0.08] hover:border-accent hover:bg-accent flex items-center justify-center text-slate-400 hover:text-white transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            );
          })}
        </div>
      </div>

      {/* Capabilities Mesh */}
      <div className="mb-8 pt-6 border-t border-white/[0.06]">
        <h4 className="text-[10px] font-mono uppercase tracking-widest text-slate-300 mb-3">
          CAPABILITIES MESH
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {capabilities.map((tag, idx) => (
            <span
              key={idx}
              className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#061126] border border-white/[0.06] text-slate-400"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Bar & Scroll to Top */}
      <div className="pt-6 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-slate-500 font-mono">
        <span>© {new Date().getFullYear()} RIGHT UPNEXT INNOVATION</span>

        <button
          onClick={scrollToTop}
          className="flex items-center gap-1.5 text-accent hover:text-white transition-colors active:scale-95"
        >
          <span>TOP</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
}
