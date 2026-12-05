import { isPlaceholder } from '@/content/resume';

/**
 * Renders resume copy. `**text**` becomes emphasised; "[TODO]" placeholders get
 * a visible dashed highlight.
 */
export function Text({ children }: { children: string }) {
  if (isPlaceholder(children)) {
    return (
      <span
        title='Placeholder — edit src/content/resume.ts'
        className='rounded-sm bg-amber-50 px-1 text-amber-800 outline-1 outline-amber-400 outline-dashed dark:bg-amber-950 dark:text-amber-200'
      >
        {children}
      </span>
    );
  }
  return (
    <>
      {children.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 ? (
          <strong key={i} className='font-semibold text-ink'>
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}
