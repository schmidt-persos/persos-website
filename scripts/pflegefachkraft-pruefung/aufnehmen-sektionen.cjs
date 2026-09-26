const { chromium } = require(process.env.HOME + '/.claude/skills/playwright-skill/node_modules/playwright');
const OUT = process.env.HOME + '/dev/persos-pflegefachkraft/docs/screenshots';
const URL = 'http://localhost:4461/pflegekraefte/pflegefachkraft/berlin';
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  for (const [name, vp] of [['desktop', { width: 1440, height: 900 }], ['mobil', { width: 390, height: 844 }]]) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    const fehler = [];
    page.on('console', (m) => m.type() === 'error' && fehler.push(m.text()));
    page.on('pageerror', (e) => fehler.push(String(e)));
    await page.route(/googletagmanager|google-analytics|doubleclick/, (r) => r.abort());
    await page.goto(URL, { waitUntil: 'networkidle' });
    // Cookie-Banner fuer die Aufnahme ausblenden (er liegt fuer echte Besucher darueber).
    await page.addStyleTag({ content: '.fixed.bottom-0.inset-x-0.z-50, #main-header, .pfk-lkopf, .fixed.bottom-6.right-6{display:none!important}' });
    // Lazy-Bilder laden: einmal durchscrollen.
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
    await page.locator('#bewerbung').scrollIntoViewIfNeeded(); await page.waitForTimeout(2500); await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(500);
    await page.screenshot({ path: `${OUT}/pfk-seite-${name}.jpg`, fullPage: true, type: 'jpeg', quality: 72 });
    const sektionen = await page.$$('.pfk-seite > section, .pfk-seite > div, .pfk-seite > .rv-section');
    let i = 0;
    for (const s of await page.$$('.pfk-seite > *')) {
      i++;
      await s.screenshot({ path: `${OUT}/pfk-${String(i).padStart(2, '0')}-${name}.jpg`, type: 'jpeg', quality: 78 }).catch(() => {});
    }
    const h = await page.evaluate(() => document.documentElement.scrollWidth);
    console.log(name, 'scrollWidth', h, 'fehler', fehler.length, fehler.slice(0, 5));
    await ctx.close();
  }
  await browser.close();
})();
