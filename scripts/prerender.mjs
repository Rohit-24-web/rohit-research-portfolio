import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

function readText(relPath) {
  return fs.readFileSync(path.join(rootDir, relPath), 'utf8');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Parse SITE_URL directly from src/data/site.ts
const siteSrc = readText('src/data/site.ts');
const siteUrlMatch = siteSrc.match(/SITE_URL\s*=\s*'([^']+)'/);
const SITE_URL = siteUrlMatch ? siteUrlMatch[1] : 'https://rohit-palanisamy.pages.dev';
const SITE_NAME = 'Rohit Palanisamy';

// Extract slugs/titles/summaries cleanly from TypeScript data files
function extractEntries(relPath, markerRegex) {
  const src = readText(relPath);
  const items = [];
  const blocks = src.split(/\n  \{\s*\n    id:/).slice(1);
  for (const block of blocks) {
    const slugMatch = block.match(/slug:\s*'([^']+)'/);
    const titleMatch = block.match(/title:\s*(?:'([^']+)'|"([^"]+)"|\s*\n\s*'([^']+)')/);
    const summaryMatch = block.match(/summary:\s*(?:'([^']+)'|\s*\n\s*'([^']+)')/);
    if (slugMatch && markerRegex.test(block)) {
      const title = (titleMatch?.[1] || titleMatch?.[2] || titleMatch?.[3] || slugMatch[1]).replace(/\\'/g, "'");
      const summary = (summaryMatch?.[1] || summaryMatch?.[2] || '').replace(/\\'/g, "'");
      items.push({ slug: slugMatch[1], title, summary });
    }
  }
  return items;
}

const projectEntries = extractEntries('src/data/projects.ts', /categories:/);
const noteEntries = extractEntries('src/data/notes.ts', /readingTime:/);

// Check index.html exists
const baseHtmlPath = path.join(distDir, 'index.html');
if (!fs.existsSync(baseHtmlPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}
const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

function injectMeta(html, { title, description, routePath, ogType = 'website', jsonLd }) {
  const canonical = `${SITE_URL}${routePath === '/' ? '/' : routePath}`;
  let out = html;
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  );
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
  );

  if (jsonLd) {
    const ldTag = `    <script id="structured-data-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n  </head>`;
    out = out.replace('</head>', ldTag);
  }
  return out;
}

const routes = [
  {
    routePath: '/',
    title: `${SITE_NAME} — Machine Learning, Signals & Systems`,
    description:
      'Research portfolio of Rohit Palanisamy, undergraduate researcher at Amrita Vishwa Vidyapeetham, Chennai. Work spans biomedical signal processing, healthcare AI, remote sensing, and embedded systems.',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      email: 'mailto:rohitpalanisamy608@gmail.com',
      affiliation: {
        '@type': 'CollegeOrUniversity',
        name: 'Amrita Vishwa Vidyapeetham',
      },
      sameAs: [
        'https://github.com/Rohit-24-web',
        'https://www.linkedin.com/in/rohit-p-91026530a/',
      ],
    },
  },
  {
    routePath: '/research',
    title: `Research & Publications — ${SITE_NAME}`,
    description:
      'Peer-reviewed publications, posted preprints, manuscripts under review, and public reproducibility datasets by Rohit Palanisamy.',
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ScholarlyArticle',
      headline:
        'Fingerprint–Descriptor Fusion Improves Scaffold-Stratified External Performance in Blood–Brain Barrier Permeability Prediction',
      datePublished: '2026-11-19',
      identifier: '10.3390/biomedinformatics6060112',
      sameAs: 'https://doi.org/10.3390/biomedinformatics6060112',
    },
  },
  ...projectEntries.map((p) => ({
    routePath: `/projects/${p.slug}`,
    title: `${p.title} — ${SITE_NAME}`,
    description: p.summary || `${p.title} case study by ${SITE_NAME}.`,
    ogType: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: p.title,
      description: p.summary,
      url: `${SITE_URL}/projects/${p.slug}`,
      author: { '@type': 'Person', name: SITE_NAME },
    },
  })),
  ...noteEntries.map((n) => ({
    routePath: `/notes/${n.slug}`,
    title: `${n.title} — Notes — ${SITE_NAME}`,
    description: n.summary || `${n.title} technical note by ${SITE_NAME}.`,
    ogType: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: n.title,
      description: n.summary,
      url: `${SITE_URL}/notes/${n.slug}`,
      author: { '@type': 'Person', name: SITE_NAME },
    },
  })),
];

for (const r of routes) {
  const html = injectMeta(baseHtml, r);
  if (r.routePath === '/') {
    fs.writeFileSync(baseHtmlPath, html, 'utf8');
  } else {
    // Write flat .html files so Cloudflare Pages Clean URLs serves /path with HTTP 200 (no 308 redirect)
    const rel = r.routePath.replace(/^\//, '');
    const outFile = path.join(distDir, `${rel}.html`);
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, html, 'utf8');
  }
}

// Write 404.html
const notFoundHtml = injectMeta(baseHtml, {
  title: `Page Not Found — ${SITE_NAME}`,
  description: 'The requested page could not be found.',
  routePath: '/404',
  ogType: 'website',
});
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

// Write sitemap.xml in both dist/ and public/
const today = new Date().toISOString().slice(0, 10);
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${escapeHtml(`${SITE_URL}${r.routePath === '/' ? '/' : r.routePath}`)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.routePath === '/' || r.routePath === '/research' ? 'monthly' : 'yearly'}</changefreq>
    <priority>${r.routePath === '/' ? '1.0' : r.routePath === '/research' ? '0.9' : '0.7'}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf8');

console.log(`Prerendered ${routes.length} routes + 404.html + sitemap.xml (SITE_URL=${SITE_URL})`);
