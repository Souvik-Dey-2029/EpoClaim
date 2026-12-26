import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const OUT_DIR = path.resolve('public/captures');
fs.mkdirSync(OUT_DIR, { recursive: true });

async function run() {
  console.log('Launching isolated Chromium...');
  const browser = await chromium.launch({ headless: true });

  // 1. Landing Page Video + Screenshots
  const landingCtx = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    recordVideo: { dir: OUT_DIR, size: { width: 1920, height: 1080 } },
  });
  const page = await landingCtx.newPage();
  console.log('Navigating to https://epoclaim.onrender.com ...');
  await page.goto('https://epoclaim.onrender.com', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2500);
  await page.screenshot({ path: path.join(OUT_DIR, 'landing_hero.png') });

  // Smooth scroll down landing page
  for (let i = 0; i < 6; i++) {
    await page.mouse.wheel(0, 600);
    await page.waitForTimeout(800);
  }
  await page.screenshot({ path: path.join(OUT_DIR, 'landing_mid.png') });
  await landingCtx.close();

  // Rename landing video
  const files1 = fs.readdirSync(OUT_DIR).filter(f => f.endsWith('.webm'));
  if (files1.length > 0) {
    const latest = files1.sort((a, b) => fs.statSync(path.join(OUT_DIR, b)).mtimeMs - fs.statSync(path.join(OUT_DIR, a)).mtimeMs)[0];
    fs.renameSync(path.join(OUT_DIR, latest), path.join(OUT_DIR, 'landing_scroll.webm'));
  }

  // 2. Workspace / Analyzer / Developer Hub / Benchmark
  const appCtx = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    recordVideo: { dir: OUT_DIR, size: { width: 1920, height: 1080 } },
  });
  const appPage = await appCtx.newPage();
  await appPage.goto('https://epoclaim.onrender.com', { waitUntil: 'networkidle', timeout: 60000 });
  await appPage.waitForTimeout(1500);

  // Click into Workspace / Analyzer
  const launchBtn = appPage.locator('button:has-text("Launch"), a:has-text("Launch"), button:has-text("Analyze"), a:has-text("Workspace"), button:has-text("Try"), button:has-text("Get Started")').first();
  if (await launchBtn.count() > 0) {
    await launchBtn.evaluate(el => el.click());
    await appPage.waitForTimeout(2500);
  }
  await appPage.screenshot({ path: path.join(OUT_DIR, 'workspace_empty.png') });

  // Look for a sample/demo button or textarea
  const sampleBtn = appPage.locator('button:has-text("Sample"), button:has-text("Example"), button:has-text("Demo"), button:has-text("Load")').first();
  if (await sampleBtn.count() > 0) {
    await sampleBtn.click();
    await appPage.waitForTimeout(1000);
  } else {
    const textarea = appPage.locator('textarea').first();
    if (await textarea.count() > 0) {
      await textarea.fill('Python 3.11 is the latest stable release of Python, and OpenAI is currently led by interim CEO Mira Murati.');
      await appPage.waitForTimeout(800);
    }
  }
  await appPage.screenshot({ path: path.join(OUT_DIR, 'workspace_filled.png') });

  // Click Verify / Analyze button
  const verifyBtn = appPage.locator('button:has-text("Verify"), button:has-text("Analyze"), button:has-text("Investigate")').first();
  if (await verifyBtn.count() > 0) {
    await verifyBtn.click();
    console.log('Clicked Verify, waiting for forensic report...');
    await appPage.waitForTimeout(15000);
  }
  await appPage.screenshot({ path: path.join(OUT_DIR, 'forensic_report.png'), fullPage: false });
  await appPage.mouse.wheel(0, 500);
  await appPage.waitForTimeout(1000);
  await appPage.screenshot({ path: path.join(OUT_DIR, 'forensic_report_claims.png') });

  // Navigate to Developer Hub if nav link exists
  const devLink = appPage.locator('button:has-text("Developer"), a:has-text("Developer"), button:has-text("API"), a:has-text("SDK")').first();
  if (await devLink.count() > 0) {
    await devLink.click();
    await appPage.waitForTimeout(2000);
    await appPage.screenshot({ path: path.join(OUT_DIR, 'developer_hub.png') });
  }

  // Navigate to Benchmark Suite if nav link exists
  const benchLink = appPage.locator('button:has-text("Benchmark"), a:has-text("Benchmark")').first();
  if (await benchLink.count() > 0) {
    await benchLink.click();
    await appPage.waitForTimeout(2000);
    await appPage.screenshot({ path: path.join(OUT_DIR, 'benchmark_suite.png') });
  }

  await appCtx.close();
  const files2 = fs.readdirSync(OUT_DIR).filter(f => f.endsWith('.webm') && f !== 'landing_scroll.webm');
  if (files2.length > 0) {
    const latest2 = files2.sort((a, b) => fs.statSync(path.join(OUT_DIR, b)).mtimeMs - fs.statSync(path.join(OUT_DIR, a)).mtimeMs)[0];
    fs.renameSync(path.join(OUT_DIR, latest2), path.join(OUT_DIR, 'workspace_flow.webm'));
  }

  await browser.close();
  console.log('Capture complete! Files in public/captures:', fs.readdirSync(OUT_DIR));
}

run().catch(err => {
  console.error('Capture error:', err);
  process.exit(1);
});
