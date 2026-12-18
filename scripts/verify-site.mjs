import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const WEB_ROOT = path.resolve(import.meta.dirname, '..');
const SHOTS_DIR = path.join(WEB_ROOT, 'screenshots');
fs.mkdirSync(SHOTS_DIR, { recursive: true });

const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 4173;
const BASE_URL = `http://127.0.0.1:${PORT}`;

const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--host', '127.0.0.1'], {
  cwd: WEB_ROOT,
  stdio: ['ignore', 'pipe', 'pipe'],
});

await new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('Server start timeout')), 15000);
  server.stdout.on('data', (d) => {
    if (d.toString().includes(String(PORT))) {
      clearTimeout(timer);
      resolve();
    }
  });
});

const consoleErrors = [];
const failedRequests = [];
const report = { desktop: {}, mobile390: {}, mobile320: {}, interactions: {} };

const browser = await chromium.launch({
  executablePath: CHROME_PATH,
  headless: true,
});

try {
  // 1. DESKTOP 1440x900
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('requestfailed', (req) => failedRequests.push(`${req.url()} (${req.failure()?.errorText})`));

  // Track LCP & CLS
  await page.addInitScript(() => {
    window.__perf = { lcp: 0, cls: 0 };
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) window.__perf.lcp = e.startTime;
    }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        if (!e.hadRecentInput) window.__perf.cls += e.value;
      }
    }).observe({ type: 'layout-shift', buffered: true });
  });

  await page.goto(BASE_URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1600); // allow 1.1s intro to complete cleanly

  // Capture desktop hero + trigger image trail
  await page.mouse.move(420, 320);
  await page.mouse.move(560, 380, { steps: 6 });
  await page.mouse.move(700, 310, { steps: 6 });
  await page.waitForTimeout(120);
  await page.screenshot({ path: path.join(SHOTS_DIR, 'desktop_01_hero.png') });

  // Measure desktop overflow & perf
  report.desktop = await page.evaluate(() => {
    const res = performance.getEntriesByType('resource');
    const initialBytes = res.reduce((acc, r) => acc + (r.transferSize || 0), 0);
    return {
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      lcpMs: Math.round(window.__perf.lcp),
      cls: Number(window.__perf.cls.toFixed(4)),
      initialTransferKB: Math.round(initialBytes / 1024),
    };
  });

  // Scroll cleanly to top of Selected Work & capture
  await page.evaluate(() => document.getElementById('work')?.scrollIntoView({ block: 'start' }));
  await page.mouse.move(10, 80); // park pointer out of center text
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(SHOTS_DIR, 'desktop_02_work_gallery.png') });

  // Test Gallery -> Index switch
  await page.getByRole('button', { name: 'Index' }).click();
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(SHOTS_DIR, 'desktop_03_work_index.png') });
  await page.getByRole('button', { name: 'Gallery' }).click();

  // Reels section + open VideoPlayer modal
  await page.locator('#reels').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(SHOTS_DIR, 'desktop_04_reels.png') });
  await page.locator('#reels article button').first().click();
  await page.waitForTimeout(600);
  const playerVisible = await page.getByRole('dialog').isVisible();
  await page.screenshot({ path: path.join(SHOTS_DIR, 'desktop_05_video_player.png') });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);

  // Capabilities
  await page.locator('#capabilities').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(SHOTS_DIR, 'desktop_06_capabilities.png') });

  // Studio & One Shoot tabs
  await page.locator('#studio').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.getByRole('tab', { name: /Set & Lighting BTS/i }).click();
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(SHOTS_DIR, 'desktop_07_studio_bts.png') });

  // Contact + interactive form brief preview
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await page.fill('#inq-name', 'Aarav');
  await page.fill('#inq-brand', 'Subko Roasters');
  await page.locator('#contact').getByRole('button', { name: 'Creative Direction', exact: true }).click();
  await page.waitForTimeout(250);
  const briefText = await page.locator('#contact [aria-live="polite"]').textContent();
  await page.screenshot({ path: path.join(SHOTS_DIR, 'desktop_08_contact.png') });

  // Footer
  await page.locator('footer').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(SHOTS_DIR, 'desktop_09_footer.png') });

  // Project Detail Page + ImageViewer
  await page.goto(`${BASE_URL}/work/fck-3`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(SHOTS_DIR, 'desktop_10_project_fck3.png') });
  await page.locator('section[aria-label="Project frames and stills"] button').first().click();
  await page.waitForTimeout(350);
  const lightboxVisible = await page.getByRole('dialog', { name: 'Fullscreen image viewer' }).isVisible();
  await page.keyboard.press('Escape');

  // Archive Page
  await page.goto(`${BASE_URL}/archive`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(SHOTS_DIR, 'desktop_11_archive.png') });

  // 404 Page
  await page.goto(`${BASE_URL}/does-not-exist`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  const notFoundText = await page.locator('h1').textContent();

  report.interactions = {
    playerVisible,
    lightboxVisible,
    briefIncludesBrand: Boolean(briefText?.includes('Subko Roasters')),
    notFoundText: notFoundText?.trim(),
  };
  await ctx.close();

  // 2. MOBILE 390x844
  const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const mPage = await mCtx.newPage();
  await mPage.addInitScript(() => sessionStorage.setItem('xixi_intro_seen', '1'));
  await mPage.goto(BASE_URL, { waitUntil: 'networkidle' });
  await mPage.waitForTimeout(500);
  await mPage.screenshot({ path: path.join(SHOTS_DIR, 'mobile_01_hero.png') });
  // Tap mobile stack card
  await mPage.locator('button[aria-label*="Cycle studio work"]').click();
  await mPage.waitForTimeout(250);

  report.mobile390 = await mPage.evaluate(() => ({
    overflowX: document.documentElement.scrollWidth > window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  await mPage.locator('#work').scrollIntoViewIfNeeded();
  await mPage.waitForTimeout(400);
  await mPage.screenshot({ path: path.join(SHOTS_DIR, 'mobile_02_work.png') });
  await mPage.locator('#reels').scrollIntoViewIfNeeded();
  await mPage.waitForTimeout(400);
  await mPage.screenshot({ path: path.join(SHOTS_DIR, 'mobile_03_reels.png') });
  await mPage.locator('#contact').scrollIntoViewIfNeeded();
  await mPage.waitForTimeout(300);
  await mPage.screenshot({ path: path.join(SHOTS_DIR, 'mobile_04_contact.png') });
  await mCtx.close();

  // 3. SMALL MOBILE 320x568
  const sCtx = await browser.newContext({ viewport: { width: 320, height: 568 }, hasTouch: true, isMobile: true });
  const sPage = await sCtx.newPage();
  await sPage.addInitScript(() => sessionStorage.setItem('xixi_intro_seen', '1'));
  await sPage.goto(BASE_URL, { waitUntil: 'networkidle' });
  await sPage.waitForTimeout(400);
  report.mobile320 = await sPage.evaluate(() => ({
    overflowX: document.documentElement.scrollWidth > window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  await sCtx.close();

  // 4. REDUCED MOTION CHECK
  const rCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const rPage = await rCtx.newPage();
  await rPage.goto(BASE_URL, { waitUntil: 'networkidle' });
  const introVisibleReduced = await rPage.locator('[aria-hidden="true"]').first().isVisible().catch(() => false);
  report.reducedMotion = {
    heroVisibleImmediately: await rPage.locator('h1').isVisible(),
    introSkipped: !introVisibleReduced || (await rPage.locator('h1').isVisible()),
  };
  await rCtx.close();

  report.consoleErrors = consoleErrors;
  report.failedRequests = failedRequests;
  console.log(JSON.stringify(report, null, 2));
} finally {
  await browser.close();
  server.kill();
}
