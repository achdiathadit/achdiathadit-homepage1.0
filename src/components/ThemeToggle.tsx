'use client';

import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

/** Inline script for <head>: applies the saved or system theme before first paint. */
export const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

const apply = (theme: Theme) => document.documentElement.classList.toggle('dark', theme === 'dark');

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light');

    // Follow the OS setting until the visitor picks a theme themselves.
    const media = matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => {
      if (localStorage.getItem('theme')) return;
      const next = e.matches ? 'dark' : 'light';
      apply(next);
      setTheme(next);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const isDark = theme === 'dark';

  const toggle = () => {
    const next: Theme = isDark ? 'light' : 'dark';
    apply(next);
    setTheme(next);
    try {
      localStorage.setItem('theme', next);
    } catch {}
  };

  return (
    <button
      type='button'
      role='switch'
      aria-checked={isDark}
      aria-label='Dark mode'
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggle}
      className={`fixed top-4 right-4 z-50 inline-flex h-8 w-15 items-center rounded-full border border-line bg-surface p-1 shadow-sm transition print:hidden ${
        theme === null ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <span aria-hidden className='absolute left-2 text-[13px] text-muted'>
        <SunIcon />
      </span>
      <span aria-hidden className='absolute right-2 text-[13px] text-muted'>
        <MoonIcon />
      </span>
      <span
        aria-hidden
        className={`relative z-10 grid size-6 place-items-center rounded-full bg-ink text-paper transition-transform duration-200 ${
          isDark ? 'translate-x-[26px]' : 'translate-x-0'
        }`}
      >
        {isDark ? <MoonIcon /> : <SunIcon />}
      </span>
    </button>
  );
}

function SunIcon() {
  return (
    <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round'>
      <circle cx='12' cy='12' r='4' />
      <path d='M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41' />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
      <path d='M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z' />
    </svg>
  );
}
