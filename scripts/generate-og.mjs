import { chromium } from '@playwright/test';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'public', 'assets');
fs.mkdirSync(outDir, { recursive: true });

const serifPath = path.join(
  rootDir,
  'node_modules',
  '@fontsource',
  'instrument-serif',
  'files',
  'instrument-serif-latin-400-normal.woff2',
);
const serifItalicPath = path.join(
  rootDir,
  'node_modules',
  '@fontsource',
  'instrument-serif',
  'files',
  'instrument-serif-latin-400-italic.woff2',
);
const monoPath = path.join(
  rootDir,
  'node_modules',
  '@fontsource',
  'ibm-plex-mono',
  'files',
  'ibm-plex-mono-latin-400-normal.woff2',
);

const toDataUri = (p) => `data:font/woff2;base64,${fs.readFileSync(p).toString('base64')}`;

const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  @font-face { font-family: 'Instrument Serif'; font-style: normal; font-weight: 400; src: url('${toDataUri(serifPath)}') format('woff2'); }
  @font-face { font-family: 'Instrument Serif'; font-style: italic; font-weight: 400; src: url('${toDataUri(serifItalicPath)}') format('woff2'); }
  @font-face { font-family: 'IBM Plex Mono'; font-style: normal; font-weight: 400; src: url('${toDataUri(monoPath)}') format('woff2'); }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 630px;
    background: #F6F4EF;
    color: #141413;
    padding: 72px 84px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    font-family: 'IBM Plex Mono', monospace;
    border: 1px solid rgba(20, 20, 19, 0.14);
  }
  .top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 24px;
    border-bottom: 1px solid rgba(20, 20, 19, 0.25);
    font-size: 16px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #5A5955;
  }
  .top strong { color: #141413; font-weight: 400; }
  .center {
    padding-block: 24px;
  }
  h1 {
    font-family: 'Instrument Serif', Georgia, serif;
    font-size: 126px;
    font-weight: 400;
    line-height: 0.94;
    letter-spacing: -0.025em;
  }
  h1 em {
    font-style: italic;
    display: block;
  }
  .accent-rule {
    width: 96px;
    height: 3px;
    background: #1D4ED8;
    margin-top: 32px;
  }
  .bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 32px;
    padding-top: 24px;
    border-top: 1px solid rgba(20, 20, 19, 0.2);
    font-size: 14px;
    color: #5A5955;
    white-space: nowrap;
  }
  .bottom .domain {
    color: #1D4ED8;
    white-space: nowrap;
  }
</style>
</head>
<body>
  <div class="top">
    <strong>Rohit Palanisamy</strong>
    <span>Research Portfolio · Chennai, India</span>
  </div>
  <div class="center">
    <h1>Machine learning,<em>signals &amp; systems.</em></h1>
    <div class="accent-rule"></div>
  </div>
  <div class="bottom">
    <span>Amrita Vishwa Vidyapeetham · Biomedical Signals · Healthcare AI · Embedded Systems</span>
    <span class="domain">rohit-palanisamy.pages.dev</span>
  </div>
</body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(outDir, 'og-card.png') });
await browser.close();
console.log('Generated public/assets/og-card.png');
