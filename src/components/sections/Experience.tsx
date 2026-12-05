import { resume } from '@/content/resume';
import { Section } from '@/components/Section';
import { Text } from '@/components/Text';

export function Experience() {
  return (
    <Section id='experience' title='Experience'>
      <ol className='space-y-12'>
        {resume.experience.map((role) => (
          <li key={role.company} className='grid gap-2 sm:grid-cols-[9rem_1fr] sm:gap-6'>
            <p className='pt-1 font-mono text-xs tracking-wide text-muted uppercase'>{role.period}</p>
            <div>
              <h3 className='font-semibold'>
                {role.title} <span className='text-muted'>·</span>{' '}
                <span className='text-accent'>{role.company}</span>
              </h3>
              {role.summary && (
                <p className='mt-2 leading-relaxed text-muted'>
                  <Text>{role.summary}</Text>
                </p>
              )}
              <ul className='mt-4 space-y-2'>
                {role.highlights.map((h) => (
                  <li key={h} className='flex gap-3 leading-relaxed text-muted'>
                    <span aria-hidden className='mt-2.5 h-px w-3 shrink-0 bg-muted/60' />
                    <span>
                      <Text>{h}</Text>
                    </span>
                  </li>
                ))}
              </ul>
              <ul className='mt-4 flex flex-wrap gap-2' aria-label='Technologies'>
                {role.stack.map((t) => (
                  <li key={t} className='rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent'>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
