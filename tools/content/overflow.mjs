// Finds pages, tables, formulas and diagrams wider than a narrow phone screen.
//
//   npm run build && npm run preview      (in one terminal: serves http://localhost:4173)
//   node tools/content/overflow.mjs <course-id> [<course-id> ...]
//
// BASE_URL and WIDTH override the address and the screen width (360).
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const base = process.env.BASE_URL ?? 'http://localhost:4173';
const width = Number(process.env.WIDTH ?? 360);
const courses = process.argv.slice(2);
if (!courses.length) {
  console.error('Name at least one course, for example: node tools/content/overflow.mjs ai-agents');
  process.exit(2);
}

const browser = await chromium.launch();
let problems = 0;
for (const course of courses) {
  const dir = fileURLToPath(new URL(`../../content/courses/${course}`, import.meta.url));
  const chapters = readdirSync(dir).filter((f) => /^\d\d-.*\.md$/.test(f)).sort().map((f) => f.slice(3, -3));
  const context = await browser.newContext({ viewport: { width, height: 780 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
  await context.addInitScript((id) => localStorage.setItem('loumoo-university:v1', JSON.stringify({ version: 1, enrolled: [id] })), course);
  const page = await context.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));

  const paths = [
    `/courses/${course}`,
    `/my/courses/${course}`,
    `/my/courses/${course}/assessment`,
    ...chapters.map((id) => `/my/courses/${course}/chapters/${id}`),
  ];
  for (const path of paths) {
    await page.goto(`${base}${path}`, { waitUntil: 'networkidle' });
    await page.locator('h1').first().waitFor();
    const wide = await page.evaluate(() => {
      const out = [];
      const extra = document.documentElement.scrollWidth - window.innerWidth;
      if (extra > 0) out.push(`page +${extra}px`);
      for (const box of document.querySelectorAll('.chapter .math-block, .chapter .table-wrap')) {
        const over = box.scrollWidth - box.clientWidth;
        if (over > 1) out.push(`${box.className} +${over}px: ${box.textContent.replace(/\s+/g, ' ').slice(0, 50)}`);
      }
      for (const figure of document.querySelectorAll('.chapter figure')) {
        let box = figure;
        while (box && box !== document.body && getComputedStyle(box).overflowX === 'visible') box = box.parentElement;
        const over = figure.getBoundingClientRect().width - (box && box !== document.body ? box.clientWidth : window.innerWidth);
        if (over > 1) out.push(`diagram +${Math.round(over)}px: ${figure.textContent.replace(/\s+/g, ' ').slice(0, 50)}`);
      }
      return out;
    });
    if (wide.length) console.log(path, '\n  ' + wide.join('\n  '));
    problems += wide.length;
  }
  for (const error of errors) console.log(`${course}: console error: ${error}`);
  problems += errors.length;
  console.log(`${course}: checked ${paths.length} pages at ${width}px`);
  await context.close();
}
await browser.close();
console.log(problems ? `${problems} problems` : 'everything fits, no console errors');
process.exit(problems ? 1 : 0);
