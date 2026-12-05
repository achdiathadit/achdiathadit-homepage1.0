# achdiathadit.vercel.app

Personal portfolio of Achdiat Hadit Camil, built with Next.js 15 (App Router), TypeScript, and Tailwind CSS v4. Exported as a static site.

## Editing content

All content lives in [`src/content/resume.ts`](src/content/resume.ts). Strings starting with `[TODO]` are placeholders and render with an amber dashed outline; replace them before deploying:

```bash
grep -rn "\[TODO\]" src
```

Case studies (`/work/[slug]`) and side projects live in [`src/content/work.ts`](src/content/work.ts). Adding an entry to `caseStudies` creates a new page at build time.

The printable CV at `/cv` is generated from the same `resume.ts`; its "Download PDF" button opens the browser's print dialog (A4, always light theme, fits on two pages).

Other features:
- **Dark mode:** toggle in the top-right corner. Follows the OS setting until the visitor picks a theme, then remembers it. Colours are tokens in `src/app/globals.css`.
- **Social previews:** Open Graph images for the homepage and each case study are rendered at build time (`opengraph-image.tsx`).
- **Analytics:** `@vercel/analytics`. Enable Web Analytics for the project in the Vercel dashboard for data to show up.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint    # type-check
npm run build   # static export to /out
```
