import { useEffect, useRef } from 'react';

/**
 * Lightweight scroll-progress driver (no GSAP, no Framer Motion).
 * Calls `onFrame(progress 0..1)` on every animation frame while the element
 * is on screen. Progress = how far the sticky scene has travelled through
 * its tall track. Works with Lenis because it reads the real scroll position.
 */
export function useScrollProgress(trackRef, onFrame) {
  const cb = useRef(onFrame);
  cb.current = onFrame;

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let raf = 0;
    let visible = true;

    const read = () => {
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      cb.current(p);
    };

    const loop = () => {
      if (visible) read();
      raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(
      ([e]) => { visible = e.isIntersecting; },
      { rootMargin: '10% 0px 10% 0px' }
    );
    io.observe(el);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [trackRef]);
}
