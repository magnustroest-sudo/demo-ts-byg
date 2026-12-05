// Fullpage-screenshots med Playwright.
// Brug: node scripts/screenshot.mjs <url> <output-uden-endelse> [bredder kommasepareret]
// Eksempel: node scripts/screenshot.mjs http://localhost:4321/ audit/efter 375,1440
//   → audit/efter-375.png, audit/efter-1440.png
import { chromium } from 'playwright';

const [url, out, widthsArg = '375,1440', ...flags] = process.argv.slice(2);
if (!url || !out) {
  console.error('Brug: node scripts/screenshot.mjs <url> <output> [bredder] [--reduced-motion] [--viewport-only]');
  process.exit(1);
}
const widths = widthsArg.split(',').map(Number);
const reducedMotion = flags.includes('--reduced-motion') ? 'reduce' : 'no-preference';
const viewportOnly = flags.includes('--viewport-only');

const browser = await chromium.launch();
for (const width of widths) {
  const height = width < 768 ? 812 : 900;
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    reducedMotion,
    isMobile: width < 768,
    hasTouch: width < 768,
  });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
  // Fullpage: sticky header vises i sin naturlige position (Chromium-artefakt ellers), ingen smooth scroll.
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' + (viewportOnly ? '' : '[data-header]{position:relative!important}') });
  if (!viewportOnly) {
    // Scroll langsomt igennem, så lazy-loadede billeder og scroll-animationer udløses.
    await page.evaluate(async () => {
      const step = window.innerHeight * 0.6;
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 180));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForLoadState('networkidle').catch(() => {});
  }
  await page.waitForTimeout(800);
  const file = `${out}-${width}.png`;
  await page.screenshot({ path: file, fullPage: !viewportOnly });
  console.log('gemt', file);
  await context.close();
}
await browser.close();
