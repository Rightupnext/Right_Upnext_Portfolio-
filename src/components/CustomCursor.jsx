import React, { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
  const [isPointer, setIsPointer] = useState(false);
  const [isHoveringProject, setIsHoveringProject] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);
  
  const mousePos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    // Detect touch device
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      setIsTouchDevice(true);
      return;
    }

    const onMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);

      // Check targets under cursor
      const target = e.target;
      const isInteractive = target.closest('a, button, input, textarea, select, [role="button"]');
      const isProject = target.closest('.cursor-view-target');

      setIsPointer(!!isInteractive);
      setIsHoveringProject(!!isProject);
    };

    // Re-check what is under a stationary pointer while the page scrolls under it,
    // otherwise the "VIEW" state can stay stuck after its card has moved away.
    let scrollRaf = 0;
    const recheck = () => {
      scrollRaf = 0;
      const el = document.elementFromPoint(mousePos.current.x, mousePos.current.y);
      setIsPointer(!!el?.closest('a, button, input, textarea, select, [role="button"]'));
      setIsHoveringProject(!!el?.closest('.cursor-view-target'));
    };
    const onScroll = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(recheck);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const onMouseLeave = () => {
      setIsVisible(false);
      setIsHoveringProject(false);
      setIsPointer(false);
    };
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    // Smooth lerp loop
    let animationFrameId;
    const render = () => {
      // Linear interpolation for smooth trailing
      const ease = 0.2;
      currentPos.current.x += (mousePos.current.x - currentPos.current.x) * ease;
      currentPos.current.y += (mousePos.current.y - currentPos.current.y) * ease;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0)`;
      }
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(scrollRaf);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isVisible]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <>
      {/* Trailing Outer Ring / Pill */}
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-size duration-200 ease-out flex items-center justify-center ${
          isHoveringProject
            ? 'w-20 h-20 bg-accent/90 backdrop-blur-md rounded-full shadow-[0_0_30px_#2563FF]'
            : isPointer
            ? 'w-12 h-12 bg-white/10 border border-accent/60 rounded-full backdrop-blur-[2px]'
            : 'w-8 h-8 border border-white/30 rounded-full'
        }`}
        style={{
          marginLeft: isHoveringProject ? '-40px' : isPointer ? '-24px' : '-16px',
          marginTop: isHoveringProject ? '-40px' : isPointer ? '-24px' : '-16px',
        }}
      >
        {isHoveringProject && (
          <span className="text-[11px] font-bold tracking-widest text-white uppercase select-none">
            VIEW
          </span>
        )}
      </div>

      {/* Instant Central Dot */}
      <div
        ref={cursorDotRef}
        className={`fixed top-0 left-0 pointer-events-none z-[10000] rounded-full transition-opacity duration-150 ${
          isHoveringProject ? 'opacity-0' : 'w-1.5 h-1.5 bg-accent shadow-[0_0_6px_#2563FF] -ml-[3px] -mt-[3px]'
        }`}
      />
    </>
  );
}

