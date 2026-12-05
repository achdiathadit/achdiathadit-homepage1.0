import { resume } from '@/content/resume';
import { Section } from '@/components/Section';

const label = 'font-mono text-xs tracking-wide text-muted uppercase';

export function Education() {
  return (
    <Section id='education' title='Education & credentials'>
      <div className='space-y-10'>
        <ul className='space-y-4'>
          {resume.education.map((e) => (
            <li key={e.school}>
              <p className='font-semibold'>{e.school}</p>
              <p className='mt-1 text-muted'>{e.degree}</p>
              {e.notes && (
                <ul className='mt-3 space-y-1.5'>
                  {e.notes.map((n) => (
                    <li key={n} className='flex gap-3 leading-relaxed text-muted'>
                      <span aria-hidden className='mt-2.5 h-px w-3 shrink-0 bg-muted/60' />
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        <div>
          <h3 className={label}>Certifications & training</h3>
          <ul className='mt-4 divide-y divide-line border-y border-line'>
            {resume.credentials.map((c) => (
              <li key={c.name} className='flex items-baseline justify-between gap-6 py-3'>
                <span>
                  <span className='font-medium'>{c.name}</span>
                  <span className='text-muted'> · {c.issuer}</span>
                </span>
                <span className='shrink-0 font-mono text-xs text-muted'>{c.year}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={label}>Languages</h3>
          <p className='mt-4 leading-relaxed'>
            {resume.languages.map((l, i) => (
              <span key={l.name}>
                {i > 0 && <span className='text-muted'> · </span>}
                {l.name} <span className='text-muted'>({l.level})</span>
              </span>
            ))}
          </p>
        </div>
      </div>
    </Section>
  );
}
