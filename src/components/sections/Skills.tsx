import { resume } from '@/content/resume';
import { Section } from '@/components/Section';

export function Skills() {
  return (
    <Section id='skills' title='Skills'>
      <dl className='divide-y divide-line border-y border-line'>
        {resume.skills.map((group) => (
          <div key={group.name} className='grid gap-2 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6'>
            <dt className='font-mono text-xs tracking-wide text-muted uppercase sm:pt-0.5'>{group.name}</dt>
            <dd className='leading-relaxed'>{group.items.join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
