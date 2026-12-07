import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { KNOWN_ROUTES } from '../src/data/siteData.js';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const outputPath = path.resolve(rootDir, '../vercel.json');

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/*
  1) Serve prerendered/static files from dist when they exist.
  2) Known app routes fall back to index.html (needed on Vercel where
     Puppeteer prerender cannot run).
  3) Anything else returns the real HTTP 404 page.
*/
const knownRouteFallbacks = [...new Set(KNOWN_ROUTES)]
  .filter((route) => route && route !== '/')
  .map((route) => ({
    src: `^${escapeRegex(route)}/?$`,
    dest: '/index.html',
  }));

const config = {
  cleanUrls: true,
  trailingSlash: false,
  build: {
    env: {
      PUPPETEER_SKIP_DOWNLOAD: 'true',
    },
  },
  routes: [
    { handle: 'filesystem' },
    ...knownRouteFallbacks,
    { src: '/.*', dest: '/404.html', status: 404 },
  ],
};

await writeFile(outputPath, `${JSON.stringify(config, null, 2)}\n`, 'utf8');

console.log(
  `Wrote vercel.json: ${knownRouteFallbacks.length} known-route fallbacks, HTTP 404 for unknown URLs.`
);
