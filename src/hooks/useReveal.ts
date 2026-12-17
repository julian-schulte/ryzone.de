import { useEffect, useRef, useState } from 'react';

export function useReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.14) {
  const ref = useRef<T | null>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    let observer: IntersectionObserver | null = null;
    let armed = false;

    const armObserver = () => {
      if (armed || !ref.current) return;
      armed = true;
      const rect = ref.current.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        setVisible(true);
        return;
      }
      setReady(true);
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setVisible(true);
              observer?.disconnect();
              break;
            }
          }
        },
        { threshold, rootMargin: '0px 0px -36px 0px' },
      );
      observer.observe(ref.current);
    };

    window.addEventListener('scroll', armObserver, { passive: true, once: true });
    return () => {
      window.removeEventListener('scroll', armObserver);
      observer?.disconnect();
    };
  }, [threshold]);

  return { ref, ready, visible };
}
