import Image from 'next/image';
import { sideProjects } from '@/content/work';
import { Section } from '@/components/Section';

export function SideProjects() {
  return (
    <Section id='projects' title='Side projects'>
      <p className='-mt-2 mb-8 leading-relaxed text-muted'>
        My latest personal build, followed by earlier ones from when I moved into software engineering.
      </p>
      <ul className='grid gap-8 sm:grid-cols-2'>
        {sideProjects.map((p) => (
          <li key={p.title} className={p.cv && 'sm:col-span-2'}>
            <div className='overflow-hidden rounded-md border border-line bg-surface'>
              <Image
                src={p.image}
                alt={`Screenshot of ${p.title}`}
                width={1200}
                height={675}
                sizes={p.cv ? '(min-width: 1024px) 620px, 90vw' : '(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw'}
                className={`w-full object-cover ${p.cv ? 'aspect-[1600/870]' : 'aspect-video'}`}
              />
            </div>
            <h3 className='mt-4 font-semibold'>{p.title}</h3>
            <p className='mt-1 text-sm leading-relaxed text-muted'>{p.description}</p>
            <p className='mt-2 font-mono text-xs text-muted'>{p.tags.join(' · ')}</p>
            <p className='mt-3 flex gap-4 text-sm'>
              {p.live && (
                <a href={p.live} target='_blank' rel='noreferrer' className='text-accent hover:underline'>
                  {p.liveLabel ?? 'Live'} ↗
                </a>
              )}
              <a href={p.source} target='_blank' rel='noreferrer' className='text-muted hover:text-ink hover:underline'>
                Source ↗
              </a>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
