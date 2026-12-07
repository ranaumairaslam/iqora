import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { isKnownRoute } from './src/data/siteData.js';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const notFoundHtml = readFileSync(path.join(rootDir, 'public/404.html'), 'utf8');

const shouldSkipKnownRouteCheck = (urlPath) => {
  if (!urlPath || urlPath === '/') return true;

  return (
    urlPath.startsWith('/@') ||
    urlPath.startsWith('/src/') ||
    urlPath.startsWith('/node_modules/') ||
    urlPath.startsWith('/assets/') ||
    urlPath.startsWith('/images/') ||
    urlPath.includes('.')
  );
};

function knownRoutesOnly() {
  return {
    name: 'iqora-known-routes-404',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const rawUrl = req.url || '/';
        const urlPath = rawUrl.split('?')[0].split('#')[0];

        if (shouldSkipKnownRouteCheck(urlPath) || isKnownRoute(urlPath)) {
          next();
          return;
        }

        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(notFoundHtml);
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const rawUrl = req.url || '/';
        const urlPath = rawUrl.split('?')[0].split('#')[0];

        if (shouldSkipKnownRouteCheck(urlPath) || isKnownRoute(urlPath)) {
          next();
          return;
        }

        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(notFoundHtml);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), knownRoutesOnly()],
  server: {
    port: 3000,
    open: false,
  },
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-dom') || id.includes('/react/')) {
              return 'react-vendor';
            }
            if (id.includes('lucide-react')) {
              return 'icons';
            }
            return 'vendor';
          }

          if (id.includes('/src/data/siteData.js')) {
            return 'site-data';
          }

          return undefined;
        },
      },
    },
  },
});
