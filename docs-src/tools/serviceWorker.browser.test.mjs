import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';

const docsDir = fileURLToPath(new URL('../', import.meta.url));
const basePath = '/v6/';
const types = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

test('a v6 deployment updates an open docs tab automatically', { timeout: 60000 }, async (t) => {
  const tempDir = await mkdtemp(join(tmpdir(), 'casl-v6-sw-'));
  t.after(() => rm(tempDir, { recursive: true, force: true }));
  const first = build(tempDir, 'first');
  const second = build(tempDir, 'second');
  let deployment = first;
  const server = createServer(async (request, response) => {
    const { pathname } = new URL(request.url, 'http://localhost');
    if (!pathname.startsWith(basePath)) {
      response.writeHead(404).end();
      return;
    }
    const filename = pathname.slice(basePath.length) || 'index.html';
    try {
      const file = await readFile(join(deployment, filename));
      response.writeHead(200, {
        'Content-Type': types[extname(filename)] || 'application/octet-stream',
      }).end(file);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  t.after(() => {
    server.close();
    server.closeAllConnections();
  });

  const browser = await puppeteer.launch({
    executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
  t.after(() => browser.close());
  const page = await browser.newPage();
  let navigations = 0;
  page.on('request', (request) => {
    if (request.isNavigationRequest() && request.frame() === page.mainFrame()) {
      navigations += 1;
    }
  });
  await page.evaluateOnNewDocument(() => {
    const setInterval = window.setInterval.bind(window);
    window.setInterval = (callback, delay, ...args) =>
      setInterval(callback, delay === 5 * 60 * 1000 ? 500 : delay, ...args);
  });

  await page.goto(`http://127.0.0.1:${server.address().port}${basePath}`);
  await page.waitForFunction(async () => !!(await navigator.serviceWorker.getRegistration())?.active);
  assert.equal(navigations, 1, 'first install should keep the current page');
  // Also let the test reach the deployment assertion on builds that omit clients.claim().
  const hasController = await page.evaluate(() => !!navigator.serviceWorker.controller);
  if (!hasController) {
    await page.reload();
    await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  }

  const nextDocument = await readFile(join(second, 'index.html'), 'utf8');
  const nextScript = nextDocument.match(/<script type="module"[^>]+src="([^"]+)"/)?.[1];
  assert.ok(nextScript, 'the new build should include an entry script');
  const before = navigations;
  deployment = second;
  await page.waitForFunction(
    (src) => [...document.scripts].some(script => script.getAttribute('src') === src),
    { timeout: 8000 },
    nextScript,
  );
  assert.equal(before, 1, 'first install should claim the tab without reloading it');
  assert.equal(navigations, before + 1, 'the new worker should reload the page once');
});

function build(parent, version) {
  const output = join(parent, version);
  execFileSync('npm', ['run', 'build'], {
    cwd: docsDir,
    env: {
      ...process.env,
      LIT_APP_PUBLIC_PATH: '/v6',
      LIT_APP_CASL_VERSION: 'v6',
      LIT_APP_COMMIT_HASH: version,
      LIT_APP_DIST_FOLDER: output,
    },
    stdio: 'pipe',
  });
  return output;
}
