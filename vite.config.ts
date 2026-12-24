import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function preloadCriticalFonts(): Plugin {
  return {
    name: 'preload-critical-fonts',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle) return html;
        const critical = [
          'instrument-serif-latin-400-normal',
          'instrument-serif-latin-400-italic',
          'ibm-plex-sans-latin-400-normal',
          'ibm-plex-mono-latin-400-normal',
        ];
        const links: string[] = [];
        for (const [fileName] of Object.entries(ctx.bundle)) {
          if (fileName.endsWith('.woff2') && critical.some((name) => fileName.includes(name))) {
            links.push(
              `    <link rel="preload" as="font" type="font/woff2" href="/${fileName}" crossorigin />`,
            );
          }
        }
        if (links.length === 0) return html;
        return html.replace('</head>', `${links.join('\n')}\n  </head>`);
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), preloadCriticalFonts()],
  build: {
    target: 'es2022',
    sourcemap: false,
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
        },
      },
    },
  },
});
