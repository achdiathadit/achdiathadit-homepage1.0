# achdiathadit.vercel.app

Personal portfolio of Achdiat Hadit Camil, built with Next.js 15 (App Router), TypeScript, and Tailwind CSS v4. Exported as a static site.

## Editing content

All content lives in [`src/content/resume.ts`](src/content/resume.ts). Strings starting with `[TODO]` are placeholders and render with an amber dashed outline; replace them before deploying:

```bash
grep -rn "\[TODO\]" src
```

Case studies (`/work/[slug]`) and side projects live in [`src/content/work.ts`](src/content/work.ts). Adding an entry to `caseStudies` creates a new page at build time.

To show the **Download CV** button, put the PDF in `public/` and set `cvUrl` (e.g. `'/cv.pdf'`).

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint    # type-check
npm run build   # static export to /out
```
