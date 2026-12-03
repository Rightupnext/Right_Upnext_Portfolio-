import React, { useEffect, useState } from 'react';
import MobileNavbar from './MobileNavbar';
import MobilePartners from './MobilePartners';
import MobileFooter from './MobileFooter';
import MobileWhatsAppButton from './MobileWhatsAppButton';
import HeroScene from '../scenes/HeroScene';
import FutureReadyScene from '../scenes/FutureReadyScene';
import EngineeringScene from '../scenes/EngineeringScene';
import ServicesScene from '../scenes/ServicesScene';
import ProjectsScene from '../scenes/ProjectsScene';
import ProductsScene from '../scenes/ProductsScene';
import AppsScene from '../scenes/AppsScene';
import TestimonialsScene from '../scenes/TestimonialsScene';
import ContactScene from '../scenes/ContactScene';

export default function MobileApp() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="mobile-shared-scenes relative min-h-screen bg-[#01050F] text-slate-100 flex flex-col selection:bg-accent selection:text-white font-sans">
      {/* Top Mobile Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 w-full h-[2.5px] z-50 pointer-events-none bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-accent to-accent-cyan shadow-[0_0_8px_#2563FF] transition-all duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <MobileNavbar />

      <main className="flex-grow w-full">
        <HeroScene />
        <FutureReadyScene />
        <EngineeringScene />
        <ServicesScene />
        <ProjectsScene mobile />
        <ProductsScene />
        <AppsScene />
        <MobilePartners />
        <TestimonialsScene />
        <ContactScene mobileLayout />
      </main>

      <MobileFooter />
      <MobileWhatsAppButton />
    </div>
  );
}
