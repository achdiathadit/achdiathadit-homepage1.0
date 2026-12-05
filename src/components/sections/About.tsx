import { resume } from '@/content/resume';
import { Section } from '@/components/Section';
import { Text } from '@/components/Text';

export function About() {
  return (
    <Section id='about' title='About'>
      <p className='text-lg leading-relaxed text-muted'>{resume.intro}</p>
      <dl className='mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-4'>
        {resume.metrics.map((m) => (
          <div key={m.label} className='bg-surface p-5'>
            <dt className='sr-only'>{m.label}</dt>
            <dd className='text-2xl font-semibold tracking-tight whitespace-nowrap'>
              <Text>{m.value}</Text>
            </dd>
            <dd className='mt-1 text-sm leading-snug text-muted'>{m.label}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
