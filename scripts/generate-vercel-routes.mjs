import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const outputPath = path.resolve(rootDir, '../vercel.json');

/*
  Production depends on prerendered HTML in dist/.
  Serve static files first. Anything unknown returns HTTP 404.
  Do not rewrite unknown routes to index.html — that made Google see a blank page.
*/
const config = {
  cleanUrls: true,
  trailingSlash: false,
  routes: [
    { handle: 'filesystem' },
    { src: '/.*', dest: '/404.html', status: 404 },
  ],
};

await writeFile(outputPath, `${JSON.stringify(config, null, 2)}\n`, 'utf8');

console.log(
  'Wrote vercel.json: static prerendered pages first, HTTP 404 for unknown URLs.'
);
