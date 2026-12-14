import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { chromium } from 'playwright';
import { CHAPTERS, LESSONS } from '../data/curriculum.js';

const EDGE_PATHS = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
];
const edgePath = EDGE_PATHS.find((p) => existsSync(p));
assert.ok(edgePath, 'Microsoft Edge executable not found');

const fileUrl = pathToFileURL(resolve('Year10数学精讲.html')).href;
const browser = await chromium.launch({ executablePath: edgePath, headless: true });

try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));

  await page.goto(fileUrl, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.hero-card');

  await page.click('button[data-tab="library"]');
  const chCount = await page.locator('.chapter-header').count();
  assert.equal(chCount, CHAPTERS.length, `Expected ${CHAPTERS.length} chapters`);

  const expandAll = async () => {
    for (let i = 0; i < chCount; i++) {
      const hdr = page.locator('.chapter-header').nth(i);
      if ((await hdr.getAttribute('aria-expanded')) === 'false') {
        await hdr.click();
      }
    }
  };

  await expandAll();
  const rowCount = await page.locator('.lesson-row').count();
  assert.equal(rowCount, LESSONS.length, `Expected ${LESSONS.length} lessons`);

  for (let i = 0; i < rowCount; i++) {
    await page.locator('.lesson-row').nth(i).click();
    const svgs = await page.locator('.math-svg').count();
    const vids = await page.locator('.video-card').count();
    const qs = await page.locator('.question-card').count();
    assert.equal(svgs, 1, `Lesson ${i} missing SVG diagram`);
    assert.ok(vids >= 2, `Lesson ${i} has fewer than 2 videos`);
    assert.ok(qs >= 3, `Lesson ${i} has fewer than 3 questions`);
    await page.click('button[data-go-tab="library"]');
    await expandAll();
  }

  assert.equal(errors.length, 0, `Standalone JS errors: ${errors.join('; ')}`);
  console.log(`STANDALONE QA PASSED: All ${rowCount} lessons across ${chCount} chapters verified in Microsoft Edge file:// mode with 0 errors.`);
} finally {
  await browser.close();
}
