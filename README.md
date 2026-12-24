# Rohit Palanisamy — Research Portfolio

Minimalist editorial research portfolio built for graduate scholarship applications (Erasmus Mundus, European master's programmes), international research internships, and AI/ML or data engineering roles.

## Live Site & Repository

- **Production URL:** https://rohit-palanisamy.pages.dev *(verify actual assigned Pages domain after first deploy)*
- **GitHub:** https://github.com/Rohit-24-web/rohit-research-portfolio

## Technology Stack

- **Frontend:** React 18, Vite 6, TypeScript (strict mode), Vanilla CSS, Semantic HTML5
- **Typography:** Self-hosted via Fontsource (`Instrument Serif`, `IBM Plex Sans`, `IBM Plex Mono`)
- **Color Palette:** Paper `#F6F4EF`, Ink `#141413`, Muted `#5A5955`, Accent `#1D4ED8`
- **SEO:** Build-time prerendering (`scripts/prerender.mjs`), per-route metadata, Open Graph, dynamic `sitemap.xml`, JSON-LD (`Person`, `CreativeWork`, `ScholarlyArticle`, `TechArticle`)
- **Testing:** Vitest, React Testing Library, Playwright, `@axe-core/playwright`, ESLint
- **Hosting:** Cloudflare Pages via Wrangler CLI

## Key Features

- Responsive sticky header with keyboard-accessible mobile drawer and active-section indication
- Dynamic metrics strip calculated directly from structured data files
- Filterable full-width project ledger supporting multi-category tags, URL-synced filters, expandable case-study drawers, and empty states
- Dedicated case-study pages (`/projects/:slug`) with table of contents, HTML/CSS architecture diagrams, verified metrics tables, and previous/next navigation
- Separate peer-reviewed publications, preprints, manuscripts under review, and public research artifacts (`/research`) with one-click BibTeX copying
- Working technical notes (`/notes/:slug`)
- Accessible email copy button with live-region feedback (no fake contact form)
- Cloudflare Pages security headers (`public/_headers`) and SPA fallback (`public/_redirects`)

## Local Development

```bash
npm ci
npm run dev
```

## Validation & Build Commands

```bash
npm run typecheck   # Strict TypeScript check
npm run lint        # ESLint
npm run test        # Vitest + React Testing Library unit tests
npm run validate    # Runs typecheck, lint, and unit tests
npm run build       # Vite production build + prerendered routes + sitemap.xml
npm run preview     # Serve dist/ locally on http://127.0.0.1:4173
npm run test:e2e    # Playwright E2E, axe AA, responsive overflow, and screenshots
```

## Project Structure

```text
rohit-research-portfolio/
├── public/
│   ├── _headers
│   ├── _redirects
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── assets/
│   └── documents/
├── scripts/
│   └── prerender.mjs
├── src/
│   ├── components/
│   ├── data/
│   │   ├── education.ts
│   │   ├── experience.ts
│   │   ├── notes.ts
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   ├── publications.ts
│   │   ├── site.ts
│   │   └── socials.ts
│   ├── hooks/
│   ├── pages/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── tests/
│   ├── unit/
│   └── e2e/
├── index.html
├── playwright.config.ts
├── tsconfig.json
├── vite.config.ts
└── wrangler.jsonc
```

## Maintaining Content

### Adding a New Project
Append an entry matching the `Project` interface in `src/data/projects.ts`. Metrics on the homepage strip, filters, case-study route, prerendered HTML, and `sitemap.xml` update automatically on build.

### Adding a New Publication or Artifact
Append to `publications` or `researchArtifacts` in `src/data/publications.ts`. Use exact status labels (`Published`, `Accepted`, `Presented`, `Under review`, `Preprint`, `In preparation`). Never list preprints or manuscripts under review as published.

### Adding or Replacing Your Resume PDF
1. Place the verified PDF in `public/documents/rohit-palanisamy-cv.pdf`.
2. Set `resumeUrl: '/documents/rohit-palanisamy-cv.pdf'` in `src/data/profile.ts`.
3. Rebuild and redeploy — the Resume navigation link and Download CV hero link will appear automatically.

### Updating the Production Domain
Update `SITE_URL` in `src/data/site.ts` and `public/robots.txt`, then run `npm run build` so canonical tags, Open Graph URLs, JSON-LD, and `sitemap.xml` regenerate consistently.

## Cloudflare Pages Redeployment Runbook

```bash
npm ci
npm run validate
npm run build
npx wrangler pages deploy dist --project-name rohit-palanisamy --branch main
```
