import Image from 'next/image';
import Link from 'next/link';
import { resume } from '@/content/resume';
import { SectionNav, type NavItem } from '@/components/SectionNav';
import { Text } from '@/components/Text';
import { StickySidebar } from '@/components/StickySidebar';

export function Hero({ nav }: { nav: NavItem[] }) {
  return (
    <StickySidebar className='reveal flex flex-col gap-10 lg:sticky lg:top-0 lg:min-h-screen lg:justify-between lg:py-20'>
      <div>
        <Image
          src='/images/profile.jpg'
          alt={`Portrait of ${resume.name}`}
          width={72}
          height={72}
          priority
          className='mb-6 size-18 rounded-full object-cover object-top ring-1 ring-line'
        />
        <h1 className='text-4xl font-semibold tracking-tight sm:text-5xl'>{resume.name}</h1>
        <p className='mt-3 text-lg font-medium text-ink'>{resume.role}</p>
        <p className='mt-4 max-w-sm leading-relaxed text-muted'>{resume.tagline}</p>

        <p className='mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm text-muted'>
          <span className='size-2 rounded-full bg-emerald-500' aria-hidden />
          {resume.availability}
        </p>

        <div className='mt-8 flex flex-wrap gap-3'>
          <a
            href={`mailto:${resume.email}`}
            className='rounded-md bg-ink px-4 py-2.5 text-sm font-medium text-paper transition hover:bg-accent'
          >
            Get in touch
          </a>
          {resume.cvUrl && (
            <Link
              href={resume.cvUrl}
              className='rounded-md border border-line bg-surface px-4 py-2.5 text-sm font-medium transition hover:border-ink'
            >
              View CV
            </Link>
          )}
        </div>

        <div className='mt-10 hidden lg:block'>
          <SectionNav items={nav} />
        </div>
      </div>

      <div className='flex items-center gap-5 text-sm text-muted'>
        {resume.socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target='_blank'
            rel='noreferrer'
            className='underline-offset-4 hover:text-ink hover:underline'
          >
            {s.label} ↗
          </a>
        ))}
        <span aria-hidden className='text-line'>/</span>
        <span>
          <Text>{resume.location}</Text>
        </span>
      </div>
    </StickySidebar>
  );
}
