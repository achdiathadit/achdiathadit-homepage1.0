'use client';

import { useEffect, useState } from 'react';

export type NavItem = { id: string; label: string };

/** Sidebar navigation that highlights the section currently in view. */
export function SectionNav({ items }: { items: NavItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label='Sections' className='hidden lg:block'>
      <ul className='space-y-1'>
        {items.map(({ id, label }) => {
          const isActive = id === active;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isActive ? 'true' : undefined}
                className='group flex items-center gap-4 py-1 font-mono text-xs tracking-widest uppercase'
              >
                <span
                  className={`h-px transition-all ${
                    isActive ? 'w-16 bg-ink' : 'w-8 bg-muted/50 group-hover:w-16 group-hover:bg-ink'
                  }`}
                />
                <span className={isActive ? 'text-ink' : 'text-muted group-hover:text-ink'}>
                  {label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
