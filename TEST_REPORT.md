# Test & Verification Report

**Date:** 2026-12-24  
**Environment:** Windows (Node.js `v20.10.0`, npm `10.2.3`, Playwright Chromium `v1260`)

## Automated Checks Summary

| Check | Command | Result | Details |
|-------|---------|--------|---------|
| TypeScript (strict) | `npm run typecheck` | **PASS** (`0`) | Zero errors (`strict`, `noUnusedLocals`, `noUnusedParameters`, `noUncheckedIndexedAccess`). |
| ESLint | `npm run lint` | **PASS** (`0`) | Zero errors or warnings across all `.ts` / `.tsx` files. |
| Unit & Component Tests | `npm run test` | **PASS** (`0`) | 2 test files, **13 / 13 tests passed** (Vitest + React Testing Library). |
| Production Build | `npm run build` | **PASS** (`0`) | `dist/index.html` (2.13 kB), CSS (25.05 kB / 4.99 kB gzip), app JS (101.01 kB / 30.32 kB gzip), React vendor chunk (141.72 kB / 45.48 kB gzip); **23 prerendered routes + `404.html` + `sitemap.xml`**. |
| E2E & Accessibility | `npx playwright test` | **PASS** (`0`) | **3 / 3 test suites passed**; **0 WCAG 2.2 AA axe violations**; **0 console/page errors**; direct reload verified on `/projects/:slug`, `/research`, `/notes/:slug`, and `/404`. |
| Responsive Overflow | Playwright (9 viewports) | **PASS** | Verified zero horizontal overflow at `320px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, and `1920px`. |

## Unit Test Coverage (`tests/unit/`)
- Required 8 projects present in inventory
- Zero duplicate project or technical note slugs
- Valid `http`/`https` external URLs across projects, publications, and artifacts
- No `TODO`, `Lorem Ipsum`, or prohibited marketing phrases in public data
- Resume link hidden when `resumeUrl` is unset
- Dynamic research metric calculations match underlying data arrays
- Multi-category filtering accuracy and reset behavior
- Publication status truthfulness (`Published` vs. `Preprint` vs. `Under review`)
- Project drawer expand/collapse interaction and case-study route linking
- Email and BibTeX citation copy buttons with accessible feedback
- Direct route rendering for `/projects/:slug`, `/research`, `/notes/:slug`, and `/404`

## Visual Review Passes
Screenshots captured in `.screenshots/` (gitignored):
- `home-desktop.png` (1440×900)
- `project-index.png` (1440×900)
- `drawer-expanded.png` (1440×900)
- `project-detail.png` (1440×900)
- `research-page.png` (1440×900)
- `contact.png` (1440×900)
- `home-mobile-390.png` (390×844)

**Refinement Pass 1:** Fixed `og-card.png` bottom-row wrapping (`white-space: nowrap`), eliminated leading slash/middot wrapping on mobile kicker and project tech column, aligned hero `Interests` label into a crisp two-column grid, added a subtle left hairline to the expanded drawer secondary column, and replaced the `IntersectionObserver` scroll spy with a deterministic scroll-position spy so `CONTACT` highlights accurately at page bottom.  
**Refinement Pass 2:** Switched `STACK` separator inside `ProjectDrawer` from middot to comma so wrapped stack items never start a line with a dangling symbol.

## Lighthouse Status
- Local/production Lighthouse CLI was **not yet executed** (no numeric scores claimed). Run Lighthouse against the deployed HTTPS URL after Cloudflare authentication completes.
