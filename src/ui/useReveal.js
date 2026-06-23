import { useRef, useEffect } from 'react';

export function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.matches('[data-reveal]') ? [el] : Array.from(el.querySelectorAll('[data-reveal]'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { targets.forEach((t) => t.classList.add('is-in')); return; }
    const reveal = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      let remaining = false;
      targets.forEach((t) => {
        if (t.classList.contains('is-in')) return;
        if (t.getBoundingClientRect().top < vh * 0.92) t.classList.add('is-in');
        else remaining = true;
      });
      return remaining;
    };
    reveal();
    const onScroll = () => { if (!reveal()) cleanup(); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const safety = setTimeout(() => targets.forEach((t) => t.classList.add('is-in')), 1600);
    function cleanup() {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    }
    return () => { cleanup(); clearTimeout(safety); };
  });
  return ref;
}
