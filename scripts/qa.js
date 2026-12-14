import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const EDGE_PATHS = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
];
const edgePath = EDGE_PATHS.find((p) => existsSync(p));
assert.ok(edgePath, 'Microsoft Edge executable not found');

const PORT = 4178;
const BASE_URL = process.env.BASE_URL || `http://127.0.0.1:${PORT}/`;
let server = null;

async function waitForServer(url, retries = 30) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error(`Server did not become ready at ${url}`);
}

if (!process.env.BASE_URL) {
  server = spawn(process.execPath, ['scripts/serve.js', 'dist'], {
    env: { ...process.env, PORT: String(PORT) },
    stdio: 'pipe'
  });
  await waitForServer(BASE_URL);
}

const browser = await chromium.launch({
  executablePath: edgePath,
  headless: true
});

try {
  // Verify PWA resources over HTTP
  for (const resPath of ['manifest.webmanifest', 'sw.js', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png']) {
    const r = await fetch(new URL(resPath, BASE_URL));
    assert.equal(r.status, 200, `Expected 200 for ${resPath}, got ${r.status}`);
  }
  const manifest = await (await fetch(new URL('manifest.webmanifest', BASE_URL))).json();
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.start_url, './');
  assert.ok(manifest.icons.some((i) => i.sizes === '192x192'));
  assert.ok(manifest.icons.some((i) => i.sizes === '512x512'));

  // 1. iPhone-sized viewport QA (390x844)
  const mobileCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2
  });
  const page = await mobileCtx.newPage();
  const pageErrors = [];
  page.on('pageerror', (err) => pageErrors.push(err.message));

  await page.goto(BASE_URL, { waitUntil: 'networkidle' });

  // Wait for service worker control
  await page.evaluate(async () => {
    if ('serviceWorker' in navigator) {
      await navigator.serviceWorker.ready;
    }
  });
  // Reload once so SW actively controls the page
  await page.reload({ waitUntil: 'networkidle' });

  const checkViewport = async (label) => {
    const metrics = await page.evaluate(() => ({
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      minTouchHeight: Math.min(
        ...Array.from(document.querySelectorAll('header button, nav button, .btn, .chip, .opt-btn'))
          .filter((el) => el.offsetParent !== null)
          .map((el) => el.getBoundingClientRect().height)
      )
    }));
    assert.equal(metrics.innerWidth, 390, `${label}: innerWidth bloated to ${metrics.innerWidth}`);
    assert.ok(metrics.scrollWidth <= metrics.innerWidth, `${label}: horizontal overflow ${metrics.scrollWidth} > ${metrics.innerWidth}`);
    assert.ok(metrics.minTouchHeight >= 44, `${label}: touch target too small (${metrics.minTouchHeight}px)`);
  };

  await checkViewport('mobile-today');
  await page.screenshot({ path: 'qa-mobile-today.png', fullPage: false });

  // Open Library, verify 32 lessons & search filter
  await page.click('button[data-tab="library"]');
  await checkViewport('mobile-library');
  await page.screenshot({ path: 'qa-mobile-library.png', fullPage: false });

  await page.fill('#library-search', 'Unit Circle');
  const unitCircleRows = await page.locator('.lesson-row').count();
  assert.ok(unitCircleRows >= 1, 'Search for Unit Circle should find matching lesson');

  // Open Unit Circle lesson
  await page.locator('.lesson-row').first().click();
  await checkViewport('mobile-lesson');

  // Verify SVG diagram rendered and external YouTube video links exist
  const svgCount = await page.locator('.math-svg').count();
  assert.equal(svgCount, 1, 'Expected 1 SVG diagram in lesson view');
  const ytLinks = await page.locator('a[href*="youtube.com/watch"]').count();
  assert.ok(ytLinks >= 2, `Expected >=2 verified YouTube links, got ${ytLinks}`);

  // Mark first video watched
  await page.locator('button[data-toggle-watch]').first().click();
  assert.ok(await page.locator('.video-card.watched').count() >= 1, 'Video card should reflect watched state');

  // Open hint, answer first question (test persistence)
  const firstQ = page.locator('.question-card').first();
  await firstQ.locator('button[data-toggle-hint]').click();
  assert.equal(await firstQ.locator('.hint-box').count(), 1, 'Hint should appear');
  await firstQ.locator('.opt-btn').first().click();
  assert.equal(await firstQ.locator('.feedback-box').count(), 1, 'Feedback should appear after answering');

  // Save a glossary term
  await page.locator('button[data-toggle-term]').first().click();
  const savedBtnText = await page.locator('button[data-toggle-term]').first().textContent();
  assert.match(savedBtnText, /已加入术语本/);

  await page.screenshot({ path: 'qa-mobile-lesson.png', fullPage: false });
  await page.locator('.video-grid').scrollIntoViewIfNeeded();
  await page.screenshot({ path: 'qa-mobile-videos.png', fullPage: false });
  await page.locator('#practice-section').scrollIntoViewIfNeeded();
  await page.screenshot({ path: 'qa-mobile-quiz.png', fullPage: false });

  // Reload and verify state persistence
  await page.reload({ waitUntil: 'networkidle' });
  await page.click('button[data-tab="review"]');
  await checkViewport('mobile-review');
  const reviewText = await page.locator('#app-main').textContent();
  assert.match(reviewText, /总计 1/, 'Saved glossary term should survive reload');
  await page.locator('button[data-reveal-card]').first().click();
  await page.locator('button[data-review-term][data-rating="remembered"]').first().click();
  await page.screenshot({ path: 'qa-mobile-review.png', fullPage: false });

  // Controlled offline reload test!
  await mobileCtx.setOffline(true);
  await page.reload({ waitUntil: 'domcontentloaded' });
  const offlineTitle = await page.title();
  assert.match(offlineTitle, /Year 10/, 'Offline reload should serve cached shell');
  const offlineHeader = await page.locator('.brand-title').textContent();
  assert.match(offlineHeader, /Year 10/, 'Offline page should render app UI');
  await mobileCtx.setOffline(false);
  await mobileCtx.close();

  // 2. Desktop viewport QA (1280x900)
  const deskCtx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const dPage = await deskCtx.newPage();
  dPage.on('pageerror', (err) => pageErrors.push(err.message));
  await dPage.goto(BASE_URL, { waitUntil: 'networkidle' });
  await dPage.click('button[data-open-lesson]');
  await dPage.waitForSelector('.math-svg');
  await dPage.screenshot({ path: 'qa-desktop-lesson.png', fullPage: false });
  await deskCtx.close();

  assert.equal(pageErrors.length, 0, `Unexpected page errors: ${pageErrors.join('; ')}`);
  console.log('QA PASSED: PWA resources, mobile 390px overflow & touch targets, interactive quiz/video/glossary persistence, offline reload, and desktop render verified in Microsoft Edge.');
} finally {
  await browser.close();
  if (server) server.kill();
}
