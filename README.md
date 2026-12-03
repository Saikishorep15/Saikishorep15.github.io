# Saikishore P — Personal Portfolio

A responsive, multi-page portfolio for an aspiring AI/ML engineer, Python developer, and generative AI enthusiast. Built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide icons; deployed as static files on GitHub Pages.

## Run locally

Requires Node.js 22 or newer and npm.

```bash
npm ci
npm run dev
```

The development server prints a local URL. Production output is generated in `dist/`:

```bash
npm run lint
npm run build
npm run preview
```

## Deploy to GitHub Pages

The workflow at `.github/workflows/deploy.yml` builds and deploys the site on pushes to `main` and on manual workflow dispatch. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The project is configured for the root of `Saikishorep15.github.io`; client-side routes use hash URLs so every page works on GitHub Pages without a server-side rewrite.

## Update portfolio content

Edit `src/content.ts` to update the navigation, skill categories, project descriptions, certificate information, research interests, education details, and timeline. The page components are in `src/App.tsx`; design tokens, responsive styles, and print rules are in `src/styles.css`.

Only confirmed information is represented as fact. Add institution names, study dates, placements, project repository URLs, publication details, credential verification links, and actual media only after they have been confirmed.

## Replace illustrative artwork

Original SVG illustrations are stored in `public/assets/`. They are labeled in the interface as illustrations and are not represented as screenshots, certificates, or event photography. To replace one:

1. Add an approved, optimized image under `public/assets/` (prefer WebP/AVIF for photographs; keep SVG for original vector artwork).
2. Update the corresponding asset path and alt text in `src/content.ts` or `src/App.tsx`.
3. Keep a descriptive alt label and use `loading="lazy"` for below-the-fold images.
4. For certificate artwork, use the actual credential image; for project screenshots, use actual captures with permission. Do not relabel an illustration as real project evidence.

The current artwork is original, locally stored SVG. Technology brand marks in the skills dashboard are from [Simple Icons](https://simpleicons.org/) (CC0 1.0); marks remain trademarks of their respective owners. Simple Icons does not require attribution, but is credited here for transparency.

## Resume PDF

The resume page includes an accessible HTML resume preview and a print-friendly layout. To add a PDF, provide an approved, public-safe PDF at `public/assets/resume.pdf`. The download button and embedded preview remain hidden unless that file responds as a PDF. Use the print button to save the HTML resume as PDF until a reviewed PDF is added. The public resume intentionally omits private contact information.

## Content and privacy notes

- GitHub and LinkedIn links are the only published professional contact links.
- No GitHub statistics, publication records, medical claims, skill proficiency scores, or project repository links are fabricated.
- Healthcare content is explicitly described as educational and not for diagnosis or treatment.
- Theme preference is stored locally in the browser; the site uses no backend, API keys, or external database.
