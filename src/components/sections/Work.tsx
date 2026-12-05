import Link from 'next/link';
import { caseStudies } from '@/content/work';
import { Section } from '@/components/Section';

export function Work() {
  return (
    <Section id='work' title='Selected work'>
      <ul className='space-y-4'>
        {caseStudies.map((c) => {
          const lead = c.metrics[0];
          return (
            <li key={c.slug}>
              <Link
                href={`/work/${c.slug}`}
                className='group grid gap-6 rounded-lg border border-line bg-surface p-6 transition hover:border-ink sm:grid-cols-[1fr_auto]'
              >
                <div>
                  <p className='font-mono text-xs tracking-wide text-muted uppercase'>
                    {c.kind} · {c.period}
                  </p>
                  <h3 className='mt-3 text-lg font-semibold'>
                    {c.title}
                    <span
                      aria-hidden
                      className='ml-2 inline-block text-muted transition group-hover:translate-x-1 group-hover:text-accent'
                    >
                      →
                    </span>
                  </h3>
                  <p className='mt-2 leading-relaxed text-muted'>{c.summary}</p>
                  <p className='mt-3 text-sm text-muted'>
                    {c.company}
                    {c.client && ` for ${c.client}`}
                    {c.links && ` · Live on ${c.links.map((l) => l.label).join(' & ')}`}
                  </p>
                </div>
                <div className='border-t border-line pt-4 sm:w-36 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6'>
                  <p className='text-3xl font-semibold tracking-tight whitespace-nowrap text-accent'>{lead.value}</p>
                  <p className='mt-1 text-sm leading-snug text-muted'>{lead.label}</p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
