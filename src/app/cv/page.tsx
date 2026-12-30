import type { Metadata } from 'next';
import Link from 'next/link';
import { resume } from '@/content/resume';
import { sideProjects } from '@/content/work';
import { Text } from '@/components/Text';
import { PrintButton } from '@/components/PrintButton';

export const metadata: Metadata = {
  title: `CV — ${resume.name}`,
  description: `Curriculum vitae of ${resume.name}, ${resume.role}.`,
};

const heading = 'border-b border-line pb-1.5 font-mono text-[11px] font-medium tracking-widest text-muted uppercase';

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className='mt-2 space-y-1 print:mt-1 print:space-y-0.5'>
      {items.map((item) => (
        <li key={item} className='flex gap-2.5'>
          <span aria-hidden className='mt-[0.6em] h-px w-2.5 shrink-0 bg-muted' />
          <span>
            <Text>{item}</Text>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function CvPage() {
  const linkedin = resume.socials.find((s) => s.label === 'LinkedIn');
  const github = resume.socials.find((s) => s.label === 'GitHub');
  const strip = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

  return (
    <div className='mx-auto max-w-[52rem] px-6 py-10 sm:px-10 print:max-w-none print:p-0'>
      <div className='mb-8 flex items-center justify-between gap-4 text-sm print:hidden'>
        <Link href='/' className='text-muted hover:text-ink'>
          ← Back to portfolio
        </Link>
        <PrintButton className='mr-20 rounded-md bg-ink px-4 py-2 font-medium text-paper transition hover:bg-accent sm:mr-24'>
          Download PDF
        </PrintButton>
      </div>

      <article className='rounded-lg border border-line bg-surface p-8 text-[13.5px] leading-relaxed sm:p-12 print:rounded-none print:border-0 print:p-0 print:text-[9.5pt] print:leading-snug'>
        <header className='border-b border-ink pb-5 print:pb-3'>
          <h1 className='text-3xl font-semibold tracking-tight'>{resume.name}</h1>
          <p className='mt-1 text-base font-medium'>{resume.role}</p>
          <p className='mt-3 flex flex-wrap gap-x-3 gap-y-1 text-muted'>
            <span>{resume.location} · {resume.availability}</span>
            <a href={`mailto:${resume.email}`} className='text-accent'>
              {resume.email}
            </a>
            {linkedin && (
              <a href={linkedin.href} className='text-accent'>
                {strip(linkedin.href)}
              </a>
            )}
            {github && (
              <a href={github.href} className='text-accent'>
                {strip(github.href)}
              </a>
            )}
          </p>
        </header>

        <section className='mt-6 print:mt-4'>
          <h2 className={heading}>Summary</h2>
          <p className='mt-2'>{resume.intro}</p>
        </section>

        <section className='mt-6 print:mt-4'>
          <h2 className={heading}>Core expertise</h2>
          <dl className='mt-2 space-y-1'>
            {resume.skills.map((g) => (
              <div key={g.name} className='grid grid-cols-[7.5rem_1fr] gap-3'>
                <dt className='font-medium'>{g.name}</dt>
                <dd className='text-muted'>{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className='mt-6 print:mt-4'>
          <h2 className={heading}>Experience</h2>
          <div className='mt-3 space-y-5 print:mt-2 print:space-y-3'>
            {resume.experience.map((role) => (
              <div key={role.company}>
                <div className='flex flex-wrap items-baseline justify-between gap-x-4 break-after-avoid'>
                  <h3 className='font-semibold'>
                    {role.title} · {role.company}
                  </h3>
                  <span className='font-mono text-xs text-muted'>{role.period}</span>
                </div>
                {role.summary && <p className='mt-1 text-muted italic'>{role.summary}</p>}
                <Bullets items={role.highlights} />
                <p className='mt-1.5 text-xs text-muted'>
                  <span className='font-medium'>Tech:</span> {role.stack.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className='mt-6 break-inside-avoid print:mt-4'>
          <h2 className={heading}>Projects</h2>
          <div className='mt-3 space-y-5 print:mt-2 print:space-y-3'>
            {sideProjects.map(
              (p) =>
                p.cv && (
                  <div key={p.title}>
                    <div className='flex flex-wrap items-baseline justify-between gap-x-4'>
                      <h3 className='font-semibold'>{p.title}</h3>
                      <span className='font-mono text-xs text-muted'>{p.cv.year}</span>
                    </div>
                    <a href={p.source} className='text-accent'>
                      {strip(p.source)}
                    </a>
                    <Bullets items={p.cv.highlights} />
                    <p className='mt-1.5 text-xs text-muted'>
                      <span className='font-medium'>Tech:</span> {p.tags.join(', ')}
                    </p>
                  </div>
                ),
            )}
          </div>
        </section>

        <section className='mt-6 break-inside-avoid print:mt-4'>
          <h2 className={heading}>Education</h2>
          {resume.education.map((e) => (
            <div key={e.school} className='mt-2'>
              <p className='font-semibold'>{e.school}</p>
              <p className='text-muted'>{e.degree}</p>
            </div>
          ))}
        </section>

        <div className='mt-6 grid gap-6 sm:grid-cols-[1fr_auto] print:mt-4 print:grid-cols-[1fr_auto]'>
          <section className='break-inside-avoid'>
            <h2 className={heading}>Certifications & training</h2>
            <ul className='mt-2 space-y-0.5'>
              {resume.credentials.map((c) => (
                <li key={c.name}>
                  {c.name} <span className='text-muted'>· {c.issuer}, {c.year}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className='break-inside-avoid'>
            <h2 className={heading}>Languages</h2>
            <ul className='mt-2 space-y-0.5'>
              {resume.languages.map((l) => (
                <li key={l.name}>
                  {l.name} <span className='text-muted'>· {l.level}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>
    </div>
  );
}
