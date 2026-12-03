import { useState, useEffect } from 'react';

/**
 * Detects touch layouts that need vertical mobile/portrait presentation.
 *  - width <= 767px                       -> phone
 *  - tablet portrait (<=1024px)           -> tablet/mobile layout
 *  - short + coarse pointer (landscape phones, e.g. 844x390) -> also phone layout,
 *    because the mobile shell is better suited to short viewports.
 */
const check = (breakpoint) => {
  if (typeof window === 'undefined') return false;
  if (window.innerWidth <= breakpoint) return true;
  const tabletPortrait =
    window.innerWidth <= 1024 &&
    window.innerHeight > window.innerWidth;
  if (tabletPortrait) return true;
  const shortCoarse =
    window.innerHeight <= 500 &&
    window.matchMedia &&
    window.matchMedia('(pointer: coarse)').matches;
  return shortCoarse;
};

export function useIsMobile(breakpoint = 767) {
  const [isMobile, setIsMobile] = useState(() => check(breakpoint));

  useEffect(() => {
    const update = () => setIsMobile(check(breakpoint));
    update();
    window.addEventListener('resize', update, { passive: true });
    window.addEventListener('orientationchange', update);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
    };
  }, [breakpoint]);

  return isMobile;
}

export default useIsMobile;
