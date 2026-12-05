'use client';

import { useEffect, useRef } from 'react';

/**
 * Sticky sidebar that also works when it is taller than the viewport: its
 * sticky offset is min(0, viewport height - own height), so it scrolls with
 * the page until its bottom edge is visible and only then sticks.
 */
export function StickySidebar({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      el.style.top = `${Math.min(0, window.innerHeight - el.offsetHeight)}px`;
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <header ref={ref} className={className}>
      {children}
    </header>
  );
}
