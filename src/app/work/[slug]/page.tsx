import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { caseStudies, getCaseStudy } from '@/content/work';
import { resume } from '@/content/resume';
import { Text } from '@/components/Text';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  const title = `${study.title} — ${resume.name}`;
  return {
    title,
    description: study.summary,
    openGraph: { title, description: study.summary, type: 'article', url: `/work/${study.slug}` },
  };
}

const label = 'font-mono text-xs tracking-widest text-muted uppercase';

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className='space-y-3'>
      {items.map((item) => (
        <li key={item} className='flex gap-3 leading-relaxed text-muted'>
          <span aria-hidden className='mt-3 h-px w-3 shrink-0 bg-muted/60' />
          <span>
            <Text>{item}</Text>
          </span>
        </li>
      ))}
    </ul>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className='grid gap-4 border-t border-line pt-8 sm:grid-cols-[10rem_1fr] sm:gap-8'>
      <h2 className={`${label} sm:pt-1`}>{title}</h2>
      <div className='text-lg leading-relaxed'>{children}</div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();

  const index = caseStudies.indexOf(study);
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <div className='mx-auto max-w-4xl px-6 py-12 sm:px-12 sm:py-20'>
      <nav className='flex items-center justify-between text-sm'>
        <Link href='/#work' className='text-muted hover:text-ink'>
          ← Back to portfolio
        </Link>
        <Link href='/' className='font-medium'>
          {resume.name}
        </Link>
      </nav>

      <header className='reveal mt-16 sm:mt-24'>
        <p className={label}>
          {study.kind} · {study.period}
        </p>
        <h1 className='mt-4 text-4xl font-semibold tracking-tight sm:text-5xl'>{study.title}</h1>
        <p className='mt-5 max-w-2xl text-xl leading-relaxed text-muted'>{study.summary}</p>

        {study.links && (
          <ul className='mt-8 flex flex-wrap gap-3'>
            {study.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target='_blank'
                  rel='noreferrer'
                  className='inline-block rounded-md border border-line bg-surface px-4 py-2 text-sm font-medium transition hover:border-ink'
                >
                  {l.label} ↗
                </a>
              </li>
            ))}
          </ul>
        )}

        <dl className='mt-10 grid gap-6 text-sm sm:grid-cols-3'>
          <div>
            <dt className={label}>Company</dt>
            <dd className='mt-2'>{study.company}</dd>
          </div>
          {study.client && (
            <div>
              <dt className={label}>Client</dt>
              <dd className='mt-2'>{study.client}</dd>
            </div>
          )}
          <div>
            <dt className={label}>My role</dt>
            <dd className='mt-2'>{study.role}</dd>
          </div>
        </dl>
      </header>

      <dl
        className={`reveal mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line ${
          study.metrics.length === 4 ? 'sm:grid-cols-4' : study.metrics.length === 3 ? 'sm:grid-cols-3' : ''
        }`}
      >
        {study.metrics.map((m) => (
          <div key={m.label} className='bg-surface p-5'>
            <dt className='sr-only'>{m.label}</dt>
            <dd className='text-2xl font-semibold tracking-tight whitespace-nowrap text-accent'>{m.value}</dd>
            <dd className='mt-1 text-sm leading-snug text-muted'>{m.label}</dd>
          </div>
        ))}
      </dl>

      <div className='mt-16 space-y-12'>
        <Block title='Context'>
          <p className='text-muted'>
            <Text>{study.context}</Text>
          </p>
        </Block>
        <Block title='The problem'>
          <p className='text-muted'>
            <Text>{study.problem}</Text>
          </p>
        </Block>
        <Block title='My role'>
          <Bullets items={study.contribution} />
        </Block>
        <Block title='Approach'>
          <Bullets items={study.approach} />
        </Block>
        <Block title='Impact'>
          <Bullets items={study.impact} />
        </Block>
        <Block title='Stack'>
          <ul className='flex flex-wrap gap-2'>
            {study.stack.map((t) => (
              <li key={t} className='rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent'>
                {t}
              </li>
            ))}
          </ul>
        </Block>
      </div>

      {study.note && (
        <p className='mt-12 rounded-md border border-line bg-surface px-4 py-3 text-sm text-muted'>{study.note}</p>
      )}

      <footer className='mt-20 flex flex-col gap-6 border-t border-line pt-10 sm:flex-row sm:items-end sm:justify-between'>
        <Link href={`/work/${next.slug}`} className='group'>
          <p className={label}>Next case study</p>
          <p className='mt-2 text-xl font-semibold'>
            {next.title}
            <span aria-hidden className='ml-2 inline-block transition group-hover:translate-x-1 group-hover:text-accent'>
              →
            </span>
          </p>
        </Link>
        <a href={`mailto:${resume.email}`} className='text-accent underline underline-offset-4'>
          {resume.email}
        </a>
      </footer>
    </div>
  );
}
