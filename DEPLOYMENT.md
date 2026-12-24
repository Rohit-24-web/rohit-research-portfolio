# Deployment Guide — Cloudflare Pages

## Prerequisites

- Node.js 20 LTS or 22 LTS
- Authenticated Wrangler CLI session (`npx wrangler whoami`)
- Cloudflare Pages free-tier account

## Manual Production Deployment

```bash
npm ci
npm run validate
npm run build
npx wrangler pages project create rohit-palanisamy --production-branch main
npx wrangler pages deploy dist --project-name rohit-palanisamy --branch main
```

If `rohit-palanisamy` is already created, skip `project create`. If that project name is already taken on Cloudflare, pick an available name (e.g., `rohit-palanisamy-research`), update `wrangler.jsonc`, `src/data/site.ts`, `public/robots.txt`, rebuild, and redeploy.

## GitHub Actions Automated Deployment (Optional)

A workflow template is included at `.github/workflows/deploy.yml`. To enable automatic deploys on pushes to `main`:

1. Create a Cloudflare API token scoped to **Account · Cloudflare Pages · Edit**.
2. Add two GitHub repository secrets under **Settings → Secrets and variables → Actions**:
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
3. Push to `main`. Only validated builds (`typecheck`, `lint`, `test`, `build`) deploy to production.

## Security Headers

Configured via `public/_headers`:
- `Content-Security-Policy`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy`
- `Cross-Origin-Opener-Policy: same-origin`
- Immutable caching for `/assets/*`
