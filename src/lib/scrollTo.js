/**
 * One place for programmatic smooth scrolling.
 * Uses the Lenis instance (exposed by SmoothScroll) so it never fights the
 * smooth-scroll engine; falls back to native smooth scrolling otherwise.
 */
export function smoothScrollTo(target, { offset = 0, duration = 1.6 } = {}) {
  if (typeof window === 'undefined' || target == null) return;
  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(target, { offset, duration });
    return;
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target + offset, behavior: 'smooth' });
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
