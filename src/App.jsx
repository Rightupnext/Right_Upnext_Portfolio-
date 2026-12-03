import React, { useEffect } from 'react';
import Home from './pages/Home';
import SmoothScroll from './components/SmoothScroll';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import WhatsAppButton from './components/WhatsAppButton';
import { useIsMobile } from './hooks/useIsMobile';
import MobileApp from './components/mobile/MobileApp';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const isMobile = useIsMobile();

  useEffect(() => {
    // Refresh after the responsive scene tree and its images settle.
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 400);

    return () => clearTimeout(timer);
  }, [isMobile]);

  if (isMobile) {
    return (
      <SmoothScroll>
        <MobileApp />
      </SmoothScroll>
    );
  }

  return (
    <SmoothScroll>
      <div className="relative custom-cursor-active selection:bg-accent selection:text-white">
        <ScrollProgress />
        <CustomCursor />
        <Home />
        <WhatsAppButton />
      </div>
    </SmoothScroll>
  );
}
