// Render poster.html to entry.png (1024x1024) with Playwright.
// Run from the repo root:  node render.mjs [out.png]
// Playwright lives in /tmp/pw-venv (reinstalled in this session).
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(fileURLToPath(import.meta.url));
const out = process.argv[2] ?? join(root, 'entry.png');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
await page.goto('file://' + join(root, 'poster.html'), { waitUntil: 'load' });
await page.waitForTimeout(400);
await page.screenshot({ path: out, type: 'png' });
await browser.close();
console.log('wrote', out);
