import { resume } from '@/content/resume';
import { Section } from '@/components/Section';

export function Contact() {
  return (
    <Section id='contact' title='Contact'>
      <p className='text-2xl leading-snug font-semibold tracking-tight sm:text-3xl'>
        Need someone who can bridge strategy, product, and engineering?
      </p>
      <p className='mt-4 max-w-lg leading-relaxed text-muted'>
        {resume.availability}. I am happiest on digital transformation work where the technical and business sides have to
        move together. The quickest way to reach me is email.
      </p>
      <a
        href={`mailto:${resume.email}`}
        className='mt-8 inline-block text-lg font-medium text-accent underline decoration-accent/30 underline-offset-8 transition hover:decoration-accent'
      >
        {resume.email}
      </a>
    </Section>
  );
}
