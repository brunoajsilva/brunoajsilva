// Regenerates cv/bruno-silva-cv.pdf from cv/index.html.
// Usage: npm install && npx playwright install chromium && npm run build:pdf
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = pathToFileURL(path.join(root, 'cv', 'index.html')).href;
const target = path.join(root, 'cv', 'bruno-silva-cv.pdf');

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(source, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);

const overflow = await page.evaluate(() =>
  [...document.querySelectorAll('.page')]
    .map((p, i) => ({ page: i + 1, extra: p.scrollHeight - p.clientHeight }))
    .filter(p => p.extra > 0));
if (overflow.length) {
  console.error('Content does not fit on the A4 page(s):', overflow);
  process.exitCode = 1;
}

await page.emulateMedia({ media: 'print' });
await page.pdf({ path: target, preferCSSPageSize: true, printBackground: true });
await browser.close();
console.log('Wrote', path.relative(root, target));
