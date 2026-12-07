import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PRERENDER_ROUTES } from '../src/data/siteData.js';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(rootDir, '../dist');
const port = 4173;
const baseUrl = `http://127.0.0.1:${port}`;
const NAV_TIMEOUT_MS = 60000;
const SELECTOR_TIMEOUT_MS = 45000;

// Vercel/CI images don't ship Chrome system libs (libnspr4, etc).
const shouldSkipPrerender =
  process.env.VERCEL === '1' ||
  process.env.VERCEL === 'true' ||
  process.env.SKIP_PRERENDER === '1' ||
  process.env.CI === '1' ||
  process.env.CI === 'true';

if (shouldSkipPrerender) {
  console.log(
    'Skipping puppeteer prerender in CI/Vercel. Known routes fall back to index.html via vercel.json.'
  );
  process.exit(0);
}

const findBrowser = () => {
  const candidates = [
    process.env.PUPPETEER_EXECUTABLE_PATH,
    process.env.ProgramW6432 && path.join(process.env.ProgramW6432, 'Google/Chrome/Application/chrome.exe'),
    process.env.ProgramFiles && path.join(process.env.ProgramFiles, 'Google/Chrome/Application/chrome.exe'),
    process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Google/Chrome/Application/chrome.exe'),
  ].filter(Boolean);

  return candidates.find((candidate) => existsSync(candidate));
};

const startPreviewServer = () => {
  const viteBin = path.resolve(rootDir, '../node_modules/vite/bin/vite.js');
  const server = spawn(
    process.execPath,
    [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'],
    {
      cwd: path.resolve(rootDir, '..'),
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    }
  );

  let stderr = '';
  server.stderr.on('data', (chunk) => {
    stderr += chunk.toString();
  });
  server.stdout.on('data', () => {});

  server.getStderr = () => stderr;
  return server;
};

const stopServer = (server) => {
  if (!server || server.killed) return;

  if (process.platform === 'win32' && server.pid) {
    spawn('taskkill', ['/pid', String(server.pid), '/f', '/t'], {
      stdio: 'ignore',
      windowsHide: true,
    });
    return;
  }

  server.kill('SIGTERM');
};

const waitForServer = async (server) => {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    if (server.exitCode != null) {
      throw new Error(
        `Vite preview exited early (code ${server.exitCode}). ${server.getStderr() || ''}`.trim()
      );
    }

    try {
      const response = await fetch(baseUrl);
      if (response.ok || response.status === 404) return;
    } catch {
      // keep waiting
    }

    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  throw new Error(`Vite preview did not start at ${baseUrl}`);
};

const outputPathForRoute = (route) => {
  if (route === '/') return path.join(distDir, 'index.html');
  return path.join(distDir, route.replace(/^\/+|\/+$/g, ''), 'index.html');
};

const waitForRenderablePage = async (page, route) => {
  await page.waitForFunction(
    () => {
      const root = document.getElementById('root');
      return Boolean(root && root.childElementCount > 0);
    },
    { timeout: SELECTOR_TIMEOUT_MS }
  );

  try {
    await page.waitForSelector('h1', { timeout: SELECTOR_TIMEOUT_MS });
  } catch (error) {
    const details = await page.evaluate(() => ({
      title: document.title,
      rootChildren: document.getElementById('root')?.childElementCount || 0,
      bodyText: (document.body?.innerText || '').slice(0, 280),
      headingTags: [...document.querySelectorAll('h1,h2,h3')].map((el) => el.tagName + ':' + el.textContent.trim().slice(0, 80)),
    }));

    throw new Error(
      `Prerender failed on ${route}: no <h1> found.\n` +
        `title=${details.title}\n` +
        `rootChildren=${details.rootChildren}\n` +
        `headings=${JSON.stringify(details.headingTags)}\n` +
        `body=${details.bodyText}\n` +
        `${error.message}`
    );
  }
};

const prerender = async () => {
  if (!existsSync(path.join(distDir, 'index.html'))) {
    throw new Error('dist/index.html is missing. Run vite build before prerender.');
  }

  const server = startPreviewServer();
  let browser;

  try {
    await waitForServer(server);
    const { default: puppeteer } = await import('puppeteer');
    const executablePath = findBrowser();
    browser = await puppeteer.launch({
      headless: true,
      ...(executablePath ? { executablePath } : {}),
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
    });

    const page = await browser.newPage();
    page.setDefaultNavigationTimeout(NAV_TIMEOUT_MS);
    page.setDefaultTimeout(SELECTOR_TIMEOUT_MS);

    const pageErrors = [];
    page.on('pageerror', (error) => {
      pageErrors.push(error.message);
    });

    // Analytics keep sockets open; don't wait for full network idle.
    await page.setRequestInterception(true);
    page.on('request', (request) => {
      const url = request.url();
      const blocked =
        url.includes('googletagmanager.com') ||
        url.includes('google-analytics.com') ||
        url.includes('facebook.net') ||
        url.includes('facebook.com/tr') ||
        url.includes('connect.facebook.net');

      if (blocked) {
        request.abort();
        return;
      }

      request.continue();
    });

    for (const route of PRERENDER_ROUTES) {
      const target = `${baseUrl}${route}`;
      process.stdout.write(`Prerender ${route} ... `);
      pageErrors.length = 0;

      const response = await page.goto(target, {
        waitUntil: 'domcontentloaded',
      });

      if (!response) {
        throw new Error(`No response for ${route}`);
      }

      try {
        await waitForRenderablePage(page, route);
      } catch (error) {
        if (pageErrors.length) {
          throw new Error(`${error.message}\npageerrors=${pageErrors.join(' | ')}`);
        }
        throw error;
      }

      // Give React a beat to finish title/meta effects.
      await new Promise((resolve) => setTimeout(resolve, 150));

      const html = await page.content();
      const outputPath = outputPathForRoute(route);
      await mkdir(path.dirname(outputPath), { recursive: true });
      const documentHtml = html.replace(/^<!doctype html>\s*/i, '');
      await writeFile(outputPath, `<!doctype html>\n${documentHtml}`, 'utf8');
      console.log('ok');
    }

    const homepage = await readFile(path.join(distDir, 'index.html'), 'utf8');
    if (!homepage.includes('<h1')) {
      throw new Error('Prerender validation failed: homepage HTML does not contain an H1.');
    }

    console.log(`Prerendered ${PRERENDER_ROUTES.length} routes into dist.`);
  } finally {
    if (browser) await browser.close().catch(() => {});
    stopServer(server);
  }
};

prerender().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
