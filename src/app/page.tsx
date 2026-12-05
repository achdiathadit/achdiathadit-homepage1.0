import { resume } from '@/content/resume';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Experience } from '@/components/sections/Experience';
import { Skills } from '@/components/sections/Skills';
import { Education } from '@/components/sections/Education';
import { Contact } from '@/components/sections/Contact';

const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Home() {
  return (
    <div className='mx-auto min-h-screen max-w-6xl px-6 py-16 sm:px-12 lg:flex lg:justify-between lg:gap-16 lg:py-0'>
      <div className='lg:w-[42%]'>
        <Hero nav={nav} />
      </div>
      <main className='mt-20 space-y-24 lg:mt-0 lg:w-[58%] lg:space-y-32 lg:py-24'>
        <About />
        <Experience />
        <Skills />
        <Education />
        <Contact />
        <footer className='border-t border-line pt-8 text-sm text-muted'>
          © {new Date().getFullYear()} {resume.name}. Built with Next.js and Tailwind CSS.
        </footer>
      </main>
    </div>
  );
}
