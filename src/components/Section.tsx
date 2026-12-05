export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className='reveal scroll-mt-16 lg:scroll-mt-24'>
      <h2
        id={`${id}-title`}
        className='sticky top-0 z-10 -mx-6 mb-6 bg-paper/90 px-6 py-4 font-mono text-xs tracking-widest text-muted uppercase backdrop-blur lg:static lg:mx-0 lg:mb-8 lg:bg-transparent lg:p-0'
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
