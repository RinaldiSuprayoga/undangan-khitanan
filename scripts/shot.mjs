/* QA screenshot + overflow check.
   Pemakaian: node scripts/shot.mjs <url> <name> [width] [height] [fullPage] [scrollY] */
import puppeteer from 'puppeteer-core';

const [url, name = 'shot', w = '390', h = '844', full = '0', scrollY = '0'] = process.argv.slice(2);
const width = Number(w);
const height = Number(h);

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1'],
});

const page = await browser.newPage();
await page.setViewport({ width, height });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 45000 });
// tunggu reveal animation & font
await new Promise((r) => setTimeout(r, 1400));

if (Number(scrollY) > 0) {
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), Number(scrollY));
  await new Promise((r) => setTimeout(r, 1200));
}

const report = await page.evaluate(() => {
  const doc = document.documentElement;
  const overflowX = doc.scrollWidth - doc.clientWidth;
  const offenders = [];
  if (overflowX > 1) {
    document.querySelectorAll('*').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.right > doc.clientWidth + 1 || r.left < -1) {
        const cls = typeof el.className === 'string' ? el.className : '';
        offenders.push(
          `${el.tagName.toLowerCase()}.${cls.split(' ').filter(Boolean).join('.')} [${Math.round(r.left)}..${Math.round(r.right)}]`,
        );
      }
    });
  }
  return { scrollWidth: doc.scrollWidth, clientWidth: doc.clientWidth, overflowX, offenders: offenders.slice(0, 12) };
});

await page.screenshot({
  path: `_shots/${name}.png`,
  fullPage: full === '1',
});

console.log(JSON.stringify({ name, width, ...report }, null, 2));
await browser.close();
